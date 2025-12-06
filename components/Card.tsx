
import React from 'react';
import { StudentData } from '../types';

interface CardProps {
  data: StudentData;
}

// Logo provided by user for Sanandaj Branch
const LOGO_URL = "https://www.uniref.ir/media/lo/1206.webp";

export const Card: React.FC<CardProps> = ({ data }) => {
  return (
    <div className="relative w-full max-w-[600px] aspect-[1.586] rounded-xl overflow-hidden shadow-2xl bg-gradient-to-br from-[#A5D4EF] via-[#8AC6EB] to-[#5BAED8] select-none print:shadow-none print:border-none text-slate-900">
      
      {/* Background Logo Watermark */}
      <div className="absolute inset-0 flex items-center justify-center opacity-10 pointer-events-none z-0 mix-blend-multiply">
         <img src={LOGO_URL} alt="" className="w-3/4 h-auto grayscale" />
      </div>

      {/* Main Content */}
      <div className="relative z-10 w-full h-full p-5 flex gap-5">
        
        {/* Left Column: Photo & Codes */}
        <div className="flex flex-col gap-3 w-32 shrink-0 pt-3">
          {/* Photo Frame */}
          <div className="w-full aspect-[3/4] bg-white border-2 border-slate-600/30 rounded-sm overflow-hidden shadow-sm relative">
             {data.photoUrl ? (
              <img src={data.photoUrl} alt="Student" className="w-full h-full object-cover" />
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center bg-slate-100 text-slate-400">
                <svg className="w-10 h-10 mb-1" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>
                <span className="text-[10px]">PHOTO</span>
              </div>
            )}
          </div>
        </div>

        {/* Right Column: Header & Details */}
        <div className="flex-1 flex flex-col min-h-0">
          
          {/* Header Section */}
          <div className="flex justify-between items-start mb-1">
             <div className="flex-1 flex flex-col items-center pt-1">
                <h1 className="font-serif font-black text-xl text-center text-slate-900 leading-none mb-1 uppercase tracking-tight">Islamic Azad University</h1>
                <h2 className="font-serif font-bold text-lg text-center text-slate-900 leading-none mb-2 uppercase">Sanandaj Branch</h2>
                
                <div className="flex items-center gap-2">
                  <div className="bg-white/40 px-3 py-0.5 rounded text-[9px] font-bold uppercase tracking-[0.2em] border border-white/50 text-slate-800 shadow-sm">
                    Student Card
                  </div>
                  {data.isVirtual && (
                    <div className="bg-red-600 text-white px-3 py-0.5 rounded text-[9px] font-black uppercase tracking-wider border border-red-800 shadow-md">
                      VIRTUAL
                    </div>
                  )}
                </div>

             </div>
             {/* Logo */}
             <div className="w-16 h-16 shrink-0 ml-2">
               <img src={LOGO_URL} alt="IAU Logo" className="w-full h-full object-contain drop-shadow-sm" />
             </div>
          </div>

          {/* Details Grid */}
          <div className="flex-1 flex flex-col justify-center gap-1 pr-1">
            
            <div className="grid grid-cols-[90px_1fr] items-baseline gap-2">
               <span className="font-bold text-slate-900 text-[13px] text-right font-serif">Name:</span>
               <span className="font-bold text-[17px] text-slate-900 font-sans leading-none">{data.firstName} {data.lastName}</span>
            </div>

            <div className="grid grid-cols-[90px_1fr] items-baseline gap-2">
               <span className="font-bold text-slate-900 text-[13px] text-right font-serif">Father:</span>
               <span className="font-semibold text-sm text-slate-800 font-sans">{data.fatherName}</span>
            </div>

             <div className="grid grid-cols-[90px_1fr] items-center gap-2">
               <span className="font-bold text-slate-900 text-[13px] text-right font-serif">Student No:</span>
               <span className="font-mono font-bold text-sm text-slate-900 tracking-wide bg-white/30 px-1 rounded inline-block w-fit border border-white/20">{data.studentId}</span>
            </div>

            <div className="grid grid-cols-[90px_1fr] items-center gap-2">
               <span className="font-bold text-slate-900 text-[13px] text-right font-serif">National No:</span>
               <span className="font-mono font-semibold text-xs text-slate-800 tracking-wide">{data.nationalId}</span>
            </div>

             <div className="grid grid-cols-[90px_1fr] items-baseline gap-2">
               <span className="font-bold text-slate-900 text-[13px] text-right font-serif">Degree:</span>
               <span className="font-bold text-xs text-slate-900">
                 {data.degreeLevel} 
                 {data.isVirtual && <span className="text-red-700 ml-1 font-black">(Virtual)</span>}
               </span>
            </div>

             <div className="grid grid-cols-[90px_1fr] items-baseline gap-2">
               <span className="font-bold text-slate-900 text-[13px] text-right font-serif">Major:</span>
               <span className="font-bold text-xs text-slate-900 leading-tight truncate">{data.major}</span>
            </div>

            {/* Prominent Virtual Student Indicator */}
            {data.isVirtual && (
              <div className="mt-1.5 w-full bg-red-600 text-white text-center py-1 rounded border border-red-700 shadow-md">
                <span className="font-black text-[10px] md:text-[11px] uppercase tracking-wider block leading-none">
                  Online / Distance / Virtual Student
                </span>
              </div>
            )}

          </div>

          {/* Footer */}
          <div className="mt-1 pt-1 flex justify-between items-end border-t border-slate-900/10">
             <div className="text-[8px] text-slate-700 font-medium max-w-[65%] leading-tight italic">
               Credit extension is stated on the back of the card.
             </div>
             <div className="text-[10px] font-bold text-slate-900 bg-white/40 px-1.5 py-0.5 rounded border border-white/50 shadow-sm">
               Exp: <span className="font-mono">{data.expiryDate}</span>
             </div>
          </div>

        </div>

      </div>
    </div>
  );
};
