#!/usr/bin/env python3
"""Generate a 6-page A4 RTL Workshop Execution, Downtown Cairo Shopping Guide & As-Built Manual PDF.

Project: ATS 25 kVA (4-Pole ABB) + Dedicated UPS 10 kVA Output Feeder
Client: Infra Tech Technology — Eng. Ismail El-Tawil
Ref: SH-WK-2026-ATS25
"""

from __future__ import annotations

import subprocess
import tempfile
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
FONTS = Path(__file__).resolve().parent / "fonts"
PUBLIC = ROOT / "public"
OUT_DIR = ROOT / "quotations"
OUT_PDF = OUT_DIR / "SH-WORKSHOP-ATS25-AsBuilt-Guide.pdf"
CHROME_BIN = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"

DOC_REF = "SH-WK-2026-ATS25"
DOC_DATE = "24 / 12 / 2026"
SUPPLIER_AR = "SH للأنظمة الكهربائية والتحكم"
SUPPLIER_EN = "SH Electrical & Control Systems"
SUPPLIER_PHONE = "0115 580 4733"
SUPPLIER_WEB_DISPLAY = "shh-electrical.vercel.app/ar/"


def uri(path: Path) -> str:
    return path.resolve().as_uri()


def logo_mark_svg(size: int = 40) -> str:
    return f"""
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="{size}" height="{size}" role="img" aria-label="SH">
      <rect x="0" y="0" width="64" height="64" rx="5" fill="#0F233C"/>
      <rect x="4.5" y="4.5" width="55" height="55" rx="3" fill="none" stroke="#F26522" stroke-width="2"/>
      <text x="32" y="40" text-anchor="middle" font-family="SHLatin, sans-serif" font-size="25" font-weight="700" fill="#F26522" letter-spacing="-0.5">SH</text>
      <path d="M11 54 H53" stroke="#F26522" stroke-width="2.75" stroke-linecap="square"/>
      <circle cx="53" cy="54" r="3.4" fill="#F26522"/>
    </svg>
    """


def power_schematic_svg() -> str:
    """As-Built 1/3: Full 4-Pole color-coded Power Circuit Schematic (LTR drawing)."""
    return """
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 740 530" width="100%" style="display:block; direction:ltr;">
      <!-- Frame -->
      <rect x="1" y="1" width="738" height="528" rx="6" fill="#FFFFFF" stroke="#0F233C" stroke-width="1.3"/>
      <rect x="1" y="1" width="738" height="24" rx="5" fill="#F4F6F9"/>
      <line x1="1" y1="25" x2="739" y2="25" stroke="#D8DEE6" stroke-width="1"/>
      <text x="14" y="16.5" font-family="SHLatin, sans-serif" font-size="8.2" font-weight="700" fill="#0F233C">DWG-01: 4-POLE POWER CIRCUIT SCHEMATIC — 25 kVA (3Ph+N 380/400V, 50Hz)</text>
      <text x="726" y="16.5" text-anchor="end" font-family="SHLatin, sans-serif" font-size="7.5" fill="#5A6B7D">REV A • AS-BUILT GUIDE</text>

      <!-- SOURCE HEADERS -->
      <rect x="44" y="36" width="188" height="32" rx="4" fill="#0F233C"/>
      <text x="138" y="50" text-anchor="middle" font-family="SHLatin, sans-serif" font-size="9.5" font-weight="700" fill="#FFFFFF">MAINS SUPPLY (Grid 3Ph+N)</text>
      <text x="138" y="61.5" text-anchor="middle" font-family="SHLatin, sans-serif" font-size="7.2" fill="#CBD5E1">380/400V AC • 50Hz • Cable: 4×16 mm²</text>

      <rect x="438" y="36" width="188" height="32" rx="4" fill="#0F233C"/>
      <text x="532" y="50" text-anchor="middle" font-family="SHLatin, sans-serif" font-size="9.5" font-weight="700" fill="#FFFFFF">GENERATOR 25 kVA (3Ph+N)</text>
      <text x="532" y="61.5" text-anchor="middle" font-family="SHLatin, sans-serif" font-size="7.2" fill="#CBD5E1">380/400V AC • 50Hz • Cable: 4×16 mm²</text>

      <!-- Incoming Terminals TB-M & TB-G -->
      <rect x="44" y="76" width="188" height="19" rx="2" fill="#EDF2F7" stroke="#64748B" stroke-width="0.9"/>
      <text x="86" y="88.5" text-anchor="middle" font-family="SHLatin, sans-serif" font-size="7.2" font-weight="700" fill="#DC2626">M-L1</text>
      <text x="121" y="88.5" text-anchor="middle" font-family="SHLatin, sans-serif" font-size="7.2" font-weight="700" fill="#B45309">M-L2</text>
      <text x="156" y="88.5" text-anchor="middle" font-family="SHLatin, sans-serif" font-size="7.2" font-weight="700" fill="#2563EB">M-L3</text>
      <text x="191" y="88.5" text-anchor="middle" font-family="SHLatin, sans-serif" font-size="7.2" font-weight="700" fill="#1E293B">M-N</text>
      <text x="38" y="88.5" text-anchor="end" font-family="SHLatin, sans-serif" font-size="7" font-weight="700" fill="#0F233C">TB-M</text>

      <rect x="438" y="76" width="188" height="19" rx="2" fill="#EDF2F7" stroke="#64748B" stroke-width="0.9"/>
      <text x="480" y="88.5" text-anchor="middle" font-family="SHLatin, sans-serif" font-size="7.2" font-weight="700" fill="#DC2626">G-L1</text>
      <text x="515" y="88.5" text-anchor="middle" font-family="SHLatin, sans-serif" font-size="7.2" font-weight="700" fill="#B45309">G-L2</text>
      <text x="550" y="88.5" text-anchor="middle" font-family="SHLatin, sans-serif" font-size="7.2" font-weight="700" fill="#2563EB">G-L3</text>
      <text x="585" y="88.5" text-anchor="middle" font-family="SHLatin, sans-serif" font-size="7.2" font-weight="700" fill="#1E293B">G-N</text>
      <text x="632" y="88.5" text-anchor="start" font-family="SHLatin, sans-serif" font-size="7" font-weight="700" fill="#0F233C">TB-G</text>

      <!-- 4 Vertical lines TB-M -> Q1 -->
      <line x1="86" y1="95" x2="86" y2="117" stroke="#DC2626" stroke-width="2.1"/>
      <line x1="121" y1="95" x2="121" y2="117" stroke="#D97706" stroke-width="2.1"/>
      <line x1="156" y1="95" x2="156" y2="117" stroke="#2563EB" stroke-width="2.1"/>
      <line x1="191" y1="95" x2="191" y2="117" stroke="#1E293B" stroke-width="2.1"/>
      <!-- Pin labels top Q1 -->
      <text x="81" y="114" text-anchor="end" font-family="SHLatin, sans-serif" font-size="6.8" fill="#475569">1</text>
      <text x="116" y="114" text-anchor="end" font-family="SHLatin, sans-serif" font-size="6.8" fill="#475569">3</text>
      <text x="151" y="114" text-anchor="end" font-family="SHLatin, sans-serif" font-size="6.8" fill="#475569">5</text>
      <text x="186" y="114" text-anchor="end" font-family="SHLatin, sans-serif" font-size="6.8" fill="#475569">7</text>

      <!-- 4 Vertical lines TB-G -> Q2 -->
      <line x1="480" y1="95" x2="480" y2="117" stroke="#DC2626" stroke-width="2.1"/>
      <line x1="515" y1="95" x2="515" y2="117" stroke="#D97706" stroke-width="2.1"/>
      <line x1="550" y1="95" x2="550" y2="117" stroke="#2563EB" stroke-width="2.1"/>
      <line x1="585" y1="95" x2="585" y2="117" stroke="#1E293B" stroke-width="2.1"/>
      <!-- Pin labels top Q2 -->
      <text x="475" y="114" text-anchor="end" font-family="SHLatin, sans-serif" font-size="6.8" fill="#475569">1</text>
      <text x="510" y="114" text-anchor="end" font-family="SHLatin, sans-serif" font-size="6.8" fill="#475569">3</text>
      <text x="545" y="114" text-anchor="end" font-family="SHLatin, sans-serif" font-size="6.8" fill="#475569">5</text>
      <text x="580" y="114" text-anchor="end" font-family="SHLatin, sans-serif" font-size="6.8" fill="#475569">7</text>

      <!-- Q1 BREAKER BOX -->
      <rect x="58" y="117" width="160" height="44" rx="4" fill="#F8FAFC" stroke="#0F233C" stroke-width="1.5"/>
      <text x="138" y="131" text-anchor="middle" font-family="SHLatin, sans-serif" font-size="8.6" font-weight="700" fill="#0F233C">Q1: ABB S204-C50 (4P / 50A)</text>
      <text x="138" y="142.5" text-anchor="middle" font-family="SHLatin, sans-serif" font-size="6.8" fill="#5A6B7D">MCB 6kA • Curve C • 16 mm² Wires</text>
      <!-- breaker contact symbols -->
      <path d="M86 146 v4 M81 151 l5 7 v3" stroke="#DC2626" stroke-width="1.4" fill="none"/>
      <path d="M121 146 v4 M116 151 l5 7 v3" stroke="#D97706" stroke-width="1.4" fill="none"/>
      <path d="M156 146 v4 M151 151 l5 7 v3" stroke="#2563EB" stroke-width="1.4" fill="none"/>
      <path d="M191 146 v4 M186 151 l5 7 v3" stroke="#1E293B" stroke-width="1.4" fill="none"/>
      <line x1="83" y1="154" x2="188" y2="154" stroke="#64748B" stroke-width="0.8" stroke-dasharray="2,2"/>

      <!-- Q2 BREAKER BOX -->
      <rect x="452" y="117" width="160" height="44" rx="4" fill="#F8FAFC" stroke="#0F233C" stroke-width="1.5"/>
      <text x="532" y="131" text-anchor="middle" font-family="SHLatin, sans-serif" font-size="8.6" font-weight="700" fill="#0F233C">Q2: ABB S204-C50 (4P / 50A)</text>
      <text x="532" y="142.5" text-anchor="middle" font-family="SHLatin, sans-serif" font-size="6.8" fill="#5A6B7D">MCB 6kA • Curve C • 16 mm² Wires</text>
      <path d="M480 146 v4 M475 151 l5 7 v3" stroke="#DC2626" stroke-width="1.4" fill="none"/>
      <path d="M515 146 v4 M510 151 l5 7 v3" stroke="#D97706" stroke-width="1.4" fill="none"/>
      <path d="M550 146 v4 M545 151 l5 7 v3" stroke="#2563EB" stroke-width="1.4" fill="none"/>
      <path d="M585 146 v4 M580 151 l5 7 v3" stroke="#1E293B" stroke-width="1.4" fill="none"/>
      <line x1="477" y1="154" x2="582" y2="154" stroke="#64748B" stroke-width="0.8" stroke-dasharray="2,2"/>

      <!-- Lines Q1 -> KM1 (with Sensing tap-off) -->
      <line x1="86" y1="161" x2="86" y2="210" stroke="#DC2626" stroke-width="2.1"/>
      <line x1="121" y1="161" x2="121" y2="210" stroke="#D97706" stroke-width="2.1"/>
      <line x1="156" y1="161" x2="156" y2="210" stroke="#2563EB" stroke-width="2.1"/>
      <line x1="191" y1="161" x2="191" y2="210" stroke="#1E293B" stroke-width="2.1"/>
      <text x="81" y="170" text-anchor="end" font-family="SHLatin, sans-serif" font-size="6.8" fill="#475569">2</text>
      <text x="116" y="170" text-anchor="end" font-family="SHLatin, sans-serif" font-size="6.8" fill="#475569">4</text>
      <text x="151" y="170" text-anchor="end" font-family="SHLatin, sans-serif" font-size="6.8" fill="#475569">6</text>
      <text x="186" y="170" text-anchor="end" font-family="SHLatin, sans-serif" font-size="6.8" fill="#475569">8</text>

      <!-- Tap-off callout Mains Sensing -->
      <circle cx="86" cy="182" r="2.4" fill="#DC2626"/>
      <circle cx="121" cy="185" r="2.4" fill="#D97706"/>
      <circle cx="156" cy="188" r="2.4" fill="#2563EB"/>
      <circle cx="191" cy="191" r="2.4" fill="#1E293B"/>
      <line x1="191" y1="191" x2="232" y2="191" stroke="#5A6B7D" stroke-width="1" stroke-dasharray="3,2"/>
      <rect x="232" y="175" width="94" height="28" rx="3" fill="#FFF7F2" stroke="#F26522" stroke-width="0.9"/>
      <text x="279" y="187" text-anchor="middle" font-family="SHLatin, sans-serif" font-size="6.8" font-weight="700" fill="#C2410C">TO DWG-02 (1.5 mm²)</text>
      <text x="279" y="197" text-anchor="middle" font-family="SHLatin, sans-serif" font-size="6.5" fill="#7C2D12">F1–F3, F7 + N1 Direct</text>

      <!-- Lines Q2 -> KM2 (with Sensing tap-off) -->
      <line x1="480" y1="161" x2="480" y2="210" stroke="#DC2626" stroke-width="2.1"/>
      <line x1="515" y1="161" x2="515" y2="210" stroke="#D97706" stroke-width="2.1"/>
      <line x1="550" y1="161" x2="550" y2="210" stroke="#2563EB" stroke-width="2.1"/>
      <line x1="585" y1="161" x2="585" y2="210" stroke="#1E293B" stroke-width="2.1"/>
      <text x="475" y="170" text-anchor="end" font-family="SHLatin, sans-serif" font-size="6.8" fill="#475569">2</text>
      <text x="510" y="170" text-anchor="end" font-family="SHLatin, sans-serif" font-size="6.8" fill="#475569">4</text>
      <text x="545" y="170" text-anchor="end" font-family="SHLatin, sans-serif" font-size="6.8" fill="#475569">6</text>
      <text x="580" y="170" text-anchor="end" font-family="SHLatin, sans-serif" font-size="6.8" fill="#475569">8</text>

      <!-- Tap-off callout Gen Sensing -->
      <circle cx="480" cy="182" r="2.4" fill="#DC2626"/>
      <circle cx="515" cy="185" r="2.4" fill="#D97706"/>
      <circle cx="550" cy="188" r="2.4" fill="#2563EB"/>
      <circle cx="585" cy="191" r="2.4" fill="#1E293B"/>
      <line x1="585" y1="191" x2="626" y2="191" stroke="#5A6B7D" stroke-width="1" stroke-dasharray="3,2"/>
      <rect x="626" y="175" width="98" height="28" rx="3" fill="#FFF7F2" stroke="#F26522" stroke-width="0.9"/>
      <text x="675" y="187" text-anchor="middle" font-family="SHLatin, sans-serif" font-size="6.8" font-weight="700" fill="#C2410C">TO DWG-02 (1.5 mm²)</text>
      <text x="675" y="197" text-anchor="middle" font-family="SHLatin, sans-serif" font-size="6.5" fill="#7C2D12">F4–F6 + N2 Direct</text>

      <!-- Pin labels top KM1 & KM2 -->
      <text x="86" y="207" text-anchor="end" font-family="SHLatin, sans-serif" font-size="6" fill="#475569">1/L1 </text>
      <text x="121" y="207" text-anchor="end" font-family="SHLatin, sans-serif" font-size="6" fill="#475569">3/L2 </text>
      <text x="156" y="207" text-anchor="end" font-family="SHLatin, sans-serif" font-size="6" fill="#475569">5/L3 </text>
      <text x="191" y="207" text-anchor="end" font-family="SHLatin, sans-serif" font-size="6" fill="#475569">7/L4 </text>

      <text x="480" y="207" text-anchor="end" font-family="SHLatin, sans-serif" font-size="6" fill="#475569">1/L1 </text>
      <text x="515" y="207" text-anchor="end" font-family="SHLatin, sans-serif" font-size="6" fill="#475569">3/L2 </text>
      <text x="550" y="207" text-anchor="end" font-family="SHLatin, sans-serif" font-size="6" fill="#475569">5/L3 </text>
      <text x="585" y="207" text-anchor="end" font-family="SHLatin, sans-serif" font-size="6" fill="#475569">7/L4 </text>

      <!-- KM1 CONTACTOR -->
      <rect x="52" y="210" width="172" height="58" rx="4" fill="#FFFFFF" stroke="#0F233C" stroke-width="1.8"/>
      <rect x="52" y="210" width="172" height="17" rx="3" fill="#0F233C"/>
      <text x="138" y="222" text-anchor="middle" font-family="SHLatin, sans-serif" font-size="8.4" font-weight="700" fill="#FFFFFF">KM1: ABB AF40-40-00-13 (MAINS)</text>
      <text x="138" y="236" text-anchor="middle" font-family="SHLatin, sans-serif" font-size="6.8" fill="#5A6B7D">4-Pole • 70A AC-1 • Coil 100–250V AC/DC</text>
      <line x1="86" y1="242" x2="86" y2="268" stroke="#DC2626" stroke-width="1.8" stroke-dasharray="6,3"/>
      <line x1="121" y1="242" x2="121" y2="268" stroke="#D97706" stroke-width="1.8" stroke-dasharray="6,3"/>
      <line x1="156" y1="242" x2="156" y2="268" stroke="#2563EB" stroke-width="1.8" stroke-dasharray="6,3"/>
      <line x1="191" y1="242" x2="191" y2="268" stroke="#1E293B" stroke-width="1.8" stroke-dasharray="6,3"/>
      <rect x="66" y="251" width="144" height="13" rx="2" fill="#FFF7F2" stroke="#FDBA74" stroke-width="0.6"/>
      <text x="138" y="260" text-anchor="middle" font-family="SHLatin, sans-serif" font-size="6.4" font-weight="700" fill="#C2410C">Aux: CA4-22M (2NO+2NC) • A1/A2</text>

      <!-- KM2 CONTACTOR -->
      <rect x="446" y="210" width="172" height="58" rx="4" fill="#FFFFFF" stroke="#0F233C" stroke-width="1.8"/>
      <rect x="446" y="210" width="172" height="17" rx="3" fill="#0F233C"/>
      <text x="532" y="222" text-anchor="middle" font-family="SHLatin, sans-serif" font-size="8.4" font-weight="700" fill="#FFFFFF">KM2: ABB AF40-40-00-13 (GEN)</text>
      <text x="532" y="236" text-anchor="middle" font-family="SHLatin, sans-serif" font-size="6.8" fill="#5A6B7D">4-Pole • 70A AC-1 • Coil 100–250V AC/DC</text>
      <line x1="480" y1="242" x2="480" y2="268" stroke="#DC2626" stroke-width="1.8" stroke-dasharray="6,3"/>
      <line x1="515" y1="242" x2="515" y2="268" stroke="#D97706" stroke-width="1.8" stroke-dasharray="6,3"/>
      <line x1="550" y1="242" x2="550" y2="268" stroke="#2563EB" stroke-width="1.8" stroke-dasharray="6,3"/>
      <line x1="585" y1="242" x2="585" y2="268" stroke="#1E293B" stroke-width="1.8" stroke-dasharray="6,3"/>
      <rect x="460" y="251" width="144" height="13" rx="2" fill="#FFF7F2" stroke="#FDBA74" stroke-width="0.6"/>
      <text x="532" y="260" text-anchor="middle" font-family="SHLatin, sans-serif" font-size="6.4" font-weight="700" fill="#C2410C">Aux: CA4-22M (2NO+2NC) • A1/A2</text>

      <!-- Mechanical Interlock between KM1 & KM2 -->
      <line x1="224" y1="239" x2="270" y2="239" stroke="#F26522" stroke-width="2" stroke-dasharray="5,3"/>
      <line x1="400" y1="239" x2="446" y2="239" stroke="#F26522" stroke-width="2" stroke-dasharray="5,3"/>
      <rect x="270" y="218" width="130" height="42" rx="4" fill="#FFF7F2" stroke="#F26522" stroke-width="1.5"/>
      <text x="335" y="233" text-anchor="middle" font-family="SHLatin, sans-serif" font-size="7.6" font-weight="700" fill="#C2410C">MECHANICAL INTERLOCK</text>
      <text x="335" y="244" text-anchor="middle" font-family="SHLatin, sans-serif" font-size="7.5" font-weight="700" fill="#0F233C">ABB VM96-4 + 2× BB4</text>
      <text x="335" y="254" text-anchor="middle" font-family="SHLatin, sans-serif" font-size="6.4" fill="#9A3412">+ Elec. Interlock (DWG-02)</text>

      <!-- Pin labels bottom KM1 & KM2 -->
      <text x="86" y="278" text-anchor="end" font-family="SHLatin, sans-serif" font-size="6" fill="#475569">2/T1 </text>
      <text x="121" y="278" text-anchor="end" font-family="SHLatin, sans-serif" font-size="6" fill="#475569">4/T2 </text>
      <text x="156" y="278" text-anchor="end" font-family="SHLatin, sans-serif" font-size="6" fill="#475569">6/T3 </text>
      <text x="191" y="278" text-anchor="end" font-family="SHLatin, sans-serif" font-size="6" fill="#475569">8/T4 </text>

      <text x="480" y="278" text-anchor="end" font-family="SHLatin, sans-serif" font-size="6" fill="#475569">2/T1 </text>
      <text x="515" y="278" text-anchor="end" font-family="SHLatin, sans-serif" font-size="6" fill="#475569">4/T2 </text>
      <text x="550" y="278" text-anchor="end" font-family="SHLatin, sans-serif" font-size="6" fill="#475569">6/T3 </text>
      <text x="585" y="278" text-anchor="end" font-family="SHLatin, sans-serif" font-size="6" fill="#475569">8/T4 </text>

      <!-- PARALLEL 4-PHASE COMMON BUS INTO DISTRIBUTION BLOCK (16 mm²) -->
      <!-- Red L1 -->
      <path d="M86 268 V288 H480 V268" fill="none" stroke="#DC2626" stroke-width="2.1"/>
      <line x1="255" y1="288" x2="255" y2="332" stroke="#DC2626" stroke-width="2.3"/>
      <circle cx="255" cy="288" r="2.6" fill="#DC2626"/>
      <!-- Yellow L2 -->
      <path d="M121 268 V298 H515 V268" fill="none" stroke="#D97706" stroke-width="2.1"/>
      <line x1="308" y1="298" x2="308" y2="332" stroke="#D97706" stroke-width="2.3"/>
      <circle cx="308" cy="298" r="2.6" fill="#D97706"/>
      <!-- Blue L3 -->
      <path d="M156 268 V308 H550 V268" fill="none" stroke="#2563EB" stroke-width="2.1"/>
      <line x1="362" y1="308" x2="362" y2="332" stroke="#2563EB" stroke-width="2.3"/>
      <circle cx="362" cy="308" r="2.6" fill="#2563EB"/>
      <!-- Black N -->
      <path d="M191 268 V318 H585 V268" fill="none" stroke="#1E293B" stroke-width="2.1"/>
      <line x1="415" y1="318" x2="415" y2="332" stroke="#1E293B" stroke-width="2.3"/>
      <circle cx="415" cy="318" r="2.6" fill="#1E293B"/>

      <rect x="615" y="294" width="108" height="24" rx="3" fill="#F4F6F9" stroke="#CBD5E1" stroke-width="0.9"/>
      <text x="669" y="305" text-anchor="middle" font-family="SHLatin, sans-serif" font-size="6.8" font-weight="700" fill="#0F233C">ALL BRIDGE WIRES</text>
      <text x="669" y="314" text-anchor="middle" font-family="SHLatin, sans-serif" font-size="6.6" fill="#5A6B7D">16 mm² Flex • Ferrules</text>

      <!-- DISTRIBUTION BLOCK 4P 125A -->
      <rect x="190" y="332" width="290" height="36" rx="4" fill="#EDF2F7" stroke="#0F233C" stroke-width="1.6"/>
      <text x="335" y="345" text-anchor="middle" font-family="SHLatin, sans-serif" font-size="8.6" font-weight="700" fill="#0F233C">DISTRIBUTION BLOCK — 4P • 125A (IP20 Cover)</text>
      <rect x="206" y="351" width="58" height="12" rx="2" fill="#DC2626"/>
      <text x="235" y="359.8" text-anchor="middle" font-family="SHLatin, sans-serif" font-size="7" font-weight="700" fill="#FFFFFF">BAR L1</text>
      <rect x="272" y="351" width="58" height="12" rx="2" fill="#D97706"/>
      <text x="301" y="359.8" text-anchor="middle" font-family="SHLatin, sans-serif" font-size="7" font-weight="700" fill="#FFFFFF">BAR L2</text>
      <rect x="338" y="351" width="58" height="12" rx="2" fill="#2563EB"/>
      <text x="367" y="359.8" text-anchor="middle" font-family="SHLatin, sans-serif" font-size="7" font-weight="700" fill="#FFFFFF">BAR L3</text>
      <rect x="404" y="351" width="58" height="12" rx="2" fill="#1E293B"/>
      <text x="433" y="359.8" text-anchor="middle" font-family="SHLatin, sans-serif" font-size="7" font-weight="700" fill="#FFFFFF">BAR N</text>

      <!-- Branch 1 Lines (10 mm²) to Q_UPS -->
      <path d="M235 368 V377 H106 V400" fill="none" stroke="#DC2626" stroke-width="1.8"/>
      <path d="M301 368 V382 H141 V400" fill="none" stroke="#D97706" stroke-width="1.8"/>
      <path d="M367 368 V387 H176 V400" fill="none" stroke="#2563EB" stroke-width="1.8"/>
      <path d="M433 368 V392 H211 V400" fill="none" stroke="#1E293B" stroke-width="1.8"/>
      <rect x="52" y="378" width="46" height="13" rx="2" fill="#FFF7F2" stroke="#F26522" stroke-width="0.8"/>
      <text x="75" y="387" text-anchor="middle" font-family="SHLatin, sans-serif" font-size="6.4" font-weight="700" fill="#C2410C">10 mm²</text>

      <!-- Branch 2 Lines (16 mm²) to Q3 -->
      <path d="M235 368 V377 H472 V400" fill="none" stroke="#DC2626" stroke-width="2"/>
      <path d="M301 368 V382 H507 V400" fill="none" stroke="#D97706" stroke-width="2"/>
      <path d="M367 368 V387 H542 V400" fill="none" stroke="#2563EB" stroke-width="2"/>
      <path d="M433 368 V392 H577 V400" fill="none" stroke="#1E293B" stroke-width="2"/>
      <rect x="588" y="378" width="46" height="13" rx="2" fill="#EDF2F7" stroke="#0F233C" stroke-width="0.8"/>
      <text x="611" y="387" text-anchor="middle" font-family="SHLatin, sans-serif" font-size="6.4" font-weight="700" fill="#0F233C">16 mm²</text>

      <!-- Q_UPS BREAKER -->
      <rect x="68" y="400" width="180" height="40" rx="4" fill="#FFF7F2" stroke="#F26522" stroke-width="1.7"/>
      <text x="158" y="414" text-anchor="middle" font-family="SHLatin, sans-serif" font-size="8.4" font-weight="700" fill="#C2410C">Q_UPS: ABB S204-C32 (4P / 32A)</text>
      <text x="158" y="425" text-anchor="middle" font-family="SHLatin, sans-serif" font-size="6.8" fill="#7C2D12">Curve C • Dedicated UPS 10 kVA Output</text>
      <text x="158" y="434.5" text-anchor="middle" font-family="SHLatin, sans-serif" font-size="6.2" fill="#9A3412">(If 1-Ph UPS: Replace with ABB S202-C63 2P)</text>

      <!-- Q3 BREAKER -->
      <rect x="434" y="400" width="180" height="40" rx="4" fill="#F8FAFC" stroke="#0F233C" stroke-width="1.5"/>
      <text x="524" y="414" text-anchor="middle" font-family="SHLatin, sans-serif" font-size="8.4" font-weight="700" fill="#0F233C">Q3: ABB S204-C50 (4P / 50A)</text>
      <text x="524" y="425" text-anchor="middle" font-family="SHLatin, sans-serif" font-size="6.8" fill="#5A6B7D">Curve C • General Building Loads</text>
      <text x="524" y="434.5" text-anchor="middle" font-family="SHLatin, sans-serif" font-size="6.2" fill="#64748B">Remaining ~15 kVA Capacity</text>

      <!-- Output Terminals TB-UPS & TB-LOAD -->
      <line x1="106" y1="440" x2="106" y2="453" stroke="#DC2626" stroke-width="1.8"/>
      <line x1="141" y1="440" x2="141" y2="453" stroke="#D97706" stroke-width="1.8"/>
      <line x1="176" y1="440" x2="176" y2="453" stroke="#2563EB" stroke-width="1.8"/>
      <line x1="211" y1="440" x2="211" y2="453" stroke="#1E293B" stroke-width="1.8"/>
      <rect x="68" y="453" width="180" height="32" rx="3" fill="#FFF7F2" stroke="#F26522" stroke-width="1.2"/>
      <text x="158" y="465" text-anchor="middle" font-family="SHLatin, sans-serif" font-size="7.4" font-weight="700" fill="#C2410C">TB-UPS (4×10 mm² + PE)</text>
      <text x="158" y="478" text-anchor="middle" direction="rtl" font-family="SHArabic, SHLatin, sans-serif" font-size="8.2" font-weight="700" fill="#0F233C">مخرج مباشر إلى <tspan direction="ltr">UPS 10 kVA</tspan></text>

      <line x1="472" y1="440" x2="472" y2="453" stroke="#DC2626" stroke-width="2"/>
      <line x1="507" y1="440" x2="507" y2="453" stroke="#D97706" stroke-width="2"/>
      <line x1="542" y1="440" x2="542" y2="453" stroke="#2563EB" stroke-width="2"/>
      <line x1="577" y1="440" x2="577" y2="453" stroke="#1E293B" stroke-width="2"/>
      <rect x="434" y="453" width="180" height="32" rx="3" fill="#EDF2F7" stroke="#0F233C" stroke-width="1.2"/>
      <text x="524" y="465" text-anchor="middle" font-family="SHLatin, sans-serif" font-size="7.4" font-weight="700" fill="#0F233C">TB-LOAD (4×16 mm² + PE)</text>
      <text x="524" y="478" text-anchor="middle" direction="rtl" font-family="SHArabic, SHLatin, sans-serif" font-size="8.2" font-weight="700" fill="#0F233C">مخرج باقي الأحمال العادية</text>

      <!-- PE EARTH BAR AT BOTTOM -->
      <rect x="44" y="497" width="652" height="22" rx="3" fill="#ECFDF5" stroke="#15803D" stroke-width="1.3"/>
      <text x="370" y="511" text-anchor="middle" font-family="SHLatin, sans-serif" font-size="7.8" font-weight="700" fill="#166534">PE COPPER EARTH BAR (6 mm² Green/Yellow): Mains PE + Gen PE + UPS PE + Load PE + Cabinet Body + Front Door Strap</text>
    </svg>
    """


def control_schematic_svg() -> str:
    """As-Built 2/3: Control, Voltage Sensing, Interlock, Feedback, Remote Start & Charger."""
    return """
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 740 420" width="100%" style="display:block; direction:ltr;">
      <rect x="1" y="1" width="738" height="418" rx="6" fill="#FFFFFF" stroke="#0F233C" stroke-width="1.3"/>
      <rect x="1" y="1" width="738" height="23" rx="5" fill="#F4F6F9"/>
      <line x1="1" y1="24" x2="739" y2="24" stroke="#D8DEE6" stroke-width="1"/>
      <text x="14" y="16" font-family="SHLatin, sans-serif" font-size="8.2" font-weight="700" fill="#0F233C">DWG-02: CONTROL, SENSING, INTERLOCK &amp; REMOTE START SCHEMATIC (1.5 mm² / Charger 2.5 mm²)</text>
      <text x="726" y="16" text-anchor="end" font-family="SHLatin, sans-serif" font-size="7.4" fill="#C2410C">VERIFY STICKER ON BACK OF HAT560N</text>

      <!-- ZONE 1: SENSING (Left) -->
      <rect x="12" y="34" width="236" height="196" rx="4" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="1"/>
      <rect x="12" y="34" width="236" height="17" rx="3" fill="#0F233C"/>
      <text x="130" y="45.5" text-anchor="middle" font-family="SHLatin, sans-serif" font-size="7.4" font-weight="700" fill="#FFFFFF">1. VOLTAGE &amp; PHASE SENSING (1.5 mm²)</text>

      <!-- Mains sensing -->
      <text x="20" y="64" font-family="SHLatin, sans-serif" font-size="6.8" font-weight="700" fill="#0F233C">From Q1 Output (Mains)</text>
      <line x1="20" y1="74" x2="62" y2="74" stroke="#DC2626" stroke-width="1.5"/>
      <line x1="20" y1="88" x2="62" y2="88" stroke="#D97706" stroke-width="1.5"/>
      <line x1="20" y1="102" x2="62" y2="102" stroke="#2563EB" stroke-width="1.5"/>
      <line x1="20" y1="116" x2="180" y2="116" stroke="#1E293B" stroke-width="1.5"/>
      <text x="108" y="113" text-anchor="middle" font-family="SHLatin, sans-serif" font-size="6" font-weight="700" fill="#DC2626">N1 DIRECT — NO MCB!</text>

      <rect x="62" y="67" width="52" height="41" rx="2" fill="#FFFFFF" stroke="#0F233C" stroke-width="1"/>
      <text x="88" y="77" text-anchor="middle" font-family="SHLatin, sans-serif" font-size="6.5" font-weight="700" fill="#0F233C">F1: 6A</text>
      <text x="88" y="90" text-anchor="middle" font-family="SHLatin, sans-serif" font-size="6.5" font-weight="700" fill="#0F233C">F2: 6A</text>
      <text x="88" y="103" text-anchor="middle" font-family="SHLatin, sans-serif" font-size="6.5" font-weight="700" fill="#0F233C">F3: 6A</text>

      <line x1="114" y1="74" x2="180" y2="74" stroke="#DC2626" stroke-width="1.5"/>
      <line x1="114" y1="88" x2="180" y2="88" stroke="#D97706" stroke-width="1.5"/>
      <line x1="114" y1="102" x2="180" y2="102" stroke="#2563EB" stroke-width="1.5"/>
      <text x="147" y="71.5" text-anchor="middle" font-family="SHLatin, sans-serif" font-size="5.6" fill="#475569">W01</text>
      <text x="147" y="85.5" text-anchor="middle" font-family="SHLatin, sans-serif" font-size="5.6" fill="#475569">W02</text>
      <text x="147" y="99.5" text-anchor="middle" font-family="SHLatin, sans-serif" font-size="5.6" fill="#475569">W03</text>

      <rect x="180" y="67" width="60" height="55" rx="3" fill="#0F233C"/>
      <text x="210" y="77" text-anchor="middle" font-family="SHLatin, sans-serif" font-size="6.8" font-weight="700" fill="#FFFFFF">U1 (M-L1)</text>
      <text x="210" y="90.5" text-anchor="middle" font-family="SHLatin, sans-serif" font-size="6.8" font-weight="700" fill="#FFFFFF">V1 (M-L2)</text>
      <text x="210" y="104" text-anchor="middle" font-family="SHLatin, sans-serif" font-size="6.8" font-weight="700" fill="#FFFFFF">W1 (M-L3)</text>
      <text x="210" y="117" text-anchor="middle" font-family="SHLatin, sans-serif" font-size="6.8" font-weight="700" fill="#FDBA74">N1 (Mains)</text>

      <!-- Gen sensing -->
      <text x="20" y="143" font-family="SHLatin, sans-serif" font-size="6.8" font-weight="700" fill="#0F233C">From Q2 Output (Generator)</text>
      <line x1="20" y1="153" x2="62" y2="153" stroke="#DC2626" stroke-width="1.5"/>
      <line x1="20" y1="167" x2="62" y2="167" stroke="#D97706" stroke-width="1.5"/>
      <line x1="20" y1="181" x2="62" y2="181" stroke="#2563EB" stroke-width="1.5"/>
      <line x1="20" y1="195" x2="180" y2="195" stroke="#1E293B" stroke-width="1.5"/>
      <text x="108" y="192" text-anchor="middle" font-family="SHLatin, sans-serif" font-size="6" font-weight="700" fill="#DC2626">N2 DIRECT — NO MCB!</text>

      <rect x="62" y="146" width="52" height="41" rx="2" fill="#FFFFFF" stroke="#0F233C" stroke-width="1"/>
      <text x="88" y="156" text-anchor="middle" font-family="SHLatin, sans-serif" font-size="6.5" font-weight="700" fill="#0F233C">F4: 6A</text>
      <text x="88" y="169" text-anchor="middle" font-family="SHLatin, sans-serif" font-size="6.5" font-weight="700" fill="#0F233C">F5: 6A</text>
      <text x="88" y="182" text-anchor="middle" font-family="SHLatin, sans-serif" font-size="6.5" font-weight="700" fill="#0F233C">F6: 6A</text>

      <line x1="114" y1="153" x2="180" y2="153" stroke="#DC2626" stroke-width="1.5"/>
      <line x1="114" y1="167" x2="180" y2="167" stroke="#D97706" stroke-width="1.5"/>
      <line x1="114" y1="181" x2="180" y2="181" stroke="#2563EB" stroke-width="1.5"/>
      <text x="147" y="150.5" text-anchor="middle" font-family="SHLatin, sans-serif" font-size="5.6" fill="#475569">W05</text>
      <text x="147" y="164.5" text-anchor="middle" font-family="SHLatin, sans-serif" font-size="5.6" fill="#475569">W06</text>
      <text x="147" y="178.5" text-anchor="middle" font-family="SHLatin, sans-serif" font-size="5.6" fill="#475569">W07</text>

      <rect x="180" y="146" width="60" height="55" rx="3" fill="#0F233C"/>
      <text x="210" y="156" text-anchor="middle" font-family="SHLatin, sans-serif" font-size="6.8" font-weight="700" fill="#FFFFFF">U2 (G-L1)</text>
      <text x="210" y="169.5" text-anchor="middle" font-family="SHLatin, sans-serif" font-size="6.8" font-weight="700" fill="#FFFFFF">V2 (G-L2)</text>
      <text x="210" y="183" text-anchor="middle" font-family="SHLatin, sans-serif" font-size="6.8" font-weight="700" fill="#FFFFFF">W2 (G-L3)</text>
      <text x="210" y="196" text-anchor="middle" font-family="SHLatin, sans-serif" font-size="6.8" font-weight="700" fill="#FDBA74">N2 (Gen)</text>

      <text x="130" y="219" text-anchor="middle" font-family="SHLatin, sans-serif" font-size="6.2" fill="#5A6B7D">All F1–F6 are ABB S201-C6 • Keep N1 &amp; N2 isolated!</text>

      <!-- ZONE 2: COILS & INTERLOCK (Right top) -->
      <rect x="260" y="34" width="468" height="196" rx="4" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="1"/>
      <rect x="260" y="34" width="468" height="17" rx="3" fill="#F26522"/>
      <text x="494" y="45.5" text-anchor="middle" font-family="SHLatin, sans-serif" font-size="7.4" font-weight="700" fill="#FFFFFF">2. CONTACTOR COILS &amp; DUAL ELECTRICAL INTERLOCK (MUST WIRE BOTH!)</text>

      <!-- Rung A: KM1 (Mains) -->
      <text x="272" y="70" font-family="SHLatin, sans-serif" font-size="6.8" font-weight="700" fill="#DC2626">After F1</text>
      <text x="272" y="79" font-family="SHLatin, sans-serif" font-size="6" fill="#475569">(M-L1)</text>
      <line x1="306" y1="74" x2="332" y2="74" stroke="#DC2626" stroke-width="1.6"/>
      <!-- E-Stop NC1 -->
      <rect x="332" y="61" width="60" height="26" rx="3" fill="#FEF2F2" stroke="#DC2626" stroke-width="1.1"/>
      <text x="362" y="72.5" text-anchor="middle" font-family="SHLatin, sans-serif" font-size="6.4" font-weight="700" fill="#B91C1C">E-STOP NC</text>
      <text x="362" y="82" text-anchor="middle" font-family="SHLatin, sans-serif" font-size="5.9" fill="#991B1B">(Pins 1–2)</text>
      <line x1="392" y1="74" x2="416" y2="74" stroke="#DC2626" stroke-width="1.6"/>
      <!-- HAT560N 1# Close -->
      <rect x="416" y="59" width="84" height="30" rx="3" fill="#0F233C"/>
      <text x="458" y="72" text-anchor="middle" font-family="SHLatin, sans-serif" font-size="6.6" font-weight="700" fill="#FFFFFF">HAT560N</text>
      <text x="458" y="82.5" text-anchor="middle" font-family="SHLatin, sans-serif" font-size="6.1" fill="#FDBA74">1# Close (NO)</text>
      <line x1="500" y1="74" x2="524" y2="74" stroke="#DC2626" stroke-width="1.6"/>
      <text x="512" y="70" text-anchor="middle" font-family="SHLatin, sans-serif" font-size="5.4" fill="#475569">W09</text>
      <!-- KM2 NC Interlock -->
      <rect x="524" y="59" width="76" height="30" rx="3" fill="#FFF7F2" stroke="#F26522" stroke-width="1.3"/>
      <text x="562" y="72" text-anchor="middle" font-family="SHLatin, sans-serif" font-size="6.6" font-weight="700" fill="#C2410C">KM2 NC</text>
      <text x="562" y="82.5" text-anchor="middle" font-family="SHLatin, sans-serif" font-size="6" fill="#9A3412">CA4 (21–22)</text>
      <line x1="600" y1="74" x2="622" y2="74" stroke="#DC2626" stroke-width="1.6"/>
      <!-- KM1 Coil -->
      <rect x="622" y="58" width="58" height="32" rx="3" fill="#FFFFFF" stroke="#0F233C" stroke-width="1.6"/>
      <text x="651" y="72" text-anchor="middle" font-family="SHLatin, sans-serif" font-size="7.4" font-weight="700" fill="#0F233C">KM1</text>
      <text x="651" y="83" text-anchor="middle" font-family="SHLatin, sans-serif" font-size="6.1" fill="#5A6B7D">A1   |   A2</text>
      <line x1="680" y1="74" x2="700" y2="74" stroke="#1E293B" stroke-width="1.6"/>
      <text x="703" y="76.5" font-family="SHLatin, sans-serif" font-size="6.8" font-weight="700" fill="#1E293B">N1</text>

      <!-- Lamp H1 Mains ON -->
      <path d="M610 74 V104 H622" fill="none" stroke="#15803D" stroke-width="1.2"/>
      <circle cx="610" cy="74" r="2.2" fill="#15803D"/>
      <rect x="622" y="95" width="76" height="17" rx="8" fill="#ECFDF5" stroke="#15803D" stroke-width="1"/>
      <text x="660" y="106" text-anchor="middle" font-family="SHLatin, sans-serif" font-size="6" font-weight="700" fill="#166534">H1 Green: Mains ON</text>
      <line x1="698" y1="103.5" x2="712" y2="103.5" stroke="#1E293B" stroke-width="1"/>
      <text x="714" y="106" font-family="SHLatin, sans-serif" font-size="5.8" fill="#1E293B">N1</text>

      <line x1="272" y1="126" x2="718" y2="126" stroke="#CBD5E1" stroke-width="0.9" stroke-dasharray="4,3"/>

      <!-- Rung B: KM2 (Gen) -->
      <text x="272" y="150" font-family="SHLatin, sans-serif" font-size="6.8" font-weight="700" fill="#DC2626">After F4</text>
      <text x="272" y="159" font-family="SHLatin, sans-serif" font-size="6" fill="#475569">(G-L1)</text>
      <line x1="306" y1="154" x2="332" y2="154" stroke="#DC2626" stroke-width="1.6"/>
      <!-- E-Stop NC2 -->
      <rect x="332" y="141" width="60" height="26" rx="3" fill="#FEF2F2" stroke="#DC2626" stroke-width="1.1"/>
      <text x="362" y="152.5" text-anchor="middle" font-family="SHLatin, sans-serif" font-size="6.4" font-weight="700" fill="#B91C1C">E-STOP NC</text>
      <text x="362" y="162" text-anchor="middle" font-family="SHLatin, sans-serif" font-size="5.9" fill="#991B1B">(2nd Block 3–4)</text>
      <line x1="392" y1="154" x2="416" y2="154" stroke="#DC2626" stroke-width="1.6"/>
      <!-- HAT560N 2# Close -->
      <rect x="416" y="139" width="84" height="30" rx="3" fill="#0F233C"/>
      <text x="458" y="152" text-anchor="middle" font-family="SHLatin, sans-serif" font-size="6.6" font-weight="700" fill="#FFFFFF">HAT560N</text>
      <text x="458" y="162.5" text-anchor="middle" font-family="SHLatin, sans-serif" font-size="6.1" fill="#FDBA74">2# Close (NO)</text>
      <line x1="500" y1="154" x2="524" y2="154" stroke="#DC2626" stroke-width="1.6"/>
      <text x="512" y="150" text-anchor="middle" font-family="SHLatin, sans-serif" font-size="5.4" fill="#475569">W10</text>
      <!-- KM1 NC Interlock -->
      <rect x="524" y="139" width="76" height="30" rx="3" fill="#FFF7F2" stroke="#F26522" stroke-width="1.3"/>
      <text x="562" y="152" text-anchor="middle" font-family="SHLatin, sans-serif" font-size="6.6" font-weight="700" fill="#C2410C">KM1 NC</text>
      <text x="562" y="162.5" text-anchor="middle" font-family="SHLatin, sans-serif" font-size="6" fill="#9A3412">CA4 (21–22)</text>
      <line x1="600" y1="154" x2="622" y2="154" stroke="#DC2626" stroke-width="1.6"/>
      <!-- KM2 Coil -->
      <rect x="622" y="138" width="58" height="32" rx="3" fill="#FFFFFF" stroke="#0F233C" stroke-width="1.6"/>
      <text x="651" y="152" text-anchor="middle" font-family="SHLatin, sans-serif" font-size="7.4" font-weight="700" fill="#0F233C">KM2</text>
      <text x="651" y="163" text-anchor="middle" font-family="SHLatin, sans-serif" font-size="6.1" fill="#5A6B7D">A1   |   A2</text>
      <line x1="680" y1="154" x2="700" y2="154" stroke="#1E293B" stroke-width="1.6"/>
      <text x="703" y="156.5" font-family="SHLatin, sans-serif" font-size="6.8" font-weight="700" fill="#1E293B">N2</text>

      <!-- Lamp H2 Gen ON -->
      <path d="M610 154 V184 H622" fill="none" stroke="#DC2626" stroke-width="1.2"/>
      <circle cx="610" cy="154" r="2.2" fill="#DC2626"/>
      <rect x="622" y="175" width="76" height="17" rx="8" fill="#FEF2F2" stroke="#DC2626" stroke-width="1"/>
      <text x="660" y="186" text-anchor="middle" font-family="SHLatin, sans-serif" font-size="6" font-weight="700" fill="#991B1B">H2 Red: Gen ON</text>
      <line x1="698" y1="183.5" x2="712" y2="183.5" stroke="#1E293B" stroke-width="1"/>
      <text x="714" y="186" font-family="SHLatin, sans-serif" font-size="5.8" fill="#1E293B">N2</text>

      <rect x="272" y="200" width="444" height="22" rx="3" fill="#FFF7F2" stroke="#FDBA74" stroke-width="0.9"/>
      <text x="494" y="213.5" text-anchor="middle" font-family="SHLatin, sans-serif" font-size="6.5" font-weight="700" fill="#9A3412">NOTE: KM1 Coil uses Mains Neutral (N1) ONLY • KM2 Coil uses Gen Neutral (N2) ONLY — Never cross neutrals!</text>

      <!-- ZONE 3A: FEEDBACK & INDICATOR LAMPS (Bottom Left) -->
      <rect x="12" y="242" width="236" height="164" rx="4" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="1"/>
      <rect x="12" y="242" width="236" height="17" rx="3" fill="#1B3657"/>
      <text x="130" y="253.5" text-anchor="middle" font-family="SHLatin, sans-serif" font-size="7.2" font-weight="700" fill="#FFFFFF">3. STATUS LAMPS &amp; AUX FEEDBACK</text>

      <text x="22" y="274" font-family="SHLatin, sans-serif" font-size="6.7" font-weight="700" fill="#0F233C">Door Indicator Lamps (220V AC LED):</text>
      <circle cx="30" cy="290" r="5" fill="#EAB308" stroke="#854D0E" stroke-width="0.8"/>
      <text x="41" y="292.5" font-family="SHLatin, sans-serif" font-size="6.6" fill="#1E293B">H3 Yellow — Mains Avail (After F1 + N1)</text>
      <circle cx="30" cy="306" r="5" fill="#16A34A" stroke="#14532D" stroke-width="0.8"/>
      <text x="41" y="308.5" font-family="SHLatin, sans-serif" font-size="6.6" fill="#1E293B">H1 Green — Mains ON (KM1 NO 13–14)</text>
      <circle cx="30" cy="322" r="5" fill="#EAB308" stroke="#854D0E" stroke-width="0.8"/>
      <text x="41" y="324.5" font-family="SHLatin, sans-serif" font-size="6.6" fill="#1E293B">H4 Yellow — Gen Avail (After F4 + N2)</text>
      <circle cx="30" cy="338" r="5" fill="#DC2626" stroke="#7F1D1D" stroke-width="0.8"/>
      <text x="41" y="340.5" font-family="SHLatin, sans-serif" font-size="6.6" fill="#1E293B">H2 Red — Gen ON (KM2 NO 13–14)</text>
      <circle cx="30" cy="354" r="5" fill="#3B82F6" stroke="#1E3A8A" stroke-width="0.8"/>
      <text x="41" y="356.5" font-family="SHLatin, sans-serif" font-size="6.6" fill="#1E293B">H5 Blue — Auto Mode Active</text>
      <circle cx="30" cy="370" r="5" fill="#F97316" stroke="#7C2D12" stroke-width="0.8"/>
      <text x="41" y="372.5" font-family="SHLatin, sans-serif" font-size="6.6" fill="#1E293B">H6 Amber — Common Alarm / Fault</text>
      <text x="22" y="393" font-family="SHLatin, sans-serif" font-size="6.1" fill="#5A6B7D">KM1/KM2 Aux (NO 43–44) → HAT560N Close Feedback inputs</text>

      <!-- ZONE 3B: REMOTE START & BATTERY CHARGER (Bottom Right) -->
      <rect x="260" y="242" width="468" height="164" rx="4" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="1"/>
      <rect x="260" y="242" width="468" height="17" rx="3" fill="#1B3657"/>
      <text x="494" y="253.5" text-anchor="middle" font-family="SHLatin, sans-serif" font-size="7.2" font-weight="700" fill="#FFFFFF">4. GENSET AUTO START SIGNAL &amp; 12V/5A BATTERY CHARGER</text>

      <!-- Remote Start Chain -->
      <rect x="274" y="272" width="122" height="42" rx="3" fill="#0F233C"/>
      <text x="335" y="287" text-anchor="middle" font-family="SHLatin, sans-serif" font-size="6.9" font-weight="700" fill="#FFFFFF">HAT560N Output</text>
      <text x="335" y="298" text-anchor="middle" font-family="SHLatin, sans-serif" font-size="6.2" fill="#FDBA74">Genset Start (Pins 4–5)</text>
      <text x="335" y="308" text-anchor="middle" font-family="SHLatin, sans-serif" font-size="5.7" fill="#CBD5E1">Volt-Free Contact (7A)</text>

      <line x1="396" y1="293" x2="432" y2="293" stroke="#0F233C" stroke-width="1.5"/>
      <text x="414" y="289" text-anchor="middle" font-family="SHLatin, sans-serif" font-size="5.6" fill="#475569">W13</text>

      <rect x="432" y="272" width="132" height="42" rx="3" fill="#FFFFFF" stroke="#0F233C" stroke-width="1.3"/>
      <text x="498" y="287" text-anchor="middle" font-family="SHLatin, sans-serif" font-size="6.9" font-weight="700" fill="#0F233C">R1: ABB CR-P Relay</text>
      <text x="498" y="298" text-anchor="middle" font-family="SHLatin, sans-serif" font-size="6.2" fill="#C2410C">Dry Contact Isolation</text>
      <text x="498" y="308" text-anchor="middle" font-family="SHLatin, sans-serif" font-size="5.7" fill="#5A6B7D">Base DIN • NO Pair</text>

      <line x1="564" y1="293" x2="600" y2="293" stroke="#0F233C" stroke-width="1.5"/>
      <text x="582" y="289" text-anchor="middle" font-family="SHLatin, sans-serif" font-size="5.6" fill="#475569">W14</text>

      <rect x="600" y="272" width="114" height="42" rx="3" fill="#FFF7F2" stroke="#F26522" stroke-width="1.2"/>
      <text x="657" y="287" text-anchor="middle" font-family="SHLatin, sans-serif" font-size="6.8" font-weight="700" fill="#C2410C">TB-CTRL [RS1, RS2]</text>
      <text x="657" y="298" text-anchor="middle" font-family="SHLatin, sans-serif" font-size="6.2" fill="#0F233C">To Genset Controller</text>
      <text x="657" y="308" text-anchor="middle" font-family="SHLatin, sans-serif" font-size="5.7" fill="#5A6B7D">(Remote Start Input)</text>

      <!-- Battery Charger Chain -->
      <rect x="274" y="336" width="110" height="48" rx="3" fill="#EDF2F7" stroke="#0F233C" stroke-width="1.2"/>
      <text x="329" y="352" text-anchor="middle" font-family="SHLatin, sans-serif" font-size="6.8" font-weight="700" fill="#0F233C">Mains L1 + N1</text>
      <text x="329" y="364" text-anchor="middle" font-family="SHLatin, sans-serif" font-size="6.6" font-weight="700" fill="#C2410C">Via F7: ABB S201-C6</text>
      <text x="329" y="375" text-anchor="middle" font-family="SHLatin, sans-serif" font-size="5.7" fill="#5A6B7D">1.5 mm² AC Supply</text>

      <line x1="384" y1="360" x2="416" y2="360" stroke="#DC2626" stroke-width="1.5"/>

      <rect x="416" y="336" width="142" height="48" rx="3" fill="#FFFFFF" stroke="#0F233C" stroke-width="1.5"/>
      <text x="487" y="352" text-anchor="middle" font-family="SHLatin, sans-serif" font-size="7" font-weight="700" fill="#0F233C">SmartGen BAC06A</text>
      <text x="487" y="364" text-anchor="middle" font-family="SHLatin, sans-serif" font-size="6.3" fill="#5A6B7D">12V DC / 5A Float Charger</text>
      <text x="487" y="375" text-anchor="middle" font-family="SHLatin, sans-serif" font-size="5.7" fill="#9A3412">(Verify 12V vs 24V first!)</text>

      <line x1="558" y1="351" x2="600" y2="351" stroke="#DC2626" stroke-width="1.8"/>
      <text x="579" y="347" text-anchor="middle" font-family="SHLatin, sans-serif" font-size="5.6" font-weight="700" fill="#DC2626">+ (F8:6A)</text>
      <line x1="558" y1="369" x2="600" y2="369" stroke="#1E293B" stroke-width="1.8"/>
      <text x="579" y="380" text-anchor="middle" font-family="SHLatin, sans-serif" font-size="5.6" font-weight="700" fill="#1E293B">− (2.5 mm²)</text>

      <rect x="600" y="336" width="114" height="48" rx="3" fill="#ECFDF5" stroke="#15803D" stroke-width="1.2"/>
      <text x="657" y="352" text-anchor="middle" font-family="SHLatin, sans-serif" font-size="6.8" font-weight="700" fill="#166534">TB-CTRL [B+, B−]</text>
      <text x="657" y="364" text-anchor="middle" font-family="SHLatin, sans-serif" font-size="6.2" fill="#0F233C">Genset Battery &amp;</text>
      <text x="657" y="375" text-anchor="middle" font-family="SHLatin, sans-serif" font-size="6" fill="#166534">HAT560N DC Supply</text>
    </svg>
    """


def mechanical_layout_svg() -> str:
    """As-Built 3/3: Scaled Internal Mounting Plate (550×750 mm) + Front Door (600×800 mm)."""
    return """
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 740 468" width="100%" style="display:block; direction:ltr;">
      <rect x="1" y="1" width="738" height="466" rx="6" fill="#FFFFFF" stroke="#0F233C" stroke-width="1.3"/>
      <rect x="1" y="1" width="738" height="23" rx="5" fill="#F4F6F9"/>
      <line x1="1" y1="24" x2="739" y2="24" stroke="#D8DEE6" stroke-width="1"/>
      <text x="14" y="16" font-family="SHLatin, sans-serif" font-size="8.2" font-weight="700" fill="#0F233C">DWG-03: INTERNAL MOUNTING PLATE (550×750 mm) &amp; FRONT DOOR CUTOUTS (600×800×250 mm)</text>
      <text x="726" y="16" text-anchor="end" font-family="SHLatin, sans-serif" font-size="7.4" fill="#5A6B7D">ALL DIMS IN mm</text>

      <!-- LEFT: INTERNAL MOUNTING PLATE (scale ~0.50 -> 275 x 375 px) -->
      <text x="195" y="42" text-anchor="middle" font-family="SHLatin, sans-serif" font-size="8.5" font-weight="700" fill="#0F233C">A. MOUNTING PLATE (2 mm Galvanized)</text>
      <!-- Dimension lines -->
      <line x1="58" y1="52" x2="333" y2="52" stroke="#5A6B7D" stroke-width="0.9"/>
      <text x="195" y="49.5" text-anchor="middle" font-family="SHLatin, sans-serif" font-size="6.8" font-weight="700" fill="#5A6B7D">550 mm</text>
      <line x1="42" y1="58" x2="42" y2="433" stroke="#5A6B7D" stroke-width="0.9"/>
      <text x="37" y="245" text-anchor="middle" font-family="SHLatin, sans-serif" font-size="6.8" font-weight="700" fill="#5A6B7D" transform="rotate(-90 37 245)">750 mm</text>

      <!-- Plate rect -->
      <rect x="58" y="58" width="275" height="375" rx="3" fill="#F1F5F9" stroke="#0F233C" stroke-width="1.5"/>

      <!-- Left & Right vertical ducts 40x60 (20px wide) -->
      <rect x="64" y="64" width="18" height="338" fill="#CBD5E1" stroke="#64748B" stroke-width="0.8"/>
      <rect x="309" y="64" width="18" height="338" fill="#CBD5E1" stroke="#64748B" stroke-width="0.8"/>

      <!-- Horizontal ducts (4x, height 18px) -->
      <rect x="82" y="64" width="227" height="17" fill="#CBD5E1" stroke="#64748B" stroke-width="0.8"/>
      <text x="195" y="75" text-anchor="middle" font-family="SHLatin, sans-serif" font-size="5.8" fill="#334155">DUCT 40×60 mm</text>

      <rect x="82" y="156" width="227" height="17" fill="#CBD5E1" stroke="#64748B" stroke-width="0.8"/>
      <text x="195" y="167" text-anchor="middle" font-family="SHLatin, sans-serif" font-size="5.8" fill="#334155">DUCT 40×60 mm</text>

      <rect x="82" y="254" width="227" height="17" fill="#CBD5E1" stroke="#64748B" stroke-width="0.8"/>
      <text x="195" y="265" text-anchor="middle" font-family="SHLatin, sans-serif" font-size="5.8" fill="#334155">DUCT 40×60 mm</text>

      <rect x="82" y="338" width="227" height="17" fill="#CBD5E1" stroke="#64748B" stroke-width="0.8"/>
      <text x="195" y="349" text-anchor="middle" font-family="SHLatin, sans-serif" font-size="5.8" fill="#334155">DUCT 40×60 mm</text>

      <!-- DIN 1 (Y ≈ 120 mm) -->
      <line x1="86" y1="118" x2="305" y2="118" stroke="#475569" stroke-width="3"/>
      <rect x="88" y="94" width="41" height="48" rx="2" fill="#FFFFFF" stroke="#0F233C" stroke-width="1.2"/>
      <text x="108.5" y="114" text-anchor="middle" font-family="SHLatin, sans-serif" font-size="6.4" font-weight="700" fill="#0F233C">Q1</text>
      <text x="108.5" y="124" text-anchor="middle" font-family="SHLatin, sans-serif" font-size="5.3" fill="#5A6B7D">S204-50</text>
      <rect x="132" y="94" width="41" height="48" rx="2" fill="#FFFFFF" stroke="#0F233C" stroke-width="1.2"/>
      <text x="152.5" y="114" text-anchor="middle" font-family="SHLatin, sans-serif" font-size="6.4" font-weight="700" fill="#0F233C">Q2</text>
      <text x="152.5" y="124" text-anchor="middle" font-family="SHLatin, sans-serif" font-size="5.3" fill="#5A6B7D">S204-50</text>
      <rect x="178" y="96" width="90" height="44" rx="2" fill="#FFFFFF" stroke="#0F233C" stroke-width="1.1"/>
      <text x="223" y="114" text-anchor="middle" font-family="SHLatin, sans-serif" font-size="6.2" font-weight="700" fill="#0F233C">F1 – F8 (8× 6A)</text>
      <text x="223" y="124" text-anchor="middle" font-family="SHLatin, sans-serif" font-size="5.2" fill="#5A6B7D">ABB S201-C6</text>
      <rect x="272" y="98" width="30" height="40" rx="2" fill="#FFF7F2" stroke="#F26522" stroke-width="1.1"/>
      <text x="287" y="115" text-anchor="middle" font-family="SHLatin, sans-serif" font-size="6" font-weight="700" fill="#C2410C">R1</text>
      <text x="287" y="124" text-anchor="middle" font-family="SHLatin, sans-serif" font-size="4.8" fill="#9A3412">CR-P</text>
      <text x="340" y="120" font-family="SHLatin, sans-serif" font-size="5.8" font-weight="700" fill="#0F233C">DIN 1</text>

      <!-- DIN 2 (Y ≈ 325 mm) -->
      <line x1="86" y1="214" x2="305" y2="214" stroke="#475569" stroke-width="3"/>
      <rect x="88" y="183" width="60" height="62" rx="3" fill="#0F233C"/>
      <text x="118" y="208" text-anchor="middle" font-family="SHLatin, sans-serif" font-size="7" font-weight="700" fill="#FFFFFF">KM1</text>
      <text x="118" y="219" text-anchor="middle" font-family="SHLatin, sans-serif" font-size="5.6" fill="#CBD5E1">AF40-40</text>
      <text x="118" y="229" text-anchor="middle" font-family="SHLatin, sans-serif" font-size="5" fill="#FDBA74">+CA4</text>

      <rect x="149" y="196" width="12" height="36" rx="1" fill="#F26522"/>
      <text x="155" y="214" text-anchor="middle" dominant-baseline="central" font-family="SHLatin, sans-serif" font-size="4.6" font-weight="700" fill="#FFFFFF" transform="rotate(-90 155 214)">VM96-4</text>

      <rect x="162" y="183" width="60" height="62" rx="3" fill="#0F233C"/>
      <text x="192" y="208" text-anchor="middle" font-family="SHLatin, sans-serif" font-size="7" font-weight="700" fill="#FFFFFF">KM2</text>
      <text x="192" y="219" text-anchor="middle" font-family="SHLatin, sans-serif" font-size="5.6" fill="#CBD5E1">AF40-40</text>
      <text x="192" y="229" text-anchor="middle" font-family="SHLatin, sans-serif" font-size="5" fill="#FDBA74">+CA4</text>

      <rect x="234" y="187" width="69" height="54" rx="3" fill="#FFFFFF" stroke="#15803D" stroke-width="1.3"/>
      <text x="268.5" y="209" text-anchor="middle" font-family="SHLatin, sans-serif" font-size="6.1" font-weight="700" fill="#166534">BAC06A</text>
      <text x="268.5" y="219" text-anchor="middle" font-family="SHLatin, sans-serif" font-size="5.3" fill="#334155">12V/5A</text>
      <text x="268.5" y="228" text-anchor="middle" font-family="SHLatin, sans-serif" font-size="5" fill="#5A6B7D">Charger</text>
      <text x="340" y="216" font-family="SHLatin, sans-serif" font-size="5.8" font-weight="700" fill="#0F233C">DIN 2</text>

      <!-- DIN 3 (Y ≈ 515 mm) -->
      <line x1="86" y1="305" x2="305" y2="305" stroke="#475569" stroke-width="3"/>
      <rect x="88" y="282" width="90" height="44" rx="3" fill="#EDF2F7" stroke="#0F233C" stroke-width="1.3"/>
      <text x="133" y="302" text-anchor="middle" font-family="SHLatin, sans-serif" font-size="6" font-weight="700" fill="#0F233C">Dist. Block 4P</text>
      <text x="133" y="313" text-anchor="middle" font-family="SHLatin, sans-serif" font-size="5.4" fill="#5A6B7D">125A • IP20</text>

      <rect x="188" y="281" width="54" height="48" rx="2" fill="#FFF7F2" stroke="#F26522" stroke-width="1.4"/>
      <text x="215" y="302" text-anchor="middle" font-family="SHLatin, sans-serif" font-size="6.2" font-weight="700" fill="#C2410C">Q_UPS</text>
      <text x="215" y="312" text-anchor="middle" font-family="SHLatin, sans-serif" font-size="5.3" fill="#7C2D12">32A 4P</text>

      <rect x="249" y="281" width="54" height="48" rx="2" fill="#FFFFFF" stroke="#0F233C" stroke-width="1.2"/>
      <text x="276" y="302" text-anchor="middle" font-family="SHLatin, sans-serif" font-size="6.2" font-weight="700" fill="#0F233C">Q3</text>
      <text x="276" y="312" text-anchor="middle" font-family="SHLatin, sans-serif" font-size="5.3" fill="#5A6B7D">50A 4P</text>
      <text x="340" y="307" font-family="SHLatin, sans-serif" font-size="5.8" font-weight="700" fill="#0F233C">DIN 3</text>

      <!-- DIN 4 (Terminals) -->
      <line x1="86" y1="378" x2="305" y2="378" stroke="#475569" stroke-width="3"/>
      <rect x="87" y="365" width="38" height="26" rx="2" fill="#FFFFFF" stroke="#0F233C" stroke-width="1"/>
      <text x="106" y="381" text-anchor="middle" font-family="SHLatin, sans-serif" font-size="5.4" font-weight="700" fill="#0F233C">TB-M</text>
      <rect x="127" y="365" width="38" height="26" rx="2" fill="#FFFFFF" stroke="#0F233C" stroke-width="1"/>
      <text x="146" y="381" text-anchor="middle" font-family="SHLatin, sans-serif" font-size="5.4" font-weight="700" fill="#0F233C">TB-G</text>
      <rect x="167" y="365" width="40" height="26" rx="2" fill="#FFF7F2" stroke="#F26522" stroke-width="1"/>
      <text x="187" y="381" text-anchor="middle" font-family="SHLatin, sans-serif" font-size="5.3" font-weight="700" fill="#C2410C">TB-UPS</text>
      <rect x="209" y="365" width="44" height="26" rx="2" fill="#FFFFFF" stroke="#0F233C" stroke-width="1"/>
      <text x="231" y="381" text-anchor="middle" font-family="SHLatin, sans-serif" font-size="5.1" font-weight="700" fill="#0F233C">TB-LOAD</text>
      <rect x="255" y="365" width="48" height="26" rx="2" fill="#EDF2F7" stroke="#5A6B7D" stroke-width="1"/>
      <text x="279" y="381" text-anchor="middle" font-family="SHLatin, sans-serif" font-size="5.1" font-weight="700" fill="#0F233C">TB-CTRL</text>
      <text x="340" y="380" font-family="SHLatin, sans-serif" font-size="5.8" font-weight="700" fill="#0F233C">DIN 4</text>

      <!-- PE BAR -->
      <rect x="86" y="405" width="219" height="10" rx="2" fill="#15803D"/>
      <text x="195" y="412.5" text-anchor="middle" font-family="SHLatin, sans-serif" font-size="5.3" font-weight="700" fill="#FFFFFF">PE COPPER EARTH BAR</text>

      <!-- GLAND PLATE CALLOUT -->
      <rect x="58" y="438" width="275" height="20" rx="2" fill="#E2E8F0" stroke="#64748B" stroke-width="0.9"/>
      <circle cx="98" cy="448" r="5" fill="#0F233C"/><circle cx="136" cy="448" r="5" fill="#0F233C"/><circle cx="174" cy="448" r="5" fill="#0F233C"/>
      <circle cx="218" cy="448" r="4" fill="#F26522"/>
      <circle cx="262" cy="448" r="2.8" fill="#5A6B7D"/><circle cx="288" cy="448" r="2.8" fill="#5A6B7D"/>
      <text x="340" y="446" font-family="SHLatin, sans-serif" font-size="5.4" font-weight="700" fill="#0F233C">Bottom Gland Plate:</text>
      <text x="340" y="454" font-family="SHLatin, sans-serif" font-size="5.1" fill="#5A6B7D">3×PG29 + 1×PG21 + 2×PG13.5</text>

      <!-- RIGHT: FRONT DOOR (600 x 800 mm) -->
      <text x="562" y="42" text-anchor="middle" font-family="SHLatin, sans-serif" font-size="8.5" font-weight="700" fill="#0F233C">B. FRONT DOOR CUTOUTS (600×800 mm)</text>
      <line x1="422" y1="52" x2="702" y2="52" stroke="#5A6B7D" stroke-width="0.9"/>
      <text x="562" y="49.5" text-anchor="middle" font-family="SHLatin, sans-serif" font-size="6.8" font-weight="700" fill="#5A6B7D">600 mm</text>
      <line x1="712" y1="58" x2="712" y2="433" stroke="#5A6B7D" stroke-width="0.9"/>
      <text x="720" y="245" text-anchor="middle" font-family="SHLatin, sans-serif" font-size="6.8" font-weight="700" fill="#5A6B7D" transform="rotate(-90 720 245)">800 mm</text>

      <rect x="422" y="58" width="280" height="375" rx="4" fill="#F4F6F9" stroke="#0F233C" stroke-width="1.8"/>
      <!-- Door hinge indicators -->
      <rect x="418" y="96" width="5" height="22" rx="1" fill="#334155"/>
      <rect x="418" y="370" width="5" height="22" rx="1" fill="#334155"/>
      <!-- Handle / Lock -->
      <rect x="687" y="228" width="8" height="36" rx="2" fill="#0F233C"/>

      <!-- SmartGen HAT560N Cutout: 130 x 111 mm -->
      <rect x="520" y="102" width="84" height="72" rx="3" fill="#0F233C" stroke="#F26522" stroke-width="1.6"/>
      <rect x="526" y="108" width="72" height="60" rx="1.5" fill="none" stroke="#FDBA74" stroke-width="1" stroke-dasharray="3,2"/>
      <text x="562" y="130" text-anchor="middle" font-family="SHLatin, sans-serif" font-size="6.8" font-weight="700" fill="#FFFFFF">HAT560N</text>
      <text x="562" y="142" text-anchor="middle" font-family="SHLatin, sans-serif" font-size="6.2" font-weight="700" fill="#FDBA74">130 × 111 mm</text>
      <text x="562" y="152" text-anchor="middle" font-family="SHLatin, sans-serif" font-size="5.2" fill="#CBD5E1">Panel Cutout</text>
      <!-- Center dim -->
      <text x="562" y="190" text-anchor="middle" font-family="SHLatin, sans-serif" font-size="5.8" fill="#475569">Verify with paper template before cutting!</text>

      <!-- 6 Indicator Lamps (2 rows x 3 cols, Ø22.5 mm) -->
      <text x="562" y="220" text-anchor="middle" font-family="SHLatin, sans-serif" font-size="6.3" font-weight="700" fill="#0F233C">6× LED Lamps — Ø22.5 mm (Pitch 60 mm)</text>
      <!-- Row 1 -->
      <circle cx="514" cy="242" r="10" fill="#EAB308" stroke="#0F233C" stroke-width="1.2"/>
      <text x="514" y="261" text-anchor="middle" font-family="SHLatin, sans-serif" font-size="5.2" fill="#334155">M-Avail</text>
      <circle cx="562" cy="242" r="10" fill="#16A34A" stroke="#0F233C" stroke-width="1.2"/>
      <text x="562" y="261" text-anchor="middle" font-family="SHLatin, sans-serif" font-size="5.2" fill="#334155">M-ON</text>
      <circle cx="610" cy="242" r="10" fill="#3B82F6" stroke="#0F233C" stroke-width="1.2"/>
      <text x="610" y="261" text-anchor="middle" font-family="SHLatin, sans-serif" font-size="5.2" fill="#334155">Auto</text>
      <!-- Row 2 -->
      <circle cx="514" cy="285" r="10" fill="#EAB308" stroke="#0F233C" stroke-width="1.2"/>
      <text x="514" y="304" text-anchor="middle" font-family="SHLatin, sans-serif" font-size="5.2" fill="#334155">G-Avail</text>
      <circle cx="562" cy="285" r="10" fill="#DC2626" stroke="#0F233C" stroke-width="1.2"/>
      <text x="562" y="304" text-anchor="middle" font-family="SHLatin, sans-serif" font-size="5.2" fill="#334155">G-ON</text>
      <circle cx="610" cy="285" r="10" fill="#F97316" stroke="#0F233C" stroke-width="1.2"/>
      <text x="610" y="304" text-anchor="middle" font-family="SHLatin, sans-serif" font-size="5.2" fill="#334155">Alarm</text>

      <!-- Selector & E-Stop (Ø22.5 mm) -->
      <circle cx="520" cy="342" r="14" fill="#FFFFFF" stroke="#0F233C" stroke-width="1.6"/>
      <line x1="520" y1="329" x2="520" y2="355" stroke="#0F233C" stroke-width="2.2"/>
      <text x="520" y="366" text-anchor="middle" font-family="SHLatin, sans-serif" font-size="5.6" font-weight="700" fill="#0F233C">Auto / 0 / Man</text>
      <text x="520" y="374" text-anchor="middle" font-family="SHLatin, sans-serif" font-size="5" fill="#5A6B7D">Ø22.5 mm</text>

      <circle cx="604" cy="342" r="16" fill="#FEF2F2" stroke="#DC2626" stroke-width="1.8"/>
      <circle cx="604" cy="342" r="10" fill="#DC2626"/>
      <text x="604" y="366" text-anchor="middle" font-family="SHLatin, sans-serif" font-size="5.6" font-weight="700" fill="#B91C1C">E-STOP (NC)</text>
      <text x="604" y="374" text-anchor="middle" font-family="SHLatin, sans-serif" font-size="5" fill="#5A6B7D">Ø22.5 mm</text>

      <!-- Nameplate -->
      <rect x="492" y="392" width="140" height="24" rx="2" fill="#0F233C"/>
      <text x="562" y="403" text-anchor="middle" font-family="SHLatin, sans-serif" font-size="6.4" font-weight="700" fill="#F26522">SH ELECTRICAL • ATS 25 kVA</text>
      <text x="562" y="411.5" text-anchor="middle" font-family="SHLatin, sans-serif" font-size="5" fill="#CBD5E1">Inside Door: A4 Schematic Pocket + 6 mm² Earth Strap</text>
    </svg>
    """


def build_html() -> str:
    f_ar_reg = uri(FONTS / "NotoSansArabic-Regular.ttf")
    f_ar_bold = uri(FONTS / "NotoSansArabic-Bold.ttf")
    f_lat_reg = uri(FONTS / "NotoSans-Regular.ttf")
    f_lat_bold = uri(FONTS / "NotoSans-Bold.ttf")
    abb_logo = uri(PUBLIC / "brands" / "abb.svg")
    elsewedy_logo = uri(PUBLIC / "brands" / "elsewedy.svg")
    logo_lg = logo_mark_svg(40)
    logo_sm = logo_mark_svg(26)
    pwr_svg = power_schematic_svg()
    ctl_svg = control_schematic_svg()
    mech_svg = mechanical_layout_svg()

    def header_compact(page_num: int, title_ar: str, title_en: str) -> str:
        return f"""
        <div class="compact-header">
          <div class="ch-brand">
            {logo_sm}
            <div>
              <div class="ch-title">{title_ar}</div>
              <span class="ch-en">{title_en}</span>
            </div>
          </div>
          <div class="ch-meta">
            <span>المرجع: <strong class="ltr">{DOC_REF}</strong></span>
            <span><strong class="ltr">ATS 25 kVA (ABB) + UPS 10 kVA</strong></span>
            <span class="ch-badge">صفحة {page_num} من 6</span>
          </div>
        </div>
        """

    def footer_bar(page_num: int) -> str:
        return f"""
        <div class="footer">
          <div class="footer-brands">
            <span>المكونات:</span>
            <img src="{abb_logo}" alt="ABB" style="height:11px;">
            <img src="{elsewedy_logo}" alt="Elsewedy Electric" style="height:15px;">
          </div>
          <div class="footer-contact">
            <span>{SUPPLIER_AR}</span>
            <span style="color:#CBD5E1;">|</span>
            <span class="ltr">{SUPPLIER_PHONE}</span>
            <span style="color:#CBD5E1;">|</span>
            <span class="ltr">{SUPPLIER_WEB_DISPLAY}</span>
          </div>
          <div class="footer-page">{page_num} / 6</div>
        </div>
        """

    return f"""<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<title>{DOC_REF} — دليل التنفيذ والـ As-Built</title>
<style>
@font-face {{
  font-family: 'SHArabic';
  src: url('{f_ar_reg}') format('truetype');
  font-weight: 400;
  font-style: normal;
}}
@font-face {{
  font-family: 'SHArabic';
  src: url('{f_ar_bold}') format('truetype');
  font-weight: 700;
  font-style: normal;
}}
@font-face {{
  font-family: 'SHLatin';
  src: url('{f_lat_reg}') format('truetype');
  font-weight: 400;
  font-style: normal;
}}
@font-face {{
  font-family: 'SHLatin';
  src: url('{f_lat_bold}') format('truetype');
  font-weight: 700;
  font-style: normal;
}}

:root {{
  --navy: #0F233C;
  --navy-soft: #1B3657;
  --orange: #F26522;
  --orange-soft: #FFF7F2;
  --orange-border: #FDBA74;
  --slate: #F4F6F9;
  --white: #FFFFFF;
  --muted: #5A6B7D;
  --line: #D8DEE6;
  --text: #0F233C;
}}

@page {{
  size: A4;
  margin: 0;
}}

* {{
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}}

html, body {{
  font-family: 'SHArabic', 'SHLatin', sans-serif;
  color: var(--text);
  background: var(--white);
  direction: rtl;
  -webkit-print-color-adjust: exact;
  print-color-adjust: exact;
}}

.ltr {{
  direction: ltr;
  unicode-bidi: isolate;
  font-family: 'SHLatin', 'SHArabic', sans-serif;
}}

.tag-code {{
  display: inline-block;
  background: #EDF2F7;
  color: var(--navy);
  font-family: 'SHLatin', sans-serif;
  font-size: 6.6pt;
  font-weight: 700;
  padding: 0.5px 3.5px;
  border-radius: 2.5px;
  border: 0.6px solid #CBD5E1;
  direction: ltr;
  unicode-bidi: isolate;
}}

.page {{
  position: relative;
  width: 210mm;
  height: 297mm;
  overflow: hidden;
  page-break-after: always;
  background: var(--white);
}}

.page:last-child {{
  page-break-after: auto;
}}

/* HERO HEADER (PAGE 1) */
.hero-header {{
  background: var(--navy);
  color: var(--white);
  border-bottom: 3.5px solid var(--orange);
  padding: 14px 28px 13px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 14px;
}}

.brand-wrap {{
  display: flex;
  align-items: center;
  gap: 10px;
}}

.brand-text .ar-name {{
  font-size: 13pt;
  font-weight: 700;
  line-height: 1.25;
}}

.brand-text .en-name {{
  font-family: 'SHLatin', sans-serif;
  font-size: 7.4pt;
  color: #CBD5E1;
  direction: ltr;
  text-align: right;
}}

.brand-text .tagline {{
  font-size: 7pt;
  color: #FDBA74;
  margin-top: 1px;
}}

.doc-meta {{
  text-align: left;
  border-right: 1px solid rgba(255,255,255,0.22);
  padding-right: 15px;
  min-width: 215px;
}}

.doc-meta .dm-title {{
  font-size: 11.5pt;
  font-weight: 700;
  line-height: 1.2;
}}

.doc-meta .dm-sub {{
  font-family: 'SHLatin', sans-serif;
  font-size: 6.4pt;
  letter-spacing: 0.7px;
  color: var(--orange);
  font-weight: 700;
  margin-top: 2px;
  direction: ltr;
}}

.doc-meta .dm-info {{
  font-size: 7.1pt;
  color: #E2E8F0;
  margin-top: 4px;
  line-height: 1.45;
}}

/* COMPACT HEADER */
.compact-header {{
  background: var(--navy);
  color: var(--white);
  border-bottom: 3px solid var(--orange);
  padding: 9px 28px;
  display: flex;
  justify-content: space-between;
  align-items: center;
}}

.compact-header .ch-brand {{
  display: flex;
  align-items: center;
  gap: 9px;
}}

.compact-header .ch-title {{
  font-size: 9.2pt;
  font-weight: 700;
  line-height: 1.2;
  white-space: nowrap;
}}

.compact-header .ch-en {{
  font-family: 'SHLatin', sans-serif;
  font-size: 6.3pt;
  color: #CBD5E1;
  display: block;
  direction: ltr;
  text-align: right;
  white-space: nowrap;
}}

.compact-header .ch-meta {{
  font-size: 6.6pt;
  color: #E2E8F0;
  display: flex;
  align-items: center;
  gap: 8px;
  white-space: nowrap;
  flex-shrink: 0;
}}

.compact-header .ch-badge {{
  background: rgba(242,101,34,0.2);
  border: 1px solid var(--orange);
  color: #FDBA74;
  padding: 2px 7px;
  border-radius: 3px;
  font-size: 6.7pt;
  font-weight: 700;
  white-space: nowrap;
}}

/* CONTENT AREA */
.content {{
  padding: 12px 28px 0;
}}

/* SECTION HEAD */
.section-head {{
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-bottom: 1.5px solid var(--navy);
  padding-bottom: 3px;
  margin-bottom: 7px;
}}

.section-head h2 {{
  font-size: 9.4pt;
  font-weight: 700;
  color: var(--navy);
  display: flex;
  align-items: center;
  gap: 6px;
}}

.section-head h2::before {{
  content: "";
  display: inline-block;
  width: 4px;
  height: 12px;
  background: var(--orange);
  border-radius: 1px;
}}

.section-head .sec-en {{
  font-family: 'SHLatin', sans-serif;
  font-size: 6.4pt;
  font-weight: 700;
  color: var(--muted);
  letter-spacing: 0.4px;
  direction: ltr;
}}

/* CALLOUTS */
.intro-box {{
  background: var(--orange-soft);
  border: 1px solid var(--orange-border);
  border-right: 4px solid var(--orange);
  border-radius: 4px;
  padding: 8px 12px;
  margin-bottom: 11px;
  font-size: 7.6pt;
  line-height: 1.5;
  color: #1E293B;
}}

.intro-box strong {{
  color: var(--navy);
}}

/* STOP CARDS (PAGE 1) */
.stop-card {{
  border: 1px solid var(--line);
  border-right: 4px solid var(--navy);
  border-radius: 4px;
  padding: 9px 12px;
  margin-bottom: 9px;
  background: var(--white);
}}

.stop-card.orange {{
  border-right-color: var(--orange);
}}

.stop-head {{
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 5px;
  border-bottom: 1px solid var(--slate);
  padding-bottom: 3.5px;
}}

.stop-title {{
  font-size: 8.8pt;
  font-weight: 700;
  color: var(--navy);
}}

.stop-num {{
  background: var(--navy);
  color: var(--white);
  font-size: 6.7pt;
  font-weight: 700;
  padding: 1.5px 7px;
  border-radius: 3px;
}}

.stop-card.orange .stop-num {{
  background: var(--orange);
}}

.supplier-item {{
  font-size: 7.5pt;
  line-height: 1.5;
  color: #1E293B;
  margin-bottom: 3px;
  padding-right: 8px;
  border-right: 2px solid #CBD5E1;
}}

.stop-tip {{
  margin-top: 5px;
  background: var(--slate);
  padding: 5px 8px;
  border-radius: 3px;
  font-size: 7.1pt;
  color: #334155;
  line-height: 1.45;
}}

.stop-tip strong {{
  color: #C2410C;
}}

/* TOOLS GRID */
.tools-grid {{
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 7px;
  margin-top: 4px;
}}

.tool-box {{
  background: var(--slate);
  border: 1px solid var(--line);
  border-radius: 4px;
  padding: 6.5px 10px;
  font-size: 7.25pt;
  line-height: 1.52;
  color: #1E293B;
}}

.chk {{
  display: inline-block;
  width: 8.5px;
  height: 8.5px;
  border: 1.1px solid var(--navy);
  border-radius: 1.5px;
  background: var(--white);
  vertical-align: -1px;
  margin-left: 4px;
}}

/* SHOPPING TABLE (PAGE 2) */
table {{
  width: 100%;
  border-collapse: collapse;
}}

.bom-table {{
  border: 1px solid var(--line);
  margin-bottom: 8px;
}}

.bom-table thead th {{
  background: var(--navy);
  color: var(--white);
  font-size: 7pt;
  font-weight: 700;
  padding: 5.5px 6px;
  text-align: right;
  border-left: 1px solid rgba(255,255,255,0.12);
}}

.bom-table thead th.c,
.bom-table tbody td.c {{
  text-align: center;
}}

.bom-table tbody tr.grp-row td {{
  background: #EDF2F7;
  color: var(--navy);
  font-weight: 700;
  font-size: 7.3pt;
  padding: 4px 8px;
  border-top: 1.2px solid var(--navy);
  border-bottom: 1px solid var(--line);
}}

.bom-table tbody td {{
  padding: 4.6px 6px;
  font-size: 6.9pt;
  line-height: 1.38;
  border-bottom: 1px solid var(--line);
  border-left: 1px solid #E2E8F0;
  vertical-align: middle;
}}

.bom-table tbody td:last-child {{
  border-left: none;
}}

.bom-table tbody tr:nth-child(even) td {{
  background: #FAFBFD;
}}

.bom-total-bar {{
  display: flex;
  justify-content: space-between;
  align-items: center;
  background: var(--navy);
  color: var(--white);
  padding: 8px 14px;
  border-radius: 4px;
  border-right: 4px solid var(--orange);
  font-size: 8pt;
  margin-bottom: 7px;
}}

.bom-total-bar .bt-val {{
  font-size: 11.5pt;
  font-weight: 700;
  color: #FDBA74;
}}

/* SMALL LEGEND / SCHEDULE TABLES */
.info-grid-3 {{
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 8px;
  margin-top: 10px;
}}

.mini-card {{
  border: 1px solid var(--line);
  border-top: 2.5px solid var(--navy);
  border-radius: 4px;
  padding: 7px 9px;
  background: var(--slate);
  font-size: 7.1pt;
  line-height: 1.48;
}}

.mini-card.orange {{
  border-top-color: var(--orange);
  background: var(--orange-soft);
}}

.mini-card .mc-title {{
  font-weight: 700;
  color: var(--navy);
  font-size: 7.5pt;
  margin-bottom: 3px;
}}

.swatch {{
  display: inline-block;
  width: 9px;
  height: 9px;
  border-radius: 2px;
  vertical-align: -1.5px;
  margin-left: 3px;
  border: 0.5px solid rgba(0,0,0,0.25);
}}

.wire-table {{
  border: 1px solid var(--line);
  margin-top: 4px;
}}

.wire-table thead th {{
  background: var(--navy);
  color: var(--white);
  font-size: 6.7pt;
  font-weight: 700;
  padding: 4px 6px;
  text-align: right;
}}

.wire-table tbody td {{
  font-size: 6.55pt;
  padding: 3.4px 6px;
  border-bottom: 1px solid var(--line);
  line-height: 1.32;
}}

.wire-table tbody tr:nth-child(even) td {{
  background: #FAFBFD;
}}

/* TWO-COL WIRE TABLE */
.wire-split {{
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 9px;
}}

/* PAGE 6 CARDS */
.steps-grid {{
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 7px;
  margin-bottom: 10px;
}}

.step-card {{
  border: 1px solid var(--line);
  border-right: 3.5px solid var(--navy);
  border-radius: 4px;
  padding: 6.5px 10px;
  background: var(--white);
}}

.step-card.safety {{
  border-right-color: #DC2626;
  background: #FEF2F2;
  border-color: #FECACA;
}}

.step-card .st-head {{
  display: flex;
  align-items: center;
  gap: 6px;
  margin-bottom: 2.5px;
}}

.step-badge {{
  background: var(--navy);
  color: var(--white);
  font-family: 'SHLatin', sans-serif;
  font-size: 6.6pt;
  font-weight: 700;
  width: 16px;
  height: 16px;
  border-radius: 50%;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}}

.step-card.safety .step-badge {{
  background: #DC2626;
}}

.step-card .st-title {{
  font-size: 7.7pt;
  font-weight: 700;
  color: var(--navy);
}}

.step-card .st-body {{
  font-size: 6.95pt;
  color: #334155;
  line-height: 1.42;
}}

.settings-table {{
  border: 1px solid var(--line);
  margin-bottom: 10px;
}}

.settings-table thead th {{
  background: var(--slate);
  color: var(--navy);
  font-size: 7.1pt;
  font-weight: 700;
  padding: 4.5px 8px;
  border-bottom: 1.4px solid var(--navy);
  text-align: right;
}}

.settings-table tbody td {{
  font-size: 7pt;
  padding: 4.2px 8px;
  border-bottom: 1px solid var(--line);
  line-height: 1.38;
}}

.settings-table tbody tr:nth-child(even) td {{
  background: #FAFBFD;
}}

.mistakes-box {{
  background: #FEF2F2;
  border: 1.2px solid #FCA5A5;
  border-right: 4px solid #DC2626;
  border-radius: 4px;
  padding: 8px 12px;
}}

.mistakes-box .mb-head {{
  font-size: 8.2pt;
  font-weight: 700;
  color: #991B1B;
  margin-bottom: 4px;
}}

.mistakes-grid {{
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 5px 14px;
  font-size: 7pt;
  color: #1E293B;
  line-height: 1.44;
}}

.mistakes-grid strong {{
  color: #991B1B;
}}

.note-strip {{
  margin-top: 8px;
  background: var(--slate);
  border: 1px solid var(--line);
  border-right: 3px solid var(--orange);
  border-radius: 3px;
  padding: 6px 10px;
  font-size: 7pt;
  color: #334155;
  line-height: 1.44;
}}

/* FOOTER */
.footer {{
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  border-top: 1.5px solid var(--line);
  background: var(--slate);
  padding: 7px 28px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 6.7pt;
  color: var(--muted);
}}

.footer-brands {{
  display: flex;
  align-items: center;
  gap: 8px;
}}

.footer-contact {{
  display: flex;
  align-items: center;
  gap: 7px;
  color: var(--navy);
  font-weight: 700;
}}

.footer-page {{
  background: var(--navy);
  color: var(--white);
  font-family: 'SHLatin', sans-serif;
  font-size: 6.7pt;
  font-weight: 700;
  padding: 2px 7px;
  border-radius: 3px;
  direction: ltr;
}}
</style>
</head>
<body>

<!-- ==================== PAGE 1: DOWNTOWN SHOPPING GUIDE & TOOLS ==================== -->
<div class="page">
  <div class="hero-header">
    <div class="brand-wrap">
      {logo_lg}
      <div class="brand-text">
        <div class="ar-name">{SUPPLIER_AR}</div>
        <div class="en-name">{SUPPLIER_EN}</div>
        <div class="tagline">اللوحات الكهربائية • التحكم • ATS • BMS • الفاير</div>
      </div>
    </div>
    <div class="doc-meta">
      <div class="dm-title">دليل التنفيذ والـ As-Built</div>
      <div class="dm-sub">WORKSHOP &amp; DOWNTOWN SHOPPING GUIDE</div>
      <div class="dm-info">
        <div>اللوحة: <strong class="ltr">ATS 25 kVA (4P ABB) + UPS 10 kVA</strong></div>
        <div>المرجع: <strong class="ltr">{DOC_REF}</strong> &nbsp;|&nbsp; التاريخ: <strong class="ltr">{DOC_DATE}</strong></div>
      </div>
    </div>
  </div>

  <div class="content">
    <div class="intro-box">
      <strong>أهلاً بيك في أول لوحة تنفذها بإيدك!</strong> الدليل ده متصمم عشان تشتري كل مسمار من وسط البلد وتقفّل اللوحة وتختبرها بأمان تام كأنك بتنفذها للمرة&nbsp;الـ&nbsp;100.
      <br><strong>قبل ما تدفع جنيه واحد عند البيّاع، اتأكد من م/ إسماعيل من 3 حاجات:</strong>
      (1) الخطين <strong class="ltr">3-Phase 380/400V</strong> والمولد جاهز <span class="ltr">Auto Start</span> &nbsp;•&nbsp;
      (2) دخل الـ <span class="ltr">UPS</span> <strong class="ltr">3-Phase</strong> (قاطع <span class="ltr">32A 4P</span>) ولا <strong class="ltr">1-Phase</strong> (يتغير إلى <span class="ltr">63A 2P</span>) &nbsp;•&nbsp;
      (3) بطارية المولد <strong class="ltr">12V</strong> ولا <strong class="ltr">24V</strong> وهل محتاج شاحن بطارية.
    </div>

    <div class="section-head">
      <h2>خريطة النزول والشراء من وسط البلد (مشوار واحد متكامل)</h2>
      <span class="sec-en">DOWNTOWN CAIRO WALKING ROUTE</span>
    </div>

    <div style="font-size:7.3pt; color:#5A6B7D; margin-bottom:8px;">
      <strong>أقرب محطة مترو:</strong> محطة <strong>العتبة</strong> أو <strong>الشهداء (رمسيس)</strong> — كل المحطات التالية على بُعد 3–8 دقائق مشي من بعض، ويفضل النزول بين <strong>10:00 ص و 1:00 ظ</strong> قبل الزحمة.
    </div>

    <!-- STOP 1 -->
    <div class="stop-card">
      <div class="stop-head">
        <div class="stop-title">شارع عماد الدين ونجيب الريحاني — مكونات ABB الأصلية</div>
        <span class="stop-num">المحطة 1</span>
      </div>
      <div class="supplier-item"><strong>1. محمود للتوريدات الكهربائية (Mahmoud Electric):</strong> 11 ش عماد الدين، وسط البلد (أمام سينما كوزموس) — من أشهر وأقدم موزعي منتجات <span class="ltr">ABB</span> ومهمات لوحات الجهد المنخفض في مصر منذ 2005.</div>
      <div class="supplier-item"><strong>2. إعمار للهندسة الكهربائية:</strong> 13 ش عماد الدين، وسط البلد (أمام مصرف أبوظبي الإسلامي) — توريدات كهربائية وموزع لمنتجات <span class="ltr">ABB</span> وكابلات السويدي.</div>
      <div class="supplier-item"><strong>3. بلو لايت للتوريدات الكهربائية (Blue Light):</strong> 12 ش نجيب الريحاني (تقاطع ش عماد الدين أمام مسرح الريحاني) — موزع لماركات عالمية ومنها <span class="ltr">ABB</span>.</div>
      <div class="stop-tip">
        <strong>تشتري منهم:</strong> قواطع <span class="tag-code">S204-C50</span> و<span class="tag-code">S204-C32</span> و<span class="tag-code">S201-C6</span> + كونتاكتورات <span class="tag-code">AF40-40-00-13</span> + إنترلوك <span class="tag-code">VM96-4</span> + نقاط <span class="tag-code">CA4-22M</span> + ريلاي <span class="tag-code">CR-P</span>.<br>
        <strong>حركة ذكية قبل ما تمشي من المحل:</strong> اطلب من البيّاع تتأكد إن الكونتاكتور <strong>4 أقطاب (<span class="ltr">-40-00</span>)</strong> وكويله <strong class="ltr">100–250V AC/DC</strong> (كود <span class="ltr">-13</span>)، وجرّب تركّب الإنترلوك <span class="ltr">VM96-4</span> بين الكونتاكتورين بإيدك وتضغط عليهم عشان تتأكد إنه أصلي وراكب صح 100%!
      </div>
    </div>

    <!-- STOP 2 -->
    <div class="stop-card orange">
      <div class="stop-head">
        <div class="stop-title">العتبة خلف البوسطة — أسلاك السويدي الأصلية</div>
        <span class="stop-num">المحطة 2</span>
      </div>
      <div class="supplier-item"><strong>السويدي شوب — فرع العتبة:</strong> 4 أ شارع عبد الحق السنباطي (خلف بوسطة العتبة، وسط البلد) — منفذ بيع رسمي لمنتجات السويدي إلكتريك لتضمن إن السلك أصلي نحاس صافي 100%.</div>
      <div class="stop-tip">
        <strong>تشتري منهم:</strong> أسلاك <strong>شعر مرن (Flexible)</strong> وليست مصمتة (أحمر، أصفر، أزرق، أسود، أخضر/أصفر) بالمقاسات والأمتار المحددة في <strong>صفحة 2</strong>. (ملحوظة: ممكن تجيب السلك باللفة أو بالمتر لو متاح، أو من موزع السويدي المعتمد في ش الجمهورية لو هتحتاج كميات بالمتر).
      </div>
    </div>

    <!-- STOP 3 -->
    <div class="stop-card">
      <div class="stop-head">
        <div class="stop-title">شارع الجمهورية ونجيب الريحاني — شاشة الـ ATS + الصاج + الإكسسوارات</div>
        <span class="stop-num">المحطة 3</span>
      </div>
      <div class="supplier-item"><strong>• شاشة الـ ATS والشاحن:</strong> محلات الكنترول ومعدات المولدات بشارع الجمهورية — اطلب <span class="tag-code">SmartGen HAT560N</span> + شاحن <span class="tag-code">SmartGen BAC06A</span>. <em>تأكد إن الكرتونة فيها الكتالوج ومشابك التثبيت والروزتات الخلفية الخضراء كاملة!</em></div>
      <div class="supplier-item"><strong>• الكابينة الصاج الفارغة:</strong> محلات لوحات الصاج بشارع الجمهورية — مقاس <strong class="ltr">60×80×25</strong> سم، سمك صاج 1.5 مم، بلاتينة داخلية 2 مم، جوان كاوتش <span class="ltr">IP54</span>، قفل ومفتاح + مسامير تأريض للباب. (محلي ممتاز مثل ريما أو مستورد <span class="ltr">Himel</span>).</div>
      <div class="supplier-item"><strong>• إكسسوارات التجميع:</strong> محلات مستلزمات اللوحات بشارع الجمهورية ونجيب الريحاني — بلوك توزيع <span class="ltr">4P 125A</span>، روزتات <span class="ltr">DIN</span>، داكت مثقب <span class="ltr">40×60</span>، أوميجا، لمبات بيان وسلكتور و<span class="ltr">E-Stop</span>، ترامل شعر، أرقام سلك، وغدد كابلات.</div>
      <div class="stop-tip">
        <strong>نصيحة التوفير والضمان:</strong> اسأل على سعر الصاج والشاشة في <strong>محلين أو تلاتة</strong> قبل الشراء، لكن في مكونات <strong>ABB</strong> والسويدي اشتري من الموزعين الموثوقين فقط وخد فاتورة — فرق 200 جنيه مش يستاهل تجازف بقطعة مضروبة!
      </div>
    </div>

    <div class="section-head" style="margin-top:11px;">
      <h2>العدة اليدوية الأساسية المطلوبة لتقفيل أول لوحة</h2>
      <span class="sec-en">ESSENTIAL WORKSHOP TOOLS CHECKLIST</span>
    </div>

    <div class="tools-grid">
      <div class="tool-box">
        <div><span class="chk"></span> <strong>بنسة كبس ترامل شعر (<span class="ltr">Ferrule Crimper</span>)</strong> مقاس <span class="ltr">0.5–16 mm²</span></div>
        <div><span class="chk"></span> قشارة سلك + قصافة حادة + بنسة عادية</div>
        <div><span class="chk"></span> طقم مفكات معزول <span class="ltr">1000V</span> (صليبة وعادة مقاسات صغيرة ومتوسطة)</div>
        <div><span class="chk"></span> <strong>أفوميتر ديجيتال</strong> (أهم أداة! لقياس الصفّارة والأوم والفولت قبل التشغيل)</div>
      </div>
      <div class="tool-box">
        <div><span class="chk"></span> شنيور + بنط معدن (<span class="ltr">4 / 5 / 6 mm</span>) لتثبيت الأوميجا والداكت</div>
        <div><span class="chk"></span> هول سو صاج (<span class="ltr">Hole Saw Ø22.5 mm</span>) لفتحات اللمبات والسلكتور</div>
        <div><span class="chk"></span> صاروخ صغير أو أركت صاج لقص فتحة الشاشة (<span class="ltr">130 × 111 mm</span>) + مبرد</div>
        <div><span class="chk"></span> متر قياس + قلم ماركر + مسامير تك/صاج + شيكرتون وأفيز (Cable Ties)</div>
      </div>
    </div>

    <div class="note-strip">
      <strong>قاعدة ذهبية لأول لوحة:</strong> افصل مرحلة الشراء عن مرحلة التقفيل. بعد ما ترجع بالخامات، افرد كل القطع على ترابيزة نظيفة، وعلّم ✔ قدام كل بند في <strong>صفحة 2</strong>، وبعدها ابدأ بتجميع الميكانيكا والوايرنج بالترتيب الموجود في <strong>صفحات 3–6</strong>.
    </div>
  </div>

  {footer_bar(1)}
</div>

<!-- ==================== PAGE 2: PRINTABLE SHOPPING CHECKLIST ==================== -->
<div class="page">
  {header_compact(2, "قائمة المشتريات التفصيلية (اطبعها وخدها معاك)", "COMPLETE BILL OF MATERIALS & SHOPPING CHECKLIST")}

  <div class="content">
    <div style="font-size:7.2pt; color:#5A6B7D; margin-bottom:7px;">
      اطبع الصفحة دي وخدها في إيدك وسط البلد. الأسعار <strong>استرشادية للسوق المصري</strong> (بدون ض.ق.م 14%) لمساعدتك في التفاوض والمراجعة أثناء الشراء.
    </div>

    <table class="bom-table">
      <thead>
        <tr>
          <th class="c" style="width:24px;">✔</th>
          <th class="c" style="width:52px;">الرمز</th>
          <th>القطعة والموديل الدقيق</th>
          <th class="c" style="width:56px;">الكمية</th>
          <th class="c" style="width:68px;">المتوسط (ج.م)</th>
          <th style="width:155px;">تأكد من إيه عند الاستلام؟</th>
        </tr>
      </thead>
      <tbody>
        <tr class="grp-row"><td colspan="6">أ) مكونات ABB الأصلية — المحطة 1 (شارع عماد الدين / نجيب الريحاني)</td></tr>
        <tr>
          <td class="c"><span class="chk" style="margin:0;"></span></td>
          <td class="c"><span class="tag-code">Q1, Q2</span></td>
          <td>قاطع دخول رئيسي + مولد <span class="tag-code">ABB S204-C50</span> (4P, 50A, 6kA)</td>
          <td class="c">2 قطعة</td>
          <td class="c">4,000</td>
          <td>4 أقطاب Curve C أصلي (بديل: C63)</td>
        </tr>
        <tr>
          <td class="c"><span class="chk" style="margin:0;"></span></td>
          <td class="c"><span class="tag-code">KM1, KM2</span></td>
          <td>كونتاكتور باور <span class="tag-code">ABB AF40-40-00-13</span> (4P, 70A AC-1)</td>
          <td class="c">2 قطعة</td>
          <td class="c">12,400</td>
          <td>4 أقطاب (-40-00) كويل <span class="ltr">100–250V AC/DC</span></td>
        </tr>
        <tr>
          <td class="c"><span class="chk" style="margin:0;"></span></td>
          <td class="c"><span class="tag-code">MI</span></td>
          <td>إنترلوك ميكانيكي <span class="tag-code">ABB VM96-4</span> (<span class="ltr">1SBN033405T1000</span>)</td>
          <td class="c">1 قطعة</td>
          <td class="c">1,500</td>
          <td>معاه مشبكين <span class="ltr">BB4</span> + جرّبه على الكونتاكتورين</td>
        </tr>
        <tr>
          <td class="c"><span class="chk" style="margin:0;"></span></td>
          <td class="c"><span class="tag-code">AUX</span></td>
          <td>نقاط مساعدة أمامية <span class="tag-code">ABB CA4-22M</span> (2NO + 2NC)</td>
          <td class="c">2 قطعة</td>
          <td class="c">1,600</td>
          <td>تركب أمامياً على وجه كونتاكتور AF40</td>
        </tr>
        <tr>
          <td class="c"><span class="chk" style="margin:0;"></span></td>
          <td class="c"><span class="tag-code">Q_UPS</span></td>
          <td>قاطع خروج مخصوص للـ UPS <span class="tag-code">ABB S204-C32</span> (4P, 32A)</td>
          <td class="c">1 قطعة</td>
          <td class="c">1,700</td>
          <td>لو UPS 1 فاز ← بدّله بـ <span class="ltr">S202-C63 (2P)</span></td>
        </tr>
        <tr>
          <td class="c"><span class="chk" style="margin:0;"></span></td>
          <td class="c"><span class="tag-code">Q3</span></td>
          <td>قاطع خروج باقي الأحمال <span class="tag-code">ABB S204-C50</span> (4P, 50A)</td>
          <td class="c">1 قطعة</td>
          <td class="c">2,000</td>
          <td>4 أقطاب 6kA Curve C</td>
        </tr>
        <tr>
          <td class="c"><span class="chk" style="margin:0;"></span></td>
          <td class="c"><span class="tag-code">F1..F8</span></td>
          <td>قواطع حماية كنترول وقياس <span class="tag-code">ABB S201-C6</span> (1P, 6A)</td>
          <td class="c">8 قطع</td>
          <td class="c">2,400</td>
          <td>6 قياس فازات + 1 شاحن AC + 1 بطارية DC</td>
        </tr>
        <tr>
          <td class="c"><span class="chk" style="margin:0;"></span></td>
          <td class="c"><span class="tag-code">R1</span></td>
          <td>ريلاي عزل أمر تشغيل المولد <span class="tag-code">ABB CR-P</span> + قاعدة DIN</td>
          <td class="c">1 طقم</td>
          <td class="c">600</td>
          <td>نقاط NO/NC (كويل 12/24V DC أو 220V AC)</td>
        </tr>

        <tr class="grp-row"><td colspan="6">ب) وحدة التحكم والشاحن والباب — المحطة 3 (شارع الجمهورية)</td></tr>
        <tr>
          <td class="c"><span class="chk" style="margin:0;"></span></td>
          <td class="c"><span class="tag-code">ATS</span></td>
          <td>شاشة تحكم ATS ديجيتال <span class="tag-code">SmartGen HAT560N</span></td>
          <td class="c">1 قطعة</td>
          <td class="c">6,000</td>
          <td>كتالوج + مشابك تثبيت + روزتات خلفية كاملة</td>
        </tr>
        <tr>
          <td class="c"><span class="chk" style="margin:0;"></span></td>
          <td class="c"><span class="tag-code">CHG</span></td>
          <td>شاحن بطارية مولد <span class="tag-code">SmartGen BAC06A</span> (12V/5A)</td>
          <td class="c">1 قطعة</td>
          <td class="c">2,200</td>
          <td>تأكد 12V ولا 24V (أو ألغيه لو موجود بالمولد)</td>
        </tr>
        <tr>
          <td class="c"><span class="chk" style="margin:0;"></span></td>
          <td class="c"><span class="tag-code">DB</span></td>
          <td>بلوك توزيع نحاس 4 بارات <span class="tag-code">4P 125A</span> (DIN Rail)</td>
          <td class="c">1 قطعة</td>
          <td class="c">850</td>
          <td>غطاء بلاستيك شفاف <span class="ltr">IP20</span> + مسامير ربط 16مم²</td>
        </tr>
        <tr>
          <td class="c"><span class="chk" style="margin:0;"></span></td>
          <td class="c"><span class="tag-code">H1–H6</span></td>
          <td>لمبات بيان LED <span class="ltr">22mm</span> (2 أصفر، 1 أخضر، 1 أحمر، 1 أزرق، 1 برتقالي)</td>
          <td class="c">6 قطع</td>
          <td class="c">450</td>
          <td>جهد <strong class="ltr">220V AC</strong> (يفضل نوع بجوان مطاطي)</td>
        </tr>
        <tr>
          <td class="c"><span class="chk" style="margin:0;"></span></td>
          <td class="c"><span class="tag-code">SEL / ES</span></td>
          <td>سلكتور 3 أوضاع (<span class="ltr">Auto/0/Man</span>) + زر طوارئ <span class="ltr">E-Stop</span> (<span class="ltr">2×NC</span>)</td>
          <td class="c">طقم</td>
          <td class="c">800</td>
          <td>مهم! اطلب <strong class="ltr">2 نقطة NC</strong> على زر الـ E-Stop</td>
        </tr>

        <tr class="grp-row"><td colspan="6">ج) الصاج والأسلاك (السويدي) والروزتات والمستهلكات — المحطة 2 و 3</td></tr>
        <tr>
          <td class="c"><span class="chk" style="margin:0;"></span></td>
          <td class="c"><span class="tag-code">CAB</span></td>
          <td>كابينة صاج فارغة <strong class="ltr">60×80×25</strong> سم (سمك 1.5 مم، بلاتينة 2 مم)</td>
          <td class="c">1 قطعة</td>
          <td class="c">3,500</td>
          <td><span class="ltr">IP54</span> • RAL 7035 • قفل ومفتاح • مسمار إيرث للباب</td>
        </tr>
        <tr>
          <td class="c"><span class="chk" style="margin:0;"></span></td>
          <td class="c"><span class="tag-code">TB</span></td>
          <td>روزتات DIN: <span class="ltr">12×16mm²</span> + <span class="ltr">4×10mm²</span> + <span class="ltr">10×2.5mm²</span> + بارة إيرث</td>
          <td class="c">طقم</td>
          <td class="c">1,500</td>
          <td>هات معاها 6 سدادات نهاية (End Stops) + فواصل</td>
        </tr>
        <tr>
          <td class="c"><span class="chk" style="margin:0;"></span></td>
          <td class="c"><span class="tag-code">W-PWR</span></td>
          <td>سلك السويدي شعر مرن <strong>16 مم²</strong> (أحمر/أصفر/أزرق/أسود)</td>
          <td class="c">12 م</td>
          <td class="c">1,100</td>
          <td>3م أحمر + 3م أصفر + 3م أزرق + 3م أسود</td>
        </tr>
        <tr>
          <td class="c"><span class="chk" style="margin:0;"></span></td>
          <td class="c"><span class="tag-code">W-UPS</span></td>
          <td>سلك السويدي شعر <strong>10 مم²</strong> (4م ألوان) + <strong>6 مم²</strong> أخضر/أصفر (3م)</td>
          <td class="c">7 م</td>
          <td class="c">400</td>
          <td>1م لكل فازة + N للـ UPS، و3م للتأريض والباب</td>
        </tr>
        <tr>
          <td class="c"><span class="chk" style="margin:0;"></span></td>
          <td class="c"><span class="tag-code">W-CTL</span></td>
          <td>سلك السويدي شعر <strong>1.5 مم²</strong> (30م ألوان) + <strong>2.5 مم²</strong> شاحن (5م)</td>
          <td class="c">35 م</td>
          <td class="c">450</td>
          <td>للشاحن: 2.5م أحمر (+) + 2.5م أسود (−)</td>
        </tr>
        <tr>
          <td class="c"><span class="chk" style="margin:0;"></span></td>
          <td class="c"><span class="tag-code">DUCT</span></td>
          <td>داكت PVC مثقب <span class="ltr">40×60 mm</span> (عودين × 2م) + أوميجا DIN (2م)</td>
          <td class="c">طقم</td>
          <td class="c">450</td>
          <td>داكت بغطاء محكم + أوميجا سمك جيد غير خفيف</td>
        </tr>
        <tr>
          <td class="c"><span class="chk" style="margin:0;"></span></td>
          <td class="c"><span class="tag-code">FERR</span></td>
          <td>ترامل شعر (<span class="ltr">16, 10, 6, 2.5, 1.5 mm²</span>) + أرقام سلك + أفيز + سليف حلزوني</td>
          <td class="c">علب</td>
          <td class="c">350</td>
          <td>كيس 100 قطعة لكل مقاس + أرقام <span class="ltr">0–9</span></td>
        </tr>
        <tr>
          <td class="c"><span class="chk" style="margin:0;"></span></td>
          <td class="c"><span class="tag-code">GLD</span></td>
          <td>غدد كابلات (<span class="tag-code">3×PG29 + 1×PG21 + 2×PG13.5</span>) + جيب مخطط A4</td>
          <td class="c">طقم</td>
          <td class="c">250</td>
          <td>جلب كاوتش كاملة وصواميل ربط للبلاتينة السفلية</td>
        </tr>
      </tbody>
    </table>

    <div class="bom-total-bar">
      <div><strong>إجمالي الخامات الصافية التقديري</strong> <span style="color:#CBD5E1; font-size:7pt;">(تذبذب السوق ±5%: من 42,000 إلى 46,500 ج.م — بدون الشاحن اطرح 2,200 ج.م)</span></div>
      <div class="bt-val">44,500 ج.م</div>
    </div>

    <div class="info-grid-3">
      <div class="mini-card">
        <div class="mc-title">خلي معاك فكة واحتياطي</div>
        <div>زوّد 1,000 ج.م احتياطي لمشاوير المواصلات/التوصيل، ومسامير صاج تك، أو بنطة هول سو لو مش عندك.</div>
      </div>
      <div class="mini-card orange">
        <div class="mc-title">تذكير بالليبلز والهوية</div>
        <div>اطبع استيكر <span class="ltr">SH Electrical</span> على الباب + ليبلز صغيرة تحت كل قاطع ومفتاح ولمبة بيان (بالعربي أو الإنجليزي) لرفع قيمة اللوحة جداً.</div>
      </div>
      <div class="mini-card">
        <div class="mc-title">حاجات مجانية متنساش تطلبها</div>
        <div>وانت بتشتري <span class="ltr">HAT560N</span> و<span class="ltr">ABB</span> اطلب الفاتورة والكتالوجات الورقية واحتفظ بيهم لتسليمهم مع مخطط الـ <span class="ltr">As-Built</span> للعميل.</div>
      </div>
    </div>
  </div>

  {footer_bar(2)}
</div>

<!-- ==================== PAGE 3: AS-BUILT DRAWING 1/3 — POWER ==================== -->
<div class="page">
  {header_compact(3, "الرسمة الهندسية As-Built (1/3): دائرة الباور والتحويل", "AS-BUILT DWG-01 — 4-POLE POWER CIRCUIT SCHEMATIC")}

  <div class="content">
    <div style="margin-bottom:8px;">
      {pwr_svg}
    </div>

    <div class="section-head">
      <h2>دليل الألوان والمقاسات وقواعد توصيل الباور</h2>
      <span class="sec-en">COLOR CODING, GAUGES &amp; POWER WIRING RULES</span>
    </div>

    <div class="info-grid-3" style="margin-top:4px;">
      <div class="mini-card">
        <div class="mc-title">كود ألوان الأسلاك القياسي</div>
        <div><span class="swatch" style="background:#DC2626;"></span> <strong>L1:</strong> أحمر (أو بني)</div>
        <div><span class="swatch" style="background:#D97706;"></span> <strong>L2:</strong> أصفر (أو أسود)</div>
        <div><span class="swatch" style="background:#2563EB;"></span> <strong>L3:</strong> أزرق (أو رمادي)</div>
        <div><span class="swatch" style="background:#1E293B;"></span> <strong>Neutral (N):</strong> أسود (أو لبني)</div>
        <div><span class="swatch" style="background:#15803D;"></span> <strong>Earth (PE):</strong> أخضر/أصفر</div>
      </div>
      <div class="mini-card orange">
        <div class="mc-title">مقاسات سلوك الباور الداخلية</div>
        <div>• من <span class="ltr">TB-M/TB-G ← Q1/Q2 ← KM1/KM2</span>: <strong>16 مم²</strong></div>
        <div>• الكوبري المشترك لبلوك التوزيع: <strong>16 مم²</strong></div>
        <div>• فرع الـ UPS (<span class="ltr">Block ← Q_UPS ← TB-UPS</span>): <strong>10 مم²</strong></div>
        <div>• فرع الأحمال (<span class="ltr">Block ← Q3 ← TB-LOAD</span>): <strong>16 مم²</strong></div>
        <div>• التأريض وربط الباب: <strong>6 مم²</strong> أخضر/أصفر</div>
      </div>
      <div class="mini-card">
        <div class="mc-title">3 قواعد هندسية ممنوع تغلط فيهم</div>
        <div>1. <strong>تطابق تتابع الفازات:</strong> <span class="ltr">L1-L2-L3</span> لازم يمشوا بنفس الترتيب في الخطين (<span class="ltr">KM1</span> و<span class="ltr">KM2</span>).</div>
        <div>2. <strong>كبس الترامل:</strong> كل سلك 10 أو 16 مم² يركب بتِرمل شعر مكبوس كويس جداً.</div>
        <div>3. <strong>التربيط:</strong> شد مسامير الباور بقوة محكمة بدون كسر البلاستيك — وارجع راجع عليهم بعد ساعة!</div>
      </div>
    </div>

    <div class="note-strip" style="margin-top:9px;">
      <strong>إيه فائدة الكوبري في بلوك التوزيع بدل ما أجمع سلكتين تحت مسمار واحد؟</strong> لأن وضع سلكتين 16 مم² تحت مسمار كونتاكتور أو قاطع واحد بيخلي التماس ضعيف ويسخن ويحرق اللوحة! عشان كده خروج <strong>KM1</strong> وخروج <strong>KM2</strong> بيتقابلوا داخل <strong>Distribution Block 4P 125A</strong> مقفول ومعزول، ومنه بتطلع فروع نضيفة لكل قاطع خروج (<span class="ltr">Q_UPS</span> و<span class="ltr">Q3</span>).
    </div>

    <div class="note-strip" style="margin-top:7px; border-right-color:#0F233C;">
      <strong>ملحوظة سلك الكونتاكتور الـ 4P:</strong> كونتاكتور <span class="tag-code">ABB AF40-40-00-13</span> فيه 4 مسامير دخول فوق (<span class="ltr">1/L1, 3/L2, 5/L3, 7/L4</span>) و4 مسامير خروج تحت (<span class="ltr">2/T1, 4/T2, 6/T3, 8/T4</span>). القطب الرابع (<span class="ltr">7/L4 → 8/T4</span>) مخصص للـ <strong>Neutral</strong>، وبيشتغل ويقطع مع الـ 3 فازات في نفس اللحظة لحماية الـ UPS.
    </div>
  </div>

  {footer_bar(3)}
</div>

<!-- ==================== PAGE 4: AS-BUILT DRAWING 2/3 — CONTROL ==================== -->
<div class="page">
  {header_compact(4, "الرسمة الهندسية As-Built (2/3): دائرة الكونترول وجدول الأسلاك", "AS-BUILT DWG-02 — CONTROL SCHEMATIC & WIRE SCHEDULE")}

  <div class="content">
    <div style="margin-bottom:8px;">
      {ctl_svg}
    </div>

    <div class="section-head">
      <h2>جدول ترقيم الأسلاك (Wire Numbering Schedule)</h2>
      <span class="sec-en">TAG EVERY WIRE ON BOTH ENDS WITH FERRULE MARKERS</span>
    </div>

    <div class="wire-split">
      <table class="wire-table">
        <thead>
          <tr><th style="width:36px;">الرقم</th><th>من (From)</th><th>إلى (To)</th><th style="width:58px;">المقاس/اللون</th></tr>
        </thead>
        <tbody>
          <tr><td><span class="tag-code">W01</span></td><td>خرج Q1 (L1) ← F1</td><td>HAT560N (U1)</td><td>1.5 • أحمر</td></tr>
          <tr><td><span class="tag-code">W02</span></td><td>خرج Q1 (L2) ← F2</td><td>HAT560N (V1)</td><td>1.5 • أصفر</td></tr>
          <tr><td><span class="tag-code">W03</span></td><td>خرج Q1 (L3) ← F3</td><td>HAT560N (W1)</td><td>1.5 • أزرق</td></tr>
          <tr><td><span class="tag-code">W04</span></td><td>نيوترال الرئيسي (مباشر)</td><td>HAT560N (N1) + KM1 A2</td><td>1.5 • أسود</td></tr>
          <tr><td><span class="tag-code">W05</span></td><td>خرج Q2 (L1) ← F4</td><td>HAT560N (U2)</td><td>1.5 • أحمر</td></tr>
          <tr><td><span class="tag-code">W06</span></td><td>خرج Q2 (L2) ← F5</td><td>HAT560N (V2)</td><td>1.5 • أصفر</td></tr>
          <tr><td><span class="tag-code">W07</span></td><td>خرج Q2 (L3) ← F6</td><td>HAT560N (W2)</td><td>1.5 • أزرق</td></tr>
          <tr><td><span class="tag-code">W08</span></td><td>نيوترال المولد (مباشر)</td><td>HAT560N (N2) + KM2 A2</td><td>1.5 • أسود</td></tr>
        </tbody>
      </table>

      <table class="wire-table">
        <thead>
          <tr><th style="width:36px;">الرقم</th><th>من (From)</th><th>إلى (To)</th><th style="width:58px;">المقاس/اللون</th></tr>
        </thead>
        <tbody>
          <tr><td><span class="tag-code">W09</span></td><td>F1 ← E-Stop (1–2) ← 1# Close</td><td>KM2 NC (21–22) ← KM1 A1</td><td>1.5 • رمادي</td></tr>
          <tr><td><span class="tag-code">W10</span></td><td>F4 ← E-Stop (3–4) ← 2# Close</td><td>KM1 NC (21–22) ← KM2 A1</td><td>1.5 • رمادي</td></tr>
          <tr><td><span class="tag-code">W11</span></td><td>KM1 NO (13–14)</td><td>لمبة H1 الخضراء + Aux</td><td>1.5 • أخضر</td></tr>
          <tr><td><span class="tag-code">W12</span></td><td>KM2 NO (13–14)</td><td>لمبة H2 الحمراء + Aux</td><td>1.5 • أحمر</td></tr>
          <tr><td><span class="tag-code">W13</span></td><td>HAT560N Start (4–5)</td><td>ريلاي العزل R1 (CR-P)</td><td>1.5 • بني</td></tr>
          <tr><td><span class="tag-code">W14</span></td><td>R1 NO Contact</td><td>TB-CTRL (RS1, RS2)</td><td>1.5 • بني</td></tr>
          <tr><td><span class="tag-code">W15</span></td><td>خرج F7 + N1</td><td>شاحن BAC06A (L / N)</td><td>1.5 • أحمر/أسود</td></tr>
          <tr><td><span class="tag-code">W16</span></td><td>شاحن (+ / −) ← F8</td><td>TB-CTRL (B+ / B−) + الشاشة</td><td>2.5 • أحمر/أسود</td></tr>
        </tbody>
      </table>
    </div>

    <div class="note-strip" style="margin-top:9px; border-right-color:#DC2626; background:#FEF2F2; border-color:#FECACA;">
      <strong>تحذير مهم جداً قبل توصيل الشاشة (<span class="ltr">SmartGen HAT560N</span>):</strong> شركة SmartGen أحياناً بتغيّر أرقام المسامير المساعدة بين الإصدارات الفرعية (<span class="ltr">HAT560N / HAT560NC</span>). قبل ما تركّب سلوك الكونترول، <strong>اقرأ الاستيكر المطبوع على ضهر الشاشة</strong> وتأكد من مكان: <span class="tag-code">U1 V1 W1 N1</span> • <span class="tag-code">U2 V2 W2 N2</span> • <span class="tag-code">1# Close</span> • <span class="tag-code">2# Close</span> • <span class="tag-code">Genset Start</span> • <span class="tag-code">B+ / B−</span>.
    </div>

    <div class="note-strip" style="margin-top:7px;">
      <strong>بخصوص مفتاح السلكتور (<span class="ltr">Auto / 0 / Manual</span>):</strong> في شاشة <span class="ltr">HAT560N</span> أزرار <strong>Auto / Manual / Test / Stop</strong> موجودة أصلاً على واجهة الشاشة! تقدر توصّل السلكتور على المداخل الرقمية للشاشة كـ <em>Auto/Manual</em> أو كمفتاح اختيار مباشر للتشغيل اليدوي الطارئ، أو تخليه جاهز لو العميل طلب تشغيل يدوي خارجي.
    </div>
  </div>

  {footer_bar(4)}
</div>

<!-- ==================== PAGE 5: AS-BUILT DRAWING 3/3 — MECHANICAL ==================== -->
<div class="page">
  {header_compact(5, "الرسمة الهندسية As-Built (3/3): توزيع البلاتينة ومقاسات الباب", "AS-BUILT DWG-03 — MECHANICAL LAYOUT & DOOR CUTOUTS")}

  <div class="content">
    <div style="margin-bottom:9px;">
      {mech_svg}
    </div>

    <div class="section-head">
      <h2>مقاسات تركيب الأوميجا والداكت بالمليمتر (من أعلى البلاتينة)</h2>
      <span class="sec-en">MOUNTING PLATE MEASUREMENTS &amp; ASSEMBLY TIPS</span>
    </div>

    <table class="settings-table" style="margin-bottom:9px;">
      <thead>
        <tr>
          <th style="width:18%;">الصف</th>
          <th style="width:20%;">المسافة من أعلى البلاتينة</th>
          <th>المكونات المركبة على الصف (من اليسار لليمين)</th>
          <th style="width:22%;">ملاحظة تركيب</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><strong>DIN 1</strong></td>
          <td class="ltr"><strong>Y ≈ 120 mm</strong></td>
          <td><span class="tag-code">Q1 (4P)</span> + <span class="tag-code">Q2 (4P)</span> + <span class="tag-code">F1–F8 (8×1P)</span> + <span class="tag-code">R1 (CR-P)</span></td>
          <td>مسافة بين الصف والداكت ≈ 25 مم</td>
        </tr>
        <tr>
          <td><strong>DIN 2</strong></td>
          <td class="ltr"><strong>Y ≈ 320 mm</strong></td>
          <td><span class="tag-code">KM1 (AF40)</span> + <span class="tag-code">VM96-4</span> + <span class="tag-code">KM2 (AF40)</span> + شاحن <span class="tag-code">BAC06A</span></td>
          <td>شد مسامير التثبيت جيداً للإنترلوك</td>
        </tr>
        <tr>
          <td><strong>DIN 3</strong></td>
          <td class="ltr"><strong>Y ≈ 510 mm</strong></td>
          <td><span class="tag-code">Dist. Block 4P</span> + <span class="tag-code">Q_UPS (32A)</span> + <span class="tag-code">Q3 (50A)</span></td>
          <td>افصل فرع الـ UPS بلون/ليبل مميز</td>
        </tr>
        <tr>
          <td><strong>DIN 4</strong></td>
          <td class="ltr"><strong>Y ≈ 660 mm</strong></td>
          <td><span class="tag-code">TB-M</span> + <span class="tag-code">TB-G</span> + <span class="tag-code">TB-UPS</span> + <span class="tag-code">TB-LOAD</span> + <span class="tag-code">TB-CTRL</span></td>
          <td>تحتها بارة الإيرث عند <span class="ltr">Y ≈ 715 mm</span></td>
        </tr>
      </tbody>
    </table>

    <div class="info-grid-3" style="margin-top:4px;">
      <div class="mini-card">
        <div class="mc-title">1) فك البلاتينة واشتغل برة!</div>
        <div>أوعى تحاول تقفّل اللوحة والبلاتينة جواها! فك الـ 4 صواميل، طلّع البلاتينة على ترابيزة خشب واسعة، ركّب كل حاجة بره وبعدين ارجع ركّبها جوه الصاج.</div>
      </div>
      <div class="mini-card orange">
        <div class="mc-title">2) احذر رايش التخريم!</div>
        <div>اقطع كل فتحات الصاج والباب (الشاشة واللمبات والغدد) <strong>قبل</strong> ما تركّب أي قاطع أو كونتاكتور، ونضف الصاج بالمكنسة/الفرشة كويس. رايش الحديد لو وقع جوه كونتاكتور بيعمل قفلة!</div>
      </div>
      <div class="mini-card">
        <div class="mc-title">3) ضفيرة الباب والمفصلات</div>
        <div>سيب زيادة طول <strong>15–20 سم</strong> في الأسلاك اللي بتعدّي من البلاتينة للباب جنب المفصلة، ولمّها بـ <strong>سليف حلزوني</strong> عشان الباب يفتح ويقفل بسلاسة من غير شد.</div>
      </div>
    </div>

    <div class="note-strip" style="margin-top:8px;">
      <strong>قبل ما تقص فتحة الشاشة (<span class="ltr">130 × 111 mm</span>):</strong> استخدم قطعة كرتون مقصوصة على ضهر الشاشة أو الباترون الورقي اللي جاي معاها، وعلّم بالقلم الفلوماستر على الباب، وغطّي حوالين العلام بـ <strong>لصق ورقي (Masking Tape)</strong> عشان بوية الباب متتجرحش وانت بتقص بالصاروخ أو الأركت!
    </div>
  </div>

  {footer_bar(5)}
</div>

<!-- ==================== PAGE 6: BUILD STEPS, SETTINGS & SAFE FAT ==================== -->
<div class="page">
  {header_compact(6, "خطوات التقفيل للمبتدئ + البرمجة + اختبار التشغيل بأمان", "STEP-BY-STEP BUILD, CONTROLLER SETTINGS & SAFE FAT")}

  <div class="content">
    <div class="section-head">
      <h2>8 خطوات عملية لتقفيل أول لوحة من الصفر لحد التسليم</h2>
      <span class="sec-en">BEGINNER-FRIENDLY WORKFLOW</span>
    </div>

    <div class="steps-grid">
      <div class="step-card">
        <div class="st-head"><span class="step-badge">1</span><div class="st-title">المراجعة والترتيب (Dry-Fit)</div></div>
        <div class="st-body">فك البلاتينة وافرد كل القطع فوقها بالترتيب الموجود في <span class="ltr">DWG-03</span> من غير تخريم. اتأكد إن <span class="ltr">VM96-4</span> بيدخل بين <span class="ltr">KM1</span> و<span class="ltr">KM2</span> وإن فيه مسافة مريحة لكل سلك.</div>
      </div>
      <div class="step-card">
        <div class="st-head"><span class="step-badge">2</span><div class="st-title">التخريم والقص والتنضيف</div></div>
        <div class="st-body">خرّم البلاتينة السفلية للغدد، واقطع فتحة الشاشة واللمبات على الباب، واثقب أماكن الداكت والأوميجا على البلاتينة. نضف كل رايش الحديد تماماً قبل تركيب القطع.</div>
      </div>
      <div class="step-card">
        <div class="st-head"><span class="step-badge">3</span><div class="st-title">التثبيت الميكانيكي</div></div>
        <div class="st-body">ثبّت الداكتات والأوميجا وبارة الإيرث. ركّب القواطع، الكونتاكتورات مع الإنترلوك <span class="ltr">VM96-4</span> والمشابك <span class="ltr">BB4</span>، الشاحن، بلوك التوزيع، والروزتات مع سدادات النهاية.</div>
      </div>
      <div class="step-card">
        <div class="st-head"><span class="step-badge">4</span><div class="st-title">تقفيل أسلاك الباور (16/10/6 مم²)</div></div>
        <div class="st-body">نفّذ <span class="ltr">DWG-01</span> بدقة. اكبس كل تِرمل شعر ببنسة الكبس، وشد عليه بإيدك للتأكد إنه مش بيطلع. اربط التأريض (<span class="ltr">6 mm²</span>) بالبدن والباب.</div>
      </div>
      <div class="step-card">
        <div class="st-head"><span class="step-badge">5</span><div class="st-title">تقفيل الكونترول والترقيم (1.5 مم²)</div></div>
        <div class="st-body">نفّذ <span class="ltr">DWG-02</span> وحط رقم السلك (<span class="ltr">W01–W16</span>) على الطرفين قبل الكبس. افتكر: نيوترال <span class="ltr">N1</span> و<span class="ltr">N2</span> مباشرين بدون قاطع، وإنترلوك <span class="ltr">NC</span> إجباري في الكويلين.</div>
      </div>
      <div class="step-card">
        <div class="st-head"><span class="step-badge">6</span><div class="st-title">ضفيرة الباب والليبلز</div></div>
        <div class="st-body">ركّب الشاشة واللمبات والسلكتور وزر الطوارئ على الباب. جمّع الأسلاك جوه سليف حلزوني جنب المفصلة بسماح 15–20 سم، وألصق الليبلز وجيب مخطط <span class="ltr">As-Built</span>.</div>
      </div>
      <div class="step-card safety">
        <div class="st-head"><span class="step-badge">7</span><div class="st-title">الاختبار البارد بالأفوميتر (قبل الكهرباء!)</div></div>
        <div class="st-body">اضبط الأفوميتر على <strong>الصفّارة (Continuity)</strong> واللوحة مفصولة تماماً. اتأكد إن <strong>مفيش أي شورت</strong> بين <span class="ltr">L1-L2-L3-N-PE</span>. اضغط يدوي على <span class="ltr">KM1</span> وحاول تضغط <span class="ltr">KM2</span> — لازم يرفض!</div>
      </div>
      <div class="step-card safety">
        <div class="st-head"><span class="step-badge">8</span><div class="st-title">الاختبار بالكهرباء (آمن وتدريجي)</div></div>
        <div class="st-body">افصل قواطع الباور <span class="ltr">Q1, Q2, Q_UPS, Q3</span>. شغّل الكونترول فقط (<span class="ltr">F1–F8</span>) لاختبار الشاشة واللمبات، وبعدين ارفع الباور وجرّب انقطاع الكهرباء وزمن التحويل وأمر <span class="ltr">Start</span> بالأفوميتر.</div>
      </div>
    </div>

    <div class="section-head">
      <h2>إعدادات برمجة شاشة SmartGen HAT560N (مضبوطة للـ UPS)</h2>
      <span class="sec-en">RECOMMENDED CONTROLLER PARAMETERS</span>
    </div>

    <table class="settings-table">
      <thead>
        <tr>
          <th style="width:28%;">المُعامل (Parameter)</th>
          <th style="width:22%;">القيمة المقترحة</th>
          <th>السبب الهندسي (مهم جداً للـ UPS)</th>
        </tr>
      </thead>
      <tbody>
        <tr><td><strong>نظام الشبكة (System Type)</strong></td><td class="ltr"><strong>3P4W</strong> (3Ph + N)</td><td>حماية كاملة للـ 3 فازات + النيوترال</td></tr>
        <tr><td><strong>حدود الجهد (Voltage Window)</strong></td><td class="ltr"><strong>340 – 440 V</strong> (L-L)</td><td><span class="ltr">195 – 255 V (L-N)</span> لحماية الـ UPS من انخفاض/ارتفاع الجهد</td></tr>
        <tr><td><strong>حدود التردد (Freq. Window)</strong></td><td class="ltr"><strong>47.5 – 52.5 Hz</strong></td><td>منع التحويل للمولد قبل ما سرعته تستقر</td></tr>
        <tr><td><strong>تأخير تشغيل المولد (Start Delay)</strong></td><td><strong>3 – 5 ثواني</strong></td><td>عدم تشغيل المولد مع الرعشات اللحظية في الكهرباء</td></tr>
        <tr><td><strong>تسخين المولد (Warm-up Time)</strong></td><td><strong>12 – 15 ثانية</strong></td><td>يستقر المولد قبل تحميل الـ UPS وباقي الأحمال</td></tr>
        <tr><td><strong>زمن التحويل الميت (Dead Time)</strong></td><td><strong>3 – 5 ثواني</strong></td><td>فترة فصل آمنة بين <span class="ltr">KM1</span> و<span class="ltr">KM2</span> (الـ UPS شايل الحمل)</td></tr>
        <tr><td><strong>تأخير الرجوع للعمومي (Return Delay)</strong></td><td><strong>30 – 60 ثانية</strong></td><td>التأكد من استقرار شبكة الكهرباء قبل فصل المولد</td></tr>
        <tr><td><strong>تبريد المولد (Cool-down Time)</strong></td><td><strong>60 – 120 ثانية</strong></td><td>دوران المولد بدون حمل لحماية المحرك قبل الإيقاف</td></tr>
      </tbody>
    </table>

    <div class="mistakes-box">
      <div class="mb-head">أشهر 6 أخطاء في أول لوحة ATS — اقرأهم كويس عشان متقعش فيهم!</div>
      <div class="mistakes-grid">
        <div><strong>1. وضع قاطع على النيوترال في الكونترول:</strong> ممنوع تحط MCB على <span class="ltr">N1/N2</span> — لو فصل، الجهد بيتوزع غلط وممكن يتحرق الكويل أو الشاشة.</div>
        <div><strong>2. عكس تتابع الفازات:</strong> اتأكد إن <span class="ltr">L1-L2-L3</span> متطابقين في المصدرين وإلا الشاشة هتدي إنذار <span class="ltr">Phase Sequence</span> ومش هتحوّل.</div>
        <div><strong>3. نسيان الإنترلوك الكهربي:</strong> متعتمدش على الميكانيكي (<span class="ltr">VM96-4</span>) لوحده؛ لازم <span class="ltr">KM2 NC</span> في طريق <span class="ltr">KM1</span> والعكس.</div>
        <div><strong>4. خلط نيوترال الرئيسي مع المولد:</strong> كويل <span class="ltr">KM1</span> ياخد <span class="ltr">N1</span> فقط، وكويل <span class="ltr">KM2</span> ياخد <span class="ltr">N2</span> فقط — الخلط بيبوّظ ميزة الـ 4-Pole.</div>
        <div><strong>5. تِرمل مرخي أو سلك من غير كَبس:</strong> أي مسمار باور مهزوز هيسخن بعد أسبوعين ويذوّب القاطع. شد على كل سلك بإيدك بعد الربط.</div>
        <div><strong>6. توصيل الكهرباء قبل الأفوميتر:</strong> أوعى تحط الفيشة قبل ما تعمّل صفّارة بين الفازات والنيوترال والأرضي وتختبر الإنترلوك باليد!</div>
      </div>
    </div>

    <div class="note-strip" style="margin-top:8px; text-align:center;">
      <strong>لو وقفت معاك أي تفصيلة أثناء التنفيذ أو لحظة الاختبار:</strong> راسلنا فوراً أو ابعت صورة الشغل على واتساب <strong class="ltr">{SUPPLIER_PHONE}</strong> — بالتوفيق يا بشمهندس في أول لوحة لـ <strong>{SUPPLIER_AR}</strong>!
    </div>
  </div>

  {footer_bar(6)}
</div>

</body>
</html>
"""


def main() -> None:
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    html_content = build_html()
    with tempfile.TemporaryDirectory(prefix="sh-wk-") as tmpdir:
        tmp_path = Path(tmpdir)
        html_file = tmp_path / "manual.html"
        profile_dir = tmp_path / "chrome-profile"
        html_file.write_text(html_content, encoding="utf-8")

        cmd = [
            CHROME_BIN,
            "--headless=new",
            "--disable-gpu",
            "--no-sandbox",
            f"--user-data-dir={profile_dir}",
            "--no-pdf-header-footer",
            f"--print-to-pdf={OUT_PDF}",
            html_file.as_uri(),
        ]
        res = subprocess.run(cmd, capture_output=True, text=True)
        if res.returncode != 0 or not OUT_PDF.exists():
            raise RuntimeError(f"Chrome PDF failed (rc={res.returncode}): {res.stderr}")

    size_kb = OUT_PDF.stat().st_size / 1024
    print(f"Generated: {OUT_PDF} ({size_kb:.1f} KB)")


if __name__ == "__main__":
    main()
