/** Joins the texts into one readable sentence, e.g. "A, B and happy" for ["A", "B", "... and happy"]. */
export function toSentence(texts: readonly string[]) {
  return texts
    .map((text) => text.replace(/^\.{3}\s*/, ''))
    .reduce((sentence, text) => (sentence ? `${sentence}${text.startsWith('and ') ? ' ' : ', '}${text}` : text), '');
}
