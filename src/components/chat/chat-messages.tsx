import { cn } from '@/lib/utils';
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';
import type { Message } from './chat-interface';
import { Bot, User } from 'lucide-react';
import { Skeleton } from '../ui/skeleton';

interface ChatMessagesProps {
  messages: Message[];
  isLoading: boolean;
}

const LoadingBubble = () => (
  <div className="flex items-start gap-4">
    <Avatar className="h-9 w-9 border-2 border-primary/20">
      <AvatarFallback>
        <Bot className="h-5 w-5 text-primary" />
      </AvatarFallback>
    </Avatar>
    <div className="flex-1 space-y-2 rounded-xl bg-card p-4 shadow-sm">
      <Skeleton className="h-4 w-1/4" />
      <div className="space-y-2">
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-5/6" />
      </div>
    </div>
  </div>
);

export function ChatMessages({ messages, isLoading }: ChatMessagesProps) {
  return (
    <div className="space-y-6 overflow-y-auto pb-4 h-full">
      {messages.map((message) => (
        <div
          key={message.id}
          className={cn(
            'flex items-start gap-4',
            message.role === 'user' && 'flex-row-reverse'
          )}
        >
          <Avatar
            className={cn(
              'h-9 w-9',
              message.role === 'user'
                ? 'border-2 border-accent/20'
                : 'border-2 border-primary/20'
            )}
          >
            <AvatarFallback>
              {message.role === 'user' ? (
                <User className="h-5 w-5 text-accent" />
              ) : (
                <Bot className="h-5 w-5 text-primary" />
              )}
            </AvatarFallback>
          </Avatar>
          <div
            className={cn(
              'flex-1 space-y-2 rounded-xl p-4 shadow-sm',
              message.role === 'user'
                ? 'bg-accent/10'
                : 'bg-card'
            )}
          >
            <p className="font-semibold">
              {message.role === 'user' ? 'You' : 'AI StudyBuddy'}
            </p>
            <p className="prose prose-sm dark:prose-invert max-w-none whitespace-pre-wrap">
              {message.content}
            </p>
          </div>
        </div>
      ))}
      {isLoading && messages[messages.length-1]?.role !== 'assistant' && <LoadingBubble />}
    </div>
  );
}
