
import React from 'react';
import { StudentData } from '../types';

interface Props {
  data: StudentData;
}

const LOGO_URL = "https://www.uniref.ir/media/lo/1206.webp";

export const Certificate: React.FC<Props> = ({ data }) => {
  return (
    <div className="w-full max-w-[800px] aspect-[1/1.414] bg-white text-slate-900 p-12 relative shadow-xl overflow-hidden font-serif flex flex-col">
      {/* Background Watermark */}
      <div className="absolute inset-0 flex items-center justify-center opacity-[0.03] pointer-events-none z-0">
         <img src={LOGO_URL} alt="" className="w-3/4 h-auto grayscale" />
      </div>

      {/* Header / Letterhead */}
      <div className="relative z-10 border-b-2 border-slate-800 pb-6 mb-8 flex justify-between items-end">
        <div className="flex items-center gap-4">
          <img src={LOGO_URL} alt="IAU Logo" className="w-20 h-20 object-contain" />
          <div>
            <h1 className="text-xl font-bold uppercase tracking-wide text-slate-900">Islamic Azad University</h1>
            <h2 className="text-lg font-semibold text-slate-700">Sanandaj Branch</h2>
            <p className="text-xs text-slate-500 font-sans mt-1">Department of Education</p>
          </div>
        </div>
        <div className="text-right font-sans text-sm text-slate-600">
          <div className="mb-1"><span className="font-bold text-slate-800">Date:</span> {data.issueDate}</div>
          <div><span className="font-bold text-slate-800">No:</span> {data.studentId}/CERT/{new Date().getFullYear()}</div>
        </div>
      </div>

      {/* Title */}
      <div className="relative z-10 text-center mb-10">
        <h2 className="text-2xl font-black uppercase underline decoration-2 underline-offset-4 decoration-slate-400">
          Certificate of Enrollment
        </h2>
      </div>

      {/* Body Content */}
      <div className="relative z-10 flex-1 text-justify leading-loose text-lg text-slate-800 px-4">
        <p className="mb-8">
          To Whom It May Concern,
        </p>
        <p className="mb-6 indent-8">
          This is to certify that Mr./Ms. <span className="font-bold text-xl">{data.firstName} {data.lastName}</span>, 
          holder of Student ID Number <span className="font-mono font-bold bg-slate-100 px-1 border border-slate-200">{data.studentId}</span>, 
          is currently a registered student at <strong>Islamic Azad University, Sanandaj Branch</strong>.
        </p>
        <p className="mb-6 indent-8">
          He/She is pursuing a <span className="font-bold">{data.degreeLevel}</span> in the field of <span className="font-bold">{data.major}</span>.
          This certificate confirms active enrollment for the <span className="font-bold">{data.academicYear}</span> academic year.
        </p>

        {data.isVirtual && (
          <div className="my-8 p-8 bg-red-50 border-[6px] border-double border-red-300 rounded-xl text-center relative overflow-hidden shadow-sm">
             <div className="relative z-10">
                <p className="text-red-700 font-bold text-xl uppercase tracking-widest mb-3 font-sans border-b-2 border-red-200 pb-2 inline-block">
                  Education Status
                </p>
                <p className="text-3xl font-black text-red-700 uppercase leading-relaxed font-sans tracking-tight">
                  ONLINE / DISTANCE
                  <br />
                  VIRTUAL STUDENT
                </p>
             </div>
          </div>
        )}

        <p className="mt-8">
          This certificate is issued at the specific request of the student for administrative purposes.
        </p>
      </div>

      {/* Footer / Signature */}
      <div className="relative z-10 mt-auto pt-12 grid grid-cols-2 gap-8">
        <div className="flex flex-col items-center justify-end opacity-0">
          {/* Spacer */}
        </div>
        
        <div className="relative flex flex-col items-center justify-center p-4">
          {/* Digital Stamp Simulation */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-80 rotate-[-15deg] translate-x-6 -translate-y-8">
            <div className="w-40 h-40 rounded-full border-4 border-blue-900 flex items-center justify-center relative p-1">
              <div className="w-full h-full rounded-full border border-blue-900 flex items-center justify-center">
                 <div className="text-[10px] text-blue-900 font-bold uppercase tracking-widest text-center w-24">
                   Islamic Azad University<br/>Sanandaj Branch<br/>Official Seal
                 </div>
              </div>
            </div>
          </div>

          {/* Signature */}
          <div className="relative z-10 mb-2 font-handwriting text-3xl text-blue-900 -rotate-6">
            Dr. M. Ahmadi
          </div>
          <div className="w-48 h-px bg-slate-900 mb-2"></div>
          <p className="font-bold text-slate-900">Vice Chancellor for Education</p>
          <p className="text-xs text-slate-500">Sanandaj Branch</p>
        </div>
      </div>

      {/* Bottom Legal Text */}
      <div className="mt-8 pt-4 border-t border-slate-200 text-center">
        <p className="text-[10px] text-slate-400 font-sans uppercase tracking-widest">
          Valid without alteration • Islamic Azad University • Sanandaj Branch
        </p>
      </div>
    </div>
  );
};
