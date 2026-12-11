# RxJS Flyde

An independent experimental laboratory for exploring Flyde as a visual representation of the RxJS Reactive Computation Model.

**Status:** FL-01 — architecture investigation and first compatibility experiment. No adoption decision has been made.

## Research question

Can Flyde's editor represent typed RxJS dataflow diagrams accurately, without replacing the RxJS 7.8.2 computation model with Flyde's execution semantics?

We separate three concerns:

- **Topology:** nodes, ports, connections and layout.
- **Semantics:** Observable values over time, subscription, termination, cancellation, scheduling and explicit sharing.
- **Execution:** RxJS 7.8.2 is our semantic reference; Flyde execution is a separate experimental subject.

Flyde may be useful purely as a visual editor even if its runtime is not suitable.

## Roadmap

| Milestone | Objective | Status |
| --- | --- | --- |
| FL-01 | Inspect architecture, schema and version; prepare first comparison | In progress |
| FL-02 | Producer, Transformer, Combinator, Distributor, Consumer and Dynamic Combinator | Planned |
| FL-03 | Compare mergeMap, switchMap, concatMap, exhaustMap including cancellation | Planned |
| FL-04 | Generate Flyde diagrams from our typed workflow graph | Planned |
| FL-05 | Validate visual graph and generate RxJS TypeScript | Planned |
| FL-06 | Visualize actual RxJS notifications and lifecycles | Planned |
| FL-07 | Evaluate integration, licensing and alternatives; decide adopt/adapt/reject | Planned |

## First experiment

[FL-01: Temperature conversion](experiments/01-temperature/README.md) — two transformations, two distinct runtimes, one shared domain calculation. The first experiment deliberately tests scalar topology and basic output equality, not general Observable equivalence.

[Architecture and evaluation criteria](docs/FL-01-architecture.md)

## Related projects

- [rxjs-visual-grammar](https://github.com/hansschenker/rxjs-visual-grammar)
- [rxjs-tdt](https://github.com/hansschenker/rxjs-tdt)
- [rxjs-ops](https://github.com/hansschenker/rxjs-ops)
- [rob-sn](https://github.com/hansschenker/rob-sn)
- [rxjs-rag](https://github.com/hansschenker/rxjs-rag)
- [rxjs-construction-engine](https://github.com/hansschenker/rxjs-construction-engine)

These links describe conceptual relationships; none of these projects depends on this experiment.

## Upstream resources

- [Flyde](https://www.flyde.dev/)
- [Quick start](https://www.flyde.dev/quick-start/)
- [Playground](https://www.flyde.dev/playground/)
- [Source](https://github.com/flydelabs/flyde)
- [License](https://github.com/flydelabs/flyde/blob/main/LICENSE.md)

## Contributors

Hans Schenker — project direction and RxJS methodology.

ChatGPT (GPT-6.2, OpenAI) — co-author and contributor to architecture analysis, documentation and experimental implementation.

> Evaluate first. Integrate only if the evidence supports it.
