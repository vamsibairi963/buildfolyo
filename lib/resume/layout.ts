export type Span = { text: string; x: number; y: number; width: number; height: number };

// Recover reading order from the geometry instead of trusting the PDF drawing order.
export function orderedText(input: Span[], width: number) {
  const rows: Span[][] = [];
  for (const item of input.filter((s) => s.text.trim()).sort((a, b) => a.y - b.y)) {
    const last = rows.at(-1);
    if (last && Math.abs(last[0].y - item.y) <= Math.max(2, item.height * 0.35)) last.push(item);
    else rows.push([item]);
  }
  const runs: Span[] = [];
  for (const row of rows) {
    let previous: Span | undefined;
    for (const item of row.sort((a, b) => a.x - b.x)) {
      const gap = previous ? item.x - previous.x - previous.width : Infinity;
      if (!previous || gap > item.height * 1.8) {
        previous = { ...item, text: item.text.trim() };
        runs.push(previous);
      } else {
        previous.text +=
          (gap > item.height * 0.13 || item.text.startsWith(" ") ? " " : "") + item.text.trim();
        previous.width = Math.max(previous.width, item.x + item.width - previous.x);
      }
    }
  }
  // A sidebar needs a recurring gutter AND substantive text on both sides.
  // Right-aligned employment dates alone do not constitute another column.
  let cut = 0,
    best = 0;
  const substantive = runs.filter(
    (run) => /[\p{L}]{3,}/u.test(run.text) && !/\b(?:19|20)\d{2}\b/.test(run.text),
  );
  for (let i = 24; i <= 74; i++) {
    const x = (width * i) / 100;
    const left = substantive.filter((r) => r.x + r.width < x - width * 0.009);
    const right = substantive.filter((r) => r.x > x + width * 0.009);
    const crossing = substantive.length - left.length - right.length;
    const score = Math.min(left.length, right.length) - crossing * 1.5;
    if (
      score > best &&
      left.length >= 4 &&
      right.length >= 4 &&
      crossing <= Math.max(2, substantive.length / 10)
    ) {
      cut = x;
      best = score;
    }
  }
  function lines(items: Span[]) {
    let prev: Span | undefined;
    return items
      .map((item) => {
        const gap = prev && Math.abs(item.y - prev.y) < item.height * 0.4 ? " | " : "\n";
        prev = item;
        return gap + item.text;
      })
      .join("")
      .trim();
  }
  if (!cut) return lines(runs);
  const start = runs.findIndex((item) => item.x > cut);
  const header = runs.slice(0, start).filter((r) => r.x + r.width > cut);
  const rest = runs.filter((item) => !header.includes(item));
  const columns = [rest.filter((r) => r.x < cut), rest.filter((r) => r.x >= cut)];
  // Put the column containing the prominent name first, even with a left sidebar.
  const headline = (col: Span[]) => Math.max(0, ...col.slice(0, 3).map((r) => r.height));
  if (headline(columns[1]) > headline(columns[0]) * 1.25) columns.reverse();
  return [lines(header), ...columns.map(lines)].join("\n");
}
