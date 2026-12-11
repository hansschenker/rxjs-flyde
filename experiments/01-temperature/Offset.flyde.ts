import { type CodeNode, nodeOutput } from "@flyde/core";
import { offset } from "./domain";

const node: CodeNode = {
  id: "Offset",
  displayName: "map: offset",
  description: "Add 32 to the scaled value",
  inputs: { scaled: { mode: "required" } },
  outputs: { fahrenheit: nodeOutput() },
  run: ({ scaled }, { fahrenheit }) => {
    fahrenheit.next(offset(scaled));
  },
};

export default node;
