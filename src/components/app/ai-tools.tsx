import { BookText, MessageSquare } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { SidebarHeader, SidebarContent, SidebarGroup } from "@/components/ui/sidebar";
import { Skeleton } from "@/components/ui/skeleton";

interface AiToolsProps {
  onSummarize: () => void;
  summary: string;
  isSummarizing: boolean;
  onAnswer: () => void;
  question: string;
  setQuestion: (q: string) => void;
  answer: string;
  isAnswering: boolean;
}

export default function AiTools({
  onSummarize,
  summary,
  isSummarizing,
  onAnswer,
  question,
  setQuestion,
  answer,
  isAnswering,
}: AiToolsProps) {
  return (
    <>
      <SidebarHeader>
        <h1 className="text-2xl font-headline font-bold text-primary">Vettam AI</h1>
        <p className="text-sm text-muted-foreground">AI Document Assistant</p>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <Accordion type="single" collapsible defaultValue="summarize" className="w-full">
            <AccordionItem value="summarize">
              <AccordionTrigger className="text-base font-semibold">
                <div className="flex items-center gap-2">
                  <BookText className="h-5 w-5" />
                  Summarize
                </div>
              </AccordionTrigger>
              <AccordionContent className="space-y-4 pt-2">
                <p className="text-sm text-muted-foreground">
                  Generate a concise summary of the document.
                </p>
                <Button onClick={onSummarize} disabled={isSummarizing} className="w-full">
                  {isSummarizing ? 'Generating...' : 'Generate Summary'}
                </Button>
                {(isSummarizing || summary) && (
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg font-headline">Summary</CardTitle>
                    </CardHeader>
                    <CardContent>
                      {isSummarizing ? (
                        <div className="space-y-2">
                          <Skeleton className="h-4 w-full" />
                          <Skeleton className="h-4 w-full" />
                          <Skeleton className="h-4 w-4/5" />
                        </div>
                      ) : (
                        <p className="text-sm whitespace-pre-wrap">{summary}</p>
                      )}
                    </CardContent>
                  </Card>
                )}
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="qa">
              <AccordionTrigger className="text-base font-semibold">
                <div className="flex items-center gap-2">
                  <MessageSquare className="h-5 w-5" />
                  Question & Answer
                </div>
              </AccordionTrigger>
              <AccordionContent className="space-y-4 pt-2">
                <p className="text-sm text-muted-foreground">
                  Ask a specific question about the document's content.
                </p>
                <div className="space-y-2">
                  <Label htmlFor="question">Your Question</Label>
                  <Input
                    id="question"
                    placeholder="e.g., What are the main features?"
                    value={question}
                    onChange={(e) => setQuestion(e.target.value)}
                    disabled={isAnswering}
                  />
                </div>
                <Button onClick={onAnswer} disabled={isAnswering} className="w-full">
                  {isAnswering ? 'Asking...' : 'Ask Question'}
                </Button>
                {(isAnswering || answer) && (
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg font-headline">Answer</CardTitle>
                    </CardHeader>
                    <CardContent>
                      {isAnswering ? (
                        <div className="space-y-2">
                          <Skeleton className="h-4 w-full" />
                          <Skeleton className="h-4 w-full" />
                          <Skeleton className="h-4 w-3/4" />
                        </div>
                      ) : (
                        <p className="text-sm whitespace-pre-wrap">{answer}</p>
                      )}
                    </CardContent>
                  </Card>
                )}
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </SidebarGroup>
      </SidebarContent>
    </>
  );
}
