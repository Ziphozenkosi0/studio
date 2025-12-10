import * as React from 'react';
import { cn } from '@/lib/utils';
import type { TextareaProps } from '@/lib/utils';

const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, maxRows, ...props }, ref) => {
    const internalRef = React.useRef<HTMLTextAreaElement>(null);
    const combinedRef = (ref || internalRef) as React.RefObject<HTMLTextAreaElement>;

    React.useLayoutEffect(() => {
      const textarea = combinedRef.current;
      if (textarea) {
        const style = window.getComputedStyle(textarea);
        const borderTop = parseInt(style.borderTopWidth, 10);
        const borderBottom = parseInt(style.borderBottomWidth, 10);
        const paddingTop = parseInt(style.paddingTop, 10);
        const paddingBottom = parseInt(style.paddingBottom, 10);
        const bordersAndPadding = borderTop + borderBottom + paddingTop + paddingBottom;

        textarea.style.height = 'auto'; // Reset height
        
        const lineHeight = parseInt(style.lineHeight, 10);
        const maxHeight = maxRows ? maxRows * lineHeight + bordersAndPadding : Infinity;

        const newHeight = Math.min(textarea.scrollHeight, maxHeight);
        
        textarea.style.height = `${newHeight}px`;
      }
    }, [props.value, maxRows, combinedRef]);


    return (
      <textarea
        className={cn(
          'flex min-h-[80px] w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50',
          'overflow-y-auto',
          className
        )}
        ref={combinedRef}
        {...props}
      />
    );
  }
);
Textarea.displayName = 'Textarea';

export { Textarea };
