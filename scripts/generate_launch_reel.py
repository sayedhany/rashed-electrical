#!/usr/bin/env python3
"""Orchestrate the 100% animated 2D cartoon launch Reel (<20s, 1080x1920 @ 30fps) for SH Electrical & Control Systems."""

from __future__ import annotations

import argparse
import asyncio
import json
import math
import struct
import subprocess
import tempfile
import time
from pathlib import Path

import edge_tts

ROOT = Path(__file__).resolve().parent.parent
OUT_DIR = ROOT / "branding" / "reels"
OUT_MP4 = OUT_DIR / "launch-reel-animated-1080x1920.mp4"
OUT_SRT = OUT_DIR / "launch-reel-animated-ar.srt"
OUT_CAPTION = OUT_DIR / "LAUNCH_REEL_CAPTION.md"
COMPOSITOR_SRC = ROOT / "scripts" / "launch_reel_compositor.m"
COMPOSITOR_BIN = Path("/tmp/sh_launch_reel_compositor")
RENDER_SCRIPT = ROOT / "scripts" / "render_launch_frames.mjs"

WIDTH = 1080
HEIGHT = 1920
FPS = 30
SAMPLE_RATE = 44100
MAX_TOTAL_DURATION = 19.5

VOICES = {
    "karim": "ar-SA-HamedNeural",
    "nour": "ar-EG-SalmaNeural",
}

SCENES = [
    {
        "id": "01_brand_intro",
        "speaker": "karim",
        "speaker_label": "م. كريم",
        "badge": "SH ELECTRICAL",
        "tts": "أَهْلًا بِكُمْ فِي إِسْ إِتْشْ لِلْأَنْظِمَةِ الْكَهْرَبَائِيَّةِ وَالتَّحَكُّمِ.",
        "caption": 'أهلا بكم في <span dir="ltr">SH</span> للأنظمة الكهربائية والتحكم',
        "srt": "أهلا بكم في SH للأنظمة الكهربائية والتحكم",
    },
    {
        "id": "02_panels_solutions",
        "speaker": "nour",
        "speaker_label": "م. نور",
        "badge": "PANELS & CONTROL",
        "tts": "بِنْصَمِّمْ وَنْجَمَّعْ لَوْحَاتِ التَّوْزِيعِ، وَالْمُحَرِّكَاتِ وَالْإِنْفِرْتَرْ، وَالْأَتْمَتَةِ وَالْفَايَرْ.",
        "caption": 'لوحات التوزيع • <span dir="ltr">ATS • VFD • PLC • BMS</span> • الفاير',
        "srt": "بنصمم ونجمع لوحات التوزيع وATS، والمحركات وVFD، وPLC، وBMS، والفاير.",
    },
    {
        "id": "03_steam_quality_tiers",
        "speaker": "karim",
        "speaker_label": "م. كريم",
        "badge": "STEAM & QUALITY",
        "tts": "وَمَكَاوِي وَغَلَّايَاتِ بُخَارٍ، بِأَسْلَاكٍ مُرَقَّمَةٍ، وَضَمَانِ سَنَةٍ، اقْتِصَادِيٍّ وَمُمْتَازٍ.",
        "caption": "مكاوي وغلايات بخار • أسلاك مرقمة • ضمان سنة • اقتصادي وممتاز",
        "srt": "ومكاوي وغلايات بخار صناعية، بأسلاك مرقمة، ومخطط تنفيذي، وضمان سنة، بفئتين: اقتصادي وممتاز.",
    },
    {
        "id": "04_cta",
        "speaker": "nour",
        "speaker_label": "م. نور",
        "badge": "REQUEST A QUOTE",
        "tts": "ابْعَتْلِنَا عَلَى وَاتْسَابْ، وَاطْلُبْ مُقَايَسْتَكْ دِلْوَقْتِي.",
        "caption": 'اطلب مقايسة الآن — واتساب <span dir="ltr">0115 580 4733</span>',
        "srt": "ابعتلنا على واتساب 01155804733، واطلب مقايستك دلوقتي من SH.",
    },
]


def read_wav_float32_stereo(wav_path: Path) -> tuple[list[float], int]:
    """Read a LEF32@44100 stereo WAV and return mono-averaged sample amplitudes and sample rate."""
    data = wav_path.read_bytes()
    if len(data) < 44 or data[:4] != b"RIFF" or data[8:12] != b"WAVE":
        raise ValueError(f"Invalid WAV file: {wav_path}")

    sample_rate = SAMPLE_RATE
    channels = 2
    bits = 32
    audio_fmt = 3
    pcm_bytes = b""
    pos = 12
    while pos + 8 <= len(data):
        cid = data[pos : pos + 4]
        csize = struct.unpack_from("<I", data, pos + 4)[0]
        payload = pos + 8
        if cid == b"fmt " and csize >= 16:
            audio_fmt = struct.unpack_from("<H", data, payload)[0]
            channels = struct.unpack_from("<H", data, payload + 2)[0]
            sample_rate = struct.unpack_from("<I", data, payload + 4)[0]
            bits = struct.unpack_from("<H", data, payload + 14)[0]
        elif cid == b"data":
            pcm_bytes = data[payload : payload + csize]
            break
        pos = payload + csize + (csize & 1)

    if not pcm_bytes or bits != 32 or audio_fmt != 3:
        raise ValueError(f"Unexpected WAV format (fmt={audio_fmt}, bits={bits}) in {wav_path}")

    frame_bytes = channels * 4
    total_frames = len(pcm_bytes) // frame_bytes
    mono: list[float] = []
    if channels == 2:
        for (l_val, r_val) in struct.iter_unpack("<ff", pcm_bytes[: total_frames * 8]):
            mono.append(0.5 * (abs(l_val) + abs(r_val)))
    else:
        for (val,) in struct.iter_unpack("<f", pcm_bytes[: total_frames * 4]):
            mono.append(abs(val))
    return mono, sample_rate


def fmt_srt_time(seconds: float) -> str:
    ms_total = max(0, int(round(seconds * 1000)))
    hrs = ms_total // 3_600_000
    mins = (ms_total % 3_600_000) // 60_000
    secs = (ms_total % 60_000) // 1000
    ms = ms_total % 1000
    return f"{hrs:02d}:{mins:02d}:{secs:02d},{ms:03d}"


async def _synth_once(text: str, voice: str, rate: str, mp3_path: Path) -> int:
    comm = edge_tts.Communicate(text, voice, rate=rate)
    buf = bytearray()
    async for chunk in comm.stream():
        if chunk["type"] == "audio":
            buf.extend(chunk["data"])
    if len(buf) <= 2500:
        raise RuntimeError(f"Insufficient audio bytes ({len(buf)}) for voice {voice}")
    mp3_path.write_bytes(bytes(buf))
    return len(buf)


def trim_wav_silence(wav_path: Path, threshold: float = 0.008, pad_sec: float = 0.04) -> None:
    """Trim dead leading/trailing silence from a LEF32 stereo WAV in-place."""
    data = bytearray(wav_path.read_bytes())
    pos = 12
    data_offset = -1
    data_size = 0
    while pos + 8 <= len(data):
        cid = bytes(data[pos : pos + 4])
        csize = struct.unpack_from("<I", data, pos + 4)[0]
        payload = pos + 8
        if cid == b"data":
            data_offset = payload
            data_size = csize
            break
        pos = payload + csize + (csize & 1)
    if data_offset < 0 or data_size < 16:
        return
    pcm = bytes(data[data_offset : data_offset + data_size])
    n_frames = len(pcm) // 8
    first_idx = 0
    last_idx = n_frames - 1
    for i in range(n_frames):
        l_v, r_v = struct.unpack_from("<ff", pcm, i * 8)
        if abs(l_v) > threshold or abs(r_v) > threshold:
            first_idx = i
            break
    for i in range(n_frames - 1, -1, -1):
        l_v, r_v = struct.unpack_from("<ff", pcm, i * 8)
        if abs(l_v) > threshold or abs(r_v) > threshold:
            last_idx = i
            break
    pad = int(pad_sec * SAMPLE_RATE)
    s_start = max(0, first_idx - pad)
    s_end = min(n_frames, last_idx + pad + 1)
    if s_end - s_start < int(0.8 * SAMPLE_RATE):
        return
    trimmed_pcm = pcm[s_start * 8 : s_end * 8]
    new_data_size = len(trimmed_pcm)
    out = bytearray(data[:data_offset]) + trimmed_pcm
    struct.pack_into("<I", out, 4, len(out) - 8)
    struct.pack_into("<I", out, data_offset - 4, new_data_size)
    wav_path.write_bytes(bytes(out))


def synth_scene(idx: int, text: str, voice: str, rate: str, mp3_path: Path, wav_path: Path) -> tuple[float, list[float], int]:
    if wav_path.exists() and wav_path.stat().st_size > 10000:
        mono, sr = read_wav_float32_stereo(wav_path)
        dur = len(mono) / float(sr)
        if dur >= 1.2:
            print(f"  Scene {idx:02d} ({voice}, {rate}): using cached WAV ({dur:.2f}s)")
            return dur, mono, sr

    last_err: Exception | None = None
    for attempt in range(1, 13):
        try:
            nbytes = asyncio.run(asyncio.wait_for(_synth_once(text, voice, rate, mp3_path), timeout=20.0))
            print(f"  Scene {idx:02d} ({voice}, {rate}) attempt {attempt}: {nbytes} bytes")
            last_err = None
            break
        except Exception as exc:
            last_err = exc
            print(f"  Scene {idx:02d} attempt {attempt}/12 failed ({type(exc).__name__}: {exc}); retrying...")
            time.sleep(0.9)
    if last_err is not None:
        raise last_err

    time.sleep(0.35)

    subprocess.run(
        [
            "/usr/bin/afconvert",
            "-f",
            "WAVE",
            "-d",
            f"LEF32@{SAMPLE_RATE}",
            "-c",
            "2",
            str(mp3_path),
            str(wav_path),
        ],
        check=True,
    )
    trim_wav_silence(wav_path)
    mono, sr = read_wav_float32_stereo(wav_path)
    dur = len(mono) / float(sr)
    if dur < 1.2:
        raise RuntimeError(f"TTS clip too short for scene {idx}: {dur:.2f}s")
    return dur, mono, sr


def write_caption_doc(total_duration: float) -> None:
    content = f"""# كابشن الفيديو التعريفي المتحرك (فيسبوك ريلز + تيك توك)

- **الملف:** `branding/reels/launch-reel-animated-1080x1920.mp4`
- **المدة:** {total_duration:.2f} ثانية (أقل من 20 ثانية — مناسب لإعلانات فيسبوك وتيك توك)
- **المقاس:** `1080×1920` (`9:16` عمودي @ `30fps`)

---

## 1. الكابشن العربي الجاهز للإعلان (انسخه مباشرة)

SH للأنظمة الكهربائية والتحكم — تصميم وتجميع واختبار لوحات الكهرباء والتحكم الصناعي في القاهرة الكبرى والمناطق الصناعية:

- لوحات التوزيع الرئيسية والفرعية (MDB / SDB / DB)
- لوحات التحويل التلقائي (ATS) بإنترلوك ميكانيكي وكهربي
- لوحات المحركات والطلمبات (DOL / Star-Delta / Soft Starter / VFD)
- لوحات الأتمتة (PLC / HMI) وإدارة المباني (BMS) والإنذار ومكافحة الحريق وبنوك المكثفات (PFC)
- قسم خاص لتجميع مكاوي البخار والغلايات الصناعية (2–36+ kW) بلوحات IP54 وحماية نقص المياه

تنفيذ بدون عشوائية: أسلاك مرقمة، فيرولات معزولة، مخطط تنفيذي (As-Built) مطبوع داخل باب اللوحة، واختبار كامل قبل التسليم مع ضمان تجميع سنة.

نقدملك مقايسة واضحة بفئتين بمكونات أصلية 100%:
• الفئة الممتازة: Schneider Electric – ABB – Siemens – Omron
• الفئة الاقتصادية الصناعية: LS Electric – CHINT – Delta – Lovato – Tense – Mean Well – Elsewedy

واتساب واتصال مباشر: 01155804733 (+20 115 580 4733)
اطلب مقايستك الآن من الموقع:
https://shh-electrical.vercel.app/ar/quote/

نخدم: جسر السويس • العبور • العاشر من رمضان • 6 أكتوبر • القاهرة الكبرى

#لوحات_كهرباء #لوحات_تحكم #ATS #VFD #PLC #BMS #مكاوي_بخار #غلايات_بخار #جسر_السويس #العبور #العاشر_من_رمضان #6_أكتوبر #SH_Electrical

---

## 2. نص إعلاني مختصر لتيك توك (Short Ad Hook)

SH للأنظمة الكهربائية والتحكم:
من لوحات التوزيع وATS وVFD وPLC وBMS والفاير، لحد مكاوي وغلايات البخار الصناعية.
أسلاك مرقمة + مخطط تنفيذي داخل الباب + ضمان سنة + مقايسة بفئتين (اقتصادي وممتاز) بمكونات أصلية 100%.

واتساب: 01155804733
اطلب مقايسة: https://shh-electrical.vercel.app/ar/quote/

#لوحات_كهرباء #تجميع_لوحات #تحكم_صناعي #SH_Electrical

---

## 3. English Ad Copy (Optional)

SH Electrical & Control Systems — Engineering-grade electrical and industrial control panels built in Greater Cairo.
Custom-built Distribution Boards, ATS, Motor & VFD Starters, PLC/HMI, BMS, Fire Control Panels, and Industrial Steam Irons & Boilers (2–36+ kW, IP54).

Zero-clutter numbered wiring, insulated ferrules, printed As-Built schematic inside every door, pre-delivery testing, and a 1-year assembly warranty — quoted transparently in two 100% genuine component tiers (Premium & Cost-Effective Industrial).

WhatsApp: +20 115 580 4733
Request a Quote: https://shh-electrical.vercel.app/en/quote/

#ElectricalPanels #ControlPanels #ATSPanel #VFDPanel #CairoIndustry #SHElectrical
"""
    OUT_CAPTION.write_text(content, encoding="utf-8")


def run_tts_stage(work_dir: Path) -> Path:
    work_dir.mkdir(parents=True, exist_ok=True)
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    tts_dir = work_dir / "tts"
    tts_dir.mkdir(parents=True, exist_ok=True)

    candidate_rates = ["+6%", "+10%", "+14%"]
    chosen_rate = candidate_rates[0]
    scene_records = []
    total_duration = 0.0

    for rate in candidate_rates:
        rate_tag = rate.replace("+", "p").replace("%", "")
        print(f"Synthesizing Egyptian Arabic dual-speaker TTS at rate={rate}...")
        records = []
        cursor = 0.0
        for idx, sc in enumerate(SCENES, start=1):
            mp3_path = tts_dir / f"scene_{idx:02d}_{rate_tag}.mp3"
            wav_path = tts_dir / f"scene_{idx:02d}_{rate_tag}.wav"
            voice = VOICES[sc["speaker"]]
            vo_dur, mono, sr = synth_scene(idx, sc["tts"], voice, rate, mp3_path, wav_path)

            delay = 0.12 if idx == 1 else 0.14
            tail = 0.45 if idx == len(SCENES) else 0.22
            sc_dur = round(delay + vo_dur + tail, 3)

            records.append(
                {
                    "index": idx,
                    "id": sc["id"],
                    "speaker": sc["speaker"],
                    "speaker_label": sc["speaker_label"],
                    "badge": sc["badge"],
                    "caption": sc["caption"],
                    "srt": sc["srt"],
                    "start": round(cursor, 3),
                    "duration": sc_dur,
                    "voiceoverDelay": delay,
                    "voiceoverDuration": round(vo_dur, 3),
                    "wav": str(wav_path),
                    "mono": mono,
                    "sampleRate": sr,
                }
            )
            cursor += sc_dur

        total_duration = round(cursor, 3)
        chosen_rate = rate
        scene_records = records
        print(f"Total duration at rate={rate}: {total_duration:.2f}s (cap={MAX_TOTAL_DURATION:.2f}s)")
        if total_duration <= MAX_TOTAL_DURATION:
            break
        print("Duration exceeded cap; increasing speech rate...")

    if total_duration > 19.8:
        raise RuntimeError(f"Launch Reel duration {total_duration:.2f}s exceeds 19.8s cap!")
    if total_duration < 13.0:
        raise RuntimeError(f"Launch Reel duration {total_duration:.2f}s is unexpectedly short!")

    total_frames = int(round(total_duration * FPS))
    karim_mouth = [0.0] * total_frames
    nour_mouth = [0.0] * total_frames

    # Normalize each clip's RMS energy and sample it per video frame
    for rec in scene_records:
        mono = rec["mono"]
        sr = rec["sampleRate"]
        peak = max(mono) if mono else 1.0
        norm_scale = 1.0 / max(peak * 0.62, 1e-4)

        vo_start = rec["start"] + rec["voiceoverDelay"]
        vo_end = vo_start + rec["voiceoverDuration"]
        target_arr = karim_mouth if rec["speaker"] == "karim" else nour_mouth

        for f_idx in range(total_frames):
            t = f_idx / float(FPS)
            if t < vo_start or t > vo_end:
                continue
            local_t = t - vo_start
            s0 = max(0, int((local_t - 0.012) * sr))
            s1 = min(len(mono), int((local_t + 0.032) * sr))
            if s1 <= s0:
                continue
            sq_sum = 0.0
            for val in mono[s0:s1]:
                sq_sum += val * val
            rms = math.sqrt(sq_sum / float(s1 - s0))
            energy = min(1.0, max(0.0, (rms * norm_scale - 0.045) * 1.45))
            target_arr[f_idx] = energy

    # Light temporal smoothing for natural jaw movement
    def smooth_curve(arr: list[float]) -> list[float]:
        out = [0.0] * len(arr)
        for i in range(len(arr)):
            prev_v = arr[i - 1] if i > 0 else arr[i]
            next_v = arr[i + 1] if i + 1 < len(arr) else arr[i]
            val = 0.25 * prev_v + 0.55 * arr[i] + 0.20 * next_v
            out[i] = round(val, 3)
        return out

    karim_mouth = smooth_curve(karim_mouth)
    nour_mouth = smooth_curve(nour_mouth)

    # Write Arabic SRT subtitles
    srt_lines = []
    for rec in scene_records:
        s_start = rec["start"] + rec["voiceoverDelay"]
        s_end = rec["start"] + rec["duration"] - 0.08
        srt_lines.append(
            f"{rec['index']}\n{fmt_srt_time(s_start)} --> {fmt_srt_time(s_end)}\n{rec['srt']}\n"
        )
    OUT_SRT.write_text("\n".join(srt_lines), encoding="utf-8")
    write_caption_doc(total_duration)

    # Strip raw mono array before serializing timeline.json
    clean_scenes = []
    for rec in scene_records:
        clean_scenes.append({k: v for k, v in rec.items() if k not in ("mono", "sampleRate")})

    timeline = {
        "width": WIDTH,
        "height": HEIGHT,
        "fps": FPS,
        "bpm": 124.0,
        "rate": chosen_rate,
        "totalDuration": total_duration,
        "totalFrames": total_frames,
        "rootUri": ROOT.as_uri(),
        "scenes": clean_scenes,
        "karimMouth": karim_mouth,
        "nourMouth": nour_mouth,
    }
    timeline_path = work_dir / "timeline.json"
    timeline_path.write_text(json.dumps(timeline, ensure_ascii=False), encoding="utf-8")
    print(f"Wrote {timeline_path} ({total_frames} frames, {total_duration:.2f}s)")
    print(f"Wrote {OUT_SRT}")
    print(f"Wrote {OUT_CAPTION}")
    return timeline_path


def run_render_stage(work_dir: Path) -> None:
    subprocess.run(["node", str(RENDER_SCRIPT), str(work_dir)], check=True)


def ensure_compositor() -> None:
    if (
        not COMPOSITOR_BIN.exists()
        or COMPOSITOR_BIN.stat().st_mtime < COMPOSITOR_SRC.stat().st_mtime
    ):
        subprocess.run(
            [
                "clang",
                "-O2",
                "-fobjc-arc",
                str(COMPOSITOR_SRC),
                "-framework",
                "Foundation",
                "-framework",
                "AVFoundation",
                "-framework",
                "CoreMedia",
                "-framework",
                "CoreVideo",
                "-framework",
                "CoreGraphics",
                "-framework",
                "ImageIO",
                "-framework",
                "UniformTypeIdentifiers",
                "-o",
                str(COMPOSITOR_BIN),
            ],
            check=True,
        )


def run_encode_stage(work_dir: Path) -> None:
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    ensure_compositor()
    timeline_path = work_dir / "timeline.json"
    if not timeline_path.exists():
        raise RuntimeError(f"Missing {timeline_path}; run --tts-only first")
    timeline = json.loads(timeline_path.read_text(encoding="utf-8"))
    manifest = {
        "width": timeline["width"],
        "height": timeline["height"],
        "fps": timeline["fps"],
        "bpm": timeline["bpm"],
        "totalDuration": timeline["totalDuration"],
        "totalFrames": timeline["totalFrames"],
        "framesDir": str(work_dir / "frames"),
        "scenes": timeline["scenes"],
    }
    manifest_path = work_dir / "compositor_manifest.json"
    manifest_path.write_text(json.dumps(manifest, ensure_ascii=False), encoding="utf-8")
    subprocess.run(
        [str(COMPOSITOR_BIN), "render", str(manifest_path), str(OUT_MP4)],
        check=True,
    )


def run_inspect(preview_dir: Path) -> None:
    ensure_compositor()
    subprocess.run(
        [str(COMPOSITOR_BIN), "inspect", str(OUT_MP4), str(preview_dir)],
        check=True,
    )


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--tts-only", type=Path)
    parser.add_argument("--render-only", type=Path)
    parser.add_argument("--encode-only", type=Path)
    parser.add_argument("--inspect", type=Path)
    args = parser.parse_args()

    if args.tts_only:
        run_tts_stage(args.tts_only)
        return
    if args.render_only:
        run_render_stage(args.render_only)
        return
    if args.encode_only:
        run_encode_stage(args.encode_only)
        return
    if args.inspect:
        run_inspect(args.inspect)
        return

    with tempfile.TemporaryDirectory(dir="/tmp") as tmp:
        wdir = Path(tmp)
        run_tts_stage(wdir)
        run_render_stage(wdir)
        run_encode_stage(wdir)


if __name__ == "__main__":
    main()
