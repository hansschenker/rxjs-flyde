import { type CodeNode, nodeOutput } from "@flyde/core";
import { scale } from "./domain";

const node: CodeNode = {
  id: "Scale",
  displayName: "map: scale",
  description: "Multiply Celsius by 9/5",
  inputs: { celsius: { mode: "required" } },
  outputs: { scaled: nodeOutput() },
  run: ({ celsius }, { scaled }) => {
    scaled.next(scale(celsius));
  },
};

export default node;
