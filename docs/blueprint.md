# **App Name**: AI StudyBuddy

## Core Features:

- Chatbot Core with Gemini Integration: Utilize Google Gemini API to generate high-quality explanations, integrating a tool to use the output to merge with the summarization output to give the final answer.
- Hugging Face Summarization: Integrate Hugging Face Inference API to condense long content for summaries within the chatbot.
- Voice Input via OpenAI Whisper: Implement voice-to-text functionality using the OpenAI Whisper API, allowing users to input queries via speech.
- Conversation History: Store user conversation history in Firestore to provide context for personalized responses using RAG.
- Study Mode: Offer a study mode that provides concise summaries of topics.
- Explain Like I'm 5 Mode: Simplify explanations to a level understandable by a 5-year-old, enhancing accessibility.
- Flashcard Generation: Convert study notes into flashcards for efficient learning.

## Style Guidelines:

- Primary color: Deep blue (#3F51B5) to evoke trust and intelligence.
- Background color: Light blue-gray (#ECEFF1) to provide a neutral, calming backdrop.
- Accent color: Bright green (#4CAF50) for calls to action and important highlights.
- Body and headline font: 'Inter' sans-serif for a clean and modern feel.
- Code font: 'Source Code Pro' for displaying code snippets.
- Use simple, consistent icons from a library like Material Design Icons.
- Responsive design with clear, message bubbles in the chat window and intuitive input fields.
- Subtle loading animations and transitions to enhance user experience during API calls.