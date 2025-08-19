'use client';

import { useState, useRef } from 'react';
import { SidebarProvider, Sidebar, SidebarInset } from '@/components/ui/sidebar';
import AiTools from '@/components/app/ai-tools';
import DocumentEditor from '@/components/app/document-editor';
import { summarizeDocument } from '@/ai/flows/summarize-document';
import { answerQuestions } from '@/ai/flows/answer-questions';
import { useToast } from "@/hooks/use-toast";

const initialDocumentContent = `Welcome to Vettam AI Assistant!

This is a sample document. You can edit this text, paste your own, or upload a .txt file using the "Upload" button.

Once you have your document ready, you can use the AI tools in the sidebar to interact with it.

Features:
- Summarize: Get a concise summary of the entire document.
- Question & Answer: Ask specific questions about the document content.

Getting Started:
1. Replace this text with your document content.
2. Open the "Summarize" tool in the sidebar and click "Generate Summary".
3. Open the "Question & Answer" tool, type a question, and click "Ask".

Enjoy exploring the power of AI!
`;

export function MainLayout() {
  const [docContent, setDocContent] = useState<string>(initialDocumentContent);
  const [summary, setSummary] = useState<string>('');
  const [question, setQuestion] = useState<string>('');
  const [answer, setAnswer] = useState<string>('');
  const [isSummarizing, setIsSummarizing] = useState<boolean>(false);
  const [isAnswering, setIsAnswering] = useState<boolean>(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();

  const handleSummarize = async () => {
    if (!docContent.trim()) {
      toast({ title: "Error", description: "Document content is empty.", variant: "destructive" });
      return;
    }
    setIsSummarizing(true);
    setSummary('');
    try {
      const result = await summarizeDocument({ documentContent: docContent });
      setSummary(result.summary);
    } catch (error) {
      console.error("Error summarizing document:", error);
      toast({ title: "Error", description: "Failed to generate summary.", variant: "destructive" });
    } finally {
      setIsSummarizing(false);
    }
  };

  const handleAnswerQuestion = async () => {
    if (!docContent.trim()) {
        toast({ title: "Error", description: "Document content is empty.", variant: "destructive" });
        return;
    }
    if (!question.trim()) {
        toast({ title: "Error", description: "Question cannot be empty.", variant: "destructive" });
        return;
    }
    setIsAnswering(true);
    setAnswer('');
    try {
      const result = await answerQuestions({ documentContent: docContent, question });
      setAnswer(result.answer);
    } catch (error) {
      console.error("Error answering question:", error);
      toast({ title: "Error", description: "Failed to get an answer.", variant: "destructive" });
    } finally {
      setIsAnswering(false);
    }
  };
  
  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const text = e.target?.result;
        setDocContent(text as string);
        toast({ title: "Success", description: "File loaded successfully." });
      };
      reader.onerror = () => {
        toast({ title: "Error", description: "Failed to read the file.", variant: "destructive" });
      };
      reader.readAsText(file);
    }
    
    if(fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };
  
  const handleUploadClick = () => {
    fileInputRef.current?.click();
  };

  return (
    <SidebarProvider>
      <Sidebar>
        <AiTools
          onSummarize={handleSummarize}
          summary={summary}
          isSummarizing={isSummarizing}
          onAnswer={handleAnswerQuestion}
          question={question}
          setQuestion={setQuestion}
          answer={answer}
          isAnswering={isAnswering}
        />
      </Sidebar>
      <SidebarInset>
        <DocumentEditor
          content={docContent}
          setContent={setDocContent}
          onUploadClick={handleUploadClick}
        />
        <input
          type="file"
          ref={fileInputRef}
          onChange={handleFileChange}
          accept=".txt"
          className="hidden"
        />
      </SidebarInset>
    </SidebarProvider>
  );
}
