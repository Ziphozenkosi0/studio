'use client';

import { useState, type FormEvent } from 'react';
import { useToast } from '@/hooks/use-toast';
import { explainLikeIm5 } from '@/ai/flows/explain-like-im-5';
import { summarizeStudyMaterial } from '@/ai/flows/summarize-study-material';
import { v4 as uuidv4 } from 'uuid';
import { ChatMessages } from './chat-messages';
import { ChatInput } from './chat-input';
import { ModeSelector } from './mode-selector';
import { Card } from '../ui/card';

export type Message = {
  id: string;
  role: 'user' | 'assistant' | 'system';
  content: string;
};

export type ChatMode = 'tutor' | 'eli5';

const welcomeMessage: Message = {
  id: 'system-welcome',
  role: 'system',
  content: "Welcome to your AI StudyBuddy! How can I help you learn today? You can switch my personality using the dropdown above.",
};

export function ChatInterface() {
  const [messages, setMessages] = useState<Message[]>([welcomeMessage]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [mode, setMode] = useState<ChatMode>('tutor');
  const { toast } = useToast();

  const handleInputChange = (e: React.ChangeEvent<HTMLTextAreaElement> | {target: {value: string}}) => {
    setInput(e.target.value);
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMessage: Message = { id: uuidv4(), role: 'user', content: input };
    const loadingMessage: Message = {
      id: uuidv4(),
      role: 'assistant',
      content: 'Thinking...',
    };

    setMessages((prev) => [...prev, userMessage, loadingMessage]);
    setIsLoading(true);
    setInput('');

    try {
      let response: { summary: string } | { explanation: string };
      if (mode === 'eli5') {
        response = await explainLikeIm5({ topic: input });
      } else {
        response = await summarizeStudyMaterial({ studyMaterial: input });
      }
      
      const content = 'summary' in response ? response.summary : response.explanation;

      setMessages((prev) =>
        prev.map((msg) =>
          msg.id === loadingMessage.id ? { ...msg, content } : msg
        )
      );
    } catch (error) {
      console.error('API call failed:', error);
      toast({
        title: 'An error occurred',
        description:
          'The AI is taking a break. Please try again in a moment.',
        variant: 'destructive',
      });
      setMessages((prev) => prev.filter((msg) => msg.id !== loadingMessage.id));
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-full p-4 md:p-6 lg:p-8">
      <div className="flex-1 flex flex-col gap-6 items-center">
        <ModeSelector mode={mode} onModeChange={setMode} />
        <div className="w-full max-w-4xl flex-1">
          <ChatMessages messages={messages} isLoading={isLoading} />
        </div>
        <Card className="w-full max-w-2xl p-2 md:p-3 rounded-2xl">
          <ChatInput
            input={input}
            onInputChange={handleInputChange}
            onSubmit={handleSubmit}
            isLoading={isLoading}
          />
        </Card>
      </div>
    </div>
  );
}
