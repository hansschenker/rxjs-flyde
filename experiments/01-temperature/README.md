# FL-01 — Celsius to Fahrenheit

## Intuition

A number representing degrees Celsius is projected twice:

```mermaid
flowchart LR
  C["Celsius (number)"] --> S["map: multiply by 9/5"]
  S --> O["map: add 32"]
  O --> F["Fahrenheit (number)"]
```

```text
celsius: number -> Scale -> Offset -> fahrenheit: number
```

This deliberately small benchmark isolates the 1 -> 1 transformer topology. Both implementations use the same pure domain functions.

## Specification

Given a single finite Celsius value, when it is projected by scale and offset, then one Fahrenheit value is produced.

| Celsius | Expected Fahrenheit |
| ---: | ---: |
| -40 | -40 |
| 0 | 32 |
| 20 | 68 |
| 37 | 98.6 |
| 100 | 212 |

RxJS is cold: of(celsius) creates an on-demand source; each subscription runs the two maps and completes. No scheduler, sharing or asynchronous work is introduced. Flyde receives one input value and executes two scalar code nodes under its own execution model. This is a result-equivalence experiment, not a proof that Flyde pins implement Observables.

## Files

- temperature.flyde — visual flow; two local code nodes and typed boundary ports.
- Scale.flyde.ts, Offset.flyde.ts — Flyde node adapters for pure domain functions.
- domain.ts — shared business computation.
- temperature.ts — reference RxJS pipeline.
- temperature.test.ts — reference, Flyde and comparison tests.

## Verify locally

From the repository root, with Node.js 22 and npm:

```sh
npm install
npm run check
npm test
code --install-extension flyde.flyde-vscode
code .
```

Open experiments/01-temperature/temperature.flyde with the Flyde visual editor. If it opens as text, use Reopen Editor With and select Flyde. Use the editor's flow test action with celsius = 20. Expected output: fahrenheit = 68. Observe each node and record the editor version and result.

The initial pins target the upstream 1.0.46 source snapshot and have not been verified against the npm registry. If installation or editing fails, record the exact error and versions rather than silently switching to older Flyde APIs. The test harness disables the loader's local debugger connection using an empty debugger URL; upstream telemetry behavior is a separate evaluation item.

## Acceptance criteria

- The visual editor recognizes both nodes and all three wires.
- The saved diagram reopens with the same node identities, ports and connectivity.
- Reference RxJS emits exactly one expected value and completes.
- Flyde produces the same expected output for each input.
- Any differences in execution semantics are recorded, not hidden.

**Status: authored, not executed.** The authoring environment could not access the npm registry. The next session is to verify the editor and test suite, then continue to FL-02.
