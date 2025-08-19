import { FileText, Upload } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";

interface DocumentEditorProps {
  content: string;
  setContent: (content: string) => void;
  onUploadClick: () => void;
}

export default function DocumentEditor({ content, setContent, onUploadClick }: DocumentEditorProps) {
  return (
    <div className="flex h-full flex-col p-4 md:p-6">
      <Card className="flex h-full flex-1 flex-col shadow-lg">
        <CardHeader className="flex flex-row items-center justify-between">
          <div className="flex items-center gap-3">
            <FileText className="h-6 w-6 text-primary" />
            <CardTitle className="font-headline text-2xl">Document</CardTitle>
          </div>
          <Button onClick={onUploadClick} variant="outline">
            <Upload className="mr-2 h-4 w-4" />
            Upload File
          </Button>
        </CardHeader>
        <CardContent className="flex flex-1 flex-col">
          <Textarea
            placeholder="Paste your document text here or upload a .txt file."
            className="flex-1 resize-none text-base font-body leading-relaxed"
            value={content}
            onChange={(e) => setContent(e.target.value)}
          />
           <p className="mt-2 text-xs text-muted-foreground">
            You can upload a .txt file. For PDF or DOCX files, please copy and paste the content.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
