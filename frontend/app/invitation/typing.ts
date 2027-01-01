export type TypeSpot = { key: string; value: string; max: number; isDefault: boolean; canBreak: boolean };
export type CardTyping = { start: (target: string, shown: string) => TypeSpot | null; onTarget: (target: string | null, lines: boolean) => void; commit: (spot: TypeSpot, value: string) => void };
const blocked = 'button,summary,select,label,svg';
const readText = (node: Node): string =>
  Array.from(node.childNodes)
    .map((child) => (child.nodeType === 3 ? (child.nodeValue ?? '') : child.nodeName === 'BR' ? '\n' : `${child.nodeName === 'DIV' ? '\n' : ''}${readText(child)}`))
    .join('');
export const canType = (mark: Element) => !mark.closest(blocked);
export function typeOnCard(mark: HTMLElement, target: string, spot: TypeSpot, point: { x: number; y: number }, typing: CardTyping) {
  const doc = mark.ownerDocument;
  const win = doc.defaultView;
  const selection = doc.getSelection();
  if (!win || !selection) return;
  const lines = spot.canBreak && (win.getComputedStyle(mark).whiteSpace.startsWith('pre') || spot.value.includes('\n'));
  const editor = mark.cloneNode(false) as HTMLElement;
  for (const name of ['data-edit', 'data-missing', 'data-empty', 'id']) editor.removeAttribute(name);
  editor.dataset.typing = '';
  editor.dataset.lines = String(lines);
  editor.spellcheck = false;
  editor.setAttribute('role', 'textbox');
  editor.setAttribute('aria-label', 'Gõ Chữ Trên Thiệp');
  try {
    editor.contentEditable = 'plaintext-only';
  } catch {
    editor.contentEditable = 'true';
  }
  editor.textContent = spot.value;
  mark.style.display = 'none';
  mark.after(editor);
  let done = false;
  const finish = (keep: boolean) => {
    if (done) return;
    done = true;
    const text = readText(editor);
    const value = (lines ? text : text.replace(/\s+/gu, ' ')).trim();
    editor.remove();
    mark.style.removeProperty('display');
    typing.onTarget(null, false);
    if (keep && value !== spot.value.trim()) typing.commit(spot, value);
  };
  editor.addEventListener('blur', () => finish(true));
  editor.addEventListener('keydown', (e) => {
    e.stopPropagation();
    if (e.isComposing) return;
    if (e.key === 'Escape') finish(false);
    if (e.key === 'Enter' && (!lines || e.ctrlKey || e.metaKey)) {
      e.preventDefault();
      finish(true);
    }
  });
  editor.addEventListener('paste', (e) => {
    e.preventDefault();
    const text = e.clipboardData?.getData('text/plain') ?? '';
    doc.execCommand('insertText', false, lines ? text.replace(/\r\n?/g, '\n') : text.replace(/\s+/gu, ' '));
  });
  editor.addEventListener('input', () => {
    const letters = [...readText(editor)];
    if (letters.length <= spot.max) return;
    editor.textContent = letters.slice(0, spot.max).join('');
    selection.selectAllChildren(editor);
    selection.collapseToEnd();
  });
  editor.focus({ preventScroll: true });
  selection.selectAllChildren(editor);
  if (!spot.isDefault) {
    const caret = doc.caretRangeFromPoint?.(point.x, point.y);
    if (caret && editor.contains(caret.startContainer)) selection.collapse(caret.startContainer, caret.startOffset);
    else selection.collapseToEnd();
  }
  typing.onTarget(target, lines);
}