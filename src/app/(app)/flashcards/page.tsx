import { FlashcardGenerator } from '@/components/flashcards/flashcard-generator';

export default function FlashcardsPage() {
  return (
    <div className="flex-1 flex flex-col p-4 md:p-6 lg:p-8 gap-6">
      <header>
        <h1 className="text-3xl font-bold tracking-tight">Flashcard Generator</h1>
        <p className="text-muted-foreground mt-1">
          Paste your study notes below and let our AI create flashcards for you.
        </p>
      </header>
      <FlashcardGenerator />
    </div>
  );
}
