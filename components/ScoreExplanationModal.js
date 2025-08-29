// Filename: /frontend/components/ScoreExplanationModal.js
// V2 - MOBILE RESPONSIVE & INFORMATIVE
// ✅ FIX: The modal is now fully responsive and respects mobile safe areas.
// ✅ NEW: Content now scrolls on small screens to prevent overflow.
// ✅ UPDATE: Text has been updated to be more technically accurate and includes direct links to the source libraries.

'use client';

import React from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogClose } from "@/components/ui/dialog";
import { Scale, BrainCircuit, BarChartHorizontal, Info, X } from 'lucide-react';

const ScoreExplanationModal = ({ isOpen, onOpenChange }) => {
  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent 
        // --- THIS IS THE RESPONSIVE FIX ---
        className="
          bg-slate-900/50 backdrop-blur-xl border-slate-700 text-slate-200 
          max-w-lg shadow-2xl 
          grid grid-rows-[auto_1fr_auto] 
          p-0 max-h-[90vh] 
          sm:rounded-lg
        "
      >
        <DialogHeader className="p-6 pb-4">
          <DialogTitle className="flex items-center gap-3 text-2xl font-serif text-amber-300">
            <BrainCircuit className="h-7 w-7" />
            Chimera Score Breakdown
          </DialogTitle>
          <DialogDescription className="text-slate-400 pt-2">
            The Chimera Score is a proprietary metric evaluating the structural quality and clarity of a text. It is a weighted average of two primary components.
          </DialogDescription>
        </DialogHeader>

        {/* --- THIS SECTION IS NOW SCROLLABLE --- */}
        <div className="py-4 px-6 space-y-6 text-slate-300 overflow-y-auto">

          <div className="flex items-start gap-4">
            <Scale className="h-8 w-8 text-sky-400 mt-1 flex-shrink-0" />
            <div>
              <h3 className="font-semibold text-slate-100">Objectivity Score (70% weight)</h3>
              <p className="text-sm text-slate-400">
                Measures the degree of factual language versus subjective opinion. This score is derived from the polarity and subjectivity analysis provided by the{' '}
                <a href="https://textblob.readthedocs.io/" target="_blank" rel="noopener noreferrer" className="text-sky-400 underline hover:text-sky-300">
                  TextBlob
                </a> library. A higher score indicates more objective content.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <BarChartHorizontal className="h-8 w-8 text-emerald-400 mt-1 flex-shrink-0" />
            <div>
              <h3 className="font-semibold text-slate-100">Clarity Score (30% weight)</h3>
              <p className="text-sm text-slate-400">
                Assesses readability using the Flesch-Kincaid grade level formula, powered by the `textstat` library. Our system rewards prose written at a level ideal for broad comprehension (around a 12th-grade reading level).
              </p>
            </div>
          </div>

          <div className="p-4 rounded-lg bg-slate-800/50 border border-slate-700 flex items-start gap-4">
            <Info className="h-5 w-5 text-amber-300 mt-1 flex-shrink-0" />
            <div>
                 <h3 className="font-semibold text-slate-100">A Note on Sentiment</h3>
                 <p className="text-sm text-slate-400">
                    The raw emotional tone (sentiment) of the text is analyzed separately using the{' '}
                    <a href="https://github.com/cjhutto/vaderSentiment" target="_blank" rel="noopener noreferrer" className="text-sky-400 underline hover:text-sky-300">
                      VADER
                    </a> engine but is intentionally excluded from the final Chimera Score to keep it focused on structural quality.
                 </p>
            </div>
          </div>

        </div>
        
        <div className="text-xs text-center text-slate-500 p-6 pt-4 border-t border-slate-800">
            This score is an analytical aid, not a final judgment. It is designed to augment, not replace, critical thinking.
        </div>
        
        <DialogClose className="absolute right-4 top-4 rounded-sm opacity-70 ring-offset-background transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none data-[state=open]:bg-accent data-[state=open]:text-muted-foreground">
          <X className="h-6 w-6 text-slate-400" />
          <span className="sr-only">Close</span>
        </DialogClose>
      </DialogContent>
    </Dialog>
  );
};

export default ScoreExplanationModal;
