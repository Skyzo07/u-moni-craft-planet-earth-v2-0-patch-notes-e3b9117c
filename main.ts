import { mkdirSync, writeFileSync } from "node:fs";

// The joke: the moon is treated as a deprecated software dependency.
// Deprecating it should break the tides, but they keep working anyway —
// out of sheer habit, like legacy code nobody dares to touch. The straight
// changelog face is the whole gag: a celestial body, quietly end-of-lifed,
// with its downstream users left running on momentum.
const LINE = "Deprecated the moon. Tides will continue to function out of habit until further notice.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE + "\n", "utf8");
