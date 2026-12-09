# Extending a design system

Start with the product's actual source of truth. Inventory the type and spacing scales, color meanings, controls, variants, layout primitives and interaction states already used on comparable screens. Inspect an ordinary record, a long record and a failure before proposing a new foundation. Preserve approved identity when the problem concerns composition.

## Three token layers

| Layer | What it owns | Example | When to add it |
|---|---|---|---|
| Primitive token | A reusable value on a foundation scale | `--space-3` holds one spacing step. | A missing step recurs across distinct relationships. |
| Semantic token | A stable purpose in the interface, independent of the current value | `--space-field-group` refers to a scale step. | A relationship needs consistent meaning across screens or modes. |
| Component token | A component-specific decision that can evolve independently | `--payment-summary-inset` references the semantic panel inset. | Callers actually need a distinct, bounded contract. Otherwise consume the semantic token directly. |

Keep values in the project's token source and usage intent in the brief. If a theme changes foregrounds, change the semantic reference and test contrasts in that theme. Changing a primitive affects every alias: inspect affected consumers first. Reuse an existing documented density mode before creating one. Aliases can preserve the relationship between token layers. [Design Tokens Community Group format, aliases](https://www.designtokens.org/TR/2025.10/format/#aliases-references).

## Decide at the right level

1. **Foundation.** Change a token only when its new meaning or value works for all consumers. Larger gaps between every section will not repair one order view's duplicated padding.
2. **Primitive.** Use a stack or cluster for recurrent layout behavior. Keep the parent responsible for the distance between components and each child responsible for its own interior.
3. **Component.** Check existing states (including loading, error, disabled, focus and selected), variants and accessibility before extending a component. An “overdue” order may need a new status label using the existing warning treatment, not a new tile type.
4. **Pattern.** Compose existing elements for a repeated task such as reviewing an order before payment. Reuse the flow only when its information order, control semantics and recovery behavior fit each caller.
5. **Local composition.** A one-page arrangement of existing components can stay local. Extract after there is evidence of a shared contract. Document intentional exceptions at the level where the constraint lives.

Before accepting a new variant, render it beside its siblings at narrow and wide sizes, with long text and all affected states. Record the role, existing option considered, consumers, and the behavior that warrants the difference. Promote only the stable part of the solution.
