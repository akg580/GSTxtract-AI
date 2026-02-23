<<<<<<< HEAD
import React, { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import FeaturesSection from './components/FeaturesSection';
import UploadArea from './components/UploadArea';
=======
import React, { useState, useCallback } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import FeaturesSection from './components/FeaturesSection';
import EnhancedUploadArea from './components/EnhancedUploadArea';
>>>>>>> 0ee8af4 (changes done)
import ProcessingLoader from './components/ProcessingLoader';
import ResultsView from './components/ResultsView';
import Footer from './components/Footer';
import InvoiceHistory from './components/InvoiceHistory';
import AnalyticsDashboard from './components/analytics/AnalyticsDashboard';
import SignIn from './components/auth/SignIn';
import SignUp from './components/auth/SignUp';
<<<<<<< HEAD
import { sampleInvoiceData } from './constants/sampleData';
import { exportToCSV } from './utils/csvExporter';
import { AuthProvider } from './contexts/AuthContext';
import { LanguageProvider } from './contexts/LanguageContext';
=======
import { exportToCSV } from './utils/csvExporter';
import { AuthProvider } from './contexts/AuthContext';
import { LanguageProvider } from './contexts/LanguageContext';
import aiService from './services/aiService';
>>>>>>> 0ee8af4 (changes done)

function AppContent() {
  const [currentPage, setCurrentPage] = useState('home');
  const [isProcessing, setIsProcessing] = useState(false);
  const [processedData, setProcessedData] = useState(null);
<<<<<<< HEAD

  const handleNavigate = (page) => {
    setCurrentPage(page);
    setProcessedData(null);
  };

  const handleGetStarted = () => {
    setCurrentPage('upload');
  };

  const handleFileSelect = (file) => {
    setIsProcessing(true);
    setCurrentPage('processing');
    
    // Simulate processing with API call
    setTimeout(() => {
      setProcessedData(sampleInvoiceData);
      setCurrentPage('results');
      setIsProcessing(false);
    }, 3000);
  };

  const handleReset = () => {
    setProcessedData(null);
    setCurrentPage('upload');
  };

  const handleExport = () => {
    if (processedData) {
      exportToCSV(processedData);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-900">
      <Header onNavigate={handleNavigate} currentPage={currentPage} />
      
=======
  const [processingStage, setProcessingStage] = useState(0);
  const [processingError, setProcessingError] = useState(null);

  const handleNavigate = useCallback((page) => {
    setCurrentPage(page);
    if (page !== 'results') setProcessedData(null);
    setProcessingError(null);
  }, []);

  const handleGetStarted = useCallback(() => {
    setCurrentPage('upload');
  }, []);

  // ── CORE: Real AI file processing ───────────────────────────────────────────
  const handleFileSelect = useCallback(async (file) => {
    setIsProcessing(true);
    setProcessingError(null);
    setCurrentPage('processing');
    setProcessingStage(0);

    try {
      // Stage 1: Upload/read
      setProcessingStage(1);
      await new Promise(r => setTimeout(r, 400));

      // Stage 2: AI extraction
      setProcessingStage(2);
      const data = await aiService.extractInvoiceData(file);

      // Stage 3: Compliance check (already in aiService, just visual delay)
      setProcessingStage(3);
      await new Promise(r => setTimeout(r, 300));

      // Stage 4: Done
      setProcessingStage(4);
      await new Promise(r => setTimeout(r, 200));

      setProcessedData(data);
      setCurrentPage('results');
    } catch (error) {
      setProcessingError(error.message);
      setCurrentPage('upload');
    } finally {
      setIsProcessing(false);
      setProcessingStage(0);
    }
  }, []);

  const handleBatchSelect = useCallback(async (files) => {
    setIsProcessing(true);
    setProcessingError(null);
    setCurrentPage('processing');
    setProcessingStage(1);

    try {
      setProcessingStage(2);
      const results = await aiService.processBatch(files);
      setProcessingStage(4);
      await new Promise(r => setTimeout(r, 300));
      // For batch — show first result, pass all in batchResults
      const firstSuccess = results.find(r => r.success);
      if (firstSuccess) {
        setProcessedData({ ...firstSuccess.data, batchResults: results });
        setCurrentPage('results');
      } else {
        setProcessingError('All files failed to process. Check your AI configuration.');
        setCurrentPage('upload');
      }
    } catch (error) {
      setProcessingError(error.message);
      setCurrentPage('upload');
    } finally {
      setIsProcessing(false);
      setProcessingStage(0);
    }
  }, []);

  const handleReset = useCallback(() => {
    setProcessedData(null);
    setCurrentPage('upload');
    setProcessingError(null);
  }, []);

  const handleExport = useCallback(() => {
    if (processedData) exportToCSV(processedData);
  }, [processedData]);

  return (
    <div className="min-h-screen flex flex-col" style={{ background: 'var(--bg-primary)' }}>
      <Header onNavigate={handleNavigate} currentPage={currentPage} />

>>>>>>> 0ee8af4 (changes done)
      <main className="flex-grow">
        {currentPage === 'home' && (
          <>
            <Hero onGetStarted={handleGetStarted} />
            <FeaturesSection />
          </>
        )}
<<<<<<< HEAD
        
        {currentPage === 'upload' && (
          <UploadArea onFileSelect={handleFileSelect} isProcessing={isProcessing} />
        )}
        
        {currentPage === 'processing' && <ProcessingLoader />}
        
        {currentPage === 'results' && processedData && (
          <ResultsView 
            data={processedData} 
=======

        {currentPage === 'upload' && (
          <EnhancedUploadArea
            onFileSelect={handleFileSelect}
            onBatchSelect={handleBatchSelect}
            isProcessing={isProcessing}
            error={processingError}
          />
        )}

        {currentPage === 'processing' && (
          <ProcessingLoader stage={processingStage} />
        )}

        {currentPage === 'results' && processedData && (
          <ResultsView
            data={processedData}
>>>>>>> 0ee8af4 (changes done)
            onReset={handleReset}
            onExport={handleExport}
          />
        )}

<<<<<<< HEAD
        {currentPage === 'history' && <InvoiceHistory />}

        {currentPage === 'analytics' && <AnalyticsDashboard />}

        {currentPage === 'signin' && (
          <SignIn onNavigate={handleNavigate} />
        )}

        {currentPage === 'signup' && (
          <SignUp onNavigate={handleNavigate} />
        )}
      </main>
      
=======
        {currentPage === 'history' && <InvoiceHistory onNavigate={handleNavigate} />}
        {currentPage === 'analytics' && <AnalyticsDashboard />}
        {currentPage === 'signin' && <SignIn onNavigate={handleNavigate} />}
        {currentPage === 'signup' && <SignUp onNavigate={handleNavigate} />}
      </main>

>>>>>>> 0ee8af4 (changes done)
      <Footer />
    </div>
  );
}

function App() {
  return (
    <AuthProvider>
      <LanguageProvider>
        <AppContent />
      </LanguageProvider>
    </AuthProvider>
  );
}

export default App;
