export function orbitDistance(index: number, position: number, count: number) {
  return ((index - position + count * 1.5) % count + count) % count - count / 2;
}
export function dampOrbit(current: number, target: number, seconds: number) {
  return current + (target - current) * (1 - Math.exp(-12 * seconds));
}
