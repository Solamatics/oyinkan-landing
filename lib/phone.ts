// Nigerian mobile: 7/8/9, then 0 or 1, then 8 more digits (70x, 80x, 81x, 90x, 91x)
const NG_NATIONAL = /^[7-9][01]\d{8}$/;
const E164 = /^\+[1-9]\d{7,14}$/;

/** Returns an E.164 string, or null if the number is not valid. */
export function normalisePhone(input: string): string | null {
  let v = input.replace(/[\s\-().]/g, "");

  if (v.startsWith("00")) v = "+" + v.slice(2);
  // People often type +234 0803...; drop the extra trunk zero
  if (v.startsWith("+2340")) v = "+234" + v.slice(5);

  if (v.startsWith("+")) {
    if (!E164.test(v)) return null;
    if (v.startsWith("+234") && !NG_NATIONAL.test(v.slice(4))) return null;
    return v;
  }

  if (!/^\d+$/.test(v)) return null;

  if (v.startsWith("234") && v.length === 13 && NG_NATIONAL.test(v.slice(3))) {
    return "+" + v;
  }
  if (v.startsWith("0") && v.length === 11 && NG_NATIONAL.test(v.slice(1))) {
    return "+234" + v.slice(1);
  }
  if (v.length === 10 && NG_NATIONAL.test(v)) {
    return "+234" + v;
  }
  return null;
}