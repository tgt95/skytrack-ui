# Combined / Hybrid Shell

> Hybrid top-and-left shell separating macro strategic suite switcher from module-level tactical navigation.

- Last checked against package version: `0.1.5`
- Showcase demo id: `combined-shell`
- Closest demo: [`src/demos/combined-shell.demo.tsx`](../../../../src/demos/combined-shell.demo.tsx)
- Pattern source: [`docs/enterprise_ui_shell_patterns.md`](../../../../docs/enterprise_ui_shell_patterns.md)

```tsx
import { CombinedShellMock } from '@/demos/combined-shell.demo'

export function App() {
  return <CombinedShellMock />
}
```

## Overview

The top bar functions as the strategic application switcher, while the left sidebar handles contextual task navigation within the active module.

## Usage

- Enterprise cloud suites (AWS, Azure, NetSuite) and multi-product platforms.
- Clear spatial separation between strategic routing (Top) and operational tasks (Left).

**Live demo variant:** `Default`
