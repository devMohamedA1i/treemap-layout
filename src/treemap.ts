export interface TreemapItem {
  name: string;
  value: number;
}

export interface TreemapRect extends TreemapItem {
  x: number;
  y: number;
  width: number;
  height: number;
}

interface Rect {
  x: number;
  y: number;
  dx: number;
  dy: number;
}

function worstAspect(row: TreemapItem[], side: number, scale: number): number {
  const sum = row.reduce((a, i) => a + i.value, 0);
  if (sum === 0 || side === 0) return Infinity;
  const max = Math.max(...row.map((i) => i.value));
  const min = Math.min(...row.map((i) => i.value));
  const s2 = scale * scale;
  return Math.max((s2 * max * side * side) / (sum * sum), (sum * sum) / (s2 * min * side * side));
}

function layoutRow(row: TreemapItem[], rect: Rect, scale: number, out: Map<string, TreemapRect>): Rect {
  const sum = row.reduce((a, i) => a + i.value, 0);
  if (rect.dx >= rect.dy) {
    const w = (sum * scale) / rect.dy;
    let y = rect.y;
    for (const item of row) {
      const h = (item.value * scale) / w;
      out.set(item.name, { ...item, x: rect.x, y, width: w, height: h });
      y += h;
    }
    return { x: rect.x + w, y: rect.y, dx: rect.dx - w, dy: rect.dy };
  }
  const h = (sum * scale) / rect.dx;
  let x = rect.x;
  for (const item of row) {
    const w = (item.value * scale) / h;
    out.set(item.name, { ...item, x, y: rect.y, width: w, height: h });
    x += w;
  }
  return { x: rect.x, y: rect.y + h, dx: rect.dx, dy: rect.dy - h };
}

export function squarify(items: TreemapItem[], width: number, height: number, padding = 0): TreemapRect[] {
  const positives = items.filter((i) => i.value > 0).sort((a, b) => b.value - a.value);
  const total = positives.reduce((a, i) => a + i.value, 0);
  if (!positives.length || total === 0 || width <= 0 || height <= 0) {
    return items.map((i) => ({ ...i, x: 0, y: 0, width: 0, height: 0 }));
  }
  const scale = (width * height) / total;
  const areas = positives.map((i) => ({ ...i, value: i.value * scale }));
  const out = new Map<string, TreemapRect>();
  let rect: Rect = { x: 0, y: 0, dx: width, dy: height };
  let row: TreemapItem[] = [];
  for (const item of areas) {
    const side = Math.min(rect.dx, rect.dy);
    if (row.length === 0 || worstAspect([...row, item], side, 1) <= worstAspect(row, side, 1)) {
      row.push(item);
    } else {
      rect = layoutRow(row, rect, 1, out);
      row = [item];
    }
  }
  if (row.length) layoutRow(row, rect, 1, out);
  const result = items.map((orig) => {
    const laid = out.get(orig.name);
    if (!laid) return { ...orig, x: 0, y: 0, width: 0, height: 0 };
    const inset = padding / 2;
    return {
      ...orig,
      x: laid.x + inset,
      y: laid.y + inset,
      width: Math.max(0, laid.width - padding),
      height: Math.max(0, laid.height - padding),
    };
  });
  return result;
}
