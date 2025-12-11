'use client';

import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { ArrowUp, Mic, CircleStop } from 'lucide-react';
import React, { useRef, useState, type FormEvent } from 'react';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '../ui/tooltip';
import { voiceToText } from '@/ai/flows/voice-to-text';
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';

interface ChatInputProps {
  input: string;
  onInputChange: (e: React.ChangeEvent<HTMLTextAreaElement> | {target: {value: string}}) => void;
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
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const [isRecording, setIsRecording] = useState(false);
  const { toast } = useToast();

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      e.currentTarget.form?.requestSubmit();
    }
  };
  
  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      mediaRecorderRef.current = new MediaRecorder(stream, { mimeType: 'audio/webm' });
      const chunks: Blob[] = [];

      mediaRecorderRef.current.ondataavailable = (event) => {
        chunks.push(event.data);
      };

      mediaRecorderRef.current.onstop = async () => {
        const blob = new Blob(chunks, { type: 'audio/webm' });
        const reader = new FileReader();
        reader.readAsDataURL(blob);
        reader.onloadend = async () => {
          const base64Audio = reader.result as string;
          try {
            toast({ title: 'Transcribing audio...' });
            const { text } = await voiceToText({ audioDataUri: base64Audio });
            onInputChange({ target: { value: text } });
            // Simulate form submission
             setTimeout(() => {
              inputRef.current?.form?.requestSubmit();
             }, 100);
          } catch (error: any) {
            console.error('Transcription failed:', error);
            const description = error.message.includes('OpenAI API key')
              ? 'The OpenAI API key is missing. Please add it to your .env file to enable voice input.'
              : 'Could not transcribe audio. Please try again.';
            toast({
              title: 'Transcription Failed',
              description,
              variant: 'destructive',
            });
          }
        };
      };

      mediaRecorderRef.current.start();
      setIsRecording(true);
      toast({ title: 'Recording started...', description: 'Click the stop button when you are done.' });

    } catch (err) {
      console.error('Error accessing microphone:', err);
      toast({
        title: 'Microphone access denied',
        description: 'Please allow microphone access in your browser settings.',
        variant: 'destructive',
      });
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && mediaRecorderRef.current.state === 'recording') {
      mediaRecorderRef.current.stop();
      // Get the stream and stop all tracks to turn off the mic indicator
      const stream = mediaRecorderRef.current.stream;
      stream.getTracks().forEach(track => track.stop());
      setIsRecording(false);
    }
  };

  const handleMicClick = () => {
    if (isRecording) {
      stopRecording();
    } else {
      startRecording();
    }
  };

  return (
    <form onSubmit={onSubmit} className="relative flex w-full items-center">
      <Textarea
        ref={inputRef}
        rows={1}
        maxRows={5}
        value={input}
        onChange={onInputChange}
        onKeyDown={handleKeyDown}
        placeholder="Ask me anything, or use the mic to talk..."
        className="min-h-[48px] resize-none rounded-2xl border-input bg-card shadow-sm py-3 pl-4 pr-28 text-base"
        disabled={isLoading || isRecording}
      />
      <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-1">
        <TooltipProvider delayDuration={200}>
          <Tooltip>
            <TooltipTrigger asChild>
              <Button
                type="button"
                size="icon"
                variant="ghost"
                className={cn(
                  'h-9 w-9',
                  isRecording && 'bg-destructive/20 text-destructive'
                )}
                onClick={handleMicClick}
                disabled={isLoading}
              >
                {isRecording ? <CircleStop className="h-5 w-5" /> : <Mic className="h-5 w-5" />}
                <span className="sr-only">
                  {isRecording ? 'Stop recording' : 'Start recording'}
                </span>
              </Button>
            </TooltipTrigger>
            <TooltipContent>
              <p>{isRecording ? 'Stop recording' : 'Use voice input'}</p>
            </TooltipContent>
          </Tooltip>
        </TooltipProvider>

        <Button
          type="submit"
          size="icon"
          className="h-9 w-9 rounded-full bg-primary text-primary-foreground hover:bg-primary/90"
          disabled={isLoading || !input.trim() || isRecording}
          aria-label="Send message"
        >
          <ArrowUp className="h-5 w-5" />
        </Button>
      </div>
    </form>
  );
}
