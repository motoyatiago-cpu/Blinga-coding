type ScrollContainer = { style: { overflow: string } };
const locks = new WeakMap<ScrollContainer, { count: number; original: string }>();

/** Preserve the original overflow until the last overlapping panel is closed. */
export function lockBodyScroll(body: ScrollContainer = document.body): () => void {
  let state = locks.get(body);
  if (!state) {
    state = { count: 0, original: body.style.overflow };
    locks.set(body, state);
    body.style.overflow = "hidden";
  }
  state.count++;
  let released = false;
  return () => {
    if (released) return;
    released = true;
    if (--state.count === 0) {
      body.style.overflow = state.original;
      locks.delete(body);
    }
  };
}
