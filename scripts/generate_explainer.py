#!/usr/bin/env python3
"""Generate Egyptian Arabic narrated explainer videos (9:16 vertical + 16:9 landscape) for SH Electrical & Control Systems."""

from __future__ import annotations

import argparse
import asyncio
import json
import os
import struct
import subprocess
import tempfile
import time
from pathlib import Path

import edge_tts

ROOT = Path(__file__).resolve().parent.parent
FONTS = ROOT / "scripts" / "fonts"
BRANDING = ROOT / "branding"
OUT = BRANDING / "reels"
CHROME = Path("/Applications/Google Chrome.app/Contents/MacOS/Google Chrome")
EDGE_TTS = ROOT / ".venv-catalog" / "bin" / "edge-tts"
COMPOSITOR_SRC = ROOT / "scripts" / "reel_compositor.m"
COMPOSITOR_BIN = Path("/tmp/sh_reel_compositor")

VOICE = "ar-SA-HamedNeural"
TTS_RATE = "+12%"
FPS = 30

SCENES = [
    {
        "id": "01_who_we_are",
        "title_ar": "مين إحنا؟ — ورشة SH للأنظمة الكهربائية والتحكم",
        "tts": "أَهْلًا بِكُمْ فِي إِسْ إِتْشْ لِلْأَنْظِمَةِ الْكَهْرَبَائِيَّةِ وَالتَّحَكُّمِ، وَرْشَةٌ هَنْدَسِيَّةٌ لِلَوْحَاتِ الْكَهْرَبَاءِ وَمَكَاوِي الْبُخَارْ.",
        "srt": "أهلاً بكم في SH للأنظمة الكهربائية والتحكم.\nورشة هندسية متخصصة في تصميم وتجميع واختبار اللوحات الكهربائية والتحكم ومكاوي البخار الصناعية.",
        "photo": "branding/mockups/mockup-storefront-sign.jpg",
        "motion": "zoom_in",
        "photoDim": 0.48,
        "isCta": False,
        "tag": "WHO WE ARE · SH ELECTRICAL",
        "headline1": "مين إحنا؟",
        "headline2": "SH للأنظمة الكهربائية والتحكم",
        "sub": "ورشة هندسية متخصصة في تصميم وتجميع واختبار لوحات الكهرباء والتحكم الصناعي ومكاوي البخار في القاهرة الكبرى",
        "specs": [
            "تصميم هندسي · تجميع بالورشة · اختبار قبل التسليم · دعم وتشغيل",
        ],
    },
    {
        "id": "02_distribution_ats",
        "title_ar": "لوحات التوزيع والتحويل التلقائي (ATS)",
        "tts": "نُنَفِّذُ لَوْحَاتِ التَّوْزِيعِ الرَّئِيسِيَّةِ وَالْفَرْعِيَّةِ، وَلَوْحَاتِ التَّحْوِيلِ التِّلْقَائِيِّ إِيهْ تِي إِسْ، بِإِنْتَرْلُوكْ وَحِمَايَةِ فَازَاتْ.",
        "srt": "نخدم المقاولين والمصانع وتجار الطلمبات والمولدات:\nمن لوحات التوزيع (MDB / SDB) إلى لوحات التحويل التلقائي (ATS) بإنترلوك ميكانيكي وكهربي.",
        "photo": "public/workshop/switchgear.jpg",
        "motion": "pan_left",
        "photoDim": 0.45,
        "isCta": False,
        "tag": "POWER DISTRIBUTION &amp; ATS",
        "headline1": "لوحات التوزيع والتحويل التلقائي",
        "headline2": '<span class="ltr">MDB / SDB · ATS</span>',
        "sub": None,
        "specs": [
            'لوحات توزيع رئيسية وفرعية للإنارة والقوى <span class="ltr">(MDB / SDB / DB)</span>',
            'تحويل تلقائي <span class="ltr">ATS</span> بين الشبكة والمولد بإنترلوك ميكانيكي وكهربي',
            "حماية تتابع وسقوط الفازات ووحدات تحكم ذكية",
        ],
    },
    {
        "id": "03_motor_pump_vfd",
        "title_ar": "لوحات المحركات والطلمبات و VFD",
        "tts": "وَلِلْمُحَرِّكَاتِ وَطُلُمْبَاتِ الْآبَارِ، نُجَمِّعُ لَوْحَاتِ تَشْغِيلٍ مُبَاشِرٍ، وَسْتَارْ دِلْتَا، وَسُوفْتْ سْتَارْتَرْ، وَإِنْفِرْتَرْ فِي إِفْ دِي.",
        "srt": "للمحركات وطلمبات الآبار ومحطات المياه:\nلوحات DOL و Star/Delta و Soft Starter و VFD لحماية المحرك والتحكم في السرعة.",
        "photo": "public/products/abb-vfd.jpg",
        "motion": "zoom_in",
        "photoDim": 0.45,
        "isCta": False,
        "tag": "MOTOR &amp; PUMP CONTROL",
        "headline1": "لوحات المحركات والطلمبات",
        "headline2": '<span class="ltr">DOL · Star/Delta · Soft Starter · VFD</span>',
        "sub": None,
        "specs": [
            "لطلمبات الآبار العميقة ومحطات المياه والمصانع والري",
            "حماية كاملة ضد زيادة الحمل وسقوط وانعكاس الفازات",
            "تقليل تيار البدء وتحكم دقيق في سرعة المحرك",
        ],
    },
    {
        "id": "04_automation_bms_fire_pfc",
        "title_ar": "الأتمتة والـ BMS والحريق وتحسين معامل القدرة",
        "tts": "كَمَا نُنَفِّذُ لَوْحَاتِ الْأَتْمَتَةِ بِي إِلْ سِي، وَبِي إِمْ إِسْ، وَالْإِنْذَارِ وَمُكَافَحَةِ الْحَرِيقِ، وَبُنُوكِ الْمُكَثِّفَاتْ.",
        "srt": "ننفذ لوحات الأتمتة (PLC / HMI) ولوحات إدارة المباني (BMS)\nوالإنذار ومكافحة الحريق وبنوك المكثفات (PFC) لتقليل الغرامات.",
        "photo": "public/products/plc.jpg",
        "motion": "pan_right",
        "photoDim": 0.46,
        "isCta": False,
        "tag": "AUTOMATION · BMS · FIRE · PFC",
        "headline1": "أتمتة ومباني وحريق وكفاءة طاقة",
        "headline2": '<span class="ltr">PLC/HMI · BMS · Fire · PFC</span>',
        "sub": None,
        "specs": [
            'أتمتة خطوط الإنتاج والري الزراعي <span class="ltr">(PLC / HMI)</span>',
            'لوحات إدارة المباني <span class="ltr">(BMS)</span> والإنذار ومكافحة الحريق',
            'بنوك مكثفات <span class="ltr">(PFC)</span> لتحسين معامل القدرة وتقليل الغرامات',
        ],
    },
    {
        "id": "05_steam_irons_boilers",
        "title_ar": "مكاوي البخار والغلايات الصناعية 2–36+ kW",
        "tts": "وَنُجَمِّعُ مَكَاوِي الْبُخَارِ وَغَلَّايَاتٍ حَتَّى سِتَّةٍ وَثَلَاثِينَ كِيلُو وَاتْ، بِلَوْحَاتِ آيْ بِي أَرْبَعَةٍ وَخَمْسِينَ، وَحِمَايَةِ نَقْصِ الْمِيَاهْ.",
        "srt": "وقسم خاص لتجميع مكاوي البخار والغلايات الصناعية (2–36+ kW)\nلمصانع الملابس والمغاسل بلوحات IP54 وحماية نقص المياه وأسلاك سيليكون.",
        "photo": "public/products/steam-iron-pressing.jpg",
        "motion": "zoom_in",
        "photoDim": 0.45,
        "isCta": False,
        "tag": "STEAM IRONS &amp; BOILERS",
        "headline1": "مكاوي البخار والغلايات الصناعية",
        "headline2": '<span class="ltr">2–36+ kW</span> · لوحات <span class="ltr">IP54</span>',
        "sub": None,
        "specs": [
            "تجميع وحدات كاملة أو لوحات بديلة لمصانع الملابس والمغاسل والفنادق",
            'تحكم <span class="ltr">PID</span> / ثيرموستات ومفتاح ضغط لتشغيل مستمر 24 ساعة',
            "فصل تلقائي عند نقص المياه وأسلاك سيليكون حرارية مرقّمة",
        ],
    },
    {
        "id": "06_workshop_quality",
        "title_ar": "معيار الورشة والاختبار والضمان",
        "tts": "تَجْمِيعٌ بِدُونِ عَشْوَائِيَّةٍ: أَسْلَاكٌ مُرَقَّمَةٌ، وَفِيرُولَاتٌ، وَمُخَطَّطٌ تَنْفِيذِيٌّ دَاخِلَ الْبَابِ، وَاخْتِبَارٌ وَضَمَانُ سَنَةْ.",
        "srt": "تنفيذ بدون عشوائية: مجاري كابلات مرتبة، أسلاك مرقّمة، وفيرولات معزولة.\nمخطط As-Built داخل الباب + اختبار عزل واستمرارية + ضمان تجميع سنة.",
        "photo": "public/workshop/wiring-detail.jpg",
        "motion": "zoom_out",
        "photoDim": 0.44,
        "isCta": False,
        "tag": "ZERO-CLUTTER ENGINEERING",
        "headline1": "معيار ورشة بدون عشوائية",
        "headline2": "موثّقة ومختبرة قبل التسليم",
        "sub": None,
        "specs": [
            "أسلاك مرقّمة بالكامل وفيرولات معزولة ومجاري كابلات مرتبة",
            'مخطط تنفيذي <span class="ltr">(As-Built)</span> مطبوع داخل باب اللوحة',
            "اختبار عزل واستمرارية قبل التسليم + ضمان تجميع لمدة سنة",
        ],
    },
    {
        "id": "07_dual_tier",
        "title_ar": "مقايسة بفئتين: اقتصادي وممتاز",
        "tts": "نُقَدِّمُ مُقَايَسَةً بِفِئَتَيْنِ بِمُكَوِّنَاتٍ أَصْلِيَّةٍ: مُمْتَازٌ شْنَايْدَرْ وَسِيمِنْسْ، وَاقْتِصَادِيٌّ إِلْ إِسْ وَشِينْتْ وَدِلْتَا وَالسُّوَيْدِي.",
        "srt": "مقايسة واضحة بفئتين بمكونات أصلية 100%:\nالفئة الممتازة (Schneider / ABB / Siemens / Omron) والاقتصادية (LS / CHINT / Delta / Lovato / Tense / Mean Well / Elsewedy).",
        "photo": "public/workshop/star-delta.jpg",
        "motion": "pan_left",
        "photoDim": 0.50,
        "isCta": False,
        "tag": "DUAL-TIER · 100% GENUINE",
        "headline1": "مقايسة بفئتين حسب ميزانيتك",
        "headline2": "مكونات أصلية 100% في الفئتين",
        "sub": None,
        "dualTier": True,
    },
    {
        "id": "08_coverage_cta",
        "title_ar": "التغطية والطلب (القاهرة الكبرى)",
        "tts": "نَخْدِمُ جِسْرَ السُّوَيْسِ وَالْعُبُورَ وَالْعَاشِرَ وَسِتَّةَ أُكْتُوبَرْ. تَوَاصَلْ وَاتْسَابْ، أَوِ اطْلُبْ مُقَايَسَةً الْآنَ مِنْ مَوْقِعِنَا.",
        "srt": "نخدم جسر السويس والعبور والعاشر من رمضان و6 أكتوبر والقاهرة الكبرى.\nتواصل على واتساب +20 115 580 4733 أو اطلب مقايسة من shh-electrical.vercel.app/ar/quote/",
        "photo": "public/workshop/assembly.jpg",
        "motion": "zoom_out",
        "photoDim": 0.88,
        "isCta": True,
    },
]

TIER1_BRANDS = [
    "public/brands/schneider-electric.svg",
    "public/brands/abb.svg",
    "public/brands/siemens.svg",
    "public/brands/omron.svg",
]

TIER2_BRANDS = [
    "public/brands/ls-electric.svg",
    "public/brands/chint.png",
    "public/brands/delta.svg",
    "public/brands/lovato.png",
    "public/brands/tense.svg",
    "public/brands/mean-well.svg",
    "public/brands/elsewedy.svg",
]


def asset_uri(rel: str) -> str:
    return (ROOT / rel).as_uri()


def read_wav_duration(wav_path: Path) -> float:
    data = wav_path.read_bytes()
    if len(data) < 44 or data[:4] != b"RIFF" or data[8:12] != b"WAVE":
        raise ValueError(f"Invalid WAV file: {wav_path}")
    sample_rate = 44100
    channels = 2
    bits = 32
    data_size = 0
    pos = 12
    while pos + 8 <= len(data):
        cid = data[pos : pos + 4]
        csize = struct.unpack_from("<I", data, pos + 4)[0]
        payload = pos + 8
        if cid == b"fmt " and csize >= 16:
            channels = struct.unpack_from("<H", data, payload + 2)[0]
            sample_rate = struct.unpack_from("<I", data, payload + 4)[0]
            bits = struct.unpack_from("<H", data, payload + 14)[0]
        elif cid == b"data":
            data_size = csize
            break
        pos = payload + csize + (csize & 1)
    bytes_per_frame = channels * (bits // 8)
    if bytes_per_frame <= 0 or sample_rate <= 0 or data_size <= 0:
        raise ValueError(f"Missing audio data in {wav_path}")
    return data_size / float(bytes_per_frame * sample_rate)


def fmt_srt_time(seconds: float) -> str:
    ms_total = max(0, int(round(seconds * 1000)))
    hrs = ms_total // 3_600_000
    mins = (ms_total % 3_600_000) // 60_000
    secs = (ms_total % 60_000) // 1000
    ms = ms_total % 1000
    return f"{hrs:02d}:{mins:02d}:{secs:02d},{ms:03d}"


async def _synth_clip_once(text: str, mp3_path: Path) -> int:
    comm = edge_tts.Communicate(text, VOICE, rate=TTS_RATE)
    buf = bytearray()
    async for chunk in comm.stream():
        if chunk["type"] == "audio":
            buf.extend(chunk["data"])
    if len(buf) <= 4000:
        raise RuntimeError(f"Insufficient audio bytes ({len(buf)})")
    mp3_path.write_bytes(bytes(buf))
    return len(buf)


def synth_scene_wav(idx: int, text: str, mp3_path: Path, wav_path: Path) -> float:
    if wav_path.exists():
        try:
            dur = read_wav_duration(wav_path)
            if dur >= 2.0:
                print(f"Scene {idx:02d}: using cached WAV ({dur:.2f}s)")
                return dur
        except Exception:
            pass

    last_err: Exception | None = None
    for attempt in range(1, 16):
        try:
            nbytes = asyncio.run(asyncio.wait_for(_synth_clip_once(text, mp3_path), timeout=15.0))
            print(f"Scene {idx:02d} attempt {attempt}: synthesized {nbytes} bytes")
            last_err = None
            break
        except Exception as exc:
            last_err = exc
            print(f"Scene {idx:02d} attempt {attempt}/15 failed ({type(exc).__name__}); retrying...")
            time.sleep(0.6)
    if last_err is not None:
        raise last_err

    subprocess.run(
        [
            "/usr/bin/afconvert",
            "-f",
            "WAVE",
            "-d",
            "LEF32@44100",
            "-c",
            "2",
            str(mp3_path),
            str(wav_path),
        ],
        check=True,
    )
    vo_dur = read_wav_duration(wav_path)
    if vo_dur < 2.0:
        raise RuntimeError(f"TTS clip too short for scene {idx}: {vo_dur:.2f}s")
    return vo_dur


def run_tts_stage(work_dir: Path) -> None:
    work_dir.mkdir(parents=True, exist_ok=True)
    OUT.mkdir(parents=True, exist_ok=True)
    tts_dir = work_dir / "tts"
    tts_dir.mkdir(parents=True, exist_ok=True)

    timings = []
    cursor = 0.0
    srt_lines = []

    for idx, sc in enumerate(SCENES, start=1):
        mp3_path = tts_dir / f"scene_{idx:02d}.mp3"
        wav_path = tts_dir / f"scene_{idx:02d}.wav"
        vo_dur = synth_scene_wav(idx, sc["tts"], mp3_path, wav_path)

        delay = 0.20
        tail = 0.70 if idx == len(SCENES) else 0.35
        sc_dur = round(delay + vo_dur + tail, 2)

        timings.append(
            {
                "index": idx,
                "id": sc["id"],
                "start": round(cursor, 2),
                "duration": sc_dur,
                "voiceoverDelay": delay,
                "voiceoverDuration": round(vo_dur, 2),
                "wav": str(wav_path),
            }
        )

        srt_start = fmt_srt_time(cursor + delay)
        srt_end = fmt_srt_time(cursor + delay + vo_dur)
        srt_lines.append(f"{idx}\n{srt_start} --> {srt_end}\n{sc['srt']}\n")
        cursor += sc_dur
        print(f"Scene {idx:02d} ({sc['id']}): vo={vo_dur:.2f}s -> scene={sc_dur:.2f}s")

    timings_path = work_dir / "timings.json"
    timings_path.write_text(json.dumps({"totalDuration": round(cursor, 2), "scenes": timings}, indent=2), encoding="utf-8")

    srt_path = OUT / "intro-explainer-ar.srt"
    srt_path.write_text("\n".join(srt_lines), encoding="utf-8")

    script_md = build_script_markdown(timings, round(cursor, 2))
    (OUT / "intro-explainer-script.md").write_text(script_md, encoding="utf-8")
    print(f"Total explainer duration: {cursor:.2f}s | Wrote {srt_path}")


def build_script_markdown(timings: list[dict], total_duration: float) -> str:
    rows = []
    for t, sc in zip(timings, SCENES):
        rows.append(
            f"### {t['index']}. {sc['title_ar']} (`{t['start']:.2f}s – {t['start'] + t['duration']:.2f}s`)\n"
            f"- **التعليق الصوتي (عربي احترافي — HamedNeural):** {sc['tts']}\n"
            f"- **الترجمة / الـ SRT:** {sc['srt'].replace(chr(10), ' ')}\n"
        )
    scenes_block = "\n".join(rows)
    return f"""# SH Electrical & Control Systems — Video Explainer Script & Captions

- **Vertical (9:16):** `branding/reels/intro-explainer-vertical-1080x1920.mp4` ({total_duration:.1f}s)
- **Landscape (16:9):** `branding/reels/intro-explainer-landscape-1920x1080.mp4` ({total_duration:.1f}s)
- **Arabic Subtitles:** `branding/reels/intro-explainer-ar.srt`
- **Voiceover:** Professional Arabic (`{VOICE}`) + automatic ducked industrial-tech background score
- **Website:** https://shh-electrical.vercel.app/ar/
- **Quote Form:** https://shh-electrical.vercel.app/ar/quote/
- **WhatsApp:** `+20 115 580 4733` (`https://wa.me/201155804733`)

---

## Scene-by-Scene Voiceover Breakdown

{scenes_block}
---

## Ready-to-Post Captions

### Arabic Caption (YouTube / LinkedIn / Instagram / Facebook / TikTok)
تعرف على **SH للأنظمة الكهربائية والتحكم** في أقل من دقيقة — إحنا مين وبننفّذ إيه للمصانع والمقاولين في القاهرة الكبرى:

- لوحات التوزيع الرئيسية والفرعية (`MDB / SDB / DB`)
- لوحات التحويل التلقائي (`ATS`) بإنترلوك ميكانيكي وكهربي وحماية فازات
- لوحات المحركات والطلمبات (`DOL · Star/Delta · Soft Starter · VFD`)
- لوحات الأتمتة (`PLC / HMI`) وإدارة المباني (`BMS`) والإنذار ومكافحة الحريق وبنوك المكثفات (`PFC`)
- مكاوي البخار الصناعية وغلايات `2–36+ kW` بلوحات `IP54` وحماية نقص المياه
- تنفيذ بدون عشوائية: أسلاك مرقّمة وفيرولات معزولة ومخطط `As-Built` واختبار قبل التسليم وضمان تجميع سنة
- مقايسات واضحة بفئتين بمكونات أصلية 100%: ممتاز (`Schneider · ABB · Siemens · Omron`) واقتصادي صناعي (`LS · CHINT · Delta · Lovato · Tense · Mean Well · Elsewedy`)

اطلب مقايسة لمشروعك الآن:
https://shh-electrical.vercel.app/ar/quote/
واتساب مباشر:
https://wa.me/201155804733?text=%D8%A3%D8%B1%D9%8A%D8%AF%20%D9%85%D9%82%D8%A7%D9%8A%D8%B3%D8%A9%20%D9%84%D9%84%D9%88%D8%AD%D8%A7%D8%AA%20%D8%A3%D9%88%20%D9%85%D9%83%D8%A7%D9%88%D9%8A%20%D8%A7%D9%84%D8%A8%D8%AE%D8%A7%D8%B1

### English Caption
Meet **SH Electrical & Control Systems** — your Greater Cairo B2B panel-building & industrial steam workshop (`Gesr El Suez`, serving `El Obour`, `10th of Ramadan`, `6th of October`, `El Salam`, and `Ismailia Desert Road`).

From `MDB/SDB` distribution, `ATS`, `DOL / Star-Delta / Soft Starter / VFD` motor & pump control, `PLC/HMI`, `BMS`, fire alarm/firefighting, and `PFC` capacitor banks to `2–36+ kW` industrial steam irons & boilers (`IP54`), every panel is delivered with numbered wiring, insulated ferrules, a printed `As-Built` schematic, pre-delivery testing, and a 1-year assembly warranty — with transparent Economic & Premium dual-tier quotes.

Request a quote: https://shh-electrical.vercel.app/en/quote/
WhatsApp: +20 115 580 4733

### Hashtags
`#SH_Electrical` `#لوحات_كهرباء` `#لوحات_تحكم` `#ATS` `#VFD` `#PLC` `#BMS` `#مكاوي_بخار` `#غلايات_بخار` `#مصانع_مصر` `#القاهرة_الكبرى` `#جسر_السويس` `#العبور` `#العاشر_من_رمضان` `#6_اكتوبر`
"""


def base_css(width: int, height: int) -> str:
    return f"""
@font-face {{
  font-family: 'SHSans';
  src: url('{(FONTS / "NotoSans-Regular.ttf").as_uri()}') format('truetype');
  font-weight: 400;
  font-style: normal;
}}
@font-face {{
  font-family: 'SHSans';
  src: url('{(FONTS / "NotoSans-Bold.ttf").as_uri()}') format('truetype');
  font-weight: 700;
  font-style: normal;
}}
@font-face {{
  font-family: 'SHArabic';
  src: url('{(FONTS / "NotoSansArabic-Regular.ttf").as_uri()}') format('truetype');
  font-weight: 400;
  font-style: normal;
}}
@font-face {{
  font-family: 'SHArabic';
  src: url('{(FONTS / "NotoSansArabic-Bold.ttf").as_uri()}') format('truetype');
  font-weight: 700;
  font-style: normal;
}}
* {{ box-sizing: border-box; margin: 0; padding: 0; }}
html, body {{
  width: {width}px;
  height: {height}px;
  overflow: hidden;
  background: transparent !important;
  font-family: 'SHArabic', 'SHSans', sans-serif;
  -webkit-font-smoothing: antialiased;
  color: #FFFFFF;
  position: relative;
}}
.ltr {{ font-family: 'SHSans', sans-serif; direction: ltr; unicode-bidi: isolate; }}
.rtl {{ font-family: 'SHArabic', 'SHSans', sans-serif; direction: rtl; }}
.badge {{
  display: inline-flex;
  align-items: center;
  justify-content: center;
  position: relative;
  background: #132B4A;
  border: 3px solid #F26522;
  border-radius: 10px;
  color: #F26522;
  font-family: 'SHSans', sans-serif;
  font-weight: 700;
}}
.badge::after {{
  content: '';
  position: absolute;
  left: 16%;
  right: 16%;
  bottom: 14%;
  height: 4px;
  background: #F26522;
}}
.tag-pill {{
  display: inline-flex;
  align-items: center;
  background: rgba(15, 35, 60, 0.94);
  border: 2px solid #F26522;
  color: #F26522;
  font-family: 'SHSans', sans-serif;
  font-weight: 700;
  font-size: 21px;
  letter-spacing: 1.7px;
  padding: 9px 20px;
  border-radius: 6px;
}}
.spec-card {{
  background: rgba(15, 35, 60, 0.92);
  border: 2px solid rgba(255, 255, 255, 0.20);
  border-right: 7px solid #F26522;
  border-radius: 10px;
  padding: 20px 24px;
  box-shadow: 0 14px 36px rgba(0, 0, 0, 0.35);
}}
.spec-title {{
  font-size: 29px;
  font-weight: 700;
  line-height: 1.38;
  color: #FFFFFF;
}}
.brand-card {{
  background: #FFFFFF;
  border-radius: 8px;
  height: 76px;
  padding: 10px 14px;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 2px solid rgba(15, 35, 60, 0.14);
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.26);
}}
.brand-card img {{
  max-width: 100%;
  max-height: 46px;
  width: auto;
  height: auto;
  object-fit: contain;
}}
"""


def wrap_html(width: int, height: int, body: str) -> str:
    return f"""<!DOCTYPE html>
<html lang="ar">
<head><meta charset="utf-8"/><style>{base_css(width, height)}</style></head>
<body>{body}</body>
</html>
"""


def render_png(html: str, out_png: Path, work_dir: Path, idx: int, w: int, h: int) -> str:
    html_file = work_dir / f"html_{idx:03d}.html"
    html_file.write_text(html, encoding="utf-8")
    ud = work_dir / f"ud_{idx:03d}"
    env = dict(
        os.environ,
        HOME=str(work_dir),
        XDG_CONFIG_HOME=str(work_dir),
        XDG_CACHE_HOME=str(work_dir),
    )
    cmd = [
        str(CHROME),
        "--headless=new",
        "--disable-gpu",
        "--no-sandbox",
        "--disable-crash-reporter",
        "--hide-scrollbars",
        "--force-device-scale-factor=1",
        "--default-background-color=00000000",
        f"--user-data-dir={ud}",
        f"--window-size={w},{h}",
        f"--screenshot={out_png}",
        html_file.as_uri(),
    ]
    subprocess.run(cmd, env=env, check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    return str(out_png)


def make_header(w: int, h: int) -> str:
    is_land = w > h
    top = 64 if is_land else 135
    side = 72 if is_land else 64
    body = f"""
    <div style="position:absolute;top:{top}px;left:{side}px;right:{side}px;display:flex;align-items:center;justify-content:space-between;background:rgba(15,35,60,0.90);border:1.5px solid rgba(255,255,255,0.18);border-radius:12px;padding:14px 24px;box-shadow:0 12px 30px rgba(0,0,0,0.32);">
      <div style="display:flex;align-items:center;gap:16px;">
        <div class="badge" style="width:62px;height:62px;font-size:25px;flex-shrink:0;">SH</div>
        <div class="ltr">
          <div style="font-size:22px;font-weight:700;color:#FFFFFF;line-height:1.15;">SH ELECTRICAL &amp; CONTROL SYSTEMS</div>
          <div style="font-size:14px;font-weight:700;letter-spacing:1.3px;color:#F26522;margin-top:4px;">WHO WE ARE · GREATER CAIRO</div>
        </div>
      </div>
      <div class="rtl" style="text-align:left;display:flex;align-items:center;gap:28px;">
        <div>
          <div class="ltr" style="font-size:21px;font-weight:700;color:#FFFFFF;">+20 115 580 4733</div>
          <div style="font-size:15px;color:#CBD5E1;margin-top:2px;">جسر السويس · القاهرة الكبرى</div>
        </div>
      </div>
    </div>
    """
    return wrap_html(w, h, body)


def make_portrait_overlays(sc: dict) -> tuple[str, str | None]:
    w, h = 1080, 1920
    if sc.get("isCta"):
        p_html = wrap_html(
            w,
            h,
            """
            <div style="position:absolute;top:220px;left:64px;right:64px;display:flex;flex-direction:column;align-items:center;text-align:center;">
              <div class="badge" style="width:168px;height:168px;font-size:70px;border-width:5px;border-radius:20px;">SH</div>
              <div class="rtl" style="font-size:40px;font-weight:700;color:#FFFFFF;margin-top:24px;">SH للأنظمة الكهربائية والتحكم</div>
              <div class="ltr" style="font-size:21px;font-weight:700;letter-spacing:2px;color:#F26522;margin-top:8px;">SH ELECTRICAL &amp; CONTROL SYSTEMS</div>
              <div style="width:220px;height:4px;background:#F26522;margin:26px 0;"></div>
              <div class="rtl" style="font-size:56px;font-weight:700;line-height:1.25;color:#FFFFFF;">ابعت تفاصيل مشروعك اليوم</div>
              <div class="rtl" style="font-size:29px;color:#CBD5E1;line-height:1.5;margin-top:16px;max-width:860px;">مقايسة بفئتين (اقتصادي / ممتاز) للوحات الكهرباء والتحكم ومكاوي البخار</div>
            </div>
            """,
        )
        s_html = wrap_html(
            w,
            h,
            """
            <div style="position:absolute;bottom:316px;left:64px;right:64px;display:flex;flex-direction:column;align-items:center;gap:20px;">
              <div class="rtl" style="background:#F26522;color:#FFFFFF;font-size:40px;font-weight:700;padding:22px 60px;border-radius:10px;box-shadow:0 16px 40px rgba(242,101,34,0.45);width:100%;text-align:center;">
                اطلب مقايسة الآن
              </div>
              <div style="background:rgba(19,43,74,0.95);border:2px solid rgba(255,255,255,0.22);border-radius:10px;padding:22px 30px;width:100%;text-align:center;">
                <div class="rtl" style="font-size:23px;color:#CBD5E1;">واتساب وهاتف المبيعات الهندسية</div>
                <div class="ltr" style="font-size:48px;font-weight:700;color:#F26522;margin-top:6px;">+20 115 580 4733</div>
                <div class="ltr" style="font-size:25px;font-weight:700;color:#FFFFFF;margin-top:8px;">shh-electrical.vercel.app/ar/quote/</div>
              </div>
              <div class="rtl" style="font-size:23px;color:#CBD5E1;text-align:center;line-height:1.45;">
                جسر السويس · العبور · العاشر من رمضان · 6 أكتوبر · السلام
              </div>
            </div>
            """,
        )
        return p_html, s_html

    sub_html = (
        f'<div style="font-size:28px;font-weight:400;color:#E2E8F0;line-height:1.48;margin-top:20px;background:rgba(15,35,60,0.86);padding:18px 24px;border-radius:10px;border-right:5px solid #F26522;">{sc["sub"]}</div>'
        if sc.get("sub")
        else ""
    )
    p_html = wrap_html(
        w,
        h,
        f"""
        <div style="position:absolute;top:268px;left:64px;right:64px;" class="rtl">
          <div class="tag-pill ltr">{sc["tag"]}</div>
          <div style="font-size:58px;font-weight:700;line-height:1.22;margin-top:20px;text-shadow:0 6px 24px rgba(0,0,0,0.7);">
            <div>{sc["headline1"]}</div>
            <div style="color:#F26522;margin-top:6px;">{sc["headline2"]}</div>
          </div>
          {sub_html}
        </div>
        """,
    )

    if sc.get("dualTier"):
        t1_cards = "\n".join(f'<div class="brand-card"><img src="{asset_uri(b)}"/></div>' for b in TIER1_BRANDS)
        t2_cards = "\n".join(f'<div class="brand-card"><img src="{asset_uri(b)}"/></div>' for b in TIER2_BRANDS)
        s_html = wrap_html(
            w,
            h,
            f"""
            <div style="position:absolute;bottom:316px;left:64px;right:104px;display:flex;flex-direction:column;gap:18px;">
              <div style="background:rgba(15,35,60,0.92);border:2px solid rgba(242,101,34,0.7);border-radius:10px;padding:18px;">
                <div class="rtl" style="font-size:24px;font-weight:700;color:#F26522;margin-bottom:12px;">الفئة الأولى — ممتاز <span class="ltr">(Heavy Duty)</span></div>
                <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:10px;">{t1_cards}</div>
              </div>
              <div style="background:rgba(15,35,60,0.92);border:2px solid rgba(255,255,255,0.22);border-radius:10px;padding:18px;">
                <div class="rtl" style="font-size:24px;font-weight:700;color:#FFFFFF;margin-bottom:12px;">الفئة الثانية — اقتصادي صناعي <span class="ltr">(Cost-Effective)</span></div>
                <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:10px;">{t2_cards}</div>
              </div>
            </div>
            """,
        )
        return p_html, s_html

    cards = "\n".join(
        f'<div class="spec-card rtl"><div class="spec-title">{item}</div></div>'
        for item in sc.get("specs", [])
    )
    s_html = wrap_html(
        w,
        h,
        f"""
        <div style="position:absolute;bottom:316px;left:64px;right:104px;display:flex;flex-direction:column;gap:14px;">
          {cards}
        </div>
        """,
    )
    return p_html, s_html


def make_landscape_overlays(sc: dict) -> tuple[str, str | None]:
    w, h = 1920, 1080
    if sc.get("isCta"):
        p_html = wrap_html(
            w,
            h,
            """
            <div style="position:absolute;top:170px;right:84px;width:860px;display:flex;flex-direction:column;align-items:flex-start;" class="rtl">
              <div style="display:flex;align-items:center;gap:22px;">
                <div class="badge" style="width:128px;height:128px;font-size:52px;border-width:4px;border-radius:16px;flex-shrink:0;">SH</div>
                <div>
                  <div style="font-size:40px;font-weight:700;color:#FFFFFF;">SH للأنظمة الكهربائية والتحكم</div>
                  <div class="ltr" style="font-size:20px;font-weight:700;letter-spacing:1.8px;color:#F26522;margin-top:6px;">SH ELECTRICAL &amp; CONTROL SYSTEMS</div>
                </div>
              </div>
              <div style="width:260px;height:4px;background:#F26522;margin:34px 0;"></div>
              <div style="font-size:66px;font-weight:700;line-height:1.2;color:#FFFFFF;">ابعت تفاصيل مشروعك اليوم</div>
              <div style="font-size:31px;color:#E2E8F0;line-height:1.55;margin-top:20px;">
                نخدم القاهرة الكبرى والمناطق الصناعية: جسر السويس · العبور · العاشر من رمضان · 6 أكتوبر · السلام · طريق الإسماعيلية
              </div>
            </div>
            """,
        )
        s_html = wrap_html(
            w,
            h,
            """
            <div style="position:absolute;top:210px;left:84px;width:780px;display:flex;flex-direction:column;gap:24px;">
              <div class="rtl" style="background:#F26522;color:#FFFFFF;font-size:42px;font-weight:700;padding:28px 48px;border-radius:12px;box-shadow:0 18px 44px rgba(242,101,34,0.45);text-align:center;">
                اطلب مقايسة الآن (فئتين)
              </div>
              <div style="background:rgba(15,35,60,0.95);border:2px solid rgba(255,255,255,0.22);border-radius:12px;padding:32px 36px;text-align:center;">
                <div class="rtl" style="font-size:26px;color:#CBD5E1;">واتساب وهاتف المبيعات الهندسية</div>
                <div class="ltr" style="font-size:56px;font-weight:700;color:#F26522;margin-top:10px;">+20 115 580 4733</div>
                <div class="ltr" style="font-size:28px;font-weight:700;color:#FFFFFF;margin-top:14px;">shh-electrical.vercel.app/ar/quote/</div>
              </div>
              <div class="rtl" style="background:rgba(15,35,60,0.88);border:1.5px solid rgba(255,255,255,0.16);border-radius:10px;padding:18px 24px;font-size:24px;color:#CBD5E1;text-align:center;">
                أسلاك مرقّمة · مخطط <span class="ltr">As-Built</span> · اختبار ورشة · ضمان تجميع سنة
              </div>
            </div>
            """,
        )
        return p_html, s_html

    sub_html = (
        f'<div style="font-size:29px;font-weight:400;color:#E2E8F0;line-height:1.5;margin-top:20px;background:rgba(15,35,60,0.88);padding:18px 24px;border-radius:10px;border-right:5px solid #F26522;">{sc["sub"]}</div>'
        if sc.get("sub")
        else ""
    )
    p_html = wrap_html(
        w,
        h,
        f"""
        <div style="position:absolute;top:186px;right:76px;width:980px;" class="rtl">
          <div class="tag-pill ltr">{sc["tag"]}</div>
          <div style="font-size:62px;font-weight:700;line-height:1.2;margin-top:18px;text-shadow:0 6px 24px rgba(0,0,0,0.75);">
            <div>{sc["headline1"]}</div>
            <div style="color:#F26522;margin-top:6px;">{sc["headline2"]}</div>
          </div>
          {sub_html}
        </div>
        """,
    )

    if sc.get("dualTier"):
        t1_cards = "\n".join(f'<div class="brand-card"><img src="{asset_uri(b)}"/></div>' for b in TIER1_BRANDS)
        t2_cards = "\n".join(f'<div class="brand-card"><img src="{asset_uri(b)}"/></div>' for b in TIER2_BRANDS)
        s_html = wrap_html(
            w,
            h,
            f"""
            <div style="position:absolute;bottom:86px;left:210px;right:76px;display:grid;grid-template-columns:1fr 1.55fr;gap:18px;">
              <div style="background:rgba(15,35,60,0.92);border:2px solid rgba(242,101,34,0.7);border-radius:10px;padding:18px;">
                <div class="rtl" style="font-size:24px;font-weight:700;color:#F26522;margin-bottom:12px;">الفئة الأولى — ممتاز <span class="ltr">(Heavy Duty)</span></div>
                <div style="display:grid;grid-template-columns:repeat(2,1fr);gap:10px;">{t1_cards}</div>
              </div>
              <div style="background:rgba(15,35,60,0.92);border:2px solid rgba(255,255,255,0.22);border-radius:10px;padding:18px;">
                <div class="rtl" style="font-size:24px;font-weight:700;color:#FFFFFF;margin-bottom:12px;">الفئة الثانية — اقتصادي صناعي <span class="ltr">(Cost-Effective)</span></div>
                <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:10px;">{t2_cards}</div>
              </div>
            </div>
            """,
        )
        return p_html, s_html

    cards = "\n".join(
        f'<div class="spec-card rtl"><div class="spec-title">{item}</div></div>'
        for item in sc.get("specs", [])
    )
    s_html = wrap_html(
        w,
        h,
        f"""
        <div style="position:absolute;bottom:88px;right:76px;width:980px;display:flex;flex-direction:column;gap:14px;">
          {cards}
        </div>
        """,
    )
    return p_html, s_html


def prepare_stage(work_dir: Path) -> None:
    timings_path = work_dir / "timings.json"
    if not timings_path.exists():
        raise RuntimeError(f"Missing {timings_path}; run --tts-only first")
    timings_data = json.loads(timings_path.read_text(encoding="utf-8"))
    timings = timings_data["scenes"]

    overlay_dir = work_dir / "overlays"
    overlay_dir.mkdir(parents=True, exist_ok=True)
    layer_idx = 0
    jobs = []

    variants = [
        ("vertical", 1080, 1920, "intro-explainer-vertical-1080x1920.mp4", make_portrait_overlays),
        ("landscape", 1920, 1080, "intro-explainer-landscape-1920x1080.mp4", make_landscape_overlays),
    ]

    for tag, w, h, out_name, builder in variants:
        header_png = render_png(
            make_header(w, h),
            overlay_dir / f"{tag}_header.png",
            work_dir,
            layer_idx,
            w,
            h,
        )
        layer_idx += 1

        manifest_scenes = []
        for sc, t_info in zip(SCENES, timings):
            p_html, s_html = builder(sc)
            p_png = render_png(
                p_html,
                overlay_dir / f"{tag}_s{t_info['index']:02d}_p.png",
                work_dir,
                layer_idx,
                w,
                h,
            )
            layer_idx += 1
            s_png = None
            if s_html:
                s_png = render_png(
                    s_html,
                    overlay_dir / f"{tag}_s{t_info['index']:02d}_s.png",
                    work_dir,
                    layer_idx,
                    w,
                    h,
                )
                layer_idx += 1

            entry = {
                "duration": t_info["duration"],
                "photo": str(ROOT / sc["photo"]),
                "motion": sc["motion"],
                "photoDim": sc["photoDim"],
                "isCta": sc["isCta"],
                "voiceoverWav": t_info["wav"],
                "voiceoverDelay": t_info["voiceoverDelay"],
                "primaryOverlay": p_png,
            }
            if s_png:
                entry["secondaryOverlay"] = s_png
            manifest_scenes.append(entry)

        manifest = {
            "width": w,
            "height": h,
            "fps": FPS,
            "musicSeed": 0,
            "headerOverlay": header_png,
            "scenes": manifest_scenes,
        }
        m_path = work_dir / f"manifest_{tag}.json"
        m_path.write_text(json.dumps(manifest), encoding="utf-8")
        jobs.append({"manifest": str(m_path), "output": str(OUT / out_name)})

    (work_dir / "jobs.json").write_text(json.dumps(jobs, indent=2), encoding="utf-8")
    print(f"Prepared {len(jobs)} explainer manifests in {work_dir}")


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


def encode_stage(work_dir: Path) -> None:
    OUT.mkdir(parents=True, exist_ok=True)
    ensure_compositor()
    jobs = json.loads((work_dir / "jobs.json").read_text(encoding="utf-8"))
    for job in jobs:
        subprocess.run(
            [str(COMPOSITOR_BIN), "render", job["manifest"], job["output"]],
            check=True,
        )


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--tts-only", type=Path, help="Synthesize Edge TTS clips, SRT, and script doc")
    parser.add_argument("--prepare-only", type=Path, help="Render Chrome PNG overlays & manifests")
    parser.add_argument("--encode-only", type=Path, help="Encode vertical & landscape explainer MP4s")
    args = parser.parse_args()

    if args.tts_only:
        run_tts_stage(args.tts_only)
        return
    if args.prepare_only:
        prepare_stage(args.prepare_only)
        return
    if args.encode_only:
        encode_stage(args.encode_only)
        return

    with tempfile.TemporaryDirectory(dir="/tmp") as tmp:
        wdir = Path(tmp)
        run_tts_stage(wdir)
        prepare_stage(wdir)
        encode_stage(wdir)


if __name__ == "__main__":
    main()
