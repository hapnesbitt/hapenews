// File: components/UploadArea.jsx

import React from 'react';
import { motion } from 'framer-motion';
import { Upload, CheckCircle } from 'lucide-react';

// This component encapsulates all drag-and-drop logic.
// The parent page doesn't need to know about "isDragging" anymore.
function UploadArea({ file, onFileChange, disabled }) {
  const [isDragging, setIsDragging] = React.useState(false);

  const handleDragEnter = (e) => { e.preventDefault(); setIsDragging(true); };
  const handleDragLeave = (e) => { e.preventDefault(); setIsDragging(false); };
  const handleDragOver = (e) => { e.preventDefault(); };
  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      onFileChange(e.dataTransfer.files[0]);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3 }}
    >
      <label className="text-lg font-semibold text-slate-200 flex items-center gap-2 mb-3">
        <Upload className="h-5 w-5 text-green-400" />
        Upload File
      </label>
      <motion.div
        className={`relative border-2 border-dashed rounded-xl p-8 text-center transition-all ${
          isDragging
            ? 'border-green-400 bg-green-400/5'
            : 'border-slate-600/50 hover:border-green-400/50 hover:bg-green-400/5'
        }`}
        onDragEnter={handleDragEnter}
        onDragLeave={handleDragLeave}
        onDragOver={handleDragOver}
        onDrop={handleDrop}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
      >
        <input
          type="file"
          onChange={(e) => onFileChange(e.target.files[0])}
          accept=".txt,.md,.pdf,.docx"
          className="absolute inset-0 opacity-0 cursor-pointer"
          disabled={disabled}
        />
        <motion.div
          animate={isDragging ? { scale: 1.1 } : { scale: 1 }}
          transition={{ type: 'spring', stiffness: 300 }}
        >
          <Upload className="h-12 w-12 text-green-400 mx-auto mb-4" />
          <p className="text-lg font-semibold text-slate-200 mb-2">
            Drop your file here, or click to browse
          </p>
          <p className="text-slate-400 text-sm">
            Supports .txt, .md, .pdf, .docx files up to 10MB
          </p>
        </motion.div>
        {file && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-4 p-4 bg-green-600/10 border border-green-500/30 rounded-lg"
          >
            <div className="flex items-center gap-3">
              <CheckCircle className="h-5 w-5 text-green-400" />
              <span className="text-green-300 font-medium">{file.name}</span>
              <span className="text-xs bg-slate-700 px-2 py-0.5 rounded">
                {(file.size / 1024).toFixed(1)} KB
              </span>
            </div>
          </motion.div>
        )}
      </motion.div>
    </motion.div>
  );
}
export default React.memo(UploadArea);

