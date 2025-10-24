import { motion } from "framer-motion";
import { FileText, Download, ExternalLink, X } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

const RESUME_DRIVE_ID = "1w7lnzDM1qM7rOp7FZJSLR-LqsX3i2ZsC";
const RESUME_VIEW_URL = `https://drive.google.com/file/d/${RESUME_DRIVE_ID}/view`;
const RESUME_PREVIEW_URL = `https://drive.google.com/file/d/${RESUME_DRIVE_ID}/preview`;
const RESUME_DOWNLOAD_URL = `https://drive.google.com/uc?export=download&id=${RESUME_DRIVE_ID}`;

export const ResumeDialog = () => {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button className="bg-gradient-to-r from-primary to-secondary text-primary-foreground hover:opacity-90 py-6 px-8 text-lg font-semibold hover-glow group">
          <FileText className="w-5 h-5 mr-2 group-hover:rotate-12 transition-transform" />
          View Resume
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-6xl w-[98vw] sm:w-[95vw] h-[98vh] sm:h-[95vh] bg-card/95 backdrop-blur-xl border-border/50 p-0 flex flex-col">
        <DialogHeader className="p-4 sm:p-6 pb-3 sm:pb-4 shrink-0">
          <DialogTitle className="text-xl sm:text-2xl font-bold text-gradient">Resume Preview</DialogTitle>
          <DialogDescription className="text-sm sm:text-base text-muted-foreground">
            View or download Deepam Goyal's resume
          </DialogDescription>
        </DialogHeader>
        
        <div className="flex-1 px-3 sm:px-6 pb-3 sm:pb-4 overflow-hidden min-h-0">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3 }}
            className="w-full h-full rounded-lg overflow-hidden border border-border/50 bg-background"
          >
            <iframe
              src={RESUME_PREVIEW_URL}
              className="w-full h-full"
              title="Resume Preview"
              allow="autoplay"
              style={{ minHeight: '400px' }}
            />
          </motion.div>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 p-4 sm:p-6 pt-3 sm:pt-4 border-t border-border/50 shrink-0">
          <Button
            onClick={() => window.open(RESUME_VIEW_URL, "_blank")}
            variant="outline"
            className="w-full sm:flex-1 py-5 sm:py-6 text-sm sm:text-base font-semibold hover-glow group"
          >
            <ExternalLink className="w-4 h-4 sm:w-5 sm:h-5 mr-2 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            View on Google Drive
          </Button>
          <Button
            onClick={() => window.open(RESUME_DOWNLOAD_URL, "_blank")}
            className="w-full sm:flex-1 bg-gradient-to-r from-primary to-secondary text-primary-foreground hover:opacity-90 py-5 sm:py-6 text-sm sm:text-base font-semibold hover-glow group"
          >
            <Download className="w-4 h-4 sm:w-5 sm:h-5 mr-2 group-hover:translate-y-1 transition-transform" />
            Download Resume
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};
