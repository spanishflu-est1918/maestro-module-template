/**
 * Test External Module
 *
 * A minimal module to validate external module loading works correctly.
 * Uses only externals that are defined in externals.ts:
 * - react
 * - lucide-react
 * - @maestro/sdk
 * - @maestro/ui (Tooltip)
 */

import { MaestroModule } from '@maestro/sdk';
import { TestStatusBarItem } from './TestStatusBarItem';

export default class TestExternalModule extends MaestroModule {
  onload() {
    console.log('[TestExternalModule] Loading...');

    // Register a simple status bar item
    this.addStatusBarItem({
      id: 'test-external-status',
      component: TestStatusBarItem,
      position: 'right',
      order: 999, // Show at the end
    });

    // Register a command
    this.addCommand({
      id: 'test-hello',
      name: 'Test: Say Hello',
      callback: () => {
        console.log('[TestExternalModule] Hello from external module!');
        alert('Hello from Test External Module!');
      },
    });

    console.log('[TestExternalModule] Loaded successfully!');
  }

  onunload() {
    console.log('[TestExternalModule] Unloaded');
  }
}
