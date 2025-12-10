'use client';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { generateFlashcards } from '@/ai/flows/generate-flashcards-from-notes';
import { Loader2 } from 'lucide-react';
import { FlashcardView } from './flashcard-view';
import { Alert, AlertDescription, AlertTitle } from '../ui/alert';
import { Lightbulb } from 'lucide-react';

type Flashcard = {
  front: string;
  back: string;
};

export function FlashcardGenerator() {
  const [notes, setNotes] = useState('');
  const [flashcards, setFlashcards] = useState<Flashcard[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleGenerate = async () => {
    if (!notes.trim()) {
      toast({
        title: 'Notes are empty',
        description: 'Please paste some notes to generate flashcards.',
        variant: 'destructive',
      });
      return;
    }
    setIsLoading(true);
    setFlashcards([]);
    try {
      const result = await generateFlashcards({ notes });
      if (result.flashcards && result.flashcards.length > 0) {
        setFlashcards(result.flashcards);
      } else {
        toast({
          title: 'No Flashcards Generated',
          description: "The AI couldn't create flashcards from the provided notes. Try being more specific.",
        });
      }
    } catch (error) {
      console.error('Flashcard generation failed:', error);
      toast({
        title: 'Generation Failed',
        description: 'Could not generate flashcards. Please try again later.',
        variant: 'destructive',
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col gap-6">
      <Card>
        <CardContent className="p-6">
          <div className="grid gap-4">
            <Textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Paste your study notes here. The AI will identify key concepts and create questions and answers for your flashcards."
              className="min-h-[150px] text-base"
              rows={8}
            />
            <Button onClick={handleGenerate} disabled={isLoading} className="w-full sm:w-auto">
              {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              {isLoading ? 'Generating...' : 'Generate Flashcards'}
            </Button>
          </div>
        </CardContent>
      </Card>

      {isLoading && (
         <Card className="flex items-center justify-center p-10">
          <div className='text-center space-y-2'>
            <Loader2 className="mx-auto h-8 w-8 animate-spin text-primary" />
            <p className="text-muted-foreground">Generating your flashcards...</p>
          </div>
        </Card>
      )}

      {flashcards.length > 0 && !isLoading && (
        <>
          <Alert>
            <Lightbulb className="h-4 w-4" />
            <AlertTitle>Success!</AlertTitle>
            <AlertDescription>
              Here are your generated flashcards. Click on a card to flip it.
            </AlertDescription>
          </Alert>
          <FlashcardView flashcards={flashcards} />
        </>
      )}
    </div>
  );
}
