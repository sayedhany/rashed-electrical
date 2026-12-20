"""IEC 60617 CAD-style As-Built schematics, GA layouts, terminal schedules & legend."""

from __future__ import annotations

import html

# Engineering CAD palette (consistent with SH brand + IEC wire coding)
NAVY = "#0F233C"
NAVY_SOFT = "#1E3A5F"
ORANGE = "#F26522"
BLUE = "#1D4ED8"
GREEN = "#15803D"
RED = "#DC2626"
AMBER = "#B45309"
L1_COL = "#92400E"   # Brown L1
L2_COL = "#1E293B"   # Black L2
L3_COL = "#64748B"   # Grey L3
N_COL = "#2563EB"    # Blue Neutral
PE_COL = "#16A34A"   # Green/Yellow PE
CTRL_COL = "#DC2626" # Red 220VAC control
DC_POS = "#1D4ED8"   # Dark blue +24VDC
DC_NEG = "#0284C7"   # Light blue 0V
SLATE = "#F4F6F9"
LINE = "#CBD5E1"
MUTED = "#475569"
GRID_COL = "#F1F5F9"


def _e(s: str) -> str:
    return html.escape(str(s), quote=True)


def _txt(
    x: float,
    y: float,
    text: str,
    size: float = 8.0,
    color: str = NAVY,
    anchor: str = "middle",
    bold: bool = False,
    mono: bool = False,
    rtl: bool = False,
) -> str:
    fw = "700" if bold else "400"
    ff = "'SHLatin', monospace" if mono else "'SHArabic', 'SHLatin', sans-serif"
    d = ' direction="rtl" unicode-bidi="plaintext"' if rtl else ' direction="ltr"'
    return (
        f'<text x="{x}" y="{y}" text-anchor="{anchor}" font-size="{size}" '
        f'font-weight="{fw}" fill="{color}" font-family="{ff}"{d}>{_e(text)}</text>'
    )


def _fo_rtl(
    x: float,
    y: float,
    w: float,
    h: float,
    html_body: str,
    align: str = "center",
    valign: str = "center",
) -> str:
    jc = {"top": "flex-start", "center": "center", "bottom": "flex-end"}.get(valign, "center")
    ta = {"right": "right", "center": "center", "left": "left"}.get(align, "center")
    return (
        f'<foreignObject x="{x}" y="{y}" width="{w}" height="{h}">'
        f'<div xmlns="http://www.w3.org/1999/xhtml" dir="rtl" '
        f'style="width:100%;height:100%;display:flex;flex-direction:column;'
        f'justify-content:{jc};text-align:{ta};font-family:\'SHArabic\',\'SHLatin\',sans-serif;'
        f'line-height:1.22;overflow:hidden;">{html_body}</div></foreignObject>'
    )


def _wire(
    x1: float,
    y1: float,
    x2: float,
    y2: float,
    color: str = NAVY,
    w: float = 1.4,
    dash: str = "",
) -> str:
    da = f' stroke-dasharray="{dash}"' if dash else ""
    return f'<line x1="{x1}" y1="{y1}" x2="{x2}" y2="{y2}" stroke="{color}" stroke-width="{w}"{da}/>'


def _dot(x: float, y: float, color: str = NAVY, r: float = 2.2) -> str:
    return f'<circle cx="{x}" cy="{y}" r="{r}" fill="{color}"/>'


def _wire_tag(x: float, y: float, code: str, color: str = NAVY) -> str:
    bw = max(18, len(code) * 5.2 + 6)
    return (
        f'<rect x="{x - bw / 2}" y="{y - 5.5}" width="{bw}" height="10.5" rx="2" '
        f'fill="#FFFFFF" stroke="{color}" stroke-width="0.7"/>'
        + _txt(x, y + 2.2, code, size=6.7, color=color, bold=True, mono=True)
    )


def _cad_header_band(x: float, y: float, w: float, title_ar: str, sub_en: str, bg: str = NAVY) -> str:
    return (
        f'<rect x="{x}" y="{y}" width="{w}" height="18" rx="2" fill="{bg}"/>'
        + _txt(x + 6, y + 12, sub_en, size=7.8, color="#CBD5E1", anchor="start", bold=True, mono=True)
        + _txt(x + w - 6, y + 12, title_ar, size=8.4, color="#FFFFFF", anchor="start", bold=True, rtl=True)
    )


def _bus_rails_3ph(
    x1: float,
    x2: float,
    y_top: float = 34,
    include_n: bool = True,
    include_pe: bool = True,
    gap: float = 10,
) -> tuple[str, dict[str, float]]:
    rails: list[tuple[str, str, str]] = [
        ("L1", L1_COL, ""),
        ("L2", L2_COL, ""),
        ("L3", L3_COL, ""),
    ]
    if include_n:
        rails.append(("N", N_COL, ""))
    if include_pe:
        rails.append(("PE", PE_COL, "4,2"))
    out = ""
    ymap: dict[str, float] = {}
    for idx, (name, col, dash) in enumerate(rails):
        ry = y_top + idx * gap
        ymap[name] = ry
        out += _wire(x1 + 18, ry, x2, ry, col, 1.5, dash=dash)
        out += _txt(x1 + 14, ry + 2.5, name, size=7.4, color=col, anchor="end", bold=True, mono=True)
    return out, ymap


def _bus_rails_1ph(x1: float, x2: float, y_top: float = 38, gap: float = 12) -> tuple[str, dict[str, float]]:
    rails = [("L", L1_COL, ""), ("N", N_COL, ""), ("PE", PE_COL, "4,2")]
    out = ""
    ymap: dict[str, float] = {}
    for idx, (name, col, dash) in enumerate(rails):
        ry = y_top + idx * gap
        ymap[name] = ry
        out += _wire(x1 + 16, ry, x2, ry, col, 1.5, dash=dash)
        out += _txt(x1 + 12, ry + 2.5, name, size=7.4, color=col, anchor="end", bold=True, mono=True)
    return out, ymap


def _iec_breaker_poles(
    xs: list[float],
    y_top: float,
    y_bot: float,
    tag: str,
    rating: str = "",
    cols: list[str] | None = None,
    pin_top: list[str] | None = None,
    pin_bot: list[str] | None = None,
) -> str:
    """IEC 60617 circuit breaker across N vertical poles."""
    out = ""
    ymid = (y_top + y_bot) / 2
    pole_cols = cols or [NAVY] * len(xs)
    p_top = pin_top or [str(1 + 2 * i) for i in range(len(xs))]
    p_bot = pin_bot or [str(2 + 2 * i) for i in range(len(xs))]
    for i, x in enumerate(xs):
        c = pole_cols[i]
        # top lead to stationary contact (with breaker cross X)
        out += _wire(x, y_top, x, ymid - 9, c, 1.4)
        out += _wire(x - 2.5, ymid - 11.5, x + 2.5, ymid - 6.5, c, 1.3)
        out += _wire(x - 2.5, ymid - 6.5, x + 2.5, ymid - 11.5, c, 1.3)
        # angled open blade
        out += _wire(x, ymid + 8, x - 6.5, ymid - 8, c, 1.6)
        # bottom lead
        out += _wire(x, ymid + 8, x, y_bot, c, 1.4)
        out += _txt(x + 4, y_top + 6, p_top[i], size=6.2, color=MUTED, anchor="start", mono=True)
        out += _txt(x + 4, y_bot - 2, p_bot[i], size=6.2, color=MUTED, anchor="start", mono=True)
    if len(xs) > 1:
        out += _wire(xs[0] - 3, ymid - 1, xs[-1] - 3, ymid - 1, MUTED, 0.9, dash="2,2")
    out += _txt(xs[0] - 8, ymid + 2, tag, size=7.6, color=NAVY, anchor="end", bold=True, mono=True)
    if rating:
        out += _txt(xs[0] - 8, ymid + 11, rating, size=6.5, color=ORANGE, anchor="end", bold=True, mono=True)
    return out


def _iec_contactor_poles(
    xs: list[float],
    y_top: float,
    y_bot: float,
    tag: str,
    sub: str = "",
    cols: list[str] | None = None,
    label_right: bool = False,
) -> str:
    """IEC 60617 contactor main NO poles (1-2, 3-4, 5-6...)."""
    out = ""
    ymid = (y_top + y_bot) / 2
    pole_cols = cols or [NAVY] * len(xs)
    for i, x in enumerate(xs):
        c = pole_cols[i]
        out += _wire(x, y_top, x, ymid - 8, c, 1.4)
        out += _wire(x, ymid + 8, x - 6, ymid - 7, c, 1.6)
        out += _wire(x, ymid + 8, x, y_bot, c, 1.4)
        out += _txt(x + 4, y_top + 6, str(1 + 2 * i), size=6.2, color=MUTED, anchor="start", mono=True)
        out += _txt(x + 4, y_bot - 2, str(2 + 2 * i), size=6.2, color=MUTED, anchor="start", mono=True)
    if len(xs) > 1:
        out += _wire(xs[0] - 3, ymid, xs[-1] - 3, ymid, MUTED, 0.9, dash="2,2")
    lx = xs[-1] + 9 if label_right else xs[0] - 8
    lanc = "start" if label_right else "end"
    out += _txt(lx, ymid + 1, tag, size=7.6, color=NAVY, anchor=lanc, bold=True, mono=True)
    if sub:
        out += _txt(lx, ymid + 10, sub, size=6.3, color=ORANGE, anchor=lanc, bold=True, mono=True)
    return out


def _iec_overload_3p(xs: list[float], y_top: float, y_bot: float, tag: str, setting: str = "") -> str:
    """IEC thermal overload stepped bimetal heaters."""
    out = ""
    ymid = (y_top + y_bot) / 2
    for i, x in enumerate(xs):
        out += _wire(x, y_top, x, ymid - 7, NAVY, 1.4)
        # stepped thermal heater symbol
        out += (
            f'<polyline points="{x},{ymid - 7} {x},{ymid - 4} {x + 5},{ymid - 4} '
            f'{x + 5},{ymid + 4} {x},{ymid + 4} {x},{y_bot}" '
            f'fill="none" stroke="{RED}" stroke-width="1.4"/>'
        )
        out += _txt(x + 6, y_bot - 2, f"T{i + 1}", size=6.1, color=MUTED, anchor="start", mono=True)
    out += _wire(xs[0], ymid, xs[-1], ymid, RED, 0.8, dash="2,2")
    out += _txt(xs[0] - 8, ymid + 1, tag, size=7.5, color=RED, anchor="end", bold=True, mono=True)
    if setting:
        out += _txt(xs[0] - 8, ymid + 10, setting, size=6.2, color=MUTED, anchor="end", mono=True)
    return out


def _iec_terminal_row(
    xs: list[float],
    y: float,
    prefix: str = "X1",
    start_num: int = 1,
    labels: list[str] | None = None,
) -> str:
    pad_l = 11
    pad_r = 11
    out = f'<rect x="{xs[0] - pad_l}" y="{y - 6.5}" width="{xs[-1] - xs[0] + pad_l + pad_r}" height="13" rx="2" fill="#FFF7ED" stroke="{ORANGE}" stroke-width="1"/>'
    for i, x in enumerate(xs):
        lbl = labels[i] if labels else f"{prefix}:{start_num + i}"
        out += f'<circle cx="{x}" cy="{y}" r="3.2" fill="#FFFFFF" stroke="{NAVY}" stroke-width="1.3"/>'
        out += _txt(x, y + 14.5, lbl, size=5.7, color=NAVY, anchor="middle", bold=True, mono=True)
    return out


def _iec_motor(
    cx: float,
    cy: float,
    r: float = 19,
    tag: str = "M1",
    sub: str = "3~",
    lead_xs: list[float] | None = None,
    lead_labels: list[str] | None = None,
    pe_x: float | None = None,
) -> str:
    out = ""
    if lead_xs:
        lbls = lead_labels or ["U1", "V1", "W1"]
        for i, lx in enumerate(lead_xs):
            out += _wire(lx, cy - r - 12, lx, cy - r + 2, NAVY, 1.4)
            out += _txt(lx - 4, cy - r - 4, lbls[i], size=6.3, color=NAVY, anchor="end", bold=True, mono=True)
    if pe_x is not None:
        out += _wire(pe_x, cy - r - 12, pe_x, cy, PE_COL, 1.3, dash="3,2")
        out += _wire(pe_x, cy, cx + r, cy, PE_COL, 1.3, dash="3,2")
        out += _txt(cx + r + 4, cy - 3, "PE", size=6.3, color=PE_COL, anchor="start", bold=True, mono=True)
    out += f'<circle cx="{cx}" cy="{cy}" r="{r}" fill="#F8FAFC" stroke="{NAVY}" stroke-width="1.8"/>'
    out += _txt(cx, cy - 1, f"{tag} ({sub})", size=7.8 if len(sub) > 3 else 8.4, color=NAVY, bold=True, mono=True)
    out += _txt(cx, cy + 9.5, "380V 50Hz", size=5.8, color=MUTED, mono=True)
    return out


def _iec_heater_bank(xs: list[float], y_top: float, label: str, sub: str = "2-36 kW") -> str:
    out = ""
    for i, x in enumerate(xs):
        out += _wire(x, y_top, x, y_top + 14, RED, 1.4)
        out += f'<rect x="{x - 5}" y="{y_top + 14}" width="10" height="22" fill="#FEF2F2" stroke="{RED}" stroke-width="1.4"/>'
        out += _txt(x, y_top + 28, f"R{i + 1}", size=6.5, color=RED, bold=True, mono=True)
        out += _wire(x, y_top + 36, x, y_top + 44, NAVY, 1.3)
    if len(xs) > 1:
        out += _wire(xs[0], y_top + 44, xs[-1], y_top + 44, NAVY, 1.6)
        out += _fo_rtl(
            xs[0] - 24,
            y_top + 46,
            xs[-1] - xs[0] + 48,
            15,
            f'<div style="font-size:7px;font-weight:700;color:{NAVY};">{_e(label)} ({_e(sub)})</div>',
        )
    return out


def _iec_contact_v(
    x: float,
    y1: float,
    y2: float,
    tag: str,
    pins: tuple[str, str],
    nc: bool = False,
    color: str = CTRL_COL,
    label_side: str = "right",
) -> str:
    """Vertical IEC NO or NC auxiliary contact."""
    ym = (y1 + y2) / 2
    out = _wire(x, y1, x, ym - 6, color, 1.3)
    out += _wire(x, ym + 6, x, y2, color, 1.3)
    if nc:
        out += _wire(x - 6, ym - 6, x + 2, ym - 6, color, 1.3)
        out += _wire(x, ym + 6, x - 5, ym - 8, color, 1.5)
    else:
        out += _wire(x, ym + 6, x - 7, ym - 5, color, 1.5)
    dx = 5 if label_side == "right" else -6
    anc = "start" if label_side == "right" else "end"
    out += _txt(x + dx, ym - 5, pins[0], size=5.9, color=MUTED, anchor=anc, mono=True)
    out += _txt(x + dx, ym + 8, pins[1], size=5.9, color=MUTED, anchor=anc, mono=True)
    out += _txt(x + (15 if label_side == "right" else -16), ym + 1.5, tag, size=6.9, color=NAVY, anchor=anc, bold=True, mono=True)
    return out


def _iec_contact_h(
    x1: float,
    x2: float,
    y: float,
    tag: str,
    pins: tuple[str, str],
    nc: bool = False,
    color: str = CTRL_COL,
    sub: str = "",
) -> str:
    """Horizontal IEC NO or NC contact (ladder / series safety chain)."""
    xm = (x1 + x2) / 2
    out = _wire(x1, y, xm - 7, y, color, 1.35)
    out += _wire(xm + 7, y, x2, y, color, 1.35)
    if nc:
        out += _wire(xm + 7, y, xm + 7, y - 6, color, 1.3)
        out += _wire(xm - 7, y, xm + 9, y - 5, color, 1.5)
    else:
        out += _wire(xm - 7, y, xm + 6, y - 7, color, 1.5)
    out += _txt(xm - 9, y + 8, pins[0], size=5.8, color=MUTED, anchor="end", mono=True)
    out += _txt(xm + 9, y + 8, pins[1], size=5.8, color=MUTED, anchor="start", mono=True)
    out += _txt(xm, y - 10, tag, size=6.9, color=NAVY, bold=True, mono=True)
    if sub:
        out += _txt(xm, y + 15, sub, size=6.0, color=MUTED, rtl=True)
    return out


def _iec_pb_h(x1: float, x2: float, y: float, tag: str, pins: tuple[str, str], kind: str = "stop") -> str:
    """Horizontal pushbutton: stop (NC), start (NO), estop (mushroom NC)."""
    xm = (x1 + x2) / 2
    col = RED if kind in ("stop", "estop") else GREEN
    nc = kind in ("stop", "estop")
    out = _iec_contact_h(x1, x2, y, tag, pins, nc=nc, color=col)
    # actuator stem upward
    out += _wire(xm, y - 4, xm, y - 18, col, 1.0, dash="2,1")
    if kind == "estop":
        out += f'<path d="M {xm - 7} {y - 18} A 7 6 0 0 1 {xm + 7} {y - 18} Z" fill="{RED}" stroke="{RED}" stroke-width="1"/>'
    else:
        out += _wire(xm - 5, y - 18, xm + 5, y - 18, col, 2.0)
    return out


def _iec_coil(x: float, y: float, tag: str, sub: str = "", color: str = NAVY) -> str:
    w, h = 26, 15
    out = f'<rect x="{x - w/2}" y="{y - h/2}" width="{w}" height="{h}" fill="#EEF2FF" stroke="{color}" stroke-width="1.5"/>'
    out += _txt(x, y + 2.5, tag, size=7.2, color=color, bold=True, mono=True)
    out += _txt(x - 4, y - h / 2 - 2.5, "A1", size=5.8, color=MUTED, anchor="end", mono=True)
    out += _txt(x - 4, y + h / 2 + 6.5, "A2", size=5.8, color=MUTED, anchor="end", mono=True)
    if sub:
        out += _fo_rtl(
            x + 4,
            y + h / 2 + 3,
            34,
            13,
            f'<div style="font-size:6.2px;font-weight:700;color:{MUTED};">{_e(sub)}</div>',
            align="left",
            valign="top",
        )
    return out


def _iec_lamp(x: float, y: float, tag: str, color: str, label: str) -> str:
    r = 8.5
    out = f'<circle cx="{x}" cy="{y}" r="{r}" fill="#FFFFFF" stroke="{color}" stroke-width="1.6"/>'
    d = r * 0.68
    out += _wire(x - d, y - d, x + d, y + d, color, 1.3)
    out += _wire(x - d, y + d, x + d, y - d, color, 1.3)
    out += _txt(x + r + 4, y - 1, tag, size=6.6, color=NAVY, anchor="start", bold=True, mono=True)
    out += _fo_rtl(
        x + r + 4,
        y + 0.5,
        42,
        12,
        f'<div style="font-size:6.3px;font-weight:700;color:{color};">{_e(label)}</div>',
        align="left",
        valign="top",
    )
    return out


def _iec_fuse_v(x: float, y1: float, y2: float, tag: str, rating: str = "2A", color: str = CTRL_COL) -> str:
    ym = (y1 + y2) / 2
    out = _wire(x, y1, x, y2, color, 1.3)
    out += f'<rect x="{x - 4}" y="{ym - 8}" width="8" height="16" fill="#FFFFFF" stroke="{color}" stroke-width="1.4"/>'
    out += _txt(x + 7, ym - 1, tag, size=6.6, color=NAVY, anchor="start", bold=True, mono=True)
    out += _txt(x + 7, ym + 7, rating, size=5.8, color=MUTED, anchor="start", mono=True)
    return out


def _iec_ct(x: float, y: float, tag: str = "CT1") -> str:
    out = f'<ellipse cx="{x}" cy="{y}" rx="7" ry="4.5" fill="none" stroke="{BLUE}" stroke-width="1.4"/>'
    out += _wire(x + 7, y, x + 22, y, BLUE, 1.1, dash="3,2")
    out += _txt(x + 14, y + 8, "S1/S2", size=5.4, color=BLUE, bold=True, mono=True)
    out += _txt(x - 9, y + 2, tag, size=6.2, color=BLUE, anchor="end", bold=True, mono=True)
    return out


def _sec_sub_rtl(x: float, y: float, w: float, text: str, color: str = NAVY) -> str:
    return _fo_rtl(
        x,
        y,
        w,
        15,
        f'<div style="font-size:7.6px;font-weight:700;color:{color};">{_e(text)}</div>',
    )


def _iec_interlock_h(x1: float, x2: float, y: float, label: str = "M.INT") -> str:
    xm = (x1 + x2) / 2
    out = _wire(x1, y, x2, y, RED, 1.2, dash="3,2")
    out += f'<polygon points="{xm},{y - 5} {xm - 4.5},{y + 3} {xm + 4.5},{y + 3}" fill="#FEF2F2" stroke="{RED}" stroke-width="1.2"/>'
    out += _txt(xm, y + 11, label, size=5.8, color=RED, bold=True, mono=True)
    return out


def _iec_device_box(
    x: float,
    y: float,
    w: float,
    h: float,
    tag: str,
    title: str,
    sub: str = "",
    fill: str = "#FFF7ED",
    stroke: str = ORANGE,
) -> str:
    out = f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="3" fill="{fill}" stroke="{stroke}" stroke-width="1.5"/>'
    out += _txt(x + 5, y + 11, tag, size=7.2, color=stroke, anchor="start", bold=True, mono=True)
    out += _fo_rtl(
        x + 4,
        y + 13,
        w - 8,
        h - 15,
        f'<div style="font-size:8.2px;font-weight:700;color:{NAVY};">{_e(title)}</div>'
        + (f'<div style="font-size:6.8px;color:{MUTED};margin-top:1px;">{_e(sub)}</div>' if sub else ""),
    )
    return out


def _svg_wrap(inner: str, view_w: int = 760, view_h: int = 415) -> str:
    return (
        f'<svg viewBox="0 0 {view_w} {view_h}" width="100%" xmlns="http://www.w3.org/2000/svg" '
        f'class="asbuilt-svg" direction="ltr" style="direction:ltr;">'
        f'<rect x="0.5" y="0.5" width="{view_w - 1}" height="{view_h - 1}" fill="#FFFFFF" stroke="{NAVY}" stroke-width="1.2"/>'
        f'<line x1="0" y1="20" x2="{view_w}" y2="20" stroke="{LINE}" stroke-width="0.6"/>'
        f'{inner}</svg>'
    )


def _ga_panel_layout(
    backplate_rows: list[list[tuple[str, float, str]]],
    door_items: list[tuple[str, str]],
    enclosure_dim: str,
) -> str:
    """Compact 2-pane Panel GA: Backplate (DIN/Ducts/X1) + Front Door (HMI/Lamps/As-Built Pocket)."""
    inner = ""
    # Right side in SVG: Backplate (x=8..162)
    inner += f'<rect x="6" y="6" width="154" height="136" rx="2" fill="#F8FAFC" stroke="{NAVY}" stroke-width="1.3"/>'
    inner += _txt(83, 16, "Backplate · التجميع الداخلي", size=7.2, color=NAVY, bold=True, rtl=True)
    # Ducts & DIN rails
    y_cursor = 23
    row_h = 26
    for r_idx, row in enumerate(backplate_rows[:3]):
        # cable duct above row
        inner += f'<rect x="12" y="{y_cursor}" width="142" height="5" fill="#CBD5E1" stroke="#94A3B8" stroke-width="0.5"/>'
        ry = y_cursor + 7
        # DIN rail bar
        inner += f'<rect x="12" y="{ry + 7}" width="142" height="3" fill="#94A3B8"/>'
        x_cur = 15.0
        avail = 136.0
        total_w = sum(w for _, w, _ in row)
        scale = avail / max(total_w + max(0, len(row) - 1) * 3, 1.0)
        for lbl, w_rel, col in row:
            bw = w_rel * scale
            inner += (
                f'<rect x="{x_cur}" y="{ry}" width="{bw}" height="17" rx="1.5" '
                f'fill="#FFFFFF" stroke="{col}" stroke-width="1.1"/>'
            )
            inner += _txt(x_cur + bw / 2, ry + 11, lbl, size=6.0, color=NAVY, bold=True, mono=True)
            x_cur += bw + 3 * scale
        y_cursor += row_h

    # Bottom terminal rail X1 + PE bar
    inner += f'<rect x="12" y="106" width="142" height="5" fill="#CBD5E1" stroke="#94A3B8" stroke-width="0.5"/>'
    inner += f'<rect x="16" y="115" width="94" height="13" rx="1.5" fill="#FFF7ED" stroke="{ORANGE}" stroke-width="1"/>'
    inner += _txt(63, 124, "X1/X2 Terminals", size=6.2, color=NAVY, bold=True, mono=True)
    inner += f'<rect x="115" y="115" width="38" height="13" rx="1.5" fill="#F0FDF4" stroke="{PE_COL}" stroke-width="1"/>'
    inner += _txt(134, 124, "PE/N Bar", size=5.9, color=PE_COL, bold=True, mono=True)
    inner += _txt(83, 138, enclosure_dim, size=6.2, color=MUTED, bold=True, mono=True)

    # Left/Right side: Front Door (x=168..274)
    inner += f'<rect x="168" y="6" width="106" height="136" rx="2" fill="#EEF2F6" stroke="{NAVY}" stroke-width="1.3"/>'
    inner += _txt(221, 16, "Door · واجهة الباب", size=7.2, color=NAVY, bold=True, rtl=True)
    # Door items grid (2 cols)
    for idx, (d_lbl, d_col) in enumerate(door_items[:6]):
        col_i = idx % 2
        row_i = idx // 2
        dx = 174 + col_i * 49
        dy = 23 + row_i * 22
        inner += f'<rect x="{dx}" y="{dy}" width="45" height="18" rx="2" fill="#FFFFFF" stroke="{d_col}" stroke-width="1.1"/>'
        inner += _txt(dx + 22.5, dy + 11.5, d_lbl, size=5.8, color=NAVY, bold=True, mono=True)
    # Mandatory As-Built Pocket on inside of door
    inner += f'<rect x="176" y="96" width="90" height="34" rx="2" fill="#FFF7ED" stroke="{ORANGE}" stroke-width="1.1" stroke-dasharray="3,2"/>'
    inner += _txt(221, 111, "As-Built Pocket", size=6.5, color=ORANGE, bold=True, mono=True)
    inner += _txt(221, 122, "جيب مخطط الباب", size=6.5, color=NAVY, bold=True, rtl=True)

    return (
        f'<svg viewBox="0 0 280 146" width="100%" xmlns="http://www.w3.org/2000/svg" '
        f'class="ga-svg" direction="ltr" style="direction:ltr;">{inner}</svg>'
    )


# ---------------------------------------------------------------------------
# Page 6: IEC 60617 Legend & Reading Guide SVG
# ---------------------------------------------------------------------------

def render_iec_legend_svg() -> str:
    """Visual legend of all IEC 60617 symbols and wire conventions used in SH As-Built sheets."""
    inner = _cad_header_band(
        6,
        5,
        748,
        "مفتاح رموز IEC 60617 القياسية المستخدمة في مخططات As-Built",
        "IEC 60617 ELECTRICAL SYMBOLS LEGEND",
        NAVY,
    )

    cells: list[tuple[str, str, callable]] = []

    def sym_mcb(x: float, y: float) -> str:
        return _iec_breaker_poles([x - 10, x, x + 10], y - 16, y + 18, "Q1", "MCCB")

    def sym_km(x: float, y: float) -> str:
        return _iec_contactor_poles([x - 10, x, x + 10], y - 16, y + 18, "KM1", "AC-3")

    def sym_ol(x: float, y: float) -> str:
        return _iec_overload_3p([x - 10, x, x + 10], y - 15, y + 17, "F1", "OL")

    def sym_no(x: float, y: float) -> str:
        return _iec_contact_v(x, y - 16, y + 16, "KM1", ("13", "14"), nc=False)

    def sym_nc(x: float, y: float) -> str:
        return _iec_contact_v(x, y - 16, y + 16, "KM2", ("21", "22"), nc=True)

    def sym_estop(x: float, y: float) -> str:
        return _iec_pb_h(x - 22, x + 22, y + 6, "S0", ("11", "12"), kind="estop")

    def sym_start(x: float, y: float) -> str:
        return _iec_pb_h(x - 22, x + 22, y + 6, "S2", ("3", "4"), kind="start")

    def sym_coil(x: float, y: float) -> str:
        return _wire(x, y - 17, x, y - 8, NAVY, 1.3) + _iec_coil(x, y, "KM1") + _wire(x, y + 8, x, y + 17, NAVY, 1.3)

    def sym_lamp(x: float, y: float) -> str:
        return _iec_lamp(x - 10, y, "H1", GREEN, "RUN")

    def sym_fuse(x: float, y: float) -> str:
        return _iec_fuse_v(x - 8, y - 16, y + 16, "FU1", "2A")

    def sym_ct(x: float, y: float) -> str:
        return _wire(x - 8, y - 16, x - 8, y + 16, L1_COL, 1.8) + _iec_ct(x - 8, y, "CT1")

    def sym_int(x: float, y: float) -> str:
        return _iec_interlock_h(x - 26, x + 26, y - 2, "M.INT")

    def sym_motor(x: float, y: float) -> str:
        return _iec_motor(x, y + 3, r=15, tag="M1", sub="3~")

    def sym_heater(x: float, y: float) -> str:
        return (
            f'<rect x="{x - 5}" y="{y - 12}" width="10" height="24" fill="#FEF2F2" stroke="{RED}" stroke-width="1.4"/>'
            + _wire(x, y - 18, x, y - 12, RED, 1.3)
            + _wire(x, y + 12, x, y + 18, NAVY, 1.3)
            + _txt(x + 12, y + 3, "R1", size=7.2, color=RED, bold=True, mono=True)
        )

    def sym_term(x: float, y: float) -> str:
        return _iec_terminal_row([x - 12, x + 12], y - 2, "X1", 1, ["X1:1", "X1:2"])

    def sym_pe(x: float, y: float) -> str:
        return (
            _wire(x, y - 14, x, y + 2, PE_COL, 1.6, dash="3,2")
            + _wire(x - 11, y + 2, x + 11, y + 2, PE_COL, 1.6)
            + _wire(x - 7, y + 6, x + 7, y + 6, PE_COL, 1.5)
            + _wire(x - 3, y + 10, x + 3, y + 10, PE_COL, 1.4)
            + _txt(x + 16, y + 2, "PE", size=7.5, color=PE_COL, bold=True, mono=True)
        )

    cells = [
        ("قاطع رئيسي / فرعي (Q)", "1-3-5 دخل / 2-4-6 خرج", sym_mcb),
        ("كونتاكتور قوى (KM)", "أطراف القوى الرئيسية", sym_km),
        ("أوفرلود حراري (F1)", "حماية زيادة التيار", sym_ol),
        ("نقطة مساعدة NO (13-14)", "مفتوحة طبيعياً · Latch", sym_no),
        ("نقطة مساعدة NC (21-22)", "مغلقة طبيعياً · إنترلوك", sym_nc),
        ("زر طوارئ E-Stop (S0)", "فصل فوري لسلسلة الكنترول", sym_estop),
        ("زر تشغيل START (S2)", "ضغط لحظي 3–4 NO", sym_start),
        ("بوبينة ملف (A1 / A2)", "تغذية الكونتاكتور / الريليه", sym_coil),
        ("لمبة بيان (H1 / H2)", "تشغيل / عطل / مصدر", sym_lamp),
        ("فيوز حماية قياس (FU)", "حماية 2A–6A للكنترول", sym_fuse),
        ("محول تيار (CT)", "قياس S1-S2 للعداد/PFC", sym_ct),
        ("إنترلوك ميكانيكي (◬)", "منع دخول كونتاكتورين معاً", sym_int),
        ("محرك 3 فاز (M 3~)", "أطراف U1-V1-W1 + PE", sym_motor),
        ("سخان غلاية (R1)", "عنصر تسخين أومي", sym_heater),
        ("روزتة أطراف (X1 / X2)", "نقطة ربط الورشة بالموقع", sym_term),
        ("تأريض وقائي (PE)", "ربط جسم اللوحة والباب", sym_pe),
    ]

    cols = 4
    cw, ch = 182, 58
    start_x, start_y = 8, 28
    gap_x, gap_y = 5, 5
    inner = ""
    inner += _cad_header_band(
        6,
        5,
        748,
        "مفتاح رموز IEC 60617 القياسية المستخدمة في مخططات As-Built",
        "IEC 60617 ELECTRICAL SYMBOLS LEGEND",
        NAVY,
    )
    for idx, (t_ar, s_ar, fn) in enumerate(cells):
        c = idx % cols
        r = idx // cols
        cx = start_x + c * (cw + gap_x)
        cy = start_y + r * (ch + gap_y)
        inner += f'<rect x="{cx}" y="{cy}" width="{cw}" height="{ch}" rx="3" fill="#F8FAFC" stroke="{LINE}" stroke-width="0.9"/>'
        # left box for symbol, right side for Arabic title
        inner += f'<rect x="{cx + 4}" y="{cy + 4}" width="72" height="{ch - 8}" rx="2" fill="#FFFFFF" stroke="{LINE}" stroke-width="0.6"/>'
        inner += fn(cx + 40, cy + ch / 2)
        inner += _fo_rtl(
            cx + 80,
            cy + 6,
            cw - 86,
            ch - 12,
            f'<div style="font-size:7.8px;font-weight:700;color:{NAVY};">{_e(t_ar)}</div>'
            f'<div style="font-size:6.8px;color:{MUTED};margin-top:2px;">{_e(s_ar)}</div>',
            align="right",
        )

    return _svg_wrap(inner, 760, 282)


# ---------------------------------------------------------------------------
# 14 Bespoke As-Built Product Sheets (SH-AB-01 .. SH-AB-14)
# ---------------------------------------------------------------------------

def _ab_steam_iron() -> dict:
    inner = _cad_header_band(6, 4, 748, "مخطط As-Built لوحدة الغلاية والمكواة البخارية (2–36 kW)", "DWG: SH-AB-01 · POWER & SAFETY CONTROL", NAVY)
    # Power left (x=10..365)
    inner += _txt(188, 30, "دائرة القوى (Power Circuit — 380V / 220V)", size=8.0, color=NAVY, bold=True, rtl=True)
    rails, ym = _bus_rails_3ph(12, 360, y_top=38, include_n=True, include_pe=True, gap=9)
    inner += rails
    px = [105, 130, 155]
    pcols = [L1_COL, L2_COL, L3_COL]
    for i, x in enumerate(px):
        ry = ym[["L1", "L2", "L3"][i]]
        inner += _dot(x, ry, pcols[i])
        inner += _wire(x, ry, x, 92, pcols[i], 1.4)
    inner += _iec_breaker_poles(px, 92, 134, "Q1+RCD", "16–63A", pcols)
    inner += _iec_contactor_poles(px, 134, 178, "KM1/2", "AC-1/3", pcols)
    for i, x in enumerate(px):
        inner += _wire(x, 178, x, 206, pcols[i], 1.4)
    inner += _wire_tag(130, 194, "H1-3 (Si)", RED)
    inner += _iec_terminal_row(px, 214, "X1", 1, ["X1:1", "X1:2", "X1:3"])
    inner += _iec_heater_bank(px, 224, "سخانات الغلاية", "2–36 kW")

    # Branch to Feed Pump Q2 & Hand Iron Q3
    inner += _dot(px[0], 90, L1_COL)
    inner += _wire(px[0], 90, 232, 90, L1_COL, 1.3)
    inner += _wire(232, 90, 232, 108, L1_COL, 1.3)
    inner += _dot(232, ym["N"], N_COL)
    inner += _wire(232, ym["N"], 258, ym["N"], N_COL, 1.3)
    inner += _wire(258, ym["N"], 258, 108, N_COL, 1.3)
    inner += _iec_breaker_poles([232, 258], 108, 146, "Q2", "10A", [L1_COL, N_COL])
    inner += _iec_contactor_poles([232, 258], 146, 184, "KM-P", "Pump", [L1_COL, N_COL])
    inner += _iec_terminal_row([232, 258], 210, "X1", 4, ["X1:4", "X1:5"])
    inner += _iec_device_box(208, 234, 72, 46, "M-PUMP", "طلمبة تغذية", "220V 1~", "#F0FDF4", GREEN)
    inner += _wire(232, 184, 232, 234, L1_COL, 1.2)
    inner += _wire(258, 184, 258, 234, N_COL, 1.2)

    # Hand Iron + Steam Solenoid branch
    inner += _wire(232, 90, 314, 90, L1_COL, 1.3)
    inner += _wire(314, 90, 314, 108, L1_COL, 1.3)
    inner += _wire(258, ym["N"], 342, ym["N"], N_COL, 1.3)
    inner += _wire(342, ym["N"], 342, 108, N_COL, 1.3)
    inner += _iec_breaker_poles([314, 342], 108, 146, "Q3", "10A", [L1_COL, N_COL])
    inner += _wire(314, 146, 314, 234, L1_COL, 1.3)
    inner += _wire(342, 146, 342, 234, N_COL, 1.3)
    inner += _iec_terminal_row([314, 342], 210, "X1", 6, ["X1:6", "X1:7"])
    inner += _iec_device_box(292, 234, 70, 46, "IRON+YV1", "مكواة + سولينويد", "نحاس 220V", "#EEF2FF", BLUE)

    # PE note at bottom of power side
    inner += _wire(28, ym["PE"], 28, 290, PE_COL, 1.4, dash="3,2")
    inner += _iec_device_box(16, 292, 346, 46, "SILICONE & EARTH STANDARD", "كابلات سيليكون حرارية للسخانات + تأريض PE إلزامي على جسم الغلاية والمكواة", "صمام أمان ميكانيكي + مانوميتر ضغط (3–5.5 bar)", "#F0FDF4", GREEN)

    # Divider
    inner += _wire(376, 26, 376, 405, LINE, 1.2, dash="4,3")

    # Control right (x=384..750)
    inner += _txt(568, 30, "دائرة التحكم وسلسلة أمان الجفاف (220VAC Control & Dry-Fire Chain)", size=7.8, color=ORANGE, bold=True, rtl=True)
    # Control top bus L_ctrl (y=48) and bottom N bus (y=385)
    inner += _wire(392, 48, 742, 48, CTRL_COL, 1.5)
    inner += _txt(390, 50, "L-C", size=7.0, color=CTRL_COL, anchor="end", bold=True, mono=True)
    inner += _wire(392, 385, 742, 385, N_COL, 1.5)
    inner += _txt(390, 387, "N", size=7.0, color=N_COL, anchor="end", bold=True, mono=True)

    # Series safety chain along y=86
    inner += _wire(415, 48, 415, 86, CTRL_COL, 1.3)
    inner += _iec_fuse_v(415, 48, 86, "FU", "6A")
    inner += _wire_tag(432, 86, "C1", CTRL_COL)
    inner += _iec_pb_h(442, 490, 86, "S0", ("11", "12"), kind="estop")
    inner += _wire_tag(504, 86, "C2", CTRL_COL)
    inner += _iec_contact_h(516, 578, 86, "WLR", ("11", "14"), nc=False, sub="فصل نقص مياه")
    inner += _wire_tag(592, 86, "C3", CTRL_COL)
    inner += _iec_contact_h(604, 668, 86, "PS-1", ("1", "2"), nc=True, sub="مفتاح الضغط")
    inner += _wire_tag(682, 86, "C4", CTRL_COL)
    inner += _iec_contact_h(692, 738, 86, "PID", ("3", "4"), nc=False, sub="خرج الحرارة")

    # Heater Coil KM1 + Lamp H1
    inner += _wire(738, 86, 738, 160, CTRL_COL, 1.3)
    inner += _wire(738, 160, 680, 160, CTRL_COL, 1.3)
    inner += _wire(680, 160, 680, 260, CTRL_COL, 1.3)
    inner += _iec_coil(680, 272, "KM1", "سخان", ORANGE)
    inner += _wire(680, 280, 680, 385, N_COL, 1.3)
    inner += _wire(680, 210, 608, 210, CTRL_COL, 1.2)
    inner += _iec_lamp(608, 232, "H1", ORANGE, "تسخين")
    inner += _wire(608, 210, 608, 223, CTRL_COL, 1.2)
    inner += _wire(608, 241, 608, 385, N_COL, 1.2)

    # WLR + PID modules & field probes X2
    inner += _iec_device_box(392, 130, 168, 56, "WLR (3 Probes)", "ريليه منسوب المياه (X2:1-3)", "Low / High / Com بالخزان", "#FEF2F2", RED)
    inner += _iec_device_box(392, 200, 168, 56, "PID + PT100", "متحكم حرارة رقمي (X2:4-5)", "حساس PT100 (3-wire)", "#EEF2FF", BLUE)
    inner += _iec_terminal_row([415, 445, 475, 510, 540], 282, "X2", 1, ["X2:1", "X2:2", "X2:3", "X2:4", "X2:5"])

    # Auto-Fill Pump Rung & Low-Water Alarm
    inner += _wire(460, 186, 460, 318, GREEN, 1.3)
    inner += _iec_coil(460, 330, "KM-P", "تعبئة", GREEN)
    inner += _wire(460, 338, 460, 385, N_COL, 1.3)
    inner += _wire(548, 186, 548, 326, RED, 1.2)
    inner += _iec_lamp(548, 338, "H2", RED, "نقص مياه")
    inner += _wire(548, 347, 548, 385, N_COL, 1.2)

    # Hand iron switch + solenoid note
    inner += _iec_device_box(16, 350, 346, 46, "STEAM IRON TRIGGER", "سويتش يد المكواة (X1:8-9) → يغذي ملف صمام السولينويد (YV1) عبر فيوز 2A معزول", "ضغط تشغيل 3.5–4.5 bar", "#FFF7ED", ORANGE)

    ga = _ga_panel_layout(
        [[("Q1+RCD", 28, BLUE), ("Q2", 16, NAVY), ("Q3", 16, NAVY), ("FU", 14, RED)],
         [("KM1", 28, ORANGE), ("KM2", 24, ORANGE), ("KM-P", 22, GREEN)],
         [("WLR", 28, RED), ("PID", 28, BLUE), ("Relay", 20, NAVY)]],
        [("PID Disp", BLUE), ("E-Stop", RED), ("H1 Heat", ORANGE), ("H2 LowW", RED), ("Main SW", NAVY), ("Pump SW", GREEN)],
        "IP54 · 400×500×200 mm",
    )
    return {
        "dwg_no": "SH-AB-01",
        "title_ar": "مكواة البخار الصناعية ووحدة الغلاية (2–36 kW)",
        "title_en": "Steam Iron & Boiler Control Unit",
        "supply_spec": "380V 3Ph+N+PE or 220V 1Ph",
        "ctrl_spec": "220VAC · Sil. Wires + WLR",
        "enclosure_spec": "IP54 · 400×500×200 mm",
        "schematic_svg": _svg_wrap(inner, 760, 408),
        "ga_svg": ga,
        "terminals": [
            ("X1:1–3", "H1–H3", "خرج KM1/KM2", "سخانات الغلاية (أسلاك سيليكون)"),
            ("X1:4–5", "P1 / N", "خرج KM-P (Q2)", "طلمبة تغذية المياه 220V"),
            ("X1:6–9", "IR1–4", "خرج Q3 + سويتش اليد", "سخان المكواة + سولينويد YV1"),
            ("X2:1–3", "WL1–3", "ريليه المنسوب WLR", "3 مجسّات ستانلس (Com/Low/High)"),
            ("X2:4–5", "PT1–2", "دخل متحكم PID", "حساس الحرارة PT100 بجسم الغلاية"),
        ],
        "trace_steps": [
            ("مسار السخان (Power)", "L1/L2/L3 ← Q1+RCD ← KM1/KM2 ← X1:1–3 ← سخانات الغلاية R1–R3"),
            ("سلسلة الأمان (Dry-Fire)", "L-C ← FU(6A) [C1] ← E-Stop [C2] ← WLR [C3] ← PS ضغط [C4] ← PID ← بوبينة KM1"),
            ("التعبئة والمكواة", "نقص المنسوب X2:1–3 يشغل KM-P · ضغط زر يد المكواة يفتح صمام البخار YV1"),
        ],
    }


def _ab_dol() -> dict:
    inner = _cad_header_band(6, 4, 748, "مخطط As-Built لوحة التشغيل المباشر للمحركات (DOL)", "DWG: SH-AB-02 · DIRECT-ON-LINE MOTOR STARTER", NAVY)
    # Power left (x=10..330)
    inner += _txt(170, 30, "دائرة القوى (Power Circuit — 380V 3-Phase)", size=8.0, color=NAVY, bold=True, rtl=True)
    rails, ym = _bus_rails_3ph(12, 325, y_top=40, include_n=True, include_pe=True, gap=9)
    inner += rails
    px = [125, 160, 195]
    pcols = [L1_COL, L2_COL, L3_COL]
    for i, x in enumerate(px):
        ry = ym[["L1", "L2", "L3"][i]]
        inner += _dot(x, ry, pcols[i])
        inner += _wire(x, ry, x, 96, pcols[i], 1.5)
    inner += _iec_breaker_poles(px, 96, 146, "Q1", "MCB/MPCB", pcols)
    inner += _iec_contactor_poles(px, 146, 198, "KM1", "AC-3", pcols)
    inner += _iec_overload_3p(px, 198, 250, "F1", "FLA×1.0")
    for i, x in enumerate(px):
        inner += _wire(x, 250, x, 286, pcols[i], 1.5)
    inner += _wire_tag(160, 268, "U1 V1 W1", NAVY)
    # PE drop
    inner += _dot(235, ym["PE"], PE_COL)
    inner += _wire(235, ym["PE"], 235, 294, PE_COL, 1.4, dash="3,2")
    inner += _iec_terminal_row([125, 160, 195, 235], 294, "X1", 1, ["X1:1", "X1:2", "X1:3", "X1:PE"])
    inner += _iec_motor(160, 355, r=21, tag="M1", sub="3~", lead_xs=px, lead_labels=["U1", "V1", "W1"], pe_x=235)

    # Divider
    inner += _wire(344, 26, 344, 400, LINE, 1.2, dash="4,3")

    # Control right (x=355..750)
    inner += _txt(552, 30, "دائرة التحكم ونقطة التعويض (220VAC Control + Latching 13–14)", size=7.8, color=ORANGE, bold=True, rtl=True)
    # Tap L1 to Q2, N to bottom
    inner += _wire(368, 52, 740, 52, CTRL_COL, 1.5)
    inner += _txt(365, 54, "L1", size=7.0, color=L1_COL, anchor="end", bold=True, mono=True)
    inner += _wire(368, 372, 740, 372, N_COL, 1.5)
    inner += _txt(365, 374, "N", size=7.0, color=N_COL, anchor="end", bold=True, mono=True)

    # Vertical safety spine on x=415: Q2 -> F1(95-96) -> S0 -> S1 -> node C4
    inner += _dot(415, 52, CTRL_COL)
    inner += _iec_fuse_v(415, 52, 95, "Q2", "2A")
    inner += _wire_tag(415, 104, "C1", CTRL_COL)
    inner += _iec_contact_v(415, 108, 152, "F1", ("95", "96"), nc=True)
    inner += _wire_tag(415, 160, "C2", CTRL_COL)
    inner += _iec_pb_h(415, 485, 178, "S0", ("11", "12"), kind="estop")
    inner += _wire(415, 164, 415, 178, CTRL_COL, 1.3)
    inner += _wire_tag(498, 178, "C3", CTRL_COL)
    inner += _iec_pb_h(510, 578, 178, "S1", ("21", "22"), kind="stop")
    inner += _wire_tag(592, 178, "C4", CTRL_COL)

    # Parallel Start S2 and Latch KM1(13-14)
    inner += _dot(604, 178, CTRL_COL)
    inner += _iec_pb_h(604, 676, 178, "S2", ("3", "4"), kind="start")
    inner += _wire(604, 178, 604, 226, ORANGE, 1.3)
    inner += _iec_contact_h(604, 676, 226, "KM1", ("13", "14"), nc=False, color=ORANGE, sub="Latch")
    inner += _wire(676, 178, 676, 226, ORANGE, 1.3)
    inner += _dot(676, 178, CTRL_COL)
    inner += _wire_tag(695, 178, "C5", CTRL_COL)

    # Coil KM1
    inner += _wire(676, 178, 720, 178, CTRL_COL, 1.3)
    inner += _wire(720, 178, 720, 286, CTRL_COL, 1.3)
    inner += _iec_coil(720, 296, "KM1", "تشغيل", NAVY)
    inner += _wire(720, 304, 720, 372, N_COL, 1.3)

    # Lamps: H1 RUN via KM1(23-24), H2 TRIP via F1(97-98)
    inner += _dot(415, 108, CTRL_COL)
    inner += _wire(592, 178, 592, 256, GREEN, 1.2)
    inner += _iec_contact_v(592, 256, 294, "KM1", ("23", "24"), nc=False, color=GREEN)
    inner += _iec_lamp(592, 314, "H1", GREEN, "تشغيل")
    inner += _wire(592, 294, 592, 305, GREEN, 1.2)
    inner += _wire(592, 323, 592, 372, N_COL, 1.2)

    inner += _wire(485, 108, 485, 256, AMBER, 1.2)
    inner += _wire(415, 108, 485, 108, CTRL_COL, 1.2)
    inner += _iec_contact_v(485, 256, 294, "F1", ("97", "98"), nc=False, color=AMBER)
    inner += _iec_lamp(485, 314, "H2", AMBER, "أوفرلود")
    inner += _wire(485, 294, 485, 305, AMBER, 1.2)
    inner += _wire(485, 323, 485, 372, N_COL, 1.2)

    # Optional External Interlock X2:1-2
    inner += _iec_terminal_row([385, 425], 256, "X2", 1, ["X2:1", "X2:2"])
    inner += _txt(405, 282, "عوامة / برشر خارجي", size=6.2, color=MUTED, rtl=True)
    inner += _iec_lamp(405, 314, "H0", RED, "باور")
    inner += _wire(405, 290, 405, 305, RED, 1.1)
    inner += _wire(405, 323, 405, 372, N_COL, 1.1)

    ga = _ga_panel_layout(
        [[("Q1", 28, BLUE), ("Q2 2A", 20, RED)],
         [("KM1", 34, ORANGE), ("F1 OL", 28, RED)],
         [("Aux/Time", 40, NAVY)]],
        [("H0 PWR", RED), ("H1 RUN", GREEN), ("H2 TRP", AMBER), ("S0 EST", RED), ("S1 STP", RED), ("S2 STR", GREEN)],
        "IP54 · 300×400×200 mm",
    )
    return {
        "dwg_no": "SH-AB-02",
        "title_ar": "لوحة التشغيل المباشر للمحركات (DOL)",
        "title_en": "Direct-On-Line (DOL) Motor Starter",
        "supply_spec": "380V 3Ph+N+PE 50Hz",
        "ctrl_spec": "220VAC · Latch 13–14",
        "enclosure_spec": "IP54 · 300×400×200 mm",
        "schematic_svg": _svg_wrap(inner, 760, 404),
        "ga_svg": ga,
        "terminals": [
            ("X1:1–3", "U1/V1/W1", "خرج الأوفرلود F1 (T1–T3)", "أطراف المحرك الميدانية (U1/V1/W1)"),
            ("X1:PE", "PE", "بارة التأريض الأرضي", "جسم المحرك (Green/Yellow)"),
            ("X2:1–2", "C3 / C4", "سلسلة التشغيل (قبل S2)", "عوامة خزان / مفتاح ضغط خارجي"),
            ("Door", "C4 / C5", "أزرار S1/S2 و H1/H2", "باب اللوحة الأمامي (Hole 22mm)"),
        ],
        "trace_steps": [
            ("دائرة القوى (Power)", "L1/L2/L3 ← Q1 (1-3-5/2-4-6) ← KM1 ← F1 الأوفرلود ← X1:1–3 ← المحرك M1"),
            ("دائرة التحكم (Latch)", "L1 ← Q2 [C1] ← F1(95-96) [C2] ← S0 ← S1 [C4] ← S2 // KM1(13-14) [C5] ← KM1(A1-A2)"),
            ("الأعطال واللمبات", "تشغيل KM1 يغلق 23–24 للمبة H1 الخضراء · فصل F1 يفتح 95–96 ويغلق 97–98 للمبة H2"),
        ],
    }


def _ab_star_delta() -> dict:
    inner = _cad_header_band(6, 4, 748, "مخطط As-Built لوحة ستار / دلتا (Star / Delta — 6 Leads)", "DWG: SH-AB-03 · STAR-DELTA REDUCED-VOLTAGE", NAVY)
    # Power left (x=10..390)
    inner += _sec_sub_rtl(12, 22, 375, "دائرة القوى (0.58×FLA Main/Delta + 0.33×FLA Star)", NAVY)
    rails, ym = _bus_rails_3ph(12, 385, y_top=38, include_n=True, include_pe=True, gap=8.5)
    inner += rails
    px_m = [76, 102, 128]
    px_d = [182, 208, 234]
    px_s = [292, 318, 344]
    pcols = [L1_COL, L2_COL, L3_COL]
    for i in range(3):
        ry = ym[["L1", "L2", "L3"][i]]
        inner += _dot(px_m[i], ry, pcols[i])
        inner += _wire(px_m[i], ry, px_m[i], 86, pcols[i], 1.4)
    inner += _iec_breaker_poles(px_m, 86, 128, "Q1", "MCCB", pcols)
    # Horizontal bus from Q1 bottom to KM2 Delta
    for i in range(3):
        by = 132 + i * 5
        inner += _dot(px_m[i], by, pcols[i])
        inner += _wire(px_m[i], 128, px_m[i], 150, pcols[i], 1.4)
        inner += _wire(px_m[i], by, px_d[i], by, pcols[i], 1.2)
        inner += _wire(px_d[i], by, px_d[i], 150, pcols[i], 1.4)
    # Star top shorting bridge across KM3
    inner += _wire(px_s[0], 144, px_s[2], 144, GREEN, 2.0)
    for x in px_s:
        inner += _wire(x, 144, x, 150, GREEN, 1.4)
    inner += _txt(318, 139, "Star Bridge", size=6.2, color=GREEN, bold=True, mono=True)

    inner += _iec_contactor_poles(px_m, 150, 194, "KM1", "Main", pcols)
    inner += _iec_contactor_poles(px_d, 150, 194, "KM2", "Delta", pcols)
    inner += _iec_contactor_poles(px_s, 150, 194, "KM3", "Star", [GREEN, GREEN, GREEN], label_right=True)
    inner += _iec_interlock_h(242, 284, 172, "M.INT")

    inner += _iec_overload_3p(px_m, 194, 240, "F1", "0.58×FLA")
    # Connect KM2 & KM3 bottoms together to X1:4-6 (W2, U2, V2)
    for i in range(3):
        inner += _wire(px_m[i], 240, px_m[i], 278, pcols[i], 1.4)
        inner += _wire(px_d[i], 194, px_d[i], 278, ORANGE, 1.4)
        inner += _wire(px_s[i], 194, px_s[i], 254 + i * 5, GREEN, 1.2)
        inner += _wire(px_s[i], 254 + i * 5, px_d[i], 254 + i * 5, GREEN, 1.2)
        inner += _dot(px_d[i], 254 + i * 5, GREEN)

    inner += _iec_terminal_row(px_m + px_d, 286, "X1", 1, ["U1", "V1", "W1", "W2", "U2", "V2"])
    # 6-lead motor block
    inner += _iec_motor(155, 358, r=23, tag="M1", sub="6-Lead")
    for x in px_m:
        inner += _wire(x, 294, x, 338, NAVY, 1.2)
    for x in px_d:
        inner += _wire(x, 294, x, 338, ORANGE, 1.2)
    inner += _fo_rtl(200, 348, 180, 20, f'<div style="font-size:6.8px;font-weight:700;color:{NAVY};">توصيل 6 أطراف: U1-W2 / V1-U2 / W1-V2</div>')

    # Divider
    inner += _wire(396, 26, 396, 400, LINE, 1.2, dash="4,3")

    # Control right (x=404..750)
    inner += _txt(578, 30, "دائرة التحكم (Star-Delta Timer + Mutual Interlock)", size=7.8, color=ORANGE, bold=True, rtl=True)
    inner += _wire(415, 50, 742, 50, CTRL_COL, 1.5)
    inner += _wire(415, 376, 742, 376, N_COL, 1.5)
    inner += _txt(412, 52, "L-C", size=6.8, color=CTRL_COL, anchor="end", bold=True, mono=True)
    inner += _txt(412, 378, "N", size=6.8, color=N_COL, anchor="end", bold=True, mono=True)

    inner += _iec_fuse_v(432, 50, 92, "Q2", "2A")
    inner += _iec_contact_v(432, 92, 134, "F1", ("95", "96"), nc=True)
    inner += _iec_contact_v(432, 134, 174, "PFR", ("11", "14"), nc=False)
    inner += _wire_tag(432, 178, "C2", CTRL_COL)
    inner += _iec_pb_h(432, 495, 190, "S0", ("11", "12"), kind="estop")
    inner += _iec_pb_h(495, 558, 190, "S1", ("21", "22"), kind="stop")
    inner += _iec_pb_h(558, 622, 190, "S2", ("3", "4"), kind="start")
    inner += _wire(558, 190, 558, 232, ORANGE, 1.3)
    inner += _iec_contact_h(558, 622, 232, "KM1", ("13", "14"), nc=False, color=ORANGE, sub="Latch")
    inner += _wire(622, 190, 622, 232, ORANGE, 1.3)
    inner += _wire_tag(636, 190, "C5", CTRL_COL)

    # Branches from C5: KM1 coil, KT timer, KT-Star -> KM2(NC) -> KM3, KT-Delta -> KM3(NC) -> KM2
    inner += _wire(622, 190, 725, 190, CTRL_COL, 1.3)
    # Branch 1: KM1
    inner += _wire(645, 190, 645, 315, CTRL_COL, 1.2)
    inner += _iec_coil(645, 326, "KM1", "Main", NAVY)
    inner += _wire(645, 334, 645, 376, N_COL, 1.2)
    # Branch 2: KT Timer
    inner += _wire(690, 190, 690, 315, BLUE, 1.2)
    inner += _iec_coil(690, 326, "KT", "5-10s", BLUE)
    inner += _wire(690, 334, 690, 376, N_COL, 1.2)
    # Branch 3: Star (KT-Star -> KM2 21-22 NC -> KM3)
    inner += _wire(495, 250, 495, 276, GREEN, 1.2)
    inner += _wire(645, 250, 495, 250, CTRL_COL, 1.2)
    inner += _iec_contact_v(495, 252, 290, "KT-Y", ("15", "16"), nc=True, color=GREEN)
    inner += _iec_contact_v(495, 290, 324, "KM2", ("21", "22"), nc=True, color=RED)
    inner += _iec_coil(495, 336, "KM3", "Star", GREEN)
    inner += _wire(495, 344, 495, 376, N_COL, 1.2)
    # Branch 4: Delta (KT-D -> KM3 21-22 NC -> KM2)
    inner += _wire(572, 250, 572, 252, ORANGE, 1.2)
    inner += _iec_contact_v(572, 252, 290, "KT-Δ", ("25", "28"), nc=False, color=ORANGE)
    inner += _iec_contact_v(572, 290, 324, "KM3", ("21", "22"), nc=True, color=RED)
    inner += _iec_coil(572, 336, "KM2", "Delta", ORANGE)
    inner += _wire(572, 344, 572, 376, N_COL, 1.2)

    ga = _ga_panel_layout(
        [[("Q1 MCCB", 38, BLUE), ("Q2", 14, RED), ("PFR", 20, NAVY)],
         [("KM1 Main", 28, NAVY), ("KM2 Δ", 28, ORANGE), ("KM3 Y", 26, GREEN)],
         [("F1 OL", 28, RED), ("KT Timer", 28, BLUE)]],
        [("H0 PWR", RED), ("H1 RUN", GREEN), ("H2 TRP", AMBER), ("S0 EST", RED), ("S1 STP", RED), ("S2 STR", GREEN)],
        "IP54 · 400×600×250 mm",
    )
    return {
        "dwg_no": "SH-AB-03",
        "title_ar": "لوحة تشغيل ستار / دلتا (Star / Delta)",
        "title_en": "Star / Delta Motor Starter",
        "supply_spec": "380V 3Ph+N+PE 50Hz",
        "ctrl_spec": "220VAC · 50ms Pause Timer",
        "enclosure_spec": "IP54 · 400×600×250 mm",
        "schematic_svg": _svg_wrap(inner, 760, 404),
        "ga_svg": ga,
        "terminals": [
            ("X1:1–3", "U1/V1/W1", "خرج الأوفرلود F1 (0.58×FLA)", "أطراف بداية ملفات المحرك"),
            ("X1:4–6", "W2/U2/V2", "خرج KM2 (Delta) + KM3 (Star)", "أطراف نهاية ملفات المحرك (متصالبة)"),
            ("X1:PE", "PE", "بارة التأريض الأرضي", "جسم المحرك المعدني"),
            ("X2:1–2", "C2 / C3", "سلسلة التشغيل (مع PFR)", "عوامة / برشر خارجي إن وجد"),
        ],
        "trace_steps": [
            ("مسار القوى (6 أسلاك)", "Q1 ← KM1 + F1 ← U1/V1/W1 · ومن مخرج Q1 إلى KM2(دلتا) و KM3(ستار بقنطرة علوية) ← W2/U2/V2"),
            ("تسلسل الزمن (KT)", "S2 يشغّل KM1 + KT ← يدخل KM3 (ستار) 5–10 ثوانٍ ← يفصل 50ms ← يدخل KM2 (دلتا)"),
            ("الإنترلوك المزدوج", "إنترلوك ميكانيكي بين KM2/KM3 + كهربائي (KM2 21–22 قبل KM3 و KM3 21–22 قبل KM2)"),
        ],
    }


def _ab_soft_starter() -> dict:
    inner = _cad_header_band(6, 4, 748, "مخطط As-Built لوحة السوفت ستارتر الإلكتروني (Soft Starter + Bypass)", "DWG: SH-AB-04 · ELECTRONIC SOFT STARTER PANEL", NAVY)
    inner += _txt(180, 30, "دائرة القوى (Soft Starter + External/Internal Bypass)", size=7.8, color=NAVY, bold=True, rtl=True)
    rails, ym = _bus_rails_3ph(12, 355, y_top=38, include_n=True, include_pe=True, gap=9)
    inner += rails
    px = [120, 155, 190]
    pcols = [L1_COL, L2_COL, L3_COL]
    for i, x in enumerate(px):
        ry = ym[["L1", "L2", "L3"][i]]
        inner += _dot(x, ry, pcols[i])
        inner += _wire(x, ry, x, 92, pcols[i], 1.4)
    inner += _iec_breaker_poles(px, 92, 136, "Q1", "MCCB", pcols)
    inner += _iec_contactor_poles(px, 136, 180, "KM1", "Line", pcols)
    for i, x in enumerate(px):
        inner += _wire(x, 180, x, 200, pcols[i], 1.4)
    inner += _iec_device_box(98, 200, 114, 56, "SS (SCR)", "جهاز السوفت ستارتر", "Ramp 10–15s · Soft Stop", "#FFF7ED", ORANGE)
    # Bypass parallel contacts
    bpx = [255, 280, 305]
    for i in range(3):
        inner += _dot(px[i], 188 + i * 3, pcols[i])
        inner += _wire(px[i], 188 + i * 3, bpx[i], 188 + i * 3, GREEN, 1.1)
        inner += _wire(bpx[i], 188 + i * 3, bpx[i], 204, GREEN, 1.1)
    inner += _iec_contactor_poles(bpx, 204, 248, "KM-BP", "Bypass", [GREEN, GREEN, GREEN])
    for i in range(3):
        inner += _wire(px[i], 256, px[i], 284, pcols[i], 1.4)
        inner += _wire(bpx[i], 248, bpx[i], 266 + i * 4, GREEN, 1.1)
        inner += _wire(bpx[i], 266 + i * 4, px[i], 266 + i * 4, GREEN, 1.1)
        inner += _dot(px[i], 266 + i * 4, GREEN)
    inner += _dot(225, ym["PE"], PE_COL)
    inner += _wire(225, ym["PE"], 225, 284, PE_COL, 1.3, dash="3,2")
    inner += _iec_terminal_row([120, 155, 190, 225], 292, "X1", 1, ["X1:1", "X1:2", "X1:3", "X1:PE"])
    inner += _iec_motor(155, 356, r=20, tag="M1", sub="3~", lead_xs=px, lead_labels=["U1", "V1", "W1"], pe_x=225)

    inner += _wire(370, 26, 370, 400, LINE, 1.2, dash="4,3")

    # Control right
    inner += _txt(560, 30, "دائرة التحكم والـ Bypass والمراوح (Control & TOR Interlock)", size=7.8, color=ORANGE, bold=True, rtl=True)
    inner += _wire(384, 52, 742, 52, CTRL_COL, 1.5)
    inner += _wire(384, 374, 742, 374, N_COL, 1.5)
    inner += _txt(382, 54, "L-C", size=6.8, color=CTRL_COL, anchor="end", bold=True, mono=True)
    inner += _txt(382, 376, "N", size=6.8, color=N_COL, anchor="end", bold=True, mono=True)

    inner += _iec_fuse_v(404, 52, 96, "Q2", "2A")
    inner += _iec_contact_v(404, 96, 138, "PFR", ("11", "14"), nc=False)
    inner += _iec_pb_h(404, 472, 154, "S0", ("11", "12"), kind="estop")
    inner += _wire_tag(486, 154, "C2", CTRL_COL)

    # SS Control terminal block
    inner += _iec_device_box(500, 118, 238, 120, "SS CONTROL TERMINALS", "أطراف كنترول السوفت ستارتر", "A1/A2 (220V) · DI1 (Run) · TOR (13-14) · FAULT (95-98)", "#EEF2FF", BLUE)
    inner += _wire(472, 154, 500, 154, CTRL_COL, 1.3)
    # Terminal outputs from SS
    inner += _wire(540, 238, 540, 295, GREEN, 1.3)
    inner += _iec_coil(540, 306, "KM-BP", "TOR Bypass", GREEN)
    inner += _wire(540, 314, 540, 374, N_COL, 1.3)

    inner += _wire(615, 238, 615, 295, ORANGE, 1.3)
    inner += _iec_lamp(615, 310, "H1", GREEN, "RUN")
    inner += _wire(615, 319, 615, 374, N_COL, 1.3)

    inner += _wire(685, 238, 685, 295, RED, 1.3)
    inner += _iec_lamp(685, 310, "H2", RED, "FAULT")
    inner += _wire(685, 319, 685, 374, N_COL, 1.3)

    # External Start/Stop / Float X2 & Cooling Thermostat
    inner += _iec_terminal_row([404, 444, 484], 252, "X2", 1, ["X2:1", "X2:2", "X2:3"])
    inner += _fo_rtl(384, 272, 120, 14, f'<div style="font-size:6.2px;color:{MUTED};">مفتاح خارجي + ثيرموستات 35°C</div>')
    inner += _iec_device_box(384, 292, 112, 46, "COOLING FAN", "مروحة طرد + فلتر", "ثيرموستات اللوحة", "#F0FDF4", GREEN)

    ga = _ga_panel_layout(
        [[("Q1 MCCB", 36, BLUE), ("Q2", 14, RED), ("PFR", 22, NAVY)],
         [("Soft Starter", 54, ORANGE), ("KM-BP", 26, GREEN)],
         [("KM1 Line", 34, NAVY), ("T-Stat", 22, GREEN)]],
        [("H1 RUN", GREEN), ("H2 FLT", RED), ("S0 EST", RED), ("HOA SW", NAVY), ("Fan+Filt", GREEN), ("SS Disp", BLUE)],
        "IP54 · 500×700×250 mm",
    )
    return {
        "dwg_no": "SH-AB-04",
        "title_ar": "لوحة السوفت ستارتر الإلكتروني (Soft Starter)",
        "title_en": "Electronic Soft Starter Panel",
        "supply_spec": "380V 3Ph+N+PE 50Hz",
        "ctrl_spec": "220VAC · TOR Bypass + PFR",
        "enclosure_spec": "IP54 · 500×700×250 mm",
        "schematic_svg": _svg_wrap(inner, 760, 404),
        "ga_svg": ga,
        "terminals": [
            ("X1:1–3", "T1/T2/T3", "خرج السوفت ستارتر + Bypass", "أطراف المحرك / الطلمبة"),
            ("X1:PE", "PE", "بارة التأريض", "تأريض جسم المحرك"),
            ("X2:1–2", "DI1 / COM", "أمر التشغيل SS", "عوامة خزان / مفتاح ضغط / HOA"),
            ("X2:3–4", "AUX", "ريليه الخطأ FAULT", "لمبة إنذار أو نظام BMS"),
        ],
        "trace_steps": [
            ("مسار القوى والتجاوز", "Q1 ← KM1 ← السوفت ستارتر (L1-L3/T1-T3) ← X1:1–3 · وعند 100% سرعة يغلق KM-Bypass على التوازي"),
            ("إشارة التشغيل (DI1)", "L-C ← Q2 ← PFR(11-14) ← S0 ← X2:1–2 ← دخل DI1 بالسوفت ستارتر لتنفيذ Ramp-Up"),
            ("التبريد والحماية", "ترك مسافة 10 سم أعلى/أسفل السوفت ستارتر + ثيرموستات 35°C يشغل مروحة التبريد"),
        ],
    }


def _ab_vfd() -> dict:
    inner = _cad_header_band(6, 4, 748, "مخطط As-Built لوحة محول التردد (VFD + EMC + PID 4–20mA)", "DWG: SH-AB-05 · VARIABLE FREQUENCY DRIVE PANEL", NAVY)
    inner += _txt(178, 30, "دائرة القوى (EMC Separated — R/S/T → U/V/W)", size=7.8, color=NAVY, bold=True, rtl=True)
    rails, ym = _bus_rails_3ph(12, 350, y_top=38, include_n=True, include_pe=True, gap=9)
    inner += rails
    px = [135, 170, 205]
    pcols = [L1_COL, L2_COL, L3_COL]
    for i, x in enumerate(px):
        ry = ym[["L1", "L2", "L3"][i]]
        inner += _dot(x, ry, pcols[i])
        inner += _wire(x, ry, x, 92, pcols[i], 1.4)
    inner += _iec_breaker_poles(px, 92, 138, "Q1", "MCCB", pcols)
    inner += _iec_device_box(108, 146, 124, 34, "L1-CHOKE", "ملف خنق / فلتر EMC", "تخفيف التوافقيات", SLATE, NAVY)
    for i, x in enumerate(px):
        inner += _wire(x, 138, x, 146, pcols[i], 1.4)
        inner += _wire(x, 180, x, 196, pcols[i], 1.4)
    inner += _iec_device_box(96, 196, 152, 58, "VFD / INVERTER", "محول التردد (Delta / LS)", "R-S-T دخل → U-V-W خرج + PE", "#FFF7ED", ORANGE)
    for i, x in enumerate(px):
        inner += _wire(x, 254, x, 286, ORANGE, 1.5)
    inner += _dot(242, ym["PE"], PE_COL)
    inner += _wire(242, ym["PE"], 242, 286, PE_COL, 1.4, dash="3,2")
    inner += _iec_terminal_row([135, 170, 205, 242], 292, "X1", 1, ["U", "V", "W", "PE"])
    inner += _iec_motor(170, 356, r=20, tag="M1", sub="VFD", lead_xs=px, lead_labels=["U", "V", "W"], pe_x=242)
    inner += _txt(290, 272, "كابل شيلد للقوى", size=6.4, color=ORANGE, bold=True, rtl=True)

    inner += _wire(364, 26, 364, 400, LINE, 1.2, dash="4,3")

    # Control / Signals right (EMC isolated)
    inner += _txt(556, 30, "دائرة الإشارات والـ PID والـ Modbus (مجرى معزول تماماً)", size=7.8, color=BLUE, bold=True, rtl=True)
    inner += _iec_device_box(382, 48, 356, 52, "VFD DIGITAL INPUTS (24VDC SINK/SOURCE)", "المداخل الرقمية للتحكم في التشغيل والسرعات", "DI1: Run/Stop (HOA) · DI2: حماية جفاف البئر / عوامة · DCM: مشترك", "#EEF2FF", BLUE)
    inner += _iec_device_box(382, 112, 356, 56, "ANALOG PID & SPEED REF (SHIELDED TWISTED PAIR)", "دخل الحساس التماثلي (ضبط ثبات الضغط PID)", "+24V → حساس الضغط (4–20mA) → AI1 (ACI) / GND · أو مقاومة 0–10V", "#F0FDF4", GREEN)
    inner += _iec_device_box(382, 180, 172, 54, "RELAY OUTPUTS (RO1/RO2)", "مخارج الحالة للباب", "RO1 → H1 RUN · RO2 → H2 FAULT", "#FFF7ED", ORANGE)
    inner += _iec_device_box(566, 180, 172, 54, "RS-485 / MODBUS", "اتصال الشبكة والأتمتة", "SG+ (A) / SG- (B) ← PLC / HMI", SLATE, NAVY)

    inner += _iec_terminal_row([398, 442, 486, 530, 574, 618, 662, 706], 250, "X2", 1, ["DI1", "DI2", "DCM", "+24V", "AI1", "GND", "RS+", "RS-"])
    inner += _fo_rtl(382, 268, 356, 14, f'<div style="font-size:6.4px;font-weight:700;color:{RED};">روزتات إشارة X2 (فصل مجرى الإشارة عن القوى بمسافة ≥ 15 سم)</div>')

    # Cooling circuit at bottom right
    inner += _iec_device_box(382, 290, 356, 56, "THERMAL COOLING & EMC BONDING", "دائرة التبريد القسري والتأريض عالي التردد", "Q-Fan 4A → ثيرموستات 35°C (NO) → مروحة طرد علوية + فلتر سفلي · تأريض شيلد الكابل عند VFD", "#FEF2F2", RED)
    inner += _iec_lamp(410, 370, "H1", GREEN, "RUN")
    inner += _iec_lamp(515, 370, "H2", RED, "FAULT")
    inner += _iec_lamp(625, 370, "H0", BLUE, "PWR")

    ga = _ga_panel_layout(
        [[("Q1 MCCB", 38, BLUE), ("Q-Fan", 18, RED), ("T-Stat", 20, GREEN)],
         [("VFD Drive (10cm Gap)", 78, ORANGE)],
         [("EMC Filter / Choke", 50, NAVY), ("Relays", 24, BLUE)]],
        [("VFD Keypad", ORANGE), ("HOA SW", NAVY), ("Pot 0-10V", BLUE), ("H1 RUN", GREEN), ("H2 FLT", RED), ("Fan+Filt", GREEN)],
        "IP54 · 600×800×300 mm",
    )
    return {
        "dwg_no": "SH-AB-05",
        "title_ar": "لوحة محول التردد (VFD / Inverter Panel)",
        "title_en": "Variable Frequency Drive (VFD) Panel",
        "supply_spec": "380V 3Ph+PE (4–20mA PID)",
        "ctrl_spec": "24VDC Isolated + EMC Duct",
        "enclosure_spec": "IP54 · 600×800×300 mm",
        "schematic_svg": _svg_wrap(inner, 760, 404),
        "ga_svg": ga,
        "terminals": [
            ("X1:1–4", "U/V/W/PE", "مخرج الـ VFD مباشرة", "المحرك (ممنوع وضع كونتاكتور بالمنتصف)"),
            ("X2:1–3", "DI1/2/DCM", "أطراف دخل الـ VFD", "مفتاح HOA + حماية جفاف البئر"),
            ("X2:4–6", "+24/AI1/GND", "مدخل الـ PID بالـ VFD", "حساس الضغط 4–20mA (كابل شيلد)"),
            ("X2:7–8", "RS+ / RS-", "منفذ Modbus RS-485", "ربط مع شاشة HMI أو PLC أو BMS"),
        ],
        "trace_steps": [
            ("مسار القوى (Power)", "L1/L2/L3 ← Q1 ← ملف الخنق ← دخل VFD (R-S-T) ← خرج (U-V-W) ← X1 ← المحرك"),
            ("التحكم والضغط (PID)", "مفتاح HOA يغلق DI1 مع DCM للتشغيل · حساس الضغط يرسل 4–20mA إلى AI1 عبر X2:4–6"),
            ("قواعد الأمان والتبريد", "مجرى إشارات منفصل تماماً عن القوى · انتظار 5 دقائق لتفريغ DC Bus · مروحة على ثيرموستات 35°C"),
        ],
    }


def _ab_vfd_tier1() -> dict:
    inner = _cad_header_band(6, 4, 748, "مخطط As-Built لوحة VFD الفئة الأولى + مسار طوارئ Bypass", "DWG: SH-AB-06 · TIER-1 VFD + INTERLOCKED BYPASS", NAVY)
    inner += _txt(205, 30, "دائرة القوى (Drive Path // Interlocked Bypass Path)", size=7.8, color=NAVY, bold=True, rtl=True)
    rails, ym = _bus_rails_3ph(12, 396, y_top=38, include_n=True, include_pe=True, gap=8.5)
    inner += rails
    px_d = [95, 120, 145]
    px_b = [255, 280, 305]
    pcols = [L1_COL, L2_COL, L3_COL]
    for i in range(3):
        ry = ym[["L1", "L2", "L3"][i]]
        inner += _dot(px_d[i], ry, pcols[i])
        inner += _wire(px_d[i], ry, px_d[i], 86, pcols[i], 1.4)
    inner += _iec_breaker_poles(px_d, 86, 126, "Q1", "MCCB", pcols)
    # Split from Q1 bottom to Bypass path
    for i in range(3):
        sy = 128 + i * 4
        inner += _dot(px_d[i], sy, pcols[i])
        inner += _wire(px_d[i], sy, px_b[i], sy, GREEN, 1.1)
        inner += _wire(px_b[i], sy, px_b[i], 144, GREEN, 1.2)
        inner += _wire(px_d[i], 126, px_d[i], 144, pcols[i], 1.4)

    # Drive path: VFD -> KM-Drive
    inner += _iec_device_box(74, 144, 92, 50, "TIER 1 VFD", "ABB / Sch. / Siem.", "ACQ580 / ATV630", "#FFF7ED", ORANGE)
    for x in px_d:
        inner += _wire(x, 194, x, 208, ORANGE, 1.4)
    inner += _iec_contactor_poles(px_d, 208, 250, "KM-D", "Drive", [ORANGE, ORANGE, ORANGE])

    # Bypass path: F1 Overload -> KM-Bypass
    inner += _iec_overload_3p(px_b, 144, 194, "F1", "Bypass OL")
    for x in px_b:
        inner += _wire(x, 194, x, 208, GREEN, 1.3)
    inner += _iec_contactor_poles(px_b, 208, 250, "KM-BP", "Bypass", [GREEN, GREEN, GREEN])
    inner += _iec_interlock_h(160, 236, 229, "M.INT")

    # Merge KM-D and KM-BP to X1
    for i in range(3):
        my = 256 + i * 5
        inner += _wire(px_d[i], 250, px_d[i], 284, pcols[i], 1.4)
        inner += _wire(px_b[i], 250, px_b[i], my, GREEN, 1.2)
        inner += _wire(px_b[i], my, px_d[i], my, GREEN, 1.2)
        inner += _dot(px_d[i], my, GREEN)

    inner += _dot(200, ym["PE"], PE_COL)
    inner += _wire(200, ym["PE"], 200, 284, PE_COL, 1.3, dash="3,2")
    inner += _iec_terminal_row([95, 120, 145, 200], 292, "X1", 1, ["U1", "V1", "W1", "PE"])
    inner += _iec_motor(130, 355, r=20, tag="M1", sub="24/7", lead_xs=px_d, lead_labels=["U1", "V1", "W1"], pe_x=200)
    inner += _txt(296, 355, "ممنوع غلق KM-D و KM-BP معاً!", size=6.8, color=RED, bold=True, rtl=True)

    inner += _wire(406, 26, 406, 400, LINE, 1.2, dash="4,3")

    # Control right: 3-position selector VFD / OFF / BYPASS + Mutual NC interlock
    inner += _txt(578, 30, "سلسلة الإنترلوك الكهربائي ومفتاح الاختيار (VFD / OFF / BYPASS)", size=7.5, color=RED, bold=True, rtl=True)
    inner += _wire(418, 52, 742, 52, CTRL_COL, 1.5)
    inner += _wire(418, 374, 742, 374, N_COL, 1.5)
    inner += _txt(416, 54, "L-C", size=6.6, color=CTRL_COL, anchor="end", bold=True, mono=True)
    inner += _txt(416, 376, "N", size=6.6, color=N_COL, anchor="end", bold=True, mono=True)

    inner += _iec_fuse_v(438, 52, 96, "Q2", "2A")
    inner += _iec_pb_h(438, 515, 110, "S0", ("11", "12"), kind="estop")
    inner += _wire(438, 96, 438, 110, CTRL_COL, 1.3)
    inner += _wire_tag(530, 110, "C2", CTRL_COL)

    inner += _iec_device_box(548, 86, 186, 44, "S1: 3-POS SELECTOR", "مفتاح اختيار مسار التشغيل", "Pos1: VFD · Pos0: OFF · Pos2: BYPASS", "#FFF7ED", ORANGE)

    # Branch Drive (x=515)
    inner += _wire(590, 130, 590, 154, ORANGE, 1.3)
    inner += _wire(590, 154, 505, 154, ORANGE, 1.3)
    inner += _iec_contact_v(505, 154, 210, "KM-BP", ("21", "22"), nc=True, color=RED)
    inner += _wire_tag(505, 222, "C6", ORANGE)
    inner += _iec_coil(505, 245, "KM-D", "Drive", ORANGE)
    inner += _wire(505, 253, 505, 374, N_COL, 1.3)

    # Branch Bypass (x=665)
    inner += _wire(680, 130, 680, 154, GREEN, 1.3)
    inner += _iec_contact_v(680, 154, 200, "F1", ("95", "96"), nc=True, color=RED)
    inner += _iec_contact_v(680, 200, 246, "KM-D", ("21", "22"), nc=True, color=RED)
    inner += _wire_tag(680, 258, "C7", GREEN)
    inner += _iec_coil(680, 282, "KM-BP", "Bypass", GREEN)
    inner += _wire(680, 290, 680, 374, N_COL, 1.3)

    inner += _iec_device_box(422, 310, 314, 48, "VFD SIGNALS & PID (X2:1–6)", "حساس الضغط 4–20mA + أمر تشغيل VFD (يُفصل عند التحويل لـ Bypass)", "DI1 · AI1 · GND · RS-485", "#EEF2FF", BLUE)

    ga = _ga_panel_layout(
        [[("Q1 MCCB", 38, BLUE), ("EMC Choke", 34, NAVY), ("Q2", 14, RED)],
         [("Tier-1 VFD", 52, ORANGE), ("F1 OL", 24, RED)],
         [("KM-D", 28, ORANGE), ("KM-BP", 28, GREEN), ("T-Stat", 20, GREEN)]],
        [("VFD HMI", BLUE), ("VFD/0/BP", ORANGE), ("S0 EST", RED), ("H1 VFD", ORANGE), ("H2 BYP", GREEN), ("Fan+Filt", GREEN)],
        "IP54 · 600×1000×300 mm",
    )
    return {
        "dwg_no": "SH-AB-06",
        "title_ar": "لوحة VFD الفئة الأولى الممتازة (Tier 1 + Bypass)",
        "title_en": "Tier-1 VFD Panel with Interlocked Bypass",
        "supply_spec": "380V 3Ph+PE · Dual Path",
        "ctrl_spec": "220VAC + 24VDC · Mutual NC",
        "enclosure_spec": "IP54 · 600×1000×300 mm",
        "schematic_svg": _svg_wrap(inner, 760, 404),
        "ga_svg": ga,
        "terminals": [
            ("X1:1–4", "U1/V1/W1/PE", "خارج مشترك KM-D // KM-BP", "المحرك الحرج 24/7"),
            ("X2:1–3", "AI1 / +24V", "مدخل VFD التماثلي", "حساس الضغط 4–20mA (معزول EMC)"),
            ("X2:4–6", "DI1 / RS485", "أمر التشغيل والشبكة", "عوامة / BMS / SCADA"),
            ("Interlock", "21–22 NC", "KM-D ↔ KM-BP", "إنترلوك ميكانيكي + كهربائي إلزامي"),
        ],
        "trace_steps": [
            ("مسار الإنفرتر (Normal)", "Q1 ← ملف الخنق ← VFD ← KM-D (عبر KM-BP 21–22 NC) ← X1 ← المحرك"),
            ("مسار الطوارئ (Bypass)", "تحويل S1 إلى BYPASS يفصل KM-D أولاً ثم يشغل F1 + KM-BP (عبر KM-D 21–22 NC)"),
            ("الأمان الحرج", "لا يدخل KM-BP أبداً مع KM-D حتى لا يرجع 380V على ترانزستورات IGBT للإنفرتر"),
        ],
    }


def _ab_ats() -> dict:
    inner = _cad_header_band(6, 4, 748, "مخطط As-Built لوحة التحويل التلقائي (ATS — 4-Pole Grid / Generator)", "DWG: SH-AB-07 · AUTOMATIC TRANSFER SWITCH", NAVY)
    inner += _sec_sub_rtl(12, 22, 365, "دائرة القوى (4-Pole Mains ↔ Generator + Mechanical Interlock)", NAVY)
    # Two independent 4P sources at top
    inner += _iec_device_box(22, 40, 152, 28, "MAINS (الشبكة)", "L1-L2-L3-N (380/220V)", "", "#EEF2FF", BLUE)
    inner += _iec_device_box(212, 40, 156, 28, "GENERATOR (المولد)", "L1-L2-L3-N (380/220V)", "", "#FFF7ED", ORANGE)

    px_m = [44, 72, 100, 128]
    px_g = [234, 262, 290, 318]
    cols4 = [L1_COL, L2_COL, L3_COL, N_COL]
    for i in range(4):
        inner += _wire(px_m[i], 68, px_m[i], 88, cols4[i], 1.4)
        inner += _wire(px_g[i], 68, px_g[i], 88, cols4[i], 1.4)

    inner += _iec_breaker_poles(px_m, 88, 134, "Q1", "4P", cols4)
    inner += _iec_breaker_poles(px_g, 88, 134, "Q2", "4P", cols4)
    inner += _iec_contactor_poles(px_m, 146, 198, "KM-M", "Mains 4P", cols4)
    inner += _iec_contactor_poles(px_g, 146, 198, "KM-G", "Gen 4P", cols4)
    for i in range(4):
        inner += _wire(px_m[i], 134, px_m[i], 146, cols4[i], 1.4)
        inner += _wire(px_g[i], 134, px_g[i], 146, cols4[i], 1.4)
    inner += _iec_interlock_h(140, 222, 172, "M.INT")

    # Common Load Busbar L1/L2/L3/N
    for i in range(4):
        by = 216 + i * 10
        inner += _wire(px_m[i], 198, px_m[i], by, cols4[i], 1.4)
        inner += _wire(px_g[i], 198, px_g[i], by, cols4[i], 1.4)
        inner += _wire(34, by, 355, by, cols4[i], 1.8)
        inner += _dot(px_m[i], by, cols4[i])
        inner += _dot(px_g[i], by, cols4[i])
    inner += _txt(26, 218, "L1", size=6.2, color=L1_COL, anchor="end", bold=True, mono=True)
    inner += _txt(26, 228, "L2", size=6.2, color=L2_COL, anchor="end", bold=True, mono=True)
    inner += _txt(26, 238, "L3", size=6.2, color=L3_COL, anchor="end", bold=True, mono=True)
    inner += _txt(26, 248, "N", size=6.2, color=N_COL, anchor="end", bold=True, mono=True)
    inner += _txt(195, 260, "بارات الأحمال المشتركة (Common Load Copper Busbar)", size=6.8, color=GREEN, bold=True, rtl=True)

    # Load Outgoing X1
    lx = [125, 160, 195, 230]
    for i in range(4):
        by = 216 + i * 10
        inner += _dot(lx[i], by, cols4[i])
        inner += _wire(lx[i], by, lx[i], 292, cols4[i], 1.4)
    inner += _iec_terminal_row(lx, 300, "X1", 1, ["L1", "L2", "L3", "N"])
    inner += _iec_device_box(76, 326, 238, 42, "LOAD / MAIN MDB", "تغذية أحمال المصنع أو المبنى", "100A – 800A (عراوي نحاس + بارة PE مستقلة)", "#F0FDF4", GREEN)

    inner += _wire(380, 26, 380, 400, LINE, 1.2, dash="4,3")

    # Control right: Sensing fuses + ATS Controller + Mutual NC Interlocks + Remote Start + Charger
    inner += _txt(566, 30, "دائرة القياس والتحكم (Sensing Fuses + ATS Controller + Interlock)", size=7.4, color=ORANGE, bold=True, rtl=True)
    inner += _iec_device_box(394, 46, 166, 46, "MAINS SENSING", "فيوزات قياس الشبكة (3×2A)", "L1-L2-L3-N → أطراف U1/V1/W1/N1", "#EEF2FF", BLUE)
    inner += _iec_device_box(572, 46, 166, 46, "GEN SENSING", "فيوزات قياس المولد (3×2A)", "L1-L2-L3-N → أطراف U2/V2/W2/N2", "#FFF7ED", ORANGE)
    inner += _wire(477, 92, 477, 114, BLUE, 1.3)
    inner += _wire(655, 92, 655, 114, ORANGE, 1.3)

    inner += _iec_device_box(394, 114, 344, 58, "ATS CONTROLLER (LOVATO / TENSE / DSE)", "متحكم التحويل التلقائي الرقمي", "Auto / Manual / Test · زمن تثبيت الشبكة 30s · زمن تسخين المولد 15s", "#FFF7ED", ORANGE)

    # Interlocked outputs to KM-M and KM-G coils
    inner += _wire(460, 172, 460, 198, BLUE, 1.3)
    inner += _iec_contact_v(460, 198, 246, "KM-G", ("21", "22"), nc=True, color=RED)
    inner += _wire_tag(460, 256, "C1", BLUE)
    inner += _iec_coil(460, 280, "KM-M", "Mains", BLUE)
    inner += _wire(460, 288, 460, 314, N_COL, 1.3)

    inner += _wire(565, 172, 565, 198, ORANGE, 1.3)
    inner += _iec_contact_v(565, 198, 246, "KM-M", ("21", "22"), nc=True, color=RED)
    inner += _wire_tag(565, 256, "C2", ORANGE)
    inner += _iec_coil(565, 280, "KM-G", "Gen", ORANGE)
    inner += _wire(565, 288, 565, 314, N_COL, 1.3)

    # Remote Start + Battery Charger X2
    inner += _wire(675, 172, 675, 210, GREEN, 1.3)
    inner += _iec_device_box(620, 210, 118, 46, "REMOTE START", "تشغيل المولد (Dry)", "X2:1–2 (NO/COM)", "#F0FDF4", GREEN)
    inner += _iec_device_box(620, 266, 118, 46, "FLOAT CHARGER", "شاحن بطارية 12/24V", "X2:3–4 (+ / -)", SLATE, NAVY)

    inner += _iec_terminal_row([435, 495, 555, 635, 695], 340, "X2", 1, ["X2:1", "X2:2", "X2:3", "X2:4", "X2:5"])
    inner += _txt(565, 368, "X2:1–2 تشغيل المولد · X2:3–4 شاحن البطارية · X2:5–6 طوارئ/حريق", size=6.2, color=MUTED, rtl=True)

    ga = _ga_panel_layout(
        [[("Q1 Mains 4P", 38, BLUE), ("Q2 Gen 4P", 38, ORANGE)],
         [("KM-Mains 4P", 36, BLUE), ("KM-Gen 4P", 36, ORANGE)],
         [("Fuses 2A", 24, RED), ("Charger", 26, NAVY), ("Busbar", 26, GREEN)]],
        [("ATS Ctrl", ORANGE), ("Mains OK", BLUE), ("Gen OK", AMBER), ("Load M/G", GREEN), ("S0 EST", RED), ("Test SW", NAVY)],
        "IP54 · 600×800×300 mm",
    )
    return {
        "dwg_no": "SH-AB-07",
        "title_ar": "لوحة التحويل التلقائي (ATS Transfer Panel)",
        "title_en": "Automatic Transfer Switch (ATS)",
        "supply_spec": "Mains + Gen (4P 380/220V)",
        "ctrl_spec": "ATS Ctrl + Sensing Fuses",
        "enclosure_spec": "IP54 · 600×800×300 mm",
        "schematic_svg": _svg_wrap(inner, 760, 404),
        "ga_svg": ga,
        "terminals": [
            ("Mains/Gen", "L1–L3+N", "دخل Q1 (شبكة) ودخل Q2 (مولد)", "كابلات الشبكة العمومية والمولد"),
            ("X1:1–4", "Load", "بارات الأحمال المشتركة", "إلى لوحة التوزيع الرئيسية MDB/SDB"),
            ("X2:1–2", "REM-1/2", "نقطة جافة بمتحكم ATS", "كابل إشارة تشغيل المولد (Remote Start)"),
            ("X2:3–4", "+B / -B", "خرج شاحن البطارية 12/24V", "أقطاب بطارية المولد الاحتياطي"),
        ],
        "trace_steps": [
            ("مسار القوى 4-Pole", "مصدر الشبكة ← Q1 ← KM-M // مصدر المولد ← Q2 ← KM-G ← البارات المشتركة ← الأحمال X1"),
            ("التحويل والإنترلوك", "مراقبة الفازات عبر فيوزات 2A ← عند انقطاع الشبكة يفتح KM-M ثم يرسل X2:1–2 لتشغيل المولد ثم يغلق KM-G"),
            ("الحماية القصوى", "إنترلوك ميكانيكي + كهربائي NC متبادل يمنع تماماً التقاء كهرباء الشبكة مع المولد"),
        ],
    }


def _ab_plc() -> dict:
    inner = _cad_header_band(6, 4, 748, "مخطط As-Built لوحة الأتمتة والتحكم المنطقي (PLC / HMI + 24VDC)", "DWG: SH-AB-08 · INDUSTRIAL PLC & HMI PANEL", NAVY)
    # Top row: Power Distribution 220VAC -> SMPS 24VDC -> 24V Fuses -> Safety Relay E-Stop
    inner += _txt(380, 30, "1. تغذية 24VDC ودائرة إيقاف الطوارئ السلكية (24VDC Power + Hardwired Safety E-Stop)", size=7.8, color=NAVY, bold=True, rtl=True)
    inner += _iec_device_box(16, 42, 86, 44, "Q1 (6A)", "220VAC دخل", "L / N / PE", "#FEF2F2", RED)
    inner += _wire(102, 64, 124, 64, CTRL_COL, 1.5)
    inner += _iec_device_box(124, 42, 118, 44, "SMPS 24VDC", "Mean Well 5–10A", "+24V / 0V Clean", "#EEF2FF", BLUE)
    inner += _wire(242, 56, 268, 56, DC_POS, 1.5)
    inner += _wire(242, 74, 595, 74, DC_NEG, 1.3)
    inner += _iec_device_box(268, 42, 130, 44, "24V FUSES", "فيوزات توزيع منفصلة", "F1:PLC · F2:HMI · F3:I/O", SLATE, NAVY)
    inner += _wire(398, 56, 422, 56, DC_POS, 1.5)
    inner += _iec_pb_h(422, 488, 56, "S0", ("11", "12"), kind="estop")
    inner += _wire(488, 56, 512, 56, RED, 1.5)
    inner += _iec_device_box(512, 42, 228, 44, "SAFETY RELAY / MCR (K0)", "قاطع أمان مخارج الطوارئ سلكياً", "يفصل تغذية مخارج الريليهات مستقلاً عن البرنامج", "#FEF2F2", RED)

    # Middle: PLC CPU + HMI + Analog
    inner += _iec_device_box(220, 112, 236, 76, "PLC CPU (SIEMENS S7-1200 / DELTA)", "وحدة التحكم المنطقي القابل للبرمجة", "DI0..DI7 (24V) · AI0..AI1 (4-20mA) · DO0..DO7 · Port: RS-485 / LAN", "#FFF7ED", ORANGE)
    inner += _wire(456, 150, 510, 150, ORANGE, 1.6, dash="4,2")
    inner += _txt(483, 144, "LAN/485", size=6.2, color=ORANGE, bold=True, mono=True)
    inner += _iec_device_box(510, 118, 228, 64, "HMI TOUCHSCREEN (7\"/10\")", "شاشة التشغيل والمراقبة (عربي/إنجليزي)", "تغذية 24VDC (F2) · عرض الأعطال والعدادات", "#F0FDF4", GREEN)

    # Field Inputs left/bottom (X1) -> PLC DI/AI
    inner += _iec_device_box(16, 112, 176, 76, "FIELD INPUTS (X1:1–10)", "مداخل الحساسات والمفاتيح", "Proximity PNP · Limit SW · أزرار · 4–20mA", "#EEF2FF", BLUE)
    inner += _wire(192, 138, 220, 138, DC_POS, 1.5)
    inner += _wire_tag(206, 128, "DI", BLUE)
    inner += _wire(192, 165, 220, 165, GREEN, 1.5)
    inner += _wire_tag(206, 176, "AI", GREEN)

    # Bottom: PLC DO -> Interposing Relays K1..K6 -> Field Actuators X2
    inner += _wire(338, 188, 338, 214, ORANGE, 1.6)
    inner += _wire(110, 214, 640, 214, ORANGE, 1.5)
    inner += _txt(375, 208, "DO0..DO7 (24VDC عبر Safety MCR K0)", size=6.5, color=RED, bold=True, rtl=True)

    relays = [("K1", "موتور 1"), ("K2", "موتور 2"), ("K3", "سولينويد 1"), ("K4", "سولينويد 2"), ("K5", "سخان/إنفرتر"), ("K6", "سارينة إنذار")]
    rxs: list[float] = []
    for idx, (rk, rlbl) in enumerate(relays):
        rx = 72 + idx * 116
        rxs.append(rx)
        inner += _dot(rx, 214, ORANGE)
        inner += _wire(rx, 214, rx, 232, ORANGE, 1.3)
        inner += _iec_device_box(rx - 44, 232, 88, 44, rk, rlbl, "24VDC Coil → 220V NO", SLATE, NAVY)
        inner += _wire(rx, 276, rx, 304, CTRL_COL, 1.3)

    inner += _iec_terminal_row(rxs, 310, "X2", 1, [f"X2:{i+1}" for i in range(6)])
    inner += _iec_device_box(16, 336, 724, 48, "ZERO-CLUTTER PLC WIRING & TAGGING STANDARD", "مجرى مخصص لأسلاك 24VDC والحساسات مفصول تماماً عن مجرى 220/380VAC · ترقيم مطابق للبرنامج (I0.0..Q0.7) · ريليهات عزل K1..K6 لحماية مخارج الـ PLC", "نسخة البرنامج + As-Built داخل الباب", "#EEF2FF", BLUE)

    ga = _ga_panel_layout(
        [[("Q1", 14, RED), ("SMPS 24V", 28, BLUE), ("F1-F3", 20, NAVY), ("K0 MCR", 20, RED)],
         [("PLC CPU + I/O Modules", 82, ORANGE)],
         [("K1", 12, NAVY), ("K2", 12, NAVY), ("K3", 12, NAVY), ("K4", 12, NAVY), ("K5", 12, NAVY), ("K6", 12, NAVY)]],
        [("HMI 7\"/10\"", GREEN), ("S0 EST", RED), ("Auto/Man", BLUE), ("H1 RUN", GREEN), ("H2 FLT", RED), ("USB Port", NAVY)],
        "IP54 · 600×800×250 mm",
    )
    return {
        "dwg_no": "SH-AB-08",
        "title_ar": "لوحة الأتمتة والتحكم المنطقي (PLC / HMI)",
        "title_en": "Industrial PLC & HMI Panel",
        "supply_spec": "220VAC → 24VDC SMPS",
        "ctrl_spec": "24VDC Isolated + MCR E-Stop",
        "enclosure_spec": "IP54 · 600×800×250 mm",
        "schematic_svg": _svg_wrap(inner, 760, 404),
        "ga_svg": ga,
        "terminals": [
            ("X1:1–8", "I0.0–I0.7", "مداخل الـ PLC الرقمية", "حساسات Proximity / مفاتيح حد / أزرار"),
            ("X1:9–10", "AI0 (+24/0V)", "المدخل التماثلي", "حساس ضغط أو حرارة 4–20mA (شيلد)"),
            ("X2:1–6", "Q0.0–Q0.5", "نقاط مخارج ريليهات K1–K6", "كونتاكتورات المواتير وصمامات السولينويد"),
            ("Port", "ETH / 485", "منفذ الشبكة بالـ CPU", "شاشة HMI + ربط SCADA / VFD"),
        ],
        "trace_steps": [
            ("مسار التغذية 24VDC", "220VAC ← Q1 ← SMPS Mean Well ← فيوزات F1 (CPU) و F2 (HMI) و F3 (I/O)"),
            ("مسار الإشارة والقرار", "حساس الميدان ← X1 ← دخل PLC ← معالجة البرنامج + شاشة HMI ← خرج DO ← ريليه عزل K1..K6 ← X2"),
            ("أمان الطوارئ السلكي", "الضغط على E-Stop (S0) يقطع تغذية K0 (MCR) فيفصل جميع المخارج فوراً بدون انتظار البرنامج"),
        ],
    }


def _ab_mdb() -> dict:
    inner = _cad_header_band(6, 4, 748, "المخطط الأحادي As-Built للوحة التوزيع الرئيسية (MDB Single-Line)", "DWG: SH-AB-09 · MAIN DISTRIBUTION BOARD (MDB)", NAVY)
    inner += _txt(380, 30, "مخطط التوزيع الأحادي والقياس والحماية (400V 3Ph+N+PE · 250A–1600A)", size=7.8, color=NAVY, bold=True, rtl=True)

    # Top incoming transformer feeder
    inner += _iec_device_box(276, 42, 208, 34, "INCOMING FEEDER", "تغذية المحول / المولد الرئيسي", "400V 3Ph+N+PE · كابل مدرع", "#EEF2FF", BLUE)
    inner += _wire(380, 76, 380, 96, RED, 2.8)
    inner += _iec_breaker_poles([380], 96, 138, "Q0", "ACB/MCCB 4P", [RED], ["IN"], ["OUT"])
    inner += _txt(406, 118, "36–65 kA", size=6.6, color=RED, anchor="start", bold=True, mono=True)
    inner += _wire(380, 138, 380, 186, RED, 2.8)

    # CTs on main vertical trunk + branch to Analyzer + Test Block
    inner += _iec_ct(380, 156, "3×CT")
    inner += _wire(402, 156, 512, 156, BLUE, 1.3, dash="3,2")
    inner += _iec_device_box(512, 136, 224, 42, "DIGITAL ANALYZER + TEST BLOCK", "محلل الشبكة (V / A / kW / PF)", "روزتة قصر CTs + فيوزات فولت 3×2A", "#EEF2FF", BLUE)

    # Surge Arrester SPD & Phase Lamps left branch
    inner += _dot(380, 168, RED)
    inner += _wire(380, 168, 228, 168, RED, 1.4)
    inner += _iec_device_box(24, 136, 204, 42, "SPD TYPE 1+2 + PILOT LAMPS", "مانع صواعق + لمبات R/S/T", "فيوز حماية 32A للـ SPD + تأريض PE", "#FEF2F2", RED)

    # Main Copper Busbars (L1/L2/L3/N/PE)
    inner += _wire(30, 194, 730, 194, ORANGE, 4.2)
    inner += _txt(380, 188, "بارات النحاس الإلكتروليتي الرئيسية (Main Copper Busbars — L1 / L2 / L3 + N + PE)", size=7.2, color=NAVY, bold=True, rtl=True)

    # 5 Outgoing MCCB Feeders
    feeders = [
        ("Q1", "MCCB 160–400A", "لوحة التوزيع SDB", "X1:1", BLUE),
        ("Q2", "MCCB 100–250A", "لوحة المحركات / VFD", "X1:2", ORANGE),
        ("Q3", "MCCB 63–160A", "لوحة مكثفات PFC", "X1:3", GREEN),
        ("Q4", "MCCB 63–160A", "التكييف والغلايات", "X1:4", NAVY),
        ("Q5", "SPARE 20%", "توسع مستقبلي", "X1:5", MUTED),
    ]
    for idx, (qtag, qrate, qdest, qterm, qcol) in enumerate(feeders):
        fx = 88 + idx * 146
        inner += _dot(fx, 194, NAVY, r=2.8)
        inner += _wire(fx, 194, fx, 214, qcol, 2.0)
        inner += _iec_breaker_poles([fx], 214, 256, qtag, "", [qcol], ["1-3-5"], ["2-4-6"])
        inner += _wire(fx, 256, fx, 286, qcol, 1.8)
        inner += _iec_terminal_row([fx], 292, "X1", idx + 1, [qterm])
        inner += _iec_device_box(fx - 60, 314, 120, 44, qrate, qdest, "عراوي نحاس + غطاء شفاف", SLATE, qcol)

    inner += _txt(380, 384, "الربط بعزم Torque Wrench محدد + غطاء بليكسي جلاس أمام البارات + ربط أرضي الباب المرن", size=7.0, color=RED, bold=True, rtl=True)

    ga = _ga_panel_layout(
        [[("Q0 Main ACB/MCCB", 58, RED), ("CTs+SPD", 24, BLUE)],
         [("Main Copper Busbar + Plexi", 82, ORANGE)],
         [("Q1", 16, BLUE), ("Q2", 16, ORANGE), ("Q3", 16, GREEN), ("Q4", 16, NAVY), ("Q5", 12, MUTED)]],
        [("Analyzer", BLUE), ("R-S-T", RED), ("Q0 Handle", RED), ("Emerg PB", RED), ("Nameplate", NAVY), ("Vent", GREEN)],
        "IP54 · 800×1800×400 mm",
    )
    return {
        "dwg_no": "SH-AB-09",
        "title_ar": "لوحة التوزيع الرئيسية (MDB)",
        "title_en": "Main Distribution Board (MDB)",
        "supply_spec": "400V 3Ph+N+PE (250–1600A)",
        "ctrl_spec": "CTs + Analyzer + SPD",
        "enclosure_spec": "IP54 · Free-Standing",
        "schematic_svg": _svg_wrap(inner, 760, 404),
        "ga_svg": ga,
        "terminals": [
            ("IN-BUS", "400V 3Ph+N", "دخل القاطع الرئيسي Q0", "كابل المحول / لوحة ATS الرئيسية"),
            ("X1:1–2", "Q1 / Q2", "مغذيات MCCB الرئيسية", "لوحة SDB الإنتاج + لوحة المحركات"),
            ("X1:3–4", "Q3 / Q4", "مغذيات فرعية عالية", "لوحة PFC المكثفات + التكييف/الغلايات"),
            ("CT-BLK", "S1 / S2", "محولات التيار 3×CT", "روزتة اختبار القصر → محلل الطاقة"),
        ],
        "trace_steps": [
            ("مسار التوزيع الرئيسي", "المحول ← Q0 الرئيسي ← محولات التيار 3×CT ← بارات النحاس الرئيسية ← مغذيات Q1..Q5"),
            ("القياس والحماية", "محولات التيار تغذي Analyzer عبر روزتة قصر آمنة · ومانع الصواعق SPD يحمي البارات من التمور"),
            ("معيار التقفيل", "تشكيل البارات بعزل حراري / غطاء شفاف أمامي + جدول أحمال معتمَد داخل الباب"),
        ],
    }


def _ab_sdb() -> dict:
    inner = _cad_header_band(6, 4, 748, "مخطط As-Built لوحة التوزيع الفرعية وموازنة الفازات (SDB / DB)", "DWG: SH-AB-10 · SUB-DISTRIBUTION BOARD (SDB/DB)", NAVY)
    inner += _txt(380, 30, "موازنة الأحمال بين الفازات L1 / L2 / L3 + حماية التسريب الأرضي (RCCB 30mA / 300mA)", size=7.6, color=NAVY, bold=True, rtl=True)

    # Top bus from MDB -> Q0 Main 4P -> Distribution Bars
    inner += _iec_device_box(20, 46, 134, 42, "FROM MDB", "كابل التغذية من MDB", "3Ph + N + PE", "#EEF2FF", BLUE)
    inner += _wire(154, 67, 184, 67, RED, 2.0)
    inner += _iec_device_box(184, 46, 136, 42, "Q0 MAIN (4P)", "قاطع رئيسي 63–250A", "MCCB / Isolator", "#FFF7ED", ORANGE)
    inner += _wire(320, 67, 354, 67, RED, 2.0)
    inner += _iec_device_box(354, 46, 200, 42, "COMB BUSBARS (L1/L2/L3)", "بارات التوزيع وموازنة الفازات", "توزيع متوازن ~33% لكل فازة", SLATE, NAVY)
    inner += _wire(554, 58, 584, 58, N_COL, 1.8)
    inner += _wire(554, 76, 584, 76, PE_COL, 1.8, dash="3,2")
    inner += _iec_device_box(584, 44, 154, 46, "ISOLATED N & PE BARS", "بارة N معزولة + بارة PE", "أزرق معزول / أصفر×أخضر للباب", "#F0FDF4", GREEN)

    # 3 Distribution Branches down
    branches = [
        (130, "L1/L2/L3", "NO RCCB / 300mA", "مجموعة الإضاءة (Lighting)", "MCB 10A / 16A (Type B/C)", "سلك 1.5 – 2.5 mm²", "X1:L1..L6", GREEN),
        (380, "RCCB 30mA", "حماية الأفراد من الصعق", "مجموعة البرايز والمكاتب (Sockets)", "MCB 16A / 20A (Type C)", "سلك 2.5 – 4.0 mm²", "X1:S1..S8", BLUE),
        (630, "RCCB 300mA", "حماية الحريق والماكينات", "مجموعة التكييف والقوى (AC/Power)", "MCB 25A – 63A (1P/3P)", "سلك 4.0 – 16 mm²", "X1:P1..P4", ORANGE),
    ]
    for bx, rccb_lbl, rccb_sub, grp_title, mcb_spec, wire_spec, term_lbl, col in branches:
        inner += _wire(bx, 88, bx, 122, col, 1.8)
        inner += _iec_device_box(bx - 102, 122, 204, 42, rccb_lbl, rccb_sub, "فصل تام لبارة N بعد كل RCCB", "#FEF2F2" if "30mA" in rccb_lbl else SLATE, col)
        inner += _wire(bx, 164, bx, 186, col, 1.8)
        inner += _iec_device_box(bx - 102, 186, 204, 56, grp_title, mcb_spec, wire_spec, "#FFFFFF", col)
        inner += _wire(bx, 242, bx, 266, col, 1.6)
        inner += _iec_terminal_row([bx - 42, bx, bx + 42], 272, "X1", 1, [term_lbl, "N", "PE"])

    inner += _iec_device_box(20, 306, 718, 72, "PHASE BALANCING & CIRCUIT DIRECTORY STANDARD", "توزيع الدوائر بالتبادل (R-S-T) عبر Comb Busbar لمنع تيار النيوترال الزائد · تخصيص بارة نيوترال مستقلة بعد كل قاطع تسريب أرضي RCCB لعدم حدوث فصل كاذب (Nuisance Tripping)", "لصق جدول الدوائر (Circuit Schedule) على الوجه الداخلي لباب اللوحة باللغتين", "#EEF2FF", BLUE)

    ga = _ga_panel_layout(
        [[("Q0 Main 4P", 42, ORANGE), ("SPD", 20, RED)],
         [("RCCB", 18, RED), ("MCB L1..L6 (Lighting)", 60, GREEN)],
         [("RCCB", 18, RED), ("MCB S1..P4 (Sockets/AC)", 60, BLUE)]],
        [("Q0 Handle", ORANGE), ("R-S-T", RED), ("Door Lock", NAVY), ("Earth Link", GREEN), ("Directory", BLUE), ("Warning", RED)],
        "IP42/54 · 400×600×180 mm",
    )
    return {
        "dwg_no": "SH-AB-10",
        "title_ar": "لوحة التوزيع الفرعية (SDB / DB)",
        "title_en": "Sub-Distribution Board (SDB/DB)",
        "supply_spec": "380/220V 3Ph+N+PE (63–250A)",
        "ctrl_spec": "RCCB 30mA + Phase Balance",
        "enclosure_spec": "IP42/54 · Flush or Surface",
        "schematic_svg": _svg_wrap(inner, 760, 404),
        "ga_svg": ga,
        "terminals": [
            ("IN-Q0", "L1–L3+N", "دخل القاطع الرئيسي 4P", "كابل التغذية القادم من لوحة MDB"),
            ("X1:L1..L6", "1.5–2.5mm²", "قواطع MCB 10/16A", "دوائر الإضاءة موزعة على 3 فازات"),
            ("X1:S1..S8", "2.5–4mm²", "خارج RCCB 30mA + MCB", "دوائر البرايز والمكاتب والورش"),
            ("X1:P1..P4", "4–16mm²", "قواطع 25–63A (1P/3P)", "وحدات التكييف والماكينات الصغيرة"),
        ],
        "trace_steps": [
            ("مسار التوزيع", "كابل MDB ← القاطع الرئيسي Q0 (4P) ← بارات التوزيع (R-S-T) ← القواطع الفرعية MCB ← الروزتات X1"),
            ("عزل النيوترال للـ RCCB", "كل قاطع RCCB له بارة نيوترال (N) مستقلة عن باقي الدوائر حتى لا يفصل بالخطأ"),
            ("التأريض وموازنة الحمل", "تأريض جسم اللوحة والباب بسلك مرن + جدول دوائر مرقّم داخل الباب لتسهيل الصيانة"),
        ],
    }


def _ab_bms() -> dict:
    inner = _cad_header_band(6, 4, 748, "مخطط As-Built لوحة إدارة المباني (BMS / DDC Interface Cabinet)", "DWG: SH-AB-11 · BUILDING MANAGEMENT SYSTEM (BMS)", NAVY)
    inner += _txt(380, 30, "فصل الجهد المنخفض (24VAC / 24VDC) عن 230VAC + ترقيم جدول النقاط (Point Schedule)", size=7.6, color=NAVY, bold=True, rtl=True)

    # Top power & controller row
    inner += _iec_device_box(18, 44, 152, 52, "POWER & ISOLATION", "تغذية 230VAC → محولات", "Q1 6A → 24VAC (محابس) + 24VDC", "#EEF2FF", BLUE)
    inner += _wire(170, 70, 198, 70, BLUE, 1.6)
    inner += _iec_device_box(198, 44, 212, 52, "DDC CONTROLLER", "متحكم الـ BMS (Honeywell/Sch.)", "CPU + UI / DI / DO / AO Modules", "#FFF7ED", ORANGE)
    inner += _wire(410, 70, 438, 70, ORANGE, 1.6, dash="4,2")
    inner += _iec_device_box(438, 44, 146, 52, "BACNET / MODBUS", "شبكة الربط المركزية", "BACnet IP (RJ45) / MS/TP RS-485", "#F0FDF4", GREEN)
    inner += _iec_device_box(596, 44, 146, 52, "DOOR HOA SWITCHES", "مفاتيح الباب (Hand-Off-Auto)", "تحكم يدوي طارئ + لمبات بيان", SLATE, NAVY)

    # 4 Dedicated Field Terminal Columns: DI, DO, AI, AO
    cols_data = [
        ("X-DI (حالات)", "مداخل رقمية", "Pump Run · Filter DP · Flow SW", "0V / DI1..DI8", BLUE, "#EEF2FF"),
        ("X-DO (أوامر)", "مخارج عبر ريليهات K1..K4", "عزل 24V عن دوائر 220V للمضخات", "K1..K4 NO/COM", ORANGE, "#FFF7ED"),
        ("X-AI (حساسات)", "مداخل تماثلية", "حرارة NTC/PT1000 · ضغط 0–10V", "AI1..AI4 / GND", GREEN, "#F0FDF4"),
        ("X-AO (محابس)", "مخارج تماثلية 0–10V", "فتح محابس Chilled Water · VFD", "AO1..AO4 / 24VAC", NAVY, SLATE),
    ]
    for idx, (ctag, ctitle, cdesc, cpins, ccol, cbg) in enumerate(cols_data):
        cx = 18 + idx * 184
        inner += _wire(cx + 85, 96, cx + 85, 126, ccol, 1.5)
        inner += _iec_device_box(cx, 126, 170, 68, ctag, ctitle, cdesc, cbg, ccol)
        inner += _wire(cx + 85, 194, cx + 85, 224, ccol, 1.5)
        inner += _iec_terminal_row([cx + 35, cx + 85, cx + 135], 232, ctag.split()[0], 1, [f"{ctag.split()[0]}:1", f"{ctag.split()[0]}:2", f"{ctag.split()[0]}:3"])
        inner += _txt(cx + 85, 256, cpins, size=6.2, color=ccol, bold=True, mono=True)

    inner += _iec_device_box(18, 286, 724, 92, "BMS POINT SCHEDULE & DUCT SEPARATION STANDARD", "1) ترقيم كل سلك وروزتة مطابق 100% لجدول النقاط الهندسي (e.g. AHU01-SF-STS / CHW-VLV-CMD)\n2) مجرى منفصل لجهد 230VAC ومجرى مستقل لأسلاك 24V والإشارات التماثلية وكابل الشبكة لمنع التداخل\n3) وضع نسخة من Point Schedule + مخطط As-Built داخل جيب الباب لتسليم استشاري الميكانيكا والـ BMS من أول مرة", "تجهيز اختبار محاكاة I/O قبل الشحن", "#EEF2FF", BLUE)

    ga = _ga_panel_layout(
        [[("Q1", 14, RED), ("24VAC Tx", 28, BLUE), ("24VDC", 26, NAVY)],
         [("DDC Controller + I/O", 80, ORANGE)],
         [("K1..K4 Relays", 44, ORANGE), ("T-Block", 32, BLUE)]],
        [("HOA 1", NAVY), ("HOA 2", NAVY), ("H1 RUN", GREEN), ("H2 FLT", RED), ("RJ45", BLUE), ("Nameplate", NAVY)],
        "IP54 · 500×700×200 mm",
    )
    return {
        "dwg_no": "SH-AB-11",
        "title_ar": "لوحة إدارة المباني (BMS / DDC)",
        "title_en": "Building Management System (BMS)",
        "supply_spec": "230VAC → 24VAC + 24VDC",
        "ctrl_spec": "DDC · BACnet/Modbus · HOA",
        "enclosure_spec": "IP54 · 500×700×200 mm",
        "schematic_svg": _svg_wrap(inner, 760, 404),
        "ga_svg": ga,
        "terminals": [
            ("X-DI:1–8", "STS", "مداخل الـ DDC الرقمية", "حالات تشغيل المضخات وفلاتر الهواء"),
            ("X-DO:1–8", "CMD", "نقاط ريليهات العزل K1..K4", "أوامر تشغيل لوحات التكييف والمراوح (عبر HOA)"),
            ("X-AI:1–4", "SENS", "المداخل التماثلية بالـ DDC", "حساسات حرارة وضغط مجاري الهواء والمياه"),
            ("X-AO:1–4", "0–10V", "مخارج الـ DDC + 24VAC", "محابس المياه المثلجة والدمبرات وسرعة VFD"),
        ],
        "trace_steps": [
            ("مسار التغذية المعزولة", "230VAC ← Q1 ← محول 24VAC (للمحابس) + باور 24VDC (لمتحكم DDC والريليهات)"),
            ("الأوامر والـ HOA", "أمر الـ DDC يمر عبر مفتاح الباب (Hand-Off-Auto) ثم يغذي ريليه العزل K1 ← لوحة المعدة على X-DO"),
            ("الشبكة والاختبار", "ربط BACnet/Modbus مع الحاسب المركزي ومطابقة كل نقطة 1:1 مع جدول النقاط (Point Schedule)"),
        ],
    }


def _ab_fire_alarm() -> dict:
    inner = _cad_header_band(6, 4, 748, "مخطط As-Built لوحة واجهة إنذار الحريق (Cause & Effect Matrix)", "DWG: SH-AB-12 · FIRE ALARM INTERFACE CABINET", RED)
    inner += _txt(380, 30, "استقبال إشارة لوحة إنذار الحريق (FACP) وتشغيل مصفوفة ريليهات العزل (24VDC + Battery Backup)", size=7.5, color=RED, bold=True, rtl=True)

    # Top row: FACP Input + PSU/Batteries + Monitoring
    inner += _iec_device_box(18, 44, 210, 56, "FACP TRIGGER INPUT", "إشارة لوحة إنذار الحريق", "24VDC / Dry Contact + EOL Resistor", "#FEF2F2", RED)
    inner += _wire(228, 72, 266, 72, RED, 2.0)
    inner += _wire_tag(247, 62, "TRIG", RED)
    inner += _iec_device_box(266, 44, 224, 56, "24VDC PSU + 2×12V BATTERIES", "تغذية رئيسية + بطاريات احتياط", "تحويل فوري عند انقطاع الكهرباء + مراقبة عطل", "#EEF2FF", BLUE)
    inner += _wire(490, 72, 520, 72, BLUE, 1.6)
    inner += _iec_device_box(520, 44, 222, 56, "STATUS & TEST/RESET", "حالة اللوحة وأزرار الاختبار", "Normal (أخضر) · Fire (أحمر) · Fault (أصفر)", SLATE, NAVY)

    # Relay Matrix K1..K4
    inner += _wire(123, 100, 123, 126, RED, 1.8)
    inner += _wire(123, 126, 650, 126, RED, 1.8)
    inner += _txt(380, 120, "ناقل تفعيل مصفوفة الحريق (24VDC Fire Activation Bus)", size=6.6, color=RED, bold=True, rtl=True)

    matrix = [
        ("K1 (NC)", "فصل التكييف AHU", "نقطة NC تفتح دائرة الكنترول", "X1:1–2", RED),
        ("K2 (NO)", "مراوح سحب الدخان", "نقطة NO تغلق أمر التشغيل", "X1:3–4", ORANGE),
        ("K3 (NO/NC)", "دمبرات الحريق", "تغلق/تفتح دمبرات مجاري الهواء", "X1:5–6", BLUE),
        ("K4 (NO)", "إنزال المصاعد (Recall)", "إرسال إشارة نزول للدور الأرضي", "X1:7–8", NAVY),
    ]
    for idx, (ktag, ktitle, ksub, kterm, kcol) in enumerate(matrix):
        kx = 18 + idx * 184
        inner += _dot(kx + 85, 126, RED)
        inner += _wire(kx + 85, 126, kx + 85, 148, RED, 1.4)
        inner += _iec_device_box(kx, 148, 170, 62, ktag, ktitle, ksub, "#FFF7ED" if idx % 2 else "#FEF2F2", kcol)
        inner += _wire(kx + 85, 210, kx + 85, 238, kcol, 1.5)
        inner += _iec_terminal_row([kx + 48, kx + 122], 246, "X1", 1 + idx * 2, [f"X1:{1+idx*2}", f"X1:{2+idx*2}"])

    inner += _iec_device_box(18, 286, 724, 92, "FAULT SUPERVISION & SILICONE/FR CABLE STANDARD", "1) كل ريليه مزوّد بلمبة LED داخلية وزر اختبار منفصل (Lamp/Matrix Test) للتحقق دون إطلاق سارينة المبنى\n2) كابلات الربط مع لوحة الإنذار (FACP) والمخارج الحرجة مقاومة للحريق (Fire-Resistant) مع إرسال إشارة Fault عند فصل البطاريات أو الشاحن\n3) علبة اللوحة مدهونة باللون الأحمر القياسي (RAL 3000) مع جدول مصفوفة Cause & Effect ملصق داخل الباب", "فحص كامل مع مهندس السلامة والحماية المدنية", "#FEF2F2", RED)

    ga = _ga_panel_layout(
        [[("Q1", 14, RED), ("PSU 24V", 30, BLUE), ("Batt Fuse", 22, RED)],
         [("K1", 18, RED), ("K2", 18, ORANGE), ("K3", 18, BLUE), ("K4", 18, NAVY)],
         [("2×12V Backup Batteries", 54, BLUE), ("EOL", 20, RED)]],
        [("FIRE LED", RED), ("NORM LED", GREEN), ("FAULT", AMBER), ("TEST PB", BLUE), ("RESET PB", NAVY), ("RAL 3000", RED)],
        "IP54 RAL3000 · 400×500×200",
    )
    return {
        "dwg_no": "SH-AB-12",
        "title_ar": "لوحة واجهة إنذار الحريق (Fire Alarm Interface)",
        "title_en": "Fire Alarm Interface Cabinet",
        "supply_spec": "230VAC + 24VDC Battery Backup",
        "ctrl_spec": "24VDC Relays + EOL Supervision",
        "enclosure_spec": "IP54 Red RAL 3000",
        "schematic_svg": _svg_wrap(inner, 760, 404),
        "ga_svg": ga,
        "terminals": [
            ("IN-FACP", "24VDC", "دخل إشارة الحريق + EOL", "لوحة إنذار الحريق الرئيسية FACP"),
            ("X1:1–2", "K1 NC", "نقطة فصل معزولة (Dry)", "لوحة تكييف AHU / Chiller Shutdown"),
            ("X1:3–4", "K2 NO", "نقطة تشغيل معزولة", "لوحة مراوح سحب الدخان والسلالم"),
            ("X1:5–8", "K3 / K4", "نقاط تحكم جافة", "دمبرات الحريق + لوحة المصاعد (Recall)"),
        ],
        "trace_steps": [
            ("مسار التفعيل (Trigger)", "إشارة الحريق 24VDC من FACP ← تغذي ريليهات المصفوفة K1..K4 بالتوازي مع إضاءة لمبة FIRE"),
            ("مصفوفة الأثر (Cause & Effect)", "K1 (NC) يفصل التكييف فوراً · K2 (NO) يشغّل مراوح الدخان · K3 يغلق الدمبرات · K4 ينزل المصاعد"),
            ("التغذية الاحتياطية", "بطاريات 24V تضمن استمرار عمل المصفوفة عند قطع الكهرباء العمومية عن المبنى أثناء الحريق"),
        ],
    }


def _ab_firefighting() -> dict:
    inner = _cad_header_band(6, 4, 748, "مخطط As-Built منظومة غرفة طلمبات مكافحة الحريق (Jockey / Main / Diesel)", "DWG: SH-AB-13 · FIREFIGHTING PUMP ROOM PANELS", RED)
    inner += _txt(380, 30, "تدرج التشغيل الأوتوماتيكي حسب الضغط + قفل عدم الفصل الأوتوماتيكي للطلمبة الرئيسية", size=7.5, color=RED, bold=True, rtl=True)

    # 3 Vertical Pump Panel Columns (clean outer container frames + inner details, no mid-box collision)
    pump_cols = [
        (16, 232, "1. JOCKEY PUMP (DOL)", "طلمبة تعويض الضغط (الجوكي)", "Q1 MCB → KM-J → F1 OL → M-Jockey", "تعمل أوتوماتيك عند 8 bar وتفصل 9 bar", "JOCKEY CONTROL", "PS-Jockey (X1:1–2) + Min-Run Timer", "تمنع تكرار التشغيل (Anti-Short Cycle)", [68, 112, 156, 200], "X1", ["U1", "V1", "W1", "PS-J"], BLUE, "#EEF2FF"),
        (264, 232, "2. MAIN ELECTRIC FIRE PUMP", "الطلمبة الكهربائية الرئيسية للحريق", "Q2 MCCB → Star/Delta أو Soft Start", "تعمل فوراً عند 7 bar — لا تفصل إلا يدوياً!", "LATCHED RUN (NO AUTO-STOP)", "PS-Main (X2:1–2) → Latch دائم", "لا يفصل الأوفرلود الكونتاكتور وقت الحريق (إنذار فقط!)", [316, 360, 404, 448], "X2", ["U1", "V1", "W1", "PS-M"], RED, "#FEF2F2"),
        (512, 230, "3. DIESEL PUMP CONTROLLER", "طلمبة الديزل الاحتياطية", "بطاريتان 12/24V + شاحن مزدوج A/B", "تعمل عند 6 bar أو انقطاع الكهرباء", "CRANK & START SEQUENCE", "PS-Diesel (X3:1–2) → 6 محاولات تشغيل", "مراقبة ضغط الزيت والحرارة والبطاريات", [558, 604, 650, 696], "X3", ["BAT+", "STR", "PS-D", "FLT"], ORANGE, "#FFF7ED"),
    ]
    for px0, pw, ptag, ptitle, psub, prule, ctag, ctitle, csub, txs, tpref, tlbls, pcol, pbg in pump_cols:
        inner += f'<rect x="{px0}" y="44" width="{pw}" height="198" rx="3" fill="{pbg}" stroke="{pcol}" stroke-width="1.5"/>'
        inner += _txt(px0 + 6, 56, ptag, size=7.1, color=pcol, anchor="start", bold=True, mono=True)
        inner += _fo_rtl(
            px0 + 6,
            60,
            pw - 12,
            50,
            f'<div style="font-size:8.4px;font-weight:700;color:{NAVY};">{_e(ptitle)}</div>'
            f'<div style="font-size:6.8px;color:{MUTED};margin-top:2px;">{_e(psub)}</div>'
            f'<div style="font-size:6.8px;font-weight:700;color:{pcol};margin-top:3px;">{_e(prule)}</div>',
            valign="top",
        )
        inner += _iec_device_box(px0 + 12, 120, pw - 24, 56, ctag, ctitle, csub, "#FFFFFF", pcol)
        inner += _iec_terminal_row(txs, 200, tpref, 1, tlbls)

    # Common Fire Header Pressure Bus & Remote BMS/FACP Contacts
    inner += _wire(200, 222, 200, 260, BLUE, 1.5)
    inner += _wire(448, 222, 448, 260, RED, 1.5)
    inner += _wire(650, 222, 650, 260, ORANGE, 1.5)
    inner += _iec_device_box(16, 260, 726, 52, "FIRE HEADER PRESSURE SENSING & BMS / FACP DRY CONTACTS (X4)", "خط طرد الحريق المشترك (3 مفاتيح ضغط مستقلة: 8 bar / 7 bar / 6 bar) + مخارج جافة للإنذار: Power Fail · Phase Fail · Pump Running · Low Pressure", "سارينة إنذار محلية + مفتاح Test / Auto / Manual", SLATE, NAVY)

    inner += _iec_device_box(16, 322, 726, 58, "CRITICAL FIREFIGHTING PANEL RULES (NFPA-STYLE WORKSHOP PRACTICE)", "1) لا يُركّب أوفرلود قاطع للطلمبة الرئيسية وقت الحريق — الأوفرلود يضيء لمبة وإنذار فقط  2) إيقاف الطلمبة الرئيسية يدوي فقط من زر الباب بعد انتهاء الحريق\n3) دهان الكابينة أحمر ناري RAL 3000 + سلك تغذية مقاوم للحريق مع قاطع مستقل قبل القاطع العمومي للمبنى", "اختبار تتابع الضغوط على طاولة الورشة", "#FEF2F2", RED)

    ga = _ga_panel_layout(
        [[("Q2 Main MCCB", 42, RED), ("PFR", 20, NAVY), ("Q-J", 16, BLUE)],
         [("Main Starter (Y-Δ / SS)", 54, RED), ("KM-J", 24, BLUE)],
         [("Timers", 26, ORANGE), ("Alarm Relays", 28, RED), ("Fuses", 20, NAVY)]],
        [("PWR OK", GREEN), ("PUMP RUN", RED), ("PHS FLT", AMBER), ("LOW PRS", RED), ("T/A/M SW", NAVY), ("Buzzer", RED)],
        "IP54 RAL3000 · 600×900×300",
    )
    return {
        "dwg_no": "SH-AB-13",
        "title_ar": "لوحة طلمبات مكافحة الحريق (Firefighting Pumps)",
        "title_en": "Firefighting Pump Control Panel",
        "supply_spec": "380V 3Ph (Before Main Switch)",
        "ctrl_spec": "Pressure Cascade 8/7/6 bar",
        "enclosure_spec": "IP54 Red RAL 3000",
        "schematic_svg": _svg_wrap(inner, 760, 404),
        "ga_svg": ga,
        "terminals": [
            ("X1:1–4", "JOCKEY", "خرج طلمبة الجوكي + PS-J", "محرك الجوكي + مفتاح ضغط 8–9 bar"),
            ("X2:1–4", "MAIN", "خرج الطلمبة الرئيسية + PS-M", "الطلمبة الكهربائية + مفتاح ضغط 7 bar"),
            ("X3:1–4", "DIESEL", "إشارات لوحة الديزل", "بطاريات الديزل + السلف + مفتاح 6 bar"),
            ("X4:1–6", "BMS/FA", "نقاط جافة لحالة الغرفة", "لوحة إنذار الحريق FACP + غرفة الأمن"),
        ],
        "trace_steps": [
            ("تدرج الضغوط (Cascade)", "أي تسريب يشغّل الجوكي (8→9 bar) · هبوط الضغط أكثر يشغّل الرئيسية (7 bar) · ثم الديزل (6 bar)"),
            ("استمرارية الطلمبة الرئيسية", "بمجرد هبوط الضغط لـ 7 bar تظل الطلمبة الرئيسية في وضع Latch ولا تتوقف إلا بزر STOP اليدوي"),
            ("ربط المراقبة X4", "ترسل اللوحة فوراً حالة التشغيل وسقوط الفازات وانخفاض الضغط إلى لوحة الإنذار و الـ BMS"),
        ],
    }


def _ab_pfc() -> dict:
    inner = _cad_header_band(6, 4, 748, "مخطط As-Built لوحة تحسين معامل القدرة وبنوك المكثفات (PFC)", "DWG: SH-AB-14 · AUTOMATIC PFC CAPACITOR BANK", NAVY)
    # Top Factory Main Bus showing CT BEFORE PFC Tap!
    inner += _txt(380, 30, "قاعدة ذهبية: محول التيار (CT) يركب على الخط الرئيسي قبل نقطة تفريع لوحة المكثفات", size=7.5, color=RED, bold=True, rtl=True)
    rails, ym = _bus_rails_3ph(14, 742, y_top=40, include_n=True, include_pe=True, gap=8)
    inner += rails
    # CT on L1 BEFORE tap (at x=115, tap at x=230)
    inner += _iec_ct(115, ym["L1"], "CT1")
    inner += _fo_rtl(55, 22, 130, 14, f'<div style="font-size:6.3px;font-weight:700;color:{BLUE};">P1 → P2 (قبل التفريع)</div>')
    inner += _txt(660, 34, "→ إلى أحمال المصنع", size=6.8, color=NAVY, bold=True, rtl=True)

    # Power tap down at x=215, 240, 265 -> Q0 Main MCCB -> Capacitor Busbar
    px = [215, 240, 265]
    pcols = [L1_COL, L2_COL, L3_COL]
    for i, x in enumerate(px):
        ry = ym[["L1", "L2", "L3"][i]]
        inner += _dot(x, ry, pcols[i])
        inner += _wire(x, ry, x, 92, pcols[i], 1.4)
    inner += _iec_breaker_poles(px, 92, 134, "Q0", "MCCB", pcols)
    inner += _wire(215, 134, 215, 166, L1_COL, 1.4)
    inner += _wire(240, 134, 240, 166, L2_COL, 1.4)
    inner += _wire(265, 134, 265, 166, L3_COL, 1.4)

    # Capacitor Busbar across bottom-left/middle (x=36..490)
    inner += _wire(36, 166, 485, 166, ORANGE, 3.0)
    inner += _txt(112, 158, "بارات لوحة المكثفات", size=6.8, color=ORANGE, bold=True, rtl=True)

    # 4 Capacitor Steps (Fuse/MCB -> Capacitor-Duty Contactor -> Optional Detuned Reactor -> Capacitor + Discharge R)
    steps = [("Step 1", "10 kVAR"), ("Step 2", "15 kVAR"), ("Step 3", "25 kVAR"), ("Step 4", "25 kVAR")]
    for idx, (st_lbl, kvar) in enumerate(steps):
        sx = 78 + idx * 116
        inner += _dot(sx, 166, ORANGE)
        inner += _wire(sx, 166, sx, 186, NAVY, 1.4)
        inner += _iec_fuse_v(sx, 186, 224, f"FU{idx+1}", "NH/MCB", NAVY)
        inner += _iec_contactor_poles([sx], 224, 264, f"KMC{idx+1}", "Cap-Duty", [ORANGE])
        inner += _wire(sx, 264, sx, 286, ORANGE, 1.4)
        inner += _iec_device_box(sx - 44, 286, 88, 56, kvar, f"مكثف {st_lbl}", "مقاومات تفريغ 3~ + خنق 7%", "#EEF2FF", BLUE)

    # Right Control Column (x=505..744): PF Regulator + S1/S2 CT + L2/L3 Voltage Fuses + Overtemp + Cooling Fan
    inner += _wire(498, 86, 498, 396, LINE, 1.2, dash="4,3")
    inner += _iec_device_box(512, 92, 226, 62, "PF REGULATOR (LOVATO/TENSE)", "منظم معامل القدرة الرقمي", "هدف cos φ = 0.96 · دخل CT (I1/I2) + جهد L2-L3", "#FFF7ED", ORANGE)
    # Connect CT dashed line to PF Regulator
    inner += _wire(137, ym["L1"], 137, 82, BLUE, 1.1, dash="3,2")
    inner += _wire(137, 82, 540, 82, BLUE, 1.1, dash="3,2")
    inner += _wire(540, 82, 540, 92, BLUE, 1.1, dash="3,2")
    inner += _txt(360, 78, "S1 / S2 (2.5 mm²) → I1 / I2", size=6.1, color=BLUE, bold=True, mono=True)

    inner += _iec_device_box(512, 166, 226, 52, "STEP OUTPUTS & OVER-TEMP", "مخارج المراحل C1..C4 → KMC1..4", "قطع تلقائي عند حرارة 50°C (Over-Temp NC)", "#F0FDF4", GREEN)
    inner += _wire(625, 154, 625, 166, ORANGE, 1.5)
    inner += _iec_device_box(512, 230, 226, 52, "THERMOSTAT & COOLING FAN", "تبريد قسري (ثيرموستات 35°C)", "مروحة طرد علوية + فلاتر هواء سفلية", SLATE, NAVY)
    inner += _iec_device_box(512, 294, 226, 52, "SAFETY: 5-MIN DISCHARGE", "تنبيه أمان التفريغ الإلزامي", "انتظار 5 دقائق بعد الفصل قبل لمس المكثفات!", "#FEF2F2", RED)

    inner += _iec_terminal_row([115, 225, 345, 550, 625, 700], 366, "X1", 1, ["L1-T", "L2-T", "L3-T", "S1", "S2", "ALR"])

    ga = _ga_panel_layout(
        [[("Q0 MCCB", 38, BLUE), ("FU1..FU4 (NH)", 42, NAVY)],
         [("KMC1", 19, ORANGE), ("KMC2", 19, ORANGE), ("KMC3", 19, ORANGE), ("KMC4", 19, ORANGE)],
         [("Cap 1", 19, BLUE), ("Cap 2", 19, BLUE), ("Cap 3", 19, BLUE), ("Cap 4", 19, BLUE)]],
        [("PF Reg", ORANGE), ("Q0 Handle", BLUE), ("Step LEDs", GREEN), ("Temp Alarm", RED), ("Fan+Filt", GREEN), ("5m Warn", RED)],
        "IP54 · 600×1200×400 mm",
    )
    return {
        "dwg_no": "SH-AB-14",
        "title_ar": "لوحة تحسين معامل القدرة (PFC Capacitor Bank)",
        "title_en": "Power Factor Correction (PFC) Panel",
        "supply_spec": "400V 3Ph+N+PE (25–300 kVAR)",
        "ctrl_spec": "PF Regulator + CT (S1/S2)",
        "enclosure_spec": "IP54 Ventilated Cabinet",
        "schematic_svg": _svg_wrap(inner, 760, 404),
        "ga_svg": ga,
        "terminals": [
            ("X1:1–3", "L1–L3", "دخل القاطع الرئيسي Q0", "التفريع من العمومي (بعد نقطة الـ CT)"),
            ("X1:4–5", "S1 / S2", "دخل منظم معامل القدرة", "محول التيار CT المركب على L1 قبل التفريع"),
            ("X1:6", "ALR", "نقطة إنذار المنظم", "حرارة عالية >50°C أو نقص كفاءة المكثف"),
            ("PE-BAR", "PE", "بارة التأريض", "تأريض جسم اللوحة وأجسام المكثفات"),
        ],
        "trace_steps": [
            ("تركيب الـ CT الصحيح", "يركب محول التيار CT (P1→P2) على فازة L1 قبل نقطة تغذية لوحة PFC ليرى التيار الكلي للمصنع"),
            ("مسار القوى للمكثفات", "Q0 الرئيسي ← فيوز NH / MCB ← كونتاكتور مكثفات خاص (KMC1..4) ← ملف خنق 7% ← المكثف"),
            ("التحكم والتفريغ", "منظم PF يدخل المراحل تدريجياً للوصول إلى cos φ = 0.96 · وتمنع مقاومات التفريغ أي شحنة متبقية"),
        ],
    }


ASBUILT_BY_ID: dict[str, dict] = {
    "steam-iron": _ab_steam_iron(),
    "dol": _ab_dol(),
    "star-delta": _ab_star_delta(),
    "soft-starter": _ab_soft_starter(),
    "vfd": _ab_vfd(),
    "vfd-abb": _ab_vfd_tier1(),
    "ats": _ab_ats(),
    "plc": _ab_plc(),
    "distribution-mdb": _ab_mdb(),
    "distribution-sdb": _ab_sdb(),
    "bms": _ab_bms(),
    "fire-alarm": _ab_fire_alarm(),
    "firefighting": _ab_firefighting(),
    "pfc": _ab_pfc(),
}


# ---------------------------------------------------------------------------
# New Engineering Guide SVGs (Enclosure Sizing & Wire Zones)
# ---------------------------------------------------------------------------

def render_enclosure_sizing_svg() -> str:
    """Front Backplate layout & Side Depth-Formula CAD diagram (760 x 206)."""
    inner = _cad_header_band(
        6,
        4,
        748,
        "مخطط حساب أبعاد الصاج والخلوصات الداخلية (H × W × D)",
        "ENCLOSURE SIZING & INTERNAL CLEARANCE GUIDE",
        NAVY,
    )

    # ---- Left Pane: Front View (Backplate Layout) ----
    inner += f'<rect x="10" y="26" width="438" height="174" rx="3" fill="#F8FAFC" stroke="{LINE}" stroke-width="1"/>'
    inner += _fo_rtl(
        18, 28, 422, 14,
        f'<div style="font-size:7.6px;font-weight:700;color:{NAVY};">1) المسقط الأمامي للوحة الداخلية (Backplate Elevation — حساب H × W)</div>',
        align="center",
    )

    # Outer cabinet & inner galvanized backplate
    cab_x, cab_y, cab_w, cab_h = 46, 52, 344, 134
    inner += f'<rect x="{cab_x}" y="{cab_y}" width="{cab_w}" height="{cab_h}" rx="2" fill="#E2E8F0" stroke="{NAVY}" stroke-width="1.6"/>'
    bp_x, bp_y, bp_w, bp_h = 56, 60, 324, 118
    inner += f'<rect x="{bp_x}" y="{bp_y}" width="{bp_w}" height="{bp_h}" fill="#FFFFFF" stroke="{MUTED}" stroke-width="0.9" stroke-dasharray="3,2"/>'

    # Top horizontal cable duct + DIN Row 1
    inner += f'<rect x="64" y="65" width="308" height="8" fill="#CBD5E1" stroke="#64748B" stroke-width="0.6"/>'
    inner += _txt(218, 71.2, "Duct 40–60 mm", size=5.8, color=NAVY, bold=True, mono=True)

    # Top-left: Breakers + VFD with cooling clearance
    inner += f'<rect x="66" y="78" width="98" height="32" rx="1.5" fill="#EEF2FF" stroke="{BLUE}" stroke-width="1"/>'
    inner += _txt(115, 96, "Q1 / Q2 / PFR", size=6.6, color=BLUE, bold=True, mono=True)

    # VFD box with cooling gap zone (top/bottom 100mm clearance dashed)
    inner += f'<rect x="176" y="76" width="96" height="42" rx="1.5" fill="#FFF7ED" stroke="{ORANGE}" stroke-width="0.9" stroke-dasharray="3,2"/>'
    inner += f'<rect x="184" y="84" width="80" height="26" rx="1.5" fill="#FFFFFF" stroke="{ORANGE}" stroke-width="1.3"/>'
    inner += _txt(224, 98, "VFD / SS", size=6.6, color=ORANGE, bold=True, mono=True)
    inner += _txt(224, 82, "Gap ≥ 100 mm", size=5.4, color=RED, bold=True, mono=True)
    inner += _txt(224, 116, "Gap ≥ 100 mm", size=5.4, color=RED, bold=True, mono=True)

    # Spare +25% expansion zone (right)
    inner += f'<rect x="282" y="78" width="88" height="60" rx="1.5" fill="#F0FDF4" stroke="{PE_COL}" stroke-width="1.1" stroke-dasharray="3,2"/>'
    inner += _fo_rtl(
        286, 86, 80, 44,
        f'<div dir="ltr" style="font-size:6.8px;font-weight:700;color:{GREEN};">+20%–25%</div>'
        f'<div style="font-size:6.2px;color:{NAVY};margin-top:2px;">فراغ احتياطي<br/>للتوسع والتهوية</div>',
    )

    # Duct 2 + Row 2 Contactors
    inner += f'<rect x="64" y="122" width="210" height="7" fill="#CBD5E1" stroke="#64748B" stroke-width="0.6"/>'
    inner += f'<rect x="66" y="132" width="128" height="16" rx="1.5" fill="#F1F5F9" stroke="{NAVY}" stroke-width="0.9"/>'
    inner += _txt(130, 142.5, "KM1 / KM2 / F1 / Relays", size=6.1, color=NAVY, bold=True, mono=True)

    # Terminal strip X1/X2 + Bottom bending space
    inner += f'<rect x="66" y="152" width="198" height="11" rx="1.5" fill="#FFF7ED" stroke="{ORANGE}" stroke-width="1"/>'
    inner += _txt(165, 159.5, "X1 / X2 Terminals", size=6.0, color=NAVY, bold=True, mono=True)
    inner += f'<rect x="270" y="152" width="100" height="11" rx="1.5" fill="#F0FDF4" stroke="{PE_COL}" stroke-width="1"/>'
    inner += _txt(320, 159.5, "PE / N Bar", size=6.0, color=PE_COL, bold=True, mono=True)

    # Bending zone indicator at bottom
    inner += f'<rect x="66" y="165" width="304" height="11" fill="#FEF2F2" stroke="{RED}" stroke-width="0.6" stroke-dasharray="2,2"/>'
    inner += _fo_rtl(
        70, 165, 296, 11,
        f'<div style="font-size:6px;font-weight:700;color:{RED};">فراغ ثني الكابلات السفلي (150–250 mm حسب مقطع الكابل) + الجلاندات</div>',
    )

    # Dimension arrows: H (left side) and W (top)
    inner += _wire(30, cab_y, 30, cab_y + cab_h, NAVY, 1.1)
    inner += _wire(26, cab_y, 42, cab_y, NAVY, 0.8)
    inner += _wire(26, cab_y + cab_h, 42, cab_y + cab_h, NAVY, 0.8)
    inner += _txt(21, cab_y + cab_h / 2 + 2, "H", size=8.5, color=ORANGE, bold=True, mono=True)

    inner += _wire(cab_x, 46, cab_x + cab_w, 46, NAVY, 1.1)
    inner += _wire(cab_x, 43, cab_x, 51, NAVY, 0.8)
    inner += _wire(cab_x + cab_w, 43, cab_x + cab_w, 51, NAVY, 0.8)
    inner += _txt(cab_x + cab_w / 2, 44.5, "W (Width)", size=6.6, color=ORANGE, bold=True, mono=True)

    # Side margin note
    inner += _txt(418, 108, "هامش", size=6.0, color=MUTED, bold=True, rtl=True)
    inner += _txt(418, 118, "35–45", size=6.0, color=MUTED, bold=True, mono=True)
    inner += _txt(418, 126, "mm", size=5.6, color=MUTED, mono=True)

    # ---- Right Pane: Side Cross-Section (Depth D Formula) ----
    inner += f'<rect x="458" y="26" width="292" height="174" rx="3" fill="#F8FAFC" stroke="{LINE}" stroke-width="1"/>'
    inner += _fo_rtl(
        466, 28, 276, 14,
        f'<div style="font-size:7.6px;font-weight:700;color:{NAVY};">2) المقطع الجانبي (Side View — حساب العمق D)</div>',
        align="center",
    )

    sx, sy, sw, sh = 498, 56, 212, 92
    # Cabinet shell
    inner += f'<rect x="{sx}" y="{sy}" width="{sw}" height="{sh}" fill="#FFFFFF" stroke="{NAVY}" stroke-width="1.8"/>'
    # Standoff 15mm + Backplate 2mm
    inner += f'<rect x="{sx + 16}" y="{sy + 6}" width="5" height="{sh - 12}" fill="#64748B"/>'
    inner += _txt(sx + 8, sy + 14, "15", size=5.6, color=MUTED, bold=True, mono=True)
    inner += _txt(sx + 8, sy + 21, "mm", size=4.8, color=MUTED, mono=True)

    # Deepest component (MCCB/VFD/ACB)
    inner += f'<rect x="{sx + 21}" y="{sy + 20}" width="122" height="52" rx="2" fill="#FFF7ED" stroke="{ORANGE}" stroke-width="1.4"/>'
    inner += _fo_rtl(
        sx + 25, sy + 26, 114, 40,
        f'<div style="font-size:7px;font-weight:700;color:{NAVY};">أكبر مكوّن عمقاً</div>'
        f'<div style="font-size:6px;color:{MUTED};margin-top:2px;">VFD / MCCB / Soft Starter<br/>+ مسافة الكابلات</div>',
    )

    # Door clearance (40-60mm)
    inner += f'<rect x="{sx + 143}" y="{sy + 6}" width="58" height="{sh - 12}" fill="#EEF2FF" stroke="{BLUE}" stroke-width="0.9" stroke-dasharray="3,2"/>'
    inner += _fo_rtl(
        sx + 145, sy + 16, 54, 60,
        f'<div style="font-size:6.2px;font-weight:700;color:{BLUE};">خلوص الباب<br/><span dir="ltr">40–60 mm</span></div>'
        f'<div style="font-size:5.4px;color:{MUTED};margin-top:3px;">أزرار، لمبات،<br/>ذراع قاطع</div>',
    )

    # Front Door + Pushbutton protrusion
    inner += f'<line x1="{sx + sw}" y1="{sy}" x2="{sx + sw}" y2="{sy + sh}" stroke="{ORANGE}" stroke-width="3"/>'
    inner += f'<rect x="{sx + sw - 12}" y="{sy + 32}" width="12" height="12" fill="{RED}" opacity="0.85"/>'
    inner += _txt(sx + sw + 16, sy + 40, "Door", size=6.0, color=ORANGE, bold=True, mono=True)

    # Overall Depth arrow
    inner += _wire(sx, sy - 8, sx + sw, sy - 8, NAVY, 1.1)
    inner += _wire(sx, sy - 11, sx, sy - 3, NAVY, 0.8)
    inner += _wire(sx + sw, sy - 11, sx + sw, sy - 3, NAVY, 0.8)
    inner += _txt(sx + sw / 2, sy - 10, "D (Total Depth)", size=6.6, color=ORANGE, bold=True, mono=True)

    # Formula box
    inner += f'<rect x="470" y="156" width="268" height="36" rx="3" fill="#0F233C"/>'
    inner += _fo_rtl(
        476, 159, 256, 30,
        f'<div style="font-size:7px;font-weight:700;color:{ORANGE};">المعادلة الذهبية للعمق (Depth Formula)</div>'
        f'<div style="font-size:6.8px;color:#FFFFFF;margin-top:1px;">D = 15mm (خلوص ظهر) + عمق أكبر جهاز + 50mm (خلوص الباب)</div>',
    )

    return _svg_wrap(inner, 760, 206)


def render_wire_zones_svg() -> str:
    """5-zone color-coded wire sizing & duct separation strip (760 x 116)."""
    inner = _cad_header_band(
        6,
        4,
        748,
        "خريطة تقسيم الأسلاك والمجاري داخل اللوحة (5 مناطق قياسية)",
        "PANEL INTERNAL WIRE ZONES & DUCT SEPARATION",
        NAVY,
    )

    zones = [
        ("1. أسلاك القوى", "Power (L1/L2/L3)", "2.5 – 95 mm²", "أو بارات نحاس / سيليكون للحرارة", L1_COL, "#FFFBEB"),
        ("2. كنترول 220VAC", "Control (C1..C9)", "1.0 – 1.5 mm²", "أحمر (فاز كنترول) + أزرق (N)", CTRL_COL, "#FEF2F2"),
        ("3. كنترول 24VDC", "PLC / BMS / Fire", "0.75 – 1.0 mm²", "أزرق داكن (+24V) + أبيض/أزرق", DC_POS, "#EFF6FF"),
        ("4. الإشارات التماثلية", "4–20mA / RS-485", "0.5 – 0.75 mm²", "شيلد مجدول · بُعد ≥ 15 سم عن القوى", "#7C3AED", "#F5F3FF"),
        ("5. القياس والتأريض", "CT (S1-S2) & PE", "CT: 2.5 mm² إلزامي", "PE أصفر×أخضر (حسب جدول الأرضي)", PE_COL, "#F0FDF4"),
    ]

    zw, zh = 144, 80
    gap = 6
    x0, y0 = 8, 28
    for i, (t_ar, t_en, gauge, note, col, bg) in enumerate(zones):
        x = x0 + i * (zw + gap)
        inner += f'<rect x="{x}" y="{y0}" width="{zw}" height="{zh}" rx="3" fill="{bg}" stroke="{col}" stroke-width="1.3"/>'
        inner += f'<rect x="{x}" y="{y0}" width="{zw}" height="18" rx="2" fill="{col}"/>'
        inner += _fo_rtl(
            x + 4, y0 + 2, zw - 8, 14,
            f'<div style="font-size:7.1px;font-weight:700;color:#FFFFFF;">{_e(t_ar)}</div>',
        )
        inner += _txt(x + zw / 2, y0 + 30, t_en, size=6.2, color=MUTED, bold=True, mono=True)
        inner += f'<rect x="{x + 12}" y="{y0 + 35}" width="{zw - 24}" height="16" rx="2" fill="#FFFFFF" stroke="{col}" stroke-width="0.9"/>'
        inner += _txt(x + zw / 2, y0 + 46, gauge, size=6.9, color=col, bold=True, mono=True)
        inner += _fo_rtl(
            x + 5, y0 + 54, zw - 10, 22,
            f'<div style="font-size:6.1px;color:{NAVY};font-weight:700;">{_e(note)}</div>',
        )

    return _svg_wrap(inner, 760, 114)
