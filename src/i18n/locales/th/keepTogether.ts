// Thai has no spaces between words, so browsers guess where a line may break and
// split some words in two (วันพรุ่ง/นี้). "|" marks those places; an invisible
// "word joiner" character put there stops the break.
export const SOCIAL = 'โซ|เชีย|ล';

export const keepTogether = <T>(messages: T, words: string[]): T =>
  JSON.parse(
    words.reduce((text, word) => text.replaceAll(word.replaceAll('|', ''), word.replaceAll('|', '\u2060')), JSON.stringify(messages)),
  ) as T;
