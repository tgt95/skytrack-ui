# Page compositions

Use these examples when a screen needs reusable groupings of SkyTrack UI components, repeated cards, distinct page modules, or nested content surfaces. They are starting points for JSX composition; select the page structure from the task and information architecture.

## Live gallery and source

- Workbench route: `/components/compositions` (when the local workbench is running).
- Maintained preview and copyable JSX: [`src/workbench/pages/compositions/index.tsx`](../../../../src/workbench/pages/compositions/index.tsx).
- Route integration: [`src/workbench/routing/route-content.tsx`](../../../../src/workbench/routing/route-content.tsx), [`src/workbench/routing/use-workbench-navigation.ts`](../../../../src/workbench/routing/use-workbench-navigation.ts), and [`src/workbench/shell/registry.ts`](../../../../src/workbench/shell/registry.ts).

## Example index

| Example            | Use it to decide                                                                          | Live JSX source                                                                   |
| ------------------ | ----------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------- |
| Repeated cards     | Place same-kind sibling cards on one shared page canvas.                                  | [`RepeatedCardsPreview`](../../../../src/workbench/pages/compositions/index.tsx)  |
| Mixed page modules | Place distinct primary modules together while keeping top-level surface depth consistent. | [`MixedModulesPreview`](../../../../src/workbench/pages/compositions/index.tsx)   |
| Nested surfaces    | Express a meaningful nested group and deeper layer with the semantic surface tokens.      | [`NestedSurfacesPreview`](../../../../src/workbench/pages/compositions/index.tsx) |
| Workbench Shell    | Domain-agnostic 5-region shell (`TopNav`, `LeftRail`, `Viewport`, `RightPane`, `StatusBar`) reusable across contexts. | [`workbench-shell.demo.tsx`](../../../../src/demos/workbench-shell.demo.tsx) (`/components/workbench-shell`) |

## Workbench Shell slot contract

```text
<WorkbenchShell>
  [topNav: breadcrumbs + topActions]
  [rail: railNav + ?railTools + railFooter]
  [viewport: ?viewportHeader + viewportCanvas + ?topLeft + ?topRight + ?bottomLeft + ?bottomRight]
  [rightPane: collapsible + resizable (default 400px, min 320px) + ScrollArea]
  [statusBar: statusLeft + ?statusCenter + ?statusRight]
</WorkbenchShell>
```

## Governing rules

- Page/shell canvas: `bg-canvas` (L0).
- Primary card/module: `bg-card` (L1).
- Nested group: `bg-card-nested` with `text-foreground` (L2).
- Deep group: alternate back to `bg-card` (L3).
- Choose card surfaces by meaningful module, state, or independent action; use semantic sections/headings or Fieldset first for smaller groups.
- Group content by relationship before spacing: related status, progress, and supporting copy share a wrapper and use a tighter internal gap than the gap between modules.
- Card count or data type does not select a different page background. Select surface tokens by hierarchy.
- Preserve component API and typography defaults. Verify any new component composition against the installed source, types, and closest demo.

The normative rules are in [`UI_RULES.md`](../UI_RULES.md) and [`implementation.md`](../implementation.md). If this guide and a rule differ, follow the rule. The live JSX preview is the maintained source for the examples.
