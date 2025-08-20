// Filename: /frontend/components/ScoreExplanationModal.js
// FINAL VERSION: Adds a visible "X" close button for mobile and ensures backdrop click works.
'use client';

import React from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogClose } from "@/components/ui/dialog";
import { Scale, BrainCircuit, BarChartHorizontal, Info, X } from 'lucide-react';

const ScoreExplanationModal = ({ isOpen, onOpenChange }) => {
  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      {/* The DialogContent component handles the backdrop click */}
      <DialogContent className="bg-slate-900/50 backdrop-blur-xl border-slate-700 text-slate-200 max-w-lg shadow-2xl">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-3 text-2xl font-serif text-amber-300">
            <BrainCircuit className="h-7 w-7" />
            Chimera Score Breakdown
          </DialogTitle>
          <DialogDescription className="text-slate-400 pt-2">
            The Chimera Score is a proprietary metric evaluating the structural quality and clarity of a text. It is a weighted average of two primary components.
          </DialogDescription>
        </DialogHeader>
        <div className="py-4 space-y-6 text-slate-300">

          <div className="flex items-start gap-4">
            <Scale className="h-8 w-8 text-sky-400 mt-1 flex-shrink-0" />
            <div>
              <h3 className="font-semibold text-slate-100">Objectivity Score (70% weight)</h3>
              <p className="text-sm text-slate-400">
                This measures the degree of factual, impartial language versus subjective or opinionated wording. The system analyzes linguistic patterns to determine if the text is presenting information or arguing a position. A higher score indicates more objective content.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <BarChartHorizontal className="h-8 w-8 text-emerald-400 mt-1 flex-shrink-0" />
            <div>
              <h3 className="font-semibold text-slate-100">Clarity Score (30% weight)</h3>
              <p className="text-sm text-slate-400">
                This assesses the text's complexity and readability based on the Flesch-Kincaid formula. Our system rewards prose written at a level ideal for broad comprehension (around a 12th-grade reading level), ensuring the content is neither overly simplistic nor excessively academic.
              </p>
            </div>
          </div>

          <div className="p-4 rounded-lg bg-slate-800/50 border border-slate-700 flex items-start gap-4">
            <Info className="h-5 w-5 text-amber-300 mt-1 flex-shrink-0" />
            <div>
                 <h3 className="font-semibold text-slate-100">A Note on Sentiment</h3>
                 <p className="text-sm text-slate-400">
                    While our system also analyzes the emotional tone (sentiment) of a text, it is intentionally excluded from the Chimera Score. The score remains neutral, focusing purely on the structural quality of the writing itself.
                 </p>
            </div>
          </div>

        </div>
        <div className="text-xs text-center text-slate-500 pt-4 border-t border-slate-800">
            This score is an analytical aid, not a final judgment. It is designed to augment, not replace, critical thinking.
        </div>
        
        {/* ✅ THE FIX: A visible and accessible close button for all screen sizes */}
        <DialogClose className="absolute right-4 top-4 rounded-sm opacity-70 ring-offset-background transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none data-[state=open]:bg-accent data-[state=open]:text-muted-foreground">
          <X className="h-6 w-6 text-slate-400" />
          <span className="sr-only">Close</span>
        </DialogClose>
      </DialogContent>
    </Dialog>
  );
};

export default ScoreExplanationModal;
