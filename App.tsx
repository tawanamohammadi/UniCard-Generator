
import React, { useState, useRef } from 'react';
import { Card } from './components/Card';
import { Certificate } from './components/Certificate';
import { CardEditor } from './components/CardEditor';
import { StudentData, INITIAL_STUDENT_DATA } from './types';

function App() {
  const [studentData, setStudentData] = useState<StudentData>(INITIAL_STUDENT_DATA);
  const [isLoading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState<'card' | 'certificate'>('card');
  const previewRef = useRef<HTMLDivElement>(null);

  const handleDownload = async () => {
    if (!previewRef.current) return;
    
    // Find the actual content element to capture (first child of the preview container)
    const elementToCapture = previewRef.current.firstElementChild as HTMLElement;
    if (!elementToCapture) return;

    try {
      // @ts-ignore - html2canvas is loaded via CDN in index.html
      const canvas = await window.html2canvas(elementToCapture, {
        scale: 3, // High resolution
        useCORS: true, 
        backgroundColor: '#ffffff', // Force white background for consistency
        logging: false
      });
      
      const link = document.createElement('a');
      const filename = activeTab === 'card' 
        ? `IAU-Card-${studentData.studentId}.png`
        : `IAU-Cert-${studentData.studentId}.png`;
        
      link.download = filename;
      link.href = canvas.toDataURL('image/png');
      link.click();
    } catch (err) {
      console.error("Download failed", err);
      alert("Could not generate image. Please ensure images load correctly and try again.");
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-blue-200">
      
      {/* Header */}
      <header className="bg-white border-b border-slate-200 shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white font-serif font-bold text-xl">
              U
            </div>
            <h1 className="font-bold text-xl text-slate-800 tracking-tight">IAU<span className="text-blue-600 font-light">Generator</span></h1>
          </div>
          <a 
            href="https://iau.ir/en" 
            target="_blank" 
            rel="noreferrer"
            className="text-xs font-medium text-slate-500 hover:text-blue-600 transition-colors"
          >
            Original University Site &rarr;
          </a>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left Column: Live Preview & Tabs */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            
            {/* View Toggle Tabs */}
            <div className="bg-white p-1 rounded-xl shadow-sm border border-slate-200 inline-flex w-fit">
              <button 
                onClick={() => setActiveTab('card')}
                className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all ${
                  activeTab === 'card' 
                    ? 'bg-blue-100 text-blue-700 shadow-sm' 
                    : 'text-slate-500 hover:text-slate-700 hover:bg-slate-50'
                }`}
              >
                Student ID Card
              </button>
              <button 
                onClick={() => setActiveTab('certificate')}
                className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all ${
                  activeTab === 'certificate' 
                    ? 'bg-blue-100 text-blue-700 shadow-sm' 
                    : 'text-slate-500 hover:text-slate-700 hover:bg-slate-50'
                }`}
              >
                Enrollment Certificate
              </button>
            </div>

            {/* Preview Container */}
            <div className="bg-slate-200/50 backdrop-blur rounded-2xl p-4 lg:p-8 border border-slate-200 shadow-inner flex items-center justify-center min-h-[500px] overflow-auto">
              <div ref={previewRef} className="transform transition-transform duration-300 origin-center">
                 {activeTab === 'card' ? (
                   <div className="hover:scale-[1.01] transition-transform duration-300">
                     <Card data={studentData} />
                   </div>
                 ) : (
                   <div className="hover:scale-[1.01] transition-transform duration-300 shadow-2xl">
                     <Certificate data={studentData} />
                   </div>
                 )}
              </div>
            </div>

            {/* Actions */}
            <div className="flex justify-between items-center text-sm text-slate-500 px-2 bg-white p-4 rounded-xl border border-slate-100 shadow-sm">
              <p>
                {activeTab === 'card' ? 'Standard ID Card Dimensions' : 'A4 Letterhead Format'}
              </p>
              <div className="flex gap-4">
                <button 
                  onClick={handleDownload}
                  className="flex items-center gap-2 px-4 py-2 bg-slate-900 text-white rounded-lg hover:bg-slate-800 transition-colors font-medium shadow-sm"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" /></svg>
                  Download {activeTab === 'card' ? 'Card' : 'Certificate'}
                </button>
                <button 
                  onClick={() => window.print()}
                  className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-300 text-slate-700 rounded-lg hover:bg-slate-50 transition-colors font-medium"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" /></svg>
                  Print PDF
                </button>
              </div>
            </div>
          </div>

          {/* Right Column: Controls */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-24">
              <CardEditor 
                data={studentData} 
                onChange={setStudentData} 
                isLoading={isLoading}
                setLoading={setLoading}
              />
              
              <div className="mt-6 p-4 bg-indigo-50 rounded-xl border border-indigo-100 text-sm text-indigo-900 flex items-start gap-3">
                <svg className="w-5 h-5 text-indigo-600 shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                <div>
                  <p className="font-semibold mb-1">Did you know?</p>
                  <p className="opacity-90 leading-relaxed">
                    You can switch between the <strong>ID Card</strong> and <strong>Certificate</strong> views using the tabs on the left. Data entered will apply to both documents automatically.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;
