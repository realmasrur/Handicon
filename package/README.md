# Handicon

Soft, rounded icons for React. 199 icons on a 24px grid, including a set for AI products. Size, stroke and color are props, and icons you don't import stay out of your bundle.

```bash
npm install handicon
```

## Quick start

```tsx
import { Search, Bell, Sparkles } from "handicon";

export function Toolbar() {
  return (
    <div>
      <Search size={20} />
      <Bell size={20} strokeWidth={2} color="#2b45f5" />
      <Sparkles className="text-blue-600" />
    </div>
  );
}
```

Component names are PascalCase: `file-text` becomes `FileText`. Every icon is also exported with an `Icon` suffix (`SearchIcon`, `ImageIcon`) for when a short name clashes with something in your code, such as the global `Image`.

## Props

| Prop          | Default        | Description                                                                |
| ------------- | -------------- | -------------------------------------------------------------------------- |
| `size`        | `24`           | Width and height in pixels.                                                |
| `color`       | `currentColor` | Any CSS color. By default the icon takes the text color around it.         |
| `strokeWidth` | `1.75`         | Line weight on the 24px grid.                                              |
| anything else |                | Passed to the `<svg>` element (`className`, `onClick`, `style`, `ref`, ...). |

## Accessibility

Icons are decorative by default and get `aria-hidden="true"`. To make one announce itself, give it a label:

```tsx
<Bell aria-label="Notifications" />
```

For an icon-only button, label the button instead and leave the icon decorative:

```tsx
<button aria-label="Copy to clipboard"><Copy /></button>
```

## TypeScript

Types are included.

```ts
import type { HandiconProps, IconName } from "handicon";
import { iconNames } from "handicon";
```

`IconName` is a union of every icon name (`"bell" | "brain" | ...`) and `iconNames` is the same list at runtime. Avoid `import * as Icons from "handicon"` for lookups by name, because it pulls every icon into your bundle. Import the few you need and map them yourself:

```tsx
import { Bell, Brain } from "handicon";

const icons = { bell: Bell, brain: Brain };
```

## Next.js and server components

Icons have no state or effects, so they work in server components without a `"use client"` line.

## Plain SVG files

Each icon also ships as a standalone file, for plain HTML, other frameworks, or design tools:

```
node_modules/handicon/svg/heart.svg
```

The files use `currentColor`, so set `color` in CSS to recolor them when you inline them.

## Icons

<!-- icons:start -->
- **AI** (17): `brain`, `bot`, `sparkles`, `neural-network`, `ai-chip`, `wand-sparkle`, `robot`, `magic-cursor`, `model`, `workflow`, `prompt`, `token`, `agent`, `chat-ai`, `generate`, `image-ai`, `voice-ai`
- **Business** (15): `briefcase`, `building`, `receipt`, `invoice`, `calculator`, `bank`, `coins`, `project-timeline`, `kanban-board`, `task-list`, `milestone`, `meeting`, `presentation`, `contract`, `signature`
- **Commerce** (6): `cart`, `shopping-bag`, `credit-card`, `gift`, `tag`, `percent`
- **Communication** (12): `message`, `bell`, `mail`, `link`, `share`, `send`, `phone`, `reply`, `forward`, `thumbs-up`, `thumbs-down`, `link-2`
- **Files** (8): `folder`, `file-text`, `cloud-upload`, `cloud-download`, `download`, `file`, `file-plus`, `upload`
- **Data** (5): `analytics`, `pie-chart`, `trending-up`, `bar-chart`, `database`
- **Media** (11): `image`, `video`, `play`, `pause`, `volume`, `mute`, `music`, `headphones`, `film`, `camera`, `mic`
- **Account** (8): `wallet`, `settings`, `user`, `users`, `lock`, `shield-check`, `users-group`, `fingerprint`
- **Developer** (7): `code`, `zap`, `box`, `command`, `keyboard`, `server`, `api`
- **Interface** (41): `search`, `calendar`, `star`, `heart`, `map-pin`, `home`, `grid`, `toggle-on`, `toggle-off`, `menu`, `apps`, `bookmark`, `help-circle`, `info-circle`, `alert-triangle`, `warning`, `eye`, `eye-off`, `filter`, `sort`, `more-horizontal`, `more-vertical`, `calendar-days`, `clock`, `timer`, `loading`, `spinner`, `sun`, `moon`, `globe`, `sidebar`, `panel-left`, `panel-right`, `maximize`, `minimize`, `fullscreen`, `wifi`, `battery`, `calendar-check`, `info`, `alert`
- **Actions** (20): `trash`, `refresh`, `plus-circle`, `minus-circle`, `check-circle`, `x-circle`, `copy`, `clipboard`, `undo`, `redo`, `x` (also `close`), `plus`, `minus`, `edit`, `save`, `print`, `check`, `copy-2`, `trash-2`, `edit-2`
- **Arrows** (14): `arrow-left-circle`, `arrow-right-circle`, `arrow-up-circle`, `arrow-down-circle`, `chevron-down`, `chevron-up`, `chevron-left`, `chevron-right`, `external-link`, `arrow-left`, `arrow-right`, `arrow-up`, `arrow-down`, `external`
- **Design** (6): `crop`, `scan`, `brush`, `pencil`, `wand`, `layers`
- **Wellness** (15): `bed`, `bed-double`, `sleep`, `moon-zzz`, `alarm`, `alarm-snooze`, `sunrise`, `sunset`, `yoga`, `meditation`, `heart-pulse`, `activity`, `droplet`, `leaf`, `plant`
- **Rewards** (14): `sparkle`, `stars`, `crown`, `diamond`, `gem`, `badge`, `verified`, `award`, `trophy`, `target`, `flag`, `rocket`, `lightning`, `bolt`
<!-- icons:end -->

## License

Free to use in any personal or commercial project, including client work and paid products. Selling the icons, or republishing them as your own icon set or package, is not allowed. See the [LICENSE](./LICENSE) file for the full terms.

A product of mecozx.
