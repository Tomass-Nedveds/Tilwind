export function queryElement<T extends Element>(
  selector: string,
  type: abstract new () => T,
  root: ParentNode = document,
): T | null {
  const found = root.querySelector(selector)
  return found instanceof type ? found : null
}
