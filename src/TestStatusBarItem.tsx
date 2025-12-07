/**
 * Test Status Bar Item
 *
 * Simple status bar item to verify external module UI works.
 */

import { useState } from 'react';
import { Beaker, CheckCircle } from 'lucide-react';
import { Tooltip, TooltipContent, TooltipTrigger } from '@maestro/ui';

export function TestStatusBarItem() {
  const [clicked, setClicked] = useState(false);

  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <button
          onClick={() => setClicked(!clicked)}
          className="flex items-center gap-1 px-2 text-[10px] font-mono text-muted-foreground hover:text-foreground transition-colors"
        >
          {clicked ? (
            <CheckCircle className="w-3 h-3 text-green-500" />
          ) : (
            <Beaker className="w-3 h-3" />
          )}
          <span>External</span>
        </button>
      </TooltipTrigger>
      <TooltipContent side="top">
        <p className="text-xs">
          {clicked ? 'External module working!' : 'Click to test external module'}
        </p>
      </TooltipContent>
    </Tooltip>
  );
}
