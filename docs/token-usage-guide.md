# SkyTrack UI Token Usage Guide

Short reference for choosing the right semantic token when designing or implementing UI with `skytrack-ui`. All tokens automatically adapt between Light (`:root`) and Dark (`.dark`) themes.

## 1. Quick decision table

| Need | Utility class | CSS variable | When to use |
| --- | --- | --- | --- |
| **Page / app shell canvas** | `bg-canvas` | `--canvas` | Outer page background behind cards (`#f5f5f5` Light, `#202020` Dark). |
| **Default surface / input fill** | `bg-background` | `--background` | Default `<body>` fill, `Dialog`, `Input`, `DataTable` rows (`#ffffff` Light, `#171717` Dark). |
| **Primary container (L1)** | `bg-card` | `--card` | `Card`, panels, and L3 groups nested inside `bg-card-nested` (`#ffffff` Light, `#262626` Dark). |
| **Floating overlay** | `bg-popover` | `--popover` | `Popover`, `Menu`, `Select`, `Combobox`, `Command` popups. |
| **Nested panel inside Card (L2)** | `bg-card-nested` | `--card-nested` | Secondary group inside a `Card` (`~#fafafa` Light, `~#303030` Dark). Pair with `text-card-nested-foreground`. |
| **Interactive hover / highlight** | `hover:bg-accent`, `bg-accent` | `--accent` | Foreground-tinted alpha overlay (7% Light, 10% Dark) for `Menu`, `Select`, `Command`, ghost `Button`, and nested row hover/selection across `bg-canvas`, `bg-card`, `bg-card-nested`, and `bg-muted`. Pair with `text-accent-foreground`. |
| **Secondary fill (chip / button)** | `bg-secondary` | `--secondary` | Secondary `Button`, `ComboboxChip`, active tab pill (`#e5e5e5` Light, `#404040` Dark). Pair with `text-secondary-foreground`. |
| **Subdued track / header fill** | `bg-muted` | `--muted` | `Slider` / `Progress` / `Meter` / `Switch` tracks, table `<thead>`, skeletons. Pair with `text-muted-foreground`. |
| **Standard menu hover** | — | — | Unified into `--accent` above (do not add extra opacity modifiers like `bg-accent/50`). |
| **Primary text & icon** | `text-foreground` | `--foreground` | Headings, body copy, primary icons. |
| **Secondary text & icon** | `text-muted-foreground` | `--muted-foreground` | Captions, helper text, placeholders, metadata (`>= 4.5:1` on `background`, `card`, `muted`, and `card-nested`). |
| **Brand action** | `bg-primary` / `text-primary` | `--primary` | Primary `Button`, checked `Checkbox`/`Radio`, active links (`text-primary-foreground` on `bg-primary`). |
| **Hairline / card border** | `border-border` | `--border` | Default divider, `Card`, `Table` row, `Dialog` border. |
| **High-contrast border (>= 3:1)** | `border-border-strong` | `--border-strong` | Emphasized container/control borders requiring WCAG 1.4.11 non-text contrast. |
| **Form control border** | `border-input` | `--input` | `Input`, `Field`, `Select` trigger, `Switch`, `Radio`. |
| **Focus ring** | `ring-ring` | `--ring` | Keyboard focus indicator (`focus-visible`). |
| **Status (strong & subtle)** | `text-<status>`, `bg-<status>`, `bg-<status>-subtle` | `--<status>`, `--<status>-subtle` | `success`, `warning`, `info`, `destructive`, `favorite`. Pair `bg-<status>` with `text-foreground-inverse`; pair `bg-<status>-subtle` with `text-<status>`. |
| **Sidebar shell** | `bg-sidebar`, `hover:bg-sidebar-accent` | `--sidebar`, `--sidebar-accent`, `--sidebar-border` | Navigation rail isolated from page surfaces; `--sidebar-accent` uses alpha mix so it works on `bg-sidebar` and `bg-card`. |
| **Chart series** | `var(--chart-1..10)` | `--chart-1` .. `--chart-10` | Categorical chart series only (never use for semantic status). |

## 2. Surface layering (L0 -> L3)

SkyTrack UI combines Shadcn semantic roles with Carbon-inspired alternating depth so nested containers remain distinct without adding a heavy shadow stack:

```text
L0  bg-canvas           (page background behind cards)
└─ L1  bg-card          (primary module / Card + border-border)
   └─ L2  bg-card-nested      (nested group + text-card-nested-foreground)
      │   ├─ interactive rows: hover:bg-accent / bg-accent (alpha overlay)
      │   └─ secondary chips/buttons: bg-secondary (stays distinct above L2)
      └─ L3  bg-card          (deep group flips back to Card; place Inputs on bg-card-nested)
```

```tsx
<main className='bg-canvas p-6'>
  <Card>
    <CardContent className='flex flex-col gap-4'>
      <div className='rounded-(--radius) border border-border bg-card-nested p-4 text-card-nested-foreground'>
        <button className='rounded-(--radius) px-2.5 py-1.5 hover:bg-accent hover:text-accent-foreground'>
          Nested item
        </button>
        <div className='mt-3 rounded-(--radius) border border-border bg-card p-3'>
          <Input className='bg-card-nested' placeholder='Waypoint' />
        </div>
      </div>
    </CardContent>
  </Card>
</main>
```

## 3. Elevation, typography, and common pitfalls

- **Shadows**: SkyTrack UI relies on surface steps and `1px` borders first; use Tailwind's `shadow-xs` (`Card`), `shadow-md` (`Popover`), and `shadow-lg` (`Dialog`) when floating elevation is needed.
- **Icons inherit text tokens**: There are no separate `--icon-*` tokens; apply `text-foreground`, `text-muted-foreground`, `text-primary`, or `text-<status>` directly to icons.
- **Never place `bg-secondary` on opaque `bg-muted` in Dark mode**: both resolve to `#404040` and disappear into each other. Use `bg-card-nested` for L2 containers and `hover:bg-accent` (alpha overlay; avoid `bg-accent/50`) for interactive items.
- **Avoid raw palette classes for semantic meaning**: use `text-warning` / `bg-warning-subtle` instead of `text-amber-600` or `bg-orange-100`.
- **Dark mode**: class-based (`<html class="dark">`). In consumer apps importing `skytrack-ui/styles.css`, use semantic `<code>` / `<pre>` (or explicit `"IBM Plex Mono"`) rather than `font-mono` unless the app runs its own Tailwind scan.
- **Interactive tools**: use `/tools/token-browser` to inspect aliases and resolved values, `/tools/token-guide` for short role/component notes, and `/tools/token-picker` for guided token selection.
