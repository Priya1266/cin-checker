/**
 * Tiny element builder. Text is always added as text nodes (never innerHTML),
 * so pasted input cannot inject markup.
 */
export function el(tag, className, ...children) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  node.append(...children.filter((c) => c !== null && c !== undefined));
  return node;
}
