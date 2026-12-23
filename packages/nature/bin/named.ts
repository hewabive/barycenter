export function namedIn(said: string, known: ReadonlySet<string>): string[] {
  const parts = said.split(",");
  const names: string[] = [];
  for (let from = 0; from < parts.length; ) {
    let to = parts.length;
    while (to > from + 1 && !known.has(parts.slice(from, to).join(",").trim())) {
      to -= 1;
    }
    names.push(parts.slice(from, to).join(",").trim());
    from = to;
  }
  return names.filter((name) => name !== "");
}
