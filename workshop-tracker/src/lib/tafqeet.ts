const ONES = [
  "",
  "واحد",
  "اثنان",
  "ثلاثة",
  "أربعة",
  "خمسة",
  "ستة",
  "سبعة",
  "ثمانية",
  "تسعة",
  "عشرة",
  "أحد عشر",
  "اثنا عشر",
  "ثلاثة عشر",
  "أربعة عشر",
  "خمسة عشر",
  "ستة عشر",
  "سبعة عشر",
  "ثمانية عشر",
  "تسعة عشر",
];

const TENS = [
  "",
  "",
  "عشرون",
  "ثلاثون",
  "أربعون",
  "خمسون",
  "ستون",
  "سبعون",
  "ثمانون",
  "تسعون",
];

const HUNDREDS = [
  "",
  "مائة",
  "مائتان",
  "ثلاثمائة",
  "أربعمائة",
  "خمسمائة",
  "ستمائة",
  "سبعمائة",
  "ثمانمائة",
  "تسعمائة",
];

function convertUnder1000(n: number): string {
  if (n === 0) return "";
  const parts: string[] = [];
  const h = Math.floor(n / 100);
  const rem = n % 100;
  if (h > 0) parts.push(HUNDREDS[h]);
  if (rem > 0) {
    if (rem < 20) {
      parts.push(ONES[rem]);
    } else {
      const o = rem % 10;
      const t = Math.floor(rem / 10);
      if (o > 0) {
        parts.push(`${ONES[o]} و${TENS[t]}`);
      } else {
        parts.push(TENS[t]);
      }
    }
  }
  return parts.join(" و");
}

function groupWithLabel(
  value: number,
  singular: string,
  dual: string,
  plural: string,
  accusative: string,
): string {
  if (value === 0) return "";
  if (value === 1) return singular;
  if (value === 2) return dual;
  const words = convertUnder1000(value);
  if (value >= 3 && value <= 10) return `${words} ${plural}`;
  return `${words} ${accusative}`;
}

export function amountToArabicTafqeet(amount: number): string {
  const num = Math.round(Number(amount || 0));
  if (!Number.isFinite(num) || num <= 0) {
    return "فقط صفر جنيهاً مصرياً لا غير";
  }

  const millions = Math.floor(num / 1_000_000);
  const thousands = Math.floor((num % 1_000_000) / 1_000);
  const rest = num % 1_000;

  const parts: string[] = [];
  if (millions > 0) {
    parts.push(
      groupWithLabel(millions, "مليون", "مليونان", "ملايين", "مليوناً"),
    );
  }
  if (thousands > 0) {
    parts.push(
      groupWithLabel(thousands, "ألف", "ألفان", "آلاف", "ألفاً"),
    );
  }
  if (rest > 0) {
    parts.push(convertUnder1000(rest));
  }

  const currency =
    num === 1
      ? "جنيه مصري"
      : num === 2
        ? "جنيهان مصريان"
        : num % 100 >= 3 && num % 100 <= 10
          ? "جنيهات مصرية"
          : "جنيهاً مصرياً";

  return `فقط ${parts.join(" و")} ${currency} لا غير`;
}
