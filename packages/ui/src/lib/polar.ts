export interface Point {
  x: number;
  y: number;
}

/** Angles are in degrees, measured clockwise from 12 o'clock. */
export function polarToCartesian(center: Point, radius: number, angleDegrees: number): Point {
  const angleRadians = ((angleDegrees - 90) * Math.PI) / 180;
  return { x: center.x + radius * Math.cos(angleRadians), y: center.y + radius * Math.sin(angleRadians) };
}

export function describeArc(center: Point, radius: number, startAngleDegrees: number, endAngleDegrees: number): string {
  const start = polarToCartesian(center, radius, startAngleDegrees);
  const end = polarToCartesian(center, radius, endAngleDegrees);
  const largeArcFlag = endAngleDegrees - startAngleDegrees > 180 ? 1 : 0;
  return `M ${start.x} ${start.y} A ${radius} ${radius} 0 ${largeArcFlag} 1 ${end.x} ${end.y}`;
}
