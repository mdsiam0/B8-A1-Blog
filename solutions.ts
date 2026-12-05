// Problem 01
function multiplyValue(value: number, multiplier?: number): number {
  return value * (multiplier ?? 2);
}

// Problem 02
function processInput(input: string | number | boolean) {
  if (typeof input === "string") {
    return input.trim().toLowerCase();
  } else if (typeof input === "number") {
    return input * 10;
  } else if (typeof input === "boolean") {
    if (input === true) {
      return "Active";
    }
    return "Inactive";
  }
}

// Problem 03
function formatCoordinate(coord: readonly [number, number, string]): string {
  const [latitude, longitude, locationName] = coord;
  return `Location: ${locationName} (${latitude}, ${longitude})`;
}
