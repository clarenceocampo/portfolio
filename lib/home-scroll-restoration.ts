let savedHomeScrollPosition: number | null = null;
let requestedHomeScrollPosition: number | null = null;

export function saveHomeScrollPosition(position: number) {
  savedHomeScrollPosition = position;
  requestedHomeScrollPosition = null;
}

export function requestHomeScrollRestore() {
  if (savedHomeScrollPosition === null) return false;

  requestedHomeScrollPosition = savedHomeScrollPosition;
  return true;
}

export function consumeHomeScrollRestore() {
  const position = requestedHomeScrollPosition;
  clearHomeScrollPosition();
  return position;
}

export function clearHomeScrollPosition() {
  savedHomeScrollPosition = null;
  requestedHomeScrollPosition = null;
}