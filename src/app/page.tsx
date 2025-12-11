
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Book, MessageSquare, Newspaper, Upload } from 'lucide-react';
import Link from 'next/link';

const features = [
  {
    icon: <MessageSquare className="h-8 w-8 text-primary" />,
    title: 'AI Tutor',
    description: 'Engage in a conversation with your AI tutor to deepen your understanding of any topic.',
    href: '/chat',
    cta: 'Start Chatting',
  },
  {
    icon: <Newspaper className="h-8 w-8 text-primary" />,
    title: 'Summarizer',
    description: 'Paste any text to get a concise summary of the key concepts and main ideas.',
    href: '/summarize',
    cta: 'Summarize Text',
  },
  {
    icon: <Book className="h-8 w-8 text-primary" />,
    title: 'Flashcards',
    description: 'Automatically generate flashcards from your study notes to help you memorize key information.',
    href: '/flashcards',
    cta: 'Create Flashcards',
  },
  {
    icon: <Upload className="h-8 w-8 text-primary" />,
    title: 'Document Analysis',
    description: 'Upload a PDF or TXT file to get a detailed summary and explanation of its content.',
    href: '/upload',
    cta: 'Analyze Document',
  },
];

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <main className="flex-1">
        <section className="w-full py-20 md:py-32 lg:py-40 bg-card">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center text-center space-y-4">
              <div className="space-y-2">
                <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl xl:text-6xl/none">
                  Unlock Your Learning Potential with AI StudyBuddy
                </h1>
                <p className="max-w-[600px] mx-auto text-muted-foreground md:text-xl">
                  Your personal AI-powered assistant to help you study smarter, not harder. Summarize, create flashcards, and chat with an AI tutor.
                </p>
              </div>
            </div>
          </div>
        </section>
        <section id="features" className="w-full py-12 md:py-24 lg:py-32">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-2">
                <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">Features</h2>
                <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                  A suite of powerful tools designed to enhance your study sessions and boost your academic performance.
                </p>
              </div>
            </div>
            <div className="mx-auto grid max-w-5xl items-start gap-8 sm:grid-cols-2 md:gap-12 lg:max-w-none lg:grid-cols-2 xl:grid-cols-4 mt-12">
              {features.map((feature) => (
                <Card key={feature.title} className="flex flex-col h-full">
                  <CardHeader>
                    {feature.icon}
                    <CardTitle>{feature.title}</CardTitle>
                    <CardDescription>{feature.description}</CardDescription>
                  </CardHeader>
                  <CardContent className="mt-auto">
                    <Button asChild className="w-full">
                      <Link href={feature.href}>{feature.cta}</Link>
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
        <section className="w-full py-12 md:py-24 lg:py-32 text-center">
            <div className="container flex flex-col items-center gap-4 px-4 md:px-6">
                <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">Ready to Get Started?</h2>
                <p className="max-w-[600px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                    Jump right into a conversation with your AI tutor and see how it can help you learn.
                </p>
                <Button asChild size="lg">
                    <Link href="/chat">Get Started</Link>
                </Button>
            </div>
        </section>
      </main>
      <footer className="flex items-center justify-center py-6 w-full shrink-0 border-t">
        <p className="text-xs text-muted-foreground">&copy; 2024 AI StudyBuddy. All rights reserved.</p>
      </footer>
    </div>
  );
}
