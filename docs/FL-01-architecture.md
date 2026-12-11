# FL-01 — Architecture and evaluation criteria

## Findings from upstream source inspection

Flyde represents a visual workflow as a YAML .flyde document containing node definitions, node instances, connections, and layout coordinates. Local TypeScript code nodes can implement computations independently of the visual layout. Connections transport values between pins. Flyde manages its own input readiness, buffering, state, execution and completion.

Inspect the current upstream source snapshot [913ff75](https://github.com/flydelabs/flyde/tree/913ff75c6781259da35c32fd001a90607756cb24):

- [Core package manifest](https://github.com/flydelabs/flyde/blob/913ff75c6781259da35c32fd001a90607756cb24/core/package.json): the manifest declares Flyde 1.0.46 and RxJS ^6.6.7 as an internal dependency.
- [Loader API](https://github.com/flydelabs/flyde/blob/913ff75c6781259da35c32fd001a90607756cb24/loader/src/run-flow.ts): the newer runFlow API returns the flow outputs at a Promise boundary.
- [Visual node type](https://github.com/flydelabs/flyde/blob/913ff75c6781259da35c32fd001a90607756cb24/core/src/types/external.ts): typed instances, ports and coordinates.
- [Local code-node example](https://github.com/flydelabs/flyde/blob/913ff75c6781259da35c32fd001a90607756cb24/website/playground-examples/blog-generator/main.flyde): file-based sources.
- [Quick start](https://www.flyde.dev/quick-start/): newer loader-based setup.
- [Core concepts](https://www.flyde.dev/docs/core-concepts/): nodes, wires and flows.

Older documentation describes @flyde/runtime, imports-based serialization and @flyde/stdlib. Do not mix that API with the newer source/type-based graph and @flyde/loader. The experiment targets the upstream source version 1.0.46 provisionally; publication/installation and editor compatibility are not verified.

## Semantic boundary

A Flyde connection is not automatically an RxJS Observable. We use RxJS 7.8.2 for the reference pipeline and Flyde for an independent visual experiment. Flyde's own RxJS dependency is an implementation detail and must not become the dependency of our construction engine.

| Dimension | What we must demonstrate |
| --- | --- |
| Topology | Nodes, typed ports, direction, branching, joining, nested flows |
| Time | Timestamps and scheduler behavior represented faithfully |
| Cardinality | Zero, one, many, and potentially infinite emissions |
| Lifecycle | Subscription, next/error/complete, teardown and explicit cancellation |
| Higher-order | Inner subscriptions and merge/switch/concat/exhaust policies |
| Sharing | Independent vs shared execution and replay, with explicit ownership |
| Interoperability | Stable IDs, lossless graph round-trip and reproducible generation |
| Tooling | Editor usability, file diffs, debugging and version compatibility |

A scalar equality test does not prove equivalence on any of the temporal or lifecycle dimensions.

## Decision gates

1. **Visual representation:** Can a Flyde diagram preserve the RxJS topology and semantic metadata even without executing?
2. **Executable compatibility:** Can a Flyde-hosted execution preserve the reference notification traces, cancellation and sharing?
3. **Operational compatibility:** Are versioning, serialization, tooling, license obligations, dependencies and privacy acceptable?

Possible outcomes: adopt Flyde, adapt the editor/format without adopting the runtime, or reject it and retain the lessons for our own visual grammar.

Review upstream [license](https://github.com/flydelabs/flyde/blob/main/LICENSE.md) before embedding any editor code. The loader source also calls a telemetry-reporting function; inspect its controls before using real application data. Our first test uses synthetic numbers only.

## Evidence record — 2026-12-11

- Architecture/source inspection: completed at the pinned source snapshot.
- First experiment authored: yes.
- Runtime installation and execution: not yet verified; npm registry DNS was unavailable in the authoring environment.
- Visual editor opening/round-trip: not yet verified.
- Next action: install the pinned versions locally; open the flow in VS Code and run the typecheck and comparison tests. Record the actual installed versions, outputs and any incompatibilities.
