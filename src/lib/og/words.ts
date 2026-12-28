/** The words of one headline line, each marked if it sits between asterisks. */
export function markWords(line: string): { text: string; marked: boolean }[] {
  let open = false;
  return line.split(" ").map((word) => {
    if (word.startsWith("*")) open = true;
    const marked = open;
    if (word.endsWith("*")) open = false;
    return { text: word.replaceAll("*", ""), marked };
  });
}
