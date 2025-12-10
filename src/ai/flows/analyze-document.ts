'use server';
/**
 * @fileOverview A flow for analyzing uploaded documents (PDF, TXT).
 *
 * - analyzeDocument - Extracts text, summarizes, and explains the content.
 * - AnalyzeDocumentInput - Input schema for the flow.
 * - AnalyzeDocumentOutput - Output schema for the flow.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';
import pdf from 'pdf-parse';

const AnalyzeDocumentInputSchema = z.object({
  fileDataUri: z
    .string()
    .describe(
      "The file content as a data URI. Format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
  fileName: z.string().describe('The name of the file, including extension.'),
});
export type AnalyzeDocumentInput = z.infer<typeof AnalyzeDocumentInputSchema>;

const AnalyzeDocumentOutputSchema = z.object({
  raw_text: z.string().describe('The extracted raw text from the document.'),
  summary: z.string().describe('A summary of the document content.'),
  explanation: z.string().describe('A simplified explanation of the document.'),
});
export type AnalyzeDocumentOutput = z.infer<typeof AnalyzeDocumentOutputSchema>;

async function extractText(fileDataUri: string, fileName: string): Promise<string> {
  const extension = fileName.split('.').pop()?.toLowerCase();
  const base64Data = fileDataUri.substring(fileDataUri.indexOf(',') + 1);
  const buffer = Buffer.from(base64Data, 'base64');

  switch (extension) {
    case 'pdf':
      const data = await pdf(buffer);
      return data.text;
    case 'txt':
      return buffer.toString('utf-8');
    case 'docx':
      return "Reading .docx files is not supported. Please convert to PDF or TXT for now.";
    default:
      throw new Error(`Unsupported file type: ${extension}`);
  }
}

const analysisTool = ai.defineTool(
  {
    name: 'documentAnalysisTool',
    description:
      'Extracts text from a document, then generates a summary and a simple explanation.',
    inputSchema: AnalyzeDocumentInputSchema,
    outputSchema: AnalyzeDocumentOutputSchema,
  },
  async ({ fileDataUri, fileName }) => {
    const raw_text = await extractText(fileDataUri, fileName);

    if (fileName.endsWith('.docx')) {
        return {
            raw_text,
            summary: "This file type is not supported.",
            explanation: "Could not analyze the DOCX file because it's an unsupported format."
        }
    }

    const summarizationPrompt = ai.definePrompt({
      name: 'summarizeDocumentPrompt',
      input: { schema: z.object({ text: z.string() }) },
      output: { schema: z.object({ summary: z.string() }) },
      prompt: `Summarize the following text:\n\n{{{text}}}`,
    });

    const explanationPrompt = ai.definePrompt({
      name: 'explainDocumentPrompt',
      input: { schema: z.object({ text: z.string() }) },
      output: { schema: z.object({ explanation: z.string() }) },
      prompt: `Explain the key concepts in the following text in a simple way:\n\n{{{text}}}`,
    });

    const [{ output: summaryOutput }, { output: explanationOutput }] =
      await Promise.all([
        summarizationPrompt({ text: raw_text }),
        explanationPrompt({ text: raw_text }),
      ]);

    if (!summaryOutput || !explanationOutput) {
      throw new Error('Failed to generate analysis from the document.');
    }

    return {
      raw_text,
      summary: summaryOutput.summary,
      explanation: explanationOutput.explanation,
    };
  }
);

const analyzeDocumentFlow = ai.defineFlow(
  {
    name: 'analyzeDocumentFlow',
    inputSchema: AnalyzeDocumentInputSchema,
    outputSchema: AnalyzeDocumentOutputSchema,
  },
  async (input) => {
    return await analysisTool(input);
  }
);

export async function analyzeDocument(
  input: AnalyzeDocumentInput
): Promise<AnalyzeDocumentOutput> {
  return analyzeDocumentFlow(input);
}
