'use client';

import { AlertTriangle } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { CodeBlock } from './code-block';

const envFileContent = `
NEXT_PUBLIC_FIREBASE_API_KEY="your-api-key"
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN="your-project-id.firebaseapp.com"
NEXT_PUBLIC_FIREBASE_PROJECT_ID="your-project-id"
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET="your-project-id.appspot.com"
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID="your-sender-id"
NEXT_PUBLIC_FIREBASE_APP_ID="your-app-id"
`.trim();

export function FirebaseConfigBlocker({
  isConfigValid,
  children,
}: {
  isConfigValid: boolean;
  children: React.ReactNode;
}) {
  if (isConfigValid) {
    return <>{children}</>;
  }

  return (
    <div className="bg-background text-foreground min-h-screen flex items-center justify-center p-4">
      <Card className="w-full max-w-2xl">
        <CardHeader className="flex flex-row items-center gap-4">
          <AlertTriangle className="h-8 w-8 text-destructive" />
          <CardTitle className="text-2xl text-destructive">
            Action Required: Configure Firebase
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6 text-base">
          <p>
            Your application cannot connect to Firebase because the necessary
            credentials are missing from your environment file.
          </p>
          <div>
            <h3 className="font-semibold text-lg mb-2">How to Fix This:</h3>
            <ol className="list-decimal list-inside space-y-4">
              <li>
                Open the file named <code className="bg-muted p-1 rounded-md text-sm">.env</code> in the root of this project.
              </li>
              <li>
                Copy the content below and paste it into the <code className="bg-muted p-1 rounded-md text-sm">.env</code> file.
              </li>
              <li>
                Go to your{' '}
                <a
                  href="https://console.firebase.google.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary underline hover:text-primary/80"
                >
                  Firebase Console
                </a>
                , select your project, go to{' '}
                <strong>Project Settings</strong> (click the gear icon), and find your Web App's configuration details.
              </li>
              <li>
                Replace all the placeholder values (like <code className="bg-muted p-1 rounded-md text-sm">"your-api-key"</code>) with the actual values from your Firebase project.
              </li>
              <li>
                After updating the file, <strong>restart the development server</strong> for the changes to take effect.
              </li>
            </ol>
          </div>
          <div>
            <h3 className="font-semibold text-lg mb-2">
              Copy this into your <code className="bg-muted p-1 rounded-md text-sm">.env</code> file:
            </h3>
            <CodeBlock content={envFileContent} />
          </div>
        </CardContent>
      </Card>
    </div>
  );
}