import { useRef, useState } from "react";
import { Check, FolderOpen, Save, Trash2, TriangleAlert } from "lucide-react";
import { toast } from "sonner";
import {
  AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription,
  AlertDialogFooter, AlertDialogHeader, AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { useResume, type ResumeData } from "@/context/ResumeContext";
import { downloadResumeFile, hasContent, openResumeFile } from "@/lib/resumeFile";

/** Shows that the resume is saved in this browser, with ways to back it up, open a backup, or delete it. */
export const ResumeStorage = () => {
  const { data, saved, setResumeData, clearResume } = useResume();
  const fileInput = useRef<HTMLInputElement>(null);
  const [opened, setOpened] = useState<ResumeData | null>(null);
  const [clearing, setClearing] = useState(false);
  const filled = hasContent(data);

  const replaceWith = (resume: ResumeData) => {
    setResumeData(resume);
    toast.success("Your copy is open.");
  };

  const handleFile = async (file?: File) => {
    if (!file) return;
    try {
      const resume = await openResumeFile(file);
      if (filled) setOpened(resume);
      else replaceWith(resume);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "That file could not be opened.");
    }
  };

  const action = "h-9 gap-1.5 rounded-lg px-2.5";

  return (
    <div className="mb-6 flex flex-wrap items-center justify-between gap-x-4 gap-y-1 border-b border-border pb-4">
      <p role="status" className="flex items-center gap-1.5 text-sm text-muted-foreground">
        {saved ? (
          <><Check className="h-4 w-4 text-accent-foreground" /> Saved on this device</>
        ) : (
          <><TriangleAlert className="h-4 w-4 text-destructive" /> Not saved. Your browser is blocking storage.</>
        )}
      </p>

      <div className="-mx-2.5 flex flex-wrap">
        <Button variant="ghost" size="sm" className={action} disabled={!filled} onClick={() => downloadResumeFile(data)}>
          <Save className="h-4 w-4" /> Save a copy
        </Button>
        <Button variant="ghost" size="sm" className={action} onClick={() => fileInput.current?.click()}>
          <FolderOpen className="h-4 w-4" /> Open a copy
        </Button>
        <Button variant="ghost" size="sm" className={action} disabled={!filled} onClick={() => setClearing(true)}>
          <Trash2 className="h-4 w-4" /> Clear my data
        </Button>
      </div>

      <input
        ref={fileInput}
        type="file"
        accept=".json,application/json"
        aria-label="Open a saved copy"
        className="hidden"
        onChange={(event) => {
          handleFile(event.target.files?.[0]);
          event.target.value = ""; // so the same file can be chosen again
        }}
      />

      <AlertDialog open={opened !== null} onOpenChange={(open) => !open && setOpened(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Replace your current resume?</AlertDialogTitle>
            <AlertDialogDescription>
              Opening this copy replaces what you have now. To keep both, cancel and save a copy first.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={() => opened && replaceWith(opened)}>Replace it</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      <AlertDialog open={clearing} onOpenChange={setClearing}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Clear your resume from this device?</AlertDialogTitle>
            <AlertDialogDescription>
              This deletes everything you typed and can't be undone. Copies and PDFs you downloaded are not affected.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
              onClick={() => {
                clearResume();
                toast.success("Your resume was cleared from this device.");
              }}
            >
              Clear my data
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
};
