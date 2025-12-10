'use client';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';
import { Loader2, Upload } from 'lucide-react';
import { analyzeDocument } from '@/ai/flows/analyze-document';
import { Skeleton } from '@/components/ui/skeleton';

export default function UploadPage() {
  const [file, setFile] = useState<File | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [analysis, setAnalysis] = useState<{
    raw_text: string;
    summary: string;
    explanation: string;
  } | null>(null);
  const { toast } = useToast();

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      setFile(selectedFile);
    }
  };

  const handleUpload = async () => {
    if (!file) {
      toast({
        title: 'No file selected',
        description: 'Please choose a PDF, DOCX, or TXT file to upload.',
        variant: 'destructive',
      });
      return;
    }

    setIsLoading(true);
    setAnalysis(null);

    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = async () => {
      const base64File = reader.result as string;
      try {
        const result = await analyzeDocument({
          fileDataUri: base64File,
          fileName: file.name,
        });
        setAnalysis(result);
      } catch (error) {
        console.error('File analysis failed:', error);
        toast({
          title: 'Analysis Failed',
          description: 'Could not analyze the document. Please try again.',
          variant: 'destructive',
        });
      } finally {
        setIsLoading(false);
      }
    };
    reader.onerror = (error) => {
      console.error('File reading error:', error);
      toast({
        title: 'File Read Error',
        description: 'Could not read the selected file.',
        variant: 'destructive',
      });
      setIsLoading(false);
    };
  };

  return (
    <div className="flex-1 flex flex-col p-4 md:p-6 lg:p-8 gap-8">
      <header>
        <h1 className="text-3xl font-bold tracking-tight">Document Analysis</h1>
        <p className="text-muted-foreground mt-1">
          Upload a document to get a summary and explanation.
        </p>
      </header>
      <div className="grid grid-cols-1 gap-8">
        <Card>
          <CardHeader>
            <CardTitle>Upload Document</CardTitle>
            <CardDescription>
              Select a PDF, DOCX, or TXT file from your device.
            </CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col gap-4">
            <div className="flex flex-col sm:flex-row gap-4">
              <Input
                type="file"
                accept=".pdf,.docx,.txt"
                onChange={handleFileChange}
                className="flex-1"
                disabled={isLoading}
              />
              <Button onClick={handleUpload} disabled={isLoading || !file}>
                {isLoading ? (
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                ) : (
                  <Upload className="mr-2 h-4 w-4" />
                )}
                {isLoading ? 'Analyzing...' : 'Analyze Document'}
              </Button>
            </div>
            {file && <p className="text-sm text-muted-foreground">Selected file: {file.name}</p>}
          </CardContent>
        </Card>

        {isLoading ? (
          <Card>
            <CardHeader>
              <Skeleton className="h-6 w-1/2" />
              <Skeleton className="h-4 w-3/4" />
            </CardHeader>
            <CardContent className="space-y-4">
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-5/6" />
            </CardContent>
          </Card>
        ) : analysis && (
          <div className="grid gap-8">
            <Card>
              <CardHeader>
                <CardTitle>Summary</CardTitle>
                <CardDescription>A concise overview of the document.</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="prose dark:prose-invert max-w-none">{analysis.summary}</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>Explanation</CardTitle>
                <CardDescription>A simplified explanation of the key concepts.</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="prose dark:prose-invert max-w-none">{analysis.explanation}</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>Extracted Text</CardTitle>
                <CardDescription>The raw text extracted from the document.</CardDescription>
              </CardHeader>
              <CardContent className="max-h-60 overflow-y-auto bg-muted/50 p-4 rounded-md">
                <p className="whitespace-pre-wrap text-sm">{analysis.raw_text}</p>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
}
