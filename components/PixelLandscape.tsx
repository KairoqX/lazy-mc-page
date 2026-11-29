// Pixel-art Minecraft-style plains scene drawn in SVG: no image files, so nothing can break.
type Props = { variant?: "wide" | "framed"; className?: string };

const W = 320, H = 180, GROUND = 132;
const mountain = (x: number, c: number, h: number) => Math.max(0, h - Math.abs(x - c) * 0.9);
const TREES = [14, 40, 92, 150, 205, 262, 300];

export default function PixelLandscape({ variant = "wide", className = "" }: Props) {
  const cols = Array.from({ length: W / 8 }, (_, i) => i * 8);
  const far = (x: number) => Math.round(Math.max(mountain(x, 70, 58), mountain(x, 220, 70), mountain(x, 300, 40)) / 4) * 4;
  const hill = (x: number) => Math.round((14 + 10 * Math.sin(x / 38)) / 2) * 2;
  const viewBox = variant === "framed" ? "40 40 200 130" : `0 0 ${W} ${H}`;
  return (
    <svg
      viewBox={viewBox}
      preserveAspectRatio={variant === "framed" ? "xMidYMid slice" : "xMidYMax slice"}
      shapeRendering="crispEdges"
      className={className}
      role="img"
      aria-label="Pixel art Minecraft-style plains with mountains and trees"
    >
      <rect width={W} height={GROUND} fill="#8fc3ea" />
      <rect width={W} height="50" fill="#a9d4f0" y="40" />
      <rect y="90" width={W} height="42" fill="#c5e3f4" />
      <rect x="236" y="22" width="20" height="20" fill="#fff3b0" />
      {[[30, 30, 36], [120, 18, 44], [180, 52, 30], [270, 64, 36]].map(([x, y, w]) => (
        <g key={x} fill="#fff">
          <rect x={x} y={y} width={w} height="8" />
          <rect x={x + 6} y={y - 6} width={w - 14} height="6" />
        </g>
      ))}
      {cols.map((x) => (
        <rect key={`m${x}`} x={x} y={GROUND - far(x)} width="8" height={far(x)} fill="#7a93a8" />
      ))}
      {cols.map((x) => (
        <rect key={`s${x}`} x={x} y={GROUND - far(x)} width="8" height={far(x) > 40 ? 8 : 0} fill="#f2f6f8" />
      ))}
      {cols.map((x) => (
        <rect key={`h${x}`} x={x} y={GROUND - hill(x)} width="8" height={hill(x)} fill="#4f8a3a" />
      ))}
      <rect y={GROUND} width={W} height="6" fill="#5d9b3a" />
      <rect y={GROUND + 6} width={W} height={H - GROUND - 6} fill="#7a5230" />
      {cols.map((x, i) => (
        <rect key={`d${x}`} x={x} y={GROUND + 10 + (i % 4) * 10} width="8" height="4" fill="#5f3f24" />
      ))}
      {TREES.map((x, i) => {
        const h = 20 + (i % 3) * 6;
        return (
          <g key={x}>
            <rect x={x + 6} y={GROUND - h} width="4" height={h} fill="#6b4423" />
            <rect x={x - 2} y={GROUND - h - 10} width="20" height="12" fill="#2f6b2a" />
            <rect x={x + 2} y={GROUND - h - 18} width="12" height="10" fill="#3a7d32" />
          </g>
        );
      })}
    </svg>
  );
}
