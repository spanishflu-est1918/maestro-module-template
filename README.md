# Maestro Module Template

A template for building external modules for [Maestro](https://github.com/spanishflu-est1918/maestro).

## Quick Start

```bash
# Clone this template
git clone https://github.com/spanishflu-est1918/maestro-module-template my-module
cd my-module

# Install dependencies
pnpm install

# Build the module
pnpm build

# Install to Maestro
pnpm run install-module
```

## Project Structure

```
my-module/
  src/
    main.tsx          # Module entry point (extends MaestroModule)
    MyComponent.tsx   # React components
  manifest.json       # Module metadata
  build.mjs           # esbuild bundler config
  package.json
```

## Available APIs

### From `@maestro/sdk`

```typescript
import { MaestroModule } from '@maestro/sdk';

export default class MyModule extends MaestroModule {
  onload() {
    // Register status bar items
    this.addStatusBarItem({ id, component, position, order });

    // Register commands
    this.addCommand({ id, name, callback });

    // Register tabs
    this.addTab({ id, name, icon, component });
  }

  onunload() {
    // Cleanup
  }
}
```

### From `@maestro/ui`

All shadcn/ui components:
- Button, Tooltip, Dialog, Sheet, Select
- Popover, ScrollArea, DropdownMenu
- Tabs, Card, Badge, Separator
- And many more...

```typescript
import { Button, Tooltip, TooltipContent, TooltipTrigger } from '@maestro/ui';
```

### From `@maestro/stores`

Access core application state:

```typescript
import { useSpacesStore, spacesActions } from '@maestro/stores';
import { useAppStore, appActions } from '@maestro/stores';
```

### From `@maestro/utils`

```typescript
import { cn, formatRelativeTime, formatCost } from '@maestro/utils';
```

### Other Externals

- `react`, `react-dom`
- `lucide-react` - Icons
- `framer-motion` - Animations
- `valtio` - State management
- `zod` - Schema validation

## Development

1. Edit files in `src/`
2. Run `pnpm build` to bundle
3. Run `pnpm run install-module` to copy to `~/.maestro/modules/`
4. Restart Maestro to load the module

## manifest.json

```json
{
  "id": "my-module",
  "name": "My Module",
  "version": "1.0.0",
  "main": "index.js",
  "author": "Your Name",
  "description": "What your module does"
}
```

## License

MIT
