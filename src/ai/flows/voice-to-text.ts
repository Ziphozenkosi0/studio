'use server';
/**
 * @fileOverview A flow for transcribing audio to text using OpenAI's Whisper model.
 *
 * - voiceToText - A function that takes an audio data URI and returns the transcribed text.
 * - VoiceToTextInput - The input type for the voiceToText function.
 * - VoiceToTextOutput - The return type for the voiceToText function.
 */

import { z } from 'genkit';
import OpenAI from 'openai';

// This function will only be called if the API key is available.
// The check is performed before calling the transcription logic.
let openai: OpenAI;
if (process.env.OPENAI_API_KEY) {
  openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
  });
}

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
  if (!process.env.OPENAI_API_KEY || process.env.OPENAI_API_KEY === 'your-openai-api-key') {
    // We are throwing a specific error message that the client can check for.
    throw new Error('The OpenAI API key is not configured. Please set the OPENAI_API_KEY environment variable.');
  }

  // Do not use a Genkit flow here as we are making a direct API call.
  // This avoids Genkit's instrumentation for this specific, non-generative task.
  try {
    const { audioDataUri } = input;

    // Extract format and base64 data from the data URI
    const match = audioDataUri.match(/^data:(audio\/\w+);base64,(.*)$/);
    if (!match) {
      throw new Error('Invalid audio data URI format');
    }
    const mimeType = match[1];
    const base64Data = match[2];
    const buffer = Buffer.from(base64Data, 'base64');
    
    // Convert buffer to a File-like object for the OpenAI API
    const audioFile = new File([buffer], 'audio.webm', { type: mimeType });

    // Call the Whisper API
    const transcription = await openai.audio.transcriptions.create({
      file: audioFile,
      model: 'whisper-1',
    });

    return { text: transcription.text };
  } catch (error) {
    console.error('Error in voiceToText transcription:', error);
    // Provide a more user-friendly error message
    throw new Error('Failed to transcribe audio. Please try again.');
  }
}
