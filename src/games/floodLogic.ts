export type Tile = "G" | "R" | "F" | "X" | "H" | "S";
// G grass, R road, F flood, X obstacle, H home (start), S shelter (goal)

export interface FloodMap {
  name: string;
  grid: Tile[][];
}

export const FLOOD_MAPS: FloodMap[] = [
  {
    name: "Riverside Lane",
    grid: [
      ["H", "R", "R", "F", "F", "G", "G"],
      ["G", "X", "R", "F", "F", "X", "G"],
      ["G", "G", "R", "F", "G", "G", "G"],
      ["X", "G", "R", "R", "R", "X", "G"],
      ["F", "F", "F", "X", "R", "R", "S"],
    ],
  },
  {
    name: "Market Hill",
    grid: [
      ["G", "G", "X", "R", "R", "R", "S"],
      ["G", "F", "F", "R", "X", "F", "F"],
      ["H", "F", "G", "R", "G", "F", "G"],
      ["R", "R", "R", "R", "X", "G", "G"],
      ["F", "F", "X", "F", "F", "F", "G"],
    ],
  },
];

export type Pos = [number, number];
const key = ([r, c]: Pos) => `${r},${c}`;

export function find(grid: Tile[][], t: Tile): Pos {
  for (let r = 0; r < grid.length; r++) for (let c = 0; c < grid[r].length; c++) if (grid[r][c] === t) return [r, c];
  throw new Error(`tile ${t} missing`);
}

export const adjacent = (a: Pos, b: Pos) => Math.abs(a[0] - b[0]) + Math.abs(a[1] - b[1]) === 1;

export interface RouteVerdict {
  safe: boolean;
  reachesShelter: boolean;
  floodSteps: number;
  broken: boolean;
}

/** Deterministically validate a player's route. Flood tiles are never safe. */
export function validateRoute(grid: Tile[][], path: Pos[]): RouteVerdict {
  const start = find(grid, "H");
  const goal = find(grid, "S");
  let broken = path.length === 0 || key(path[0]) !== key(start);
  let floodSteps = 0;
  for (let i = 0; i < path.length; i++) {
    const [r, c] = path[i];
    const t = grid[r]?.[c];
    if (t === undefined || t === "X") broken = true;
    if (t === "F") floodSteps++;
    if (i > 0 && !adjacent(path[i - 1], path[i])) broken = true;
  }
  const reachesShelter = path.length > 0 && key(path[path.length - 1]) === key(goal);
  return { safe: !broken && reachesShelter && floodSteps === 0, reachesShelter, floodSteps, broken };
}

/** Shortest safe path length (BFS, avoiding flood + obstacles), or -1. */
export function shortestSafe(grid: Tile[][]): number {
  const start = find(grid, "H");
  const goal = key(find(grid, "S"));
  const q: [Pos, number][] = [[start, 1]];
  const seen = new Set([key(start)]);
  while (q.length) {
    const [p, d] = q.shift()!;
    if (key(p) === goal) return d;
    for (const [dr, dc] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      const n: Pos = [p[0] + dr, p[1] + dc];
      const t = grid[n[0]]?.[n[1]];
      if (!t || t === "F" || t === "X" || seen.has(key(n))) continue;
      seen.add(key(n));
      q.push([n, d + 1]);
    }
  }
  return -1;
}
