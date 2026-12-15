# ui-treemap-layout

Squarified treemap rectangle layout algorithm for hierarchical budget and storage charts, with padding support. A TypeScript package for design systems, layouts, charts, and UI interaction that runs locally, with a test suite designed to pass completely offline.

## Problem

Treemaps fail when rectangles become thin slivers. The squarified algorithm groups items into rows that keep aspect ratios near-square while filling the canvas exactly.

## Quickstart

1. Install:

```bash
npm install
```

2. Use it:

```ts
import { squarify } from 'ui-treemap-layout';

const rects = squarify(buckets, 800, 400, 1);
```

3. Run checks:

```bash
npm run lint && npm test && npm run build
```

## Architecture

Items sort descending, then rows grow along the shorter side while the worst aspect ratio does not degrade (Bruls–Huizing–van Wijk). Areas scale values to the canvas; zero-value items get empty rects.

## Usage

```ts
import { squarify } from 'ui-treemap-layout';

const [first] = squarify([{ name: 'a', value: 2 }], 100, 60);
```

## License

Apache-2.0. See [LICENSE](LICENSE).
