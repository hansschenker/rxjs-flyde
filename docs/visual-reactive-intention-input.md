# Visual Reactive Intention Input — deferred architectural option

**Decision date:** 2026-12-11  
**Status:** Optional; preserved for future evaluation. Not a requirement or dependency of the RxJS Construction Engine.

## Context

A Flyde-style Playground could serve as a visual input modality for Reactive Intentions, complementing our structured Reactive BDD sentence templates. It could also serve separately as an output medium for diagrams of constructed RxJS workflows.

Reference: [Flyde](https://www.flyde.dev/) and the [Playground example](https://www.youtube.com/watch?v=MpD-5suw2bU) that inspired this idea. The example was identified by Hans Schenker; its contents have not been independently verified.

## Decision

- Continue the existing Construction Engine roadmap with Reactive BDD as the primary input.
- Keep RIM independent of input modality.
- Do not make Flyde, graphical infrastructure, or a Visual Editor a prerequisite.
- Preserve Flyde exploration in this separate repository.

```mermaid
flowchart TD
  BDD["Reactive BDD — primary"] --> RIM["Reactive Intention Model"]
  VE["Visual Intention Editor — optional"] -.-> RIM
  RIM --> CE["Construction Engine"]
  CE --> RX["Verified RxJS workflow"]
  RX -.-> VD["Visual workflow diagram — optional"]
```

## Potential advantages

Discoverability of reactive behavior, guided semantic construction, explicit relationships between intentions, teaching, and visualization of composition. The editor should derive its vocabulary and composition constraints from established semantics, rather than inventing a second semantic model.

## Why defer?

A visual editor introduces graph editing, layout, connection constraints, serialization, validation, and editor integration. These are additional engineering responsibilities, not essential to transforming intentions into executable RxJS workflows. Structured BDD already provides a more direct route to RIM.

## Future evaluation path (not committed milestones)

1. Generate read-only intention diagrams from RIM.
2. Allow constrained editing of parameters.
3. Evaluate semantically valid visual composition.
4. Compare BDD and visual input by checking their equivalent normalized RIM representations.
5. Consider adopting Flyde only if the evidence justifies it.

No runtime or editor compatibility claims are made. Existing FL-01 verification remains open.

## Architectural principle

> Semantic construction is essential. Visual construction is optional. Input modality independence is required.

Related: [rxjs-rim](https://github.com/hansschenker/rxjs-rim), [rxjs-ril](https://github.com/hansschenker/rxjs-ril), [rxjs-construction-engine](https://github.com/hansschenker/rxjs-construction-engine).

Hans Schenker — project direction. ChatGPT (OpenAI) — architectural analysis and documentation co-author.
