export const numberFmt = new Intl.NumberFormat();
export const shortFmt = new Intl.NumberFormat(undefined, { notation: "compact" });

export function classNames(...xs: Array<string | false | null | undefined>) {
  return xs.filter(Boolean).join(" ");
}