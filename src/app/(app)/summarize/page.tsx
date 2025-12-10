'use client';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { summarizeStudyMaterial } from '@/ai/flows/summarize-study-material';
import { useToast } from '@/hooks/use-toast';
import { Loader2 } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';

export default function SummarizePage() {
  const [notes, setNotes] = useState('');
  const [summary, setSummary] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleSummarize = async () => {
    if (!notes.trim()) {
      toast({
        title: 'Input required',
        description: 'Please enter some text to summarize.',
        variant: 'destructive',
      });
      return;
    }
    setIsLoading(true);
    setSummary('');
    try {
      const result = await summarizeStudyMaterial({ studyMaterial: notes });
      setSummary(result.summary);
    } catch (error) {
      console.error('Summarization failed:', error);
      toast({
        title: 'Summarization Failed',
        description: 'Could not generate summary. Please try again later.',
        variant: 'destructive',
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex-1 flex flex-col p-4 md:p-6 lg:p-8 gap-8">
      <header>
        <h1 className="text-3xl font-bold tracking-tight">Summarizer</h1>
        <p className="text-muted-foreground mt-1">
          Paste any text below to get a concise summary of the key concepts.
        </p>
      </header>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 flex-1">
        <Card className="flex flex-col">
          <CardHeader>
            <CardTitle>Your Text</CardTitle>
            <CardDescription>
              Enter the study material you want to summarize.
            </CardDescription>
          </CardHeader>
          <CardContent className="flex-1 flex flex-col gap-4">
            <Textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Paste your long text, article, or study notes here..."
              className="flex-1 text-base resize-none"
              rows={15}
            />
            <Button onClick={handleSummarize} disabled={isLoading}>
              {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              {isLoading ? 'Summarizing...' : 'Summarize Text'}
            </Button>
          </CardContent>
        </Card>
        <Card className="flex flex-col">
          <CardHeader>
            <CardTitle>AI-Generated Summary</CardTitle>
            <CardDescription>
              Here are the key points from your text.
            </CardDescription>
          </CardHeader>
          <CardContent className="flex-1">
            {isLoading ? (
              <div className="space-y-3">
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-4/5" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-3/4" />
              </div>
            ) : summary ? (
              <div className="prose prose-sm dark:prose-invert max-w-none whitespace-pre-wrap text-base">
                {summary}
              </div>
            ) : (
              <div className="text-muted-foreground flex h-full items-center justify-center">
                Your summary will appear here.
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
