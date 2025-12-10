'use client';

import * as React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import { cn } from '@/lib/utils';
import { Badge } from '../ui/badge';

type Flashcard = {
  front: string;
  back: string;
};

interface FlashcardViewProps {
  flashcards: Flashcard[];
}

function Flashcard({ front, back }: Flashcard) {
  const [isFlipped, setIsFlipped] = React.useState(false);

  return (
    <div
      className="group h-full w-full [perspective:1000px]"
      onClick={() => setIsFlipped(!isFlipped)}
    >
      <div
        className={cn(
          'relative h-full w-full transition-transform duration-500 [transform-style:preserve-3d]',
          isFlipped && '[transform:rotateY(180deg)]'
        )}
      >
        {/* Front */}
        <div className="absolute h-full w-full [backface-visibility:hidden]">
          <Card className="flex h-full flex-col items-center justify-center p-6 text-center shadow-lg">
             <Badge variant="outline" className="absolute top-4 left-4">Question</Badge>
            <p className="text-xl md:text-2xl font-semibold">{front}</p>
          </Card>
        </div>
        {/* Back */}
        <div className="absolute h-full w-full [backface-visibility:hidden] [transform:rotateY(180deg)]">
          <Card className="flex h-full flex-col items-center justify-center bg-secondary p-6 text-center shadow-lg">
            <Badge variant="secondary" className="absolute top-4 left-4">Answer</Badge>
            <p className="text-lg md:text-xl">{back}</p>
          </Card>
        </div>
      </div>
    </div>
  );
}

export function FlashcardView({ flashcards }: FlashcardViewProps) {
  return (
    <Carousel
      opts={{
        align: 'start',
      }}
      className="w-full"
    >
      <CarouselContent className="-ml-4">
        {flashcards.map((card, index) => (
          <CarouselItem key={index} className="pl-4 md:basis-1/2 lg:basis-1/3">
            <div className="p-1">
              <div className="aspect-[3/2] cursor-pointer">
                <Flashcard front={card.front} back={card.back} />
              </div>
            </div>
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious />
      <CarouselNext />
    </Carousel>
  );
}
