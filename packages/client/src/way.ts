import { address, type Choice, choiceOf } from "./choice.ts";

const LEFT = "barycenter:generator";

export const leave = (query: string) => {
  try {
    sessionStorage.setItem(LEFT, query);
  } catch {}
};

export const left = (): string | null => {
  try {
    return sessionStorage.getItem(LEFT);
  } catch {
    return null;
  }
};

export function wayBack(flown: Choice, kept: string | null): string {
  const from = kept === null ? null : choiceOf(kept);
  const same =
    from !== null &&
    from.run === null &&
    address({ ...from, real: true, detail: 1 }) === address({ ...flown, real: true, detail: 1 });
  return `index.html${same ? kept : address({ ...flown, real: true, detail: 1 })}`;
}
