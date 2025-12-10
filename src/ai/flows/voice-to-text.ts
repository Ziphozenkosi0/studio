'use server';
/**
 * @fileOverview A flow for transcribing audio to text using OpenAI's Whisper model.
 *
 * - voiceToText - A function that takes an audio data URI and returns the transcribed text.
 * - VoiceToTextInput - The input type for the voiceToText function.
 * - VoiceToTextOutput - The return type for the voiceToText function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';
import OpenAI from 'openai';
import { Readable } from 'stream';

// Ensure the OPENAI_API_KEY is available in the environment
if (!process.env.OPENAI_API_KEY) {
  // In a real app, you'd want to handle this more gracefully.
  // For this example, we'll log a warning.
  console.warn(
    'OPENAI_API_KEY is not set. Voice-to-text functionality will not work.'
  );
}

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

const VoiceToTextInputSchema = z.object({
  audioDataUri: z
    .string()
    .describe(
      "Audio data as a data URI. Expected format: 'data:audio/<format>;base64,<encoded_data>'"
    ),
});
export type VoiceToTextInput = z.infer<typeof VoiceToTextInputSchema>;

const VoiceToTextOutputSchema = z.object({
  text: z.string().describe('The transcribed text from the audio.'),
});
export type VoiceToTextOutput = z.infer<typeof VoiceToTextOutputSchema>;

export async function voiceToText(
  input: VoiceToTextInput
): Promise<VoiceToTextOutput> {
  // Do not use a Genkit flow here as we are making a direct API call.
  // This avoids Genkit's instrumentation for this specific, non-generative task.
  try {
    const { audioDataUri } = input;
    
    // Extract format and base64 data from the data URI
    const match = audioDataUri.match(/^data:(audio\/\w+);base64,(.*)$/);
    if (!match) {
      throw new Error('Invalid audio data URI format');
    }
    const base64Data = match[2];
    const buffer = Buffer.from(base64Data, 'base64');
    
    // Convert buffer to a readable stream for OpenAI API
    const stream = new Readable();
    stream.push(buffer);
    stream.push(null); // Signal end of stream

    // Create a file-like object for the API
    const audioFile = {
        name: `audio.webm`, // Whisper supports various formats, webm is common from browsers
        stream: stream,
    };

    // Call the Whisper API
    const transcription = await openai.audio.transcriptions.create({
      file: await OpenAI.toFile(audioFile.stream, audioFile.name),
      model: 'whisper-1',
    });

    return { text: transcription.text };
  } catch (error) {
    console.error('Error in voiceToText transcription:', error);
    // Provide a more user-friendly error message
    throw new Error('Failed to transcribe audio. Please try again.');
  }
}
