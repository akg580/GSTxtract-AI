<<<<<<< HEAD
import React, { useState, useRef } from 'react';
import { Upload, File, X, CheckCircle, AlertCircle } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

const UploadArea = ({ onFileSelect, onBatchSelect, isProcessing }) => {
  const [selectedFiles, setSelectedFiles] = useState([]);
  const [isDragging, setIsDragging] = useState(false);
  const [batchMode, setBatchMode] = useState(false);
  const fileInputRef = useRef(null);
  const { t } = useLanguage();

  const handleDragEnter = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    e.stopPropagation();
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);

    const files = Array.from(e.dataTransfer.files);
    handleFiles(files);
  };

  const handleFileInput = (e) => {
    const files = Array.from(e.target.files);
    handleFiles(files);
  };

  const handleFiles = (files) => {
    const validFiles = files.filter(file => {
      const validTypes = ['application/pdf', 'image/png', 'image/jpeg', 'image/jpg'];
      return validTypes.includes(file.type) && file.size < 10 * 1024 * 1024; // 10MB limit
    });

    if (batchMode) {
      setSelectedFiles(prev => [...prev, ...validFiles].slice(0, 10)); // Max 10 files
    } else {
      if (validFiles.length > 0) {
        onFileSelect(validFiles[0]);
      }
    }
  };

  const removeFile = (index) => {
    setSelectedFiles(prev => prev.filter((_, i) => i !== index));
  };

  const processBatch = () => {
    if (selectedFiles.length > 0 && onBatchSelect) {
      onBatchSelect(selectedFiles);
    }
  };

  const formatFileSize = (bytes) => {
    if (bytes < 1024) return bytes + ' B';
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
    return (bytes / (1024 * 1024)).toFixed(1) + ' MB';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-green-50 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-3">
            {t('uploadTitle')}
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-400">
            {t('uploadSubtitle')}
          </p>
        </div>

        {/* Batch Mode Toggle */}
        <div className="flex justify-center mb-6">
          <div className="inline-flex rounded-lg border border-gray-300 dark:border-slate-600 p-1 bg-white dark:bg-slate-800">
            <button
              onClick={() => {
                setBatchMode(false);
                setSelectedFiles([]);
              }}
              className={`px-6 py-2 rounded-md text-sm font-medium transition-colors ${
                !batchMode
                  ? 'bg-gradient-to-r from-orange-500 to-green-600 text-white'
                  : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-slate-700'
              }`}
            >
              Single Upload
            </button>
            <button
              onClick={() => setBatchMode(true)}
              className={`px-6 py-2 rounded-md text-sm font-medium transition-colors ${
                batchMode
                  ? 'bg-gradient-to-r from-orange-500 to-green-600 text-white'
                  : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-slate-700'
              }`}
            >
              {t('batchProcessing')}
            </button>
          </div>
        </div>

        {/* Upload Area */}
        <div
          onDragEnter={handleDragEnter}
          onDragLeave={handleDragLeave}
          onDragOver={handleDragOver}
          onDrop={handleDrop}
          className={`border-2 border-dashed rounded-2xl p-12 text-center transition-all ${
            isDragging
              ? 'border-orange-500 bg-orange-50 dark:bg-orange-900/20'
              : 'border-gray-300 dark:border-slate-600 bg-white dark:bg-slate-800'
          }`}
        >
          <div className="flex flex-col items-center">
            <div className={`w-20 h-20 rounded-full flex items-center justify-center mb-4 ${
              isDragging
                ? 'bg-orange-100 dark:bg-orange-900/40'
                : 'bg-gray-100 dark:bg-slate-700'
            }`}>
              <Upload className={`w-10 h-10 ${
                isDragging ? 'text-orange-600' : 'text-gray-400'
              }`} />
            </div>

            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
              {isDragging ? 'Drop files here' : 'Drag & drop your invoices'}
            </h3>
            
            <p className="text-gray-600 dark:text-gray-400 mb-6">
              {t('supportedFormats')}<br/>
              {batchMode && `(Max 10 files, ${10 - selectedFiles.length} remaining)`}
            </p>

            <input
              ref={fileInputRef}
              type="file"
              multiple={batchMode}
              accept=".pdf,.png,.jpg,.jpeg"
              onChange={handleFileInput}
              className="hidden"
            />

            <button
              onClick={() => fileInputRef.current?.click()}
              disabled={isProcessing || (batchMode && selectedFiles.length >= 10)}
              className="px-8 py-3 bg-gradient-to-r from-orange-500 to-green-600 text-white rounded-lg font-medium hover:shadow-lg transition-shadow disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {t('selectFiles')}
=======
// src/components/EnhancedUploadArea.jsx
import React, { useState, useRef, useCallback } from 'react';

const MAX_SIZE = 10 * 1024 * 1024;

const ACCEPTED = {
  groq:   ['image/png', 'image/jpeg', 'image/jpg', 'image/webp'],
  openai: ['application/pdf', 'image/png', 'image/jpeg', 'image/jpg'],
  gemini: ['application/pdf', 'image/png', 'image/jpeg', 'image/jpg'],
};

const fmtBytes = b => b < 1024 * 1024 ? `${(b / 1024).toFixed(0)} KB` : `${(b / (1024 * 1024)).toFixed(1)} MB`;

export default function EnhancedUploadArea({ onFileSelect, onBatchSelect, isProcessing, error, aiService = 'groq' }) {
  const [dragging, setDragging]         = useState(false);
  const [batch, setBatch]               = useState(false);
  const [files, setFiles]               = useState([]);
  const [localError, setLocalError]     = useState('');
  const ref = useRef(null);

  const accepted   = ACCEPTED[aiService] || ACCEPTED.gemini;
  const pdfOk      = accepted.includes('application/pdf');
  const acceptAttr = [pdfOk && '.pdf', '.png', '.jpg', '.jpeg'].filter(Boolean).join(',');

  const validate = useCallback((list) => {
    const valid = [], bad = [];
    for (const f of list) {
      if (!accepted.includes(f.type)) { bad.push(`"${f.name}" — unsupported format`); continue; }
      if (f.size > MAX_SIZE)          { bad.push(`"${f.name}" — exceeds 10 MB`); continue; }
      valid.push(f);
    }
    setLocalError(bad.length ? bad.join(' · ') : '');
    return valid;
  }, [accepted]);

  const handle = useCallback((list) => {
    const valid = validate(Array.from(list));
    if (!valid.length) return;
    if (!batch) { onFileSelect(valid[0]); }
    else { setFiles(prev => [...prev, ...valid].slice(0, 10)); }
  }, [batch, onFileSelect, validate]);

  const onDrop = useCallback(e => {
    e.preventDefault(); setDragging(false); handle(e.dataTransfer.files);
  }, [handle]);

  const displayError = error || localError;

  return (
    <div style={{ position: 'relative', minHeight: '80vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '48px 24px' }}>
      <div className="bg-mesh" />
      <div className="orb orb-1" style={{ opacity: 0.4 }} />

      <div style={{ position: 'relative', zIndex: 1, width: '100%', maxWidth: 640 }}>

        {/* Page heading */}
        <div className="anim-up" style={{ textAlign: 'center', marginBottom: 36 }}>
          <div className="eyebrow" style={{ justifyContent: 'center' }}>AI-Powered Processing</div>
          <h1 style={{ fontFamily: 'Outfit, sans-serif', fontWeight: 900, fontSize: 'clamp(30px, 6vw, 46px)', color: 'var(--ink)', marginBottom: 14, letterSpacing: '-0.035em' }}>
            Upload your GST invoice
          </h1>
          <p style={{ fontSize: 18, color: 'var(--ink-2)', lineHeight: 1.65 }}>
            Drop a file and AI extracts, validates, and checks compliance in under 5 seconds.
          </p>
        </div>

        {/* Provider badge */}
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 20 }}>
          <span className="badge badge-subtle" style={{ fontSize: 14, padding: '7px 18px', gap: 8 }}>
            <span style={{ width: 7, height: 7, borderRadius: '50%', background: 'var(--jade)', flexShrink: 0, display: 'block' }}/>
            {aiService.toUpperCase()} · Accepts: {pdfOk ? 'PDF, PNG, JPG' : 'PNG, JPG only'}
          </span>
        </div>

        {/* PDF warning for Groq */}
        {!pdfOk && (
          <div style={{ marginBottom: 20, padding: '14px 18px', borderRadius: 12, background: 'rgba(217,119,6,0.06)', border: '1px solid rgba(217,119,6,0.2)', display: 'flex', gap: 12, alignItems: 'flex-start' }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--amber)" strokeWidth="2.5" style={{ flexShrink: 0, marginTop: 1 }}>
              <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/>
              <line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/>
            </svg>
            <div>
              <p style={{ fontSize: 15, fontWeight: 700, color: 'var(--amber)', marginBottom: 3 }}>PDF not supported with Groq</p>
              <p style={{ fontSize: 14, color: 'var(--ink-2)', lineHeight: 1.5 }}>
                Upload PNG or JPG, or set <code style={{ background: 'var(--surface-2)', padding: '1px 5px', borderRadius: 4 }}>REACT_APP_AI_SERVICE=gemini</code> for PDF support.
              </p>
            </div>
          </div>
        )}

        {/* Mode toggle */}
        <div className="anim-up-d1" style={{ display: 'flex', justifyContent: 'center', marginBottom: 24 }}>
          <div className="tab-bar" style={{ maxWidth: 380, width: '100%' }}>
            <button className={`tab-btn ${!batch ? 'active' : ''}`} onClick={() => { setBatch(false); setFiles([]); setLocalError(''); }}>
              Single invoice
            </button>
            <button className={`tab-btn ${batch ? 'active' : ''}`} onClick={() => { setBatch(true); setLocalError(''); }}>
              Batch (up to 10)
>>>>>>> 0ee8af4 (changes done)
            </button>
          </div>
        </div>

<<<<<<< HEAD
        {/* Selected Files List (Batch Mode) */}
        {batchMode && selectedFiles.length > 0 && (
          <div className="mt-8 bg-white dark:bg-slate-800 rounded-2xl shadow-lg p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                Selected Files ({selectedFiles.length})
              </h3>
              <button
                onClick={() => setSelectedFiles([])}
                className="text-sm text-red-600 dark:text-red-400 hover:text-red-700"
              >
                Clear All
              </button>
            </div>

            <div className="space-y-3 max-h-96 overflow-y-auto">
              {selectedFiles.map((file, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between p-4 bg-gray-50 dark:bg-slate-700 rounded-lg"
                >
                  <div className="flex items-center space-x-3 flex-1 min-w-0">
                    <File className="w-8 h-8 text-orange-600 flex-shrink-0" />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-gray-900 dark:text-white truncate">
                        {file.name}
                      </p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">
                        {formatFileSize(file.size)}
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={() => removeFile(index)}
                    className="ml-4 p-1 hover:bg-red-100 dark:hover:bg-red-900/20 rounded text-red-600 dark:text-red-400"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              ))}
            </div>

            <button
              onClick={processBatch}
              disabled={isProcessing}
              className="mt-6 w-full px-6 py-3 bg-gradient-to-r from-orange-500 to-green-600 text-white rounded-lg font-medium hover:shadow-lg transition-shadow disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isProcessing ? 'Processing...' : `Process ${selectedFiles.length} Invoice${selectedFiles.length > 1 ? 's' : ''}`}
=======
        {/* Error */}
        {displayError && (
          <div style={{ marginBottom: 20, padding: '14px 18px', borderRadius: 12, background: 'rgba(220,38,38,0.05)', border: '1px solid rgba(220,38,38,0.2)', display: 'flex', gap: 12 }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#DC2626" strokeWidth="2.5" style={{ flexShrink: 0, marginTop: 1 }}>
              <circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/>
            </svg>
            <div>
              <p style={{ fontSize: 15, fontWeight: 700, color: '#DC2626', marginBottom: 2 }}>Error</p>
              <p style={{ fontSize: 14, color: 'var(--ink-2)' }}>{displayError}</p>
            </div>
          </div>
        )}

        {/* Drop zone */}
        <div className="anim-up-d2"
          onDragEnter={e => { e.preventDefault(); setDragging(true); }}
          onDragLeave={e => { e.preventDefault(); setDragging(false); }}
          onDragOver={e => e.preventDefault()}
          onDrop={onDrop}
          onClick={() => !isProcessing && ref.current?.click()}
          style={{
            border: `2px dashed ${dragging ? 'var(--flame)' : 'var(--line-2)'}`,
            borderRadius: 24, padding: '56px 40px', textAlign: 'center',
            cursor: isProcessing ? 'not-allowed' : 'pointer',
            background: dragging ? 'var(--flame-pale)' : 'rgba(255,255,255,0.5)',
            backdropFilter: 'blur(8px)',
            transition: 'all 0.2s ease',
            boxShadow: dragging ? '0 0 0 5px var(--flame-glow)' : 'none',
            opacity: isProcessing ? 0.6 : 1,
          }}>
          <input ref={ref} type="file" multiple={batch} accept={acceptAttr}
            onChange={e => handle(e.target.files)} style={{ display: 'none' }} disabled={isProcessing}/>

          {/* Icon */}
          <div style={{
            width: 72, height: 72, borderRadius: '50%', margin: '0 auto 24px',
            background: dragging ? 'var(--flame-pale)' : 'var(--surface-2)',
            border: `2px solid ${dragging ? 'rgba(245,91,43,0.3)' : 'var(--line)'}`,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            transition: 'all 0.2s',
          }}>
            <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke={dragging ? 'var(--flame)' : 'var(--ink-3)'} strokeWidth="1.8" style={{ transition: 'stroke 0.2s' }}>
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
              <polyline points="17 8 12 3 7 8"/>
              <line x1="12" y1="3" x2="12" y2="15"/>
            </svg>
          </div>

          <h3 style={{ fontFamily: 'Outfit, sans-serif', fontWeight: 700, fontSize: 20, color: 'var(--ink)', marginBottom: 8 }}>
            {dragging ? 'Drop it here!' : batch ? 'Drop up to 10 invoices' : 'Drop your invoice here'}
          </h3>
          <p style={{ fontSize: 15, color: 'var(--ink-3)', marginBottom: 22 }}>
            or click to browse · {pdfOk ? 'PDF, PNG, JPG' : 'PNG, JPG'} · max 10 MB
          </p>
          <span style={{
            padding: '8px 20px', borderRadius: 8,
            background: 'var(--surface)', border: '1.5px solid var(--line-2)',
            fontSize: 14, fontWeight: 600, color: 'var(--ink-2)',
          }}>
            Browse Files
          </span>
        </div>

        {/* Batch file list */}
        {batch && files.length > 0 && (
          <div className="card" style={{ marginTop: 20, padding: '20px 24px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
              <h4 style={{ fontFamily: 'Outfit, sans-serif', fontSize: 17, fontWeight: 700, color: 'var(--ink)' }}>
                {files.length} file{files.length > 1 ? 's' : ''} queued
              </h4>
              <button onClick={() => setFiles([])} style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: 14, color: 'var(--ink-3)', fontWeight: 600 }}>
                Clear all
              </button>
            </div>
            {files.map((f, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '10px 14px', background: 'var(--surface-2)', borderRadius: 10, marginBottom: 8 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="var(--jade)" strokeWidth="2">
                    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
                    <polyline points="14 2 14 8 20 8"/>
                  </svg>
                  <span style={{ fontSize: 15, color: 'var(--ink)', fontWeight: 500 }}>{f.name}</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <span style={{ fontSize: 13, color: 'var(--ink-3)' }}>{fmtBytes(f.size)}</span>
                  <button onClick={() => setFiles(prev => prev.filter((_, j) => j !== i))} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--ink-3)', fontSize: 16, lineHeight: 1, fontWeight: 700 }}>×</button>
                </div>
              </div>
            ))}
            <button onClick={() => onBatchSelect(files)} disabled={isProcessing} className="btn-primary" style={{ width: '100%', justifyContent: 'center', marginTop: 12, fontSize: 15 }}>
              Process {files.length} Invoice{files.length > 1 ? 's' : ''}
>>>>>>> 0ee8af4 (changes done)
            </button>
          </div>
        )}

<<<<<<< HEAD
        {/* Tips */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-white dark:bg-slate-800 rounded-lg p-4 border border-gray-200 dark:border-slate-700">
            <CheckCircle className="w-8 h-8 text-green-600 mb-2" />
            <h4 className="font-semibold text-gray-900 dark:text-white mb-1">Best Quality</h4>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Upload clear, high-resolution PDFs for best accuracy
            </p>
          </div>
          <div className="bg-white dark:bg-slate-800 rounded-lg p-4 border border-gray-200 dark:border-slate-700">
            <CheckCircle className="w-8 h-8 text-green-600 mb-2" />
            <h4 className="font-semibold text-gray-900 dark:text-white mb-1">Batch Process</h4>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Process up to 10 invoices at once to save time
            </p>
          </div>
          <div className="bg-white dark:bg-slate-800 rounded-lg p-4 border border-gray-200 dark:border-slate-700">
            <AlertCircle className="w-8 h-8 text-orange-600 mb-2" />
            <h4 className="font-semibold text-gray-900 dark:text-white mb-1">File Size</h4>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Each file must be under 10MB for processing
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UploadArea;
=======
        {/* Sample link */}
        <div style={{ textAlign: 'center', marginTop: 24 }}>
          <button onClick={() => onFileSelect('sample')} style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: 15, color: 'var(--ink-3)', fontWeight: 600, textDecoration: 'underline', textDecorationStyle: 'dashed', textDecorationColor: 'var(--line-2)' }}>
            Try with a sample invoice →
          </button>
        </div>

      </div>
    </div>
  );
}
>>>>>>> 0ee8af4 (changes done)
