'use client';

import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { ArrowUp, Mic } from 'lucide-react';
import React, { useRef, type FormEvent } from 'react';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '../ui/tooltip';

interface ChatInputProps {
  input: string;
  onInputChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => void;
  onSubmit: (e: FormEvent<HTMLFormElement>) => void;
  isLoading: boolean;
}

export function ChatInput({
  input,
  onInputChange,
  onSubmit,
  isLoading,
}: ChatInputProps) {
  const inputRef = useRef<HTMLTextAreaElement>(null);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      // we can't just submit the form because the textarea might have multiple lines
      // and we want to preserve that. Instead, we'll click the submit button.
      e.currentTarget.form?.requestSubmit();
    }
  };

  return (
    <form
      onSubmit={onSubmit}
      className="relative flex w-full items-center"
    >
      <Textarea
        ref={inputRef}
        rows={1}
        maxRows={5}
        value={input}
        onChange={onInputChange}
        onKeyDown={handleKeyDown}
        placeholder="Ask me anything about your course..."
        className="min-h-[48px] resize-none rounded-2xl border-input bg-card shadow-sm py-3 pl-4 pr-20 text-base"
        disabled={isLoading}
      />
      <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-2">
        <TooltipProvider delayDuration={200}>
          <Tooltip>
            <TooltipTrigger asChild>
              <Button type="button" size="icon" variant="ghost" className="h-9 w-9" disabled>
                <Mic className="h-5 w-5" />
                <span className="sr-only">Voice input</span>
              </Button>
            </TooltipTrigger>
            <TooltipContent>
              <p>Voice input is coming soon!</p>
            </TooltipContent>
          </Tooltip>
        </TooltipProvider>

        <Button
          type="submit"
          size="icon"
          className="h-9 w-9 rounded-full bg-primary text-primary-foreground hover:bg-primary/90"
          disabled={isLoading || !input.trim()}
          aria-label="Send message"
        >
          <ArrowUp className="h-5 w-5" />
        </Button>
      </div>
    </form>
  );
}
