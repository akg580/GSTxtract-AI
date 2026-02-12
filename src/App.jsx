import React, { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import FeaturesSection from './components/FeaturesSection';
import UploadArea from './components/UploadArea';
import ProcessingLoader from './components/ProcessingLoader';
import ResultsView from './components/ResultsView';
import Footer from './components/Footer';
import InvoiceHistory from './components/InvoiceHistory';
import AnalyticsDashboard from './components/analytics/AnalyticsDashboard';
import SignIn from './components/auth/SignIn';
import SignUp from './components/auth/SignUp';
import { sampleInvoiceData } from './constants/sampleData';
import { exportToCSV } from './utils/csvExporter';
import { AuthProvider } from './contexts/AuthContext';
import { LanguageProvider } from './contexts/LanguageContext';

function AppContent() {
  const [currentPage, setCurrentPage] = useState('home');
  const [isProcessing, setIsProcessing] = useState(false);
  const [processedData, setProcessedData] = useState(null);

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
      
      <main className="flex-grow">
        {currentPage === 'home' && (
          <>
            <Hero onGetStarted={handleGetStarted} />
            <FeaturesSection />
          </>
        )}
        
        {currentPage === 'upload' && (
          <UploadArea onFileSelect={handleFileSelect} isProcessing={isProcessing} />
        )}
        
        {currentPage === 'processing' && <ProcessingLoader />}
        
        {currentPage === 'results' && processedData && (
          <ResultsView 
            data={processedData} 
            onReset={handleReset}
            onExport={handleExport}
          />
        )}

        {currentPage === 'history' && <InvoiceHistory />}

        {currentPage === 'analytics' && <AnalyticsDashboard />}

        {currentPage === 'signin' && (
          <SignIn onNavigate={handleNavigate} />
        )}

        {currentPage === 'signup' && (
          <SignUp onNavigate={handleNavigate} />
        )}
      </main>
      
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
