// Describe Your Cat in One Line — entry for make.fun
// Prints exactly one line (<= 200 chars) describing my cat, then exits 0.

const LINE =
  "Marmut the tabby naps on whichever keyboard key I need most, then wakes at 4 a.m. to demand sardines like the rent is due.";

// Gate: the bounty wants exactly one line, at most 200 characters.
if (LINE.includes("\n") || LINE.length === 0 || LINE.length > 200) {
  console.error("entry line fails the one-line / 200-char gate");
  process.exit(1);
}

console.log(LINE);
