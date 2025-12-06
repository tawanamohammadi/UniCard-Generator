
import React, { useRef } from 'react';
import { StudentData } from '../types';
import { generateStudentProfile } from '../services/geminiService';

interface EditorProps {
  data: StudentData;
  onChange: (data: StudentData) => void;
  isLoading: boolean;
  setLoading: (loading: boolean) => void;
}

export const CardEditor: React.FC<EditorProps> = ({ data, onChange, isLoading, setLoading }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleChange = (field: keyof StudentData, value: string | boolean) => {
    onChange({ ...data, [field]: value });
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        onChange({ ...data, photoUrl: reader.result as string });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleGenerate = async () => {
    setLoading(true);
    try {
      const newData = await generateStudentProfile();
      onChange({ ...data, ...newData });
    } catch (error) {
      alert("Failed to generate profile. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-lg font-bold text-gray-800 flex items-center gap-2">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" /></svg>
          Student Details
        </h3>
        <button
          onClick={handleGenerate}
          disabled={isLoading}
          className="flex items-center gap-2 px-3 py-1.5 bg-gradient-to-r from-purple-500 to-indigo-600 text-white text-sm font-medium rounded-lg hover:shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isLoading ? (
            <svg className="animate-spin h-4 w-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
          ) : (
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
          )}
          Auto-Fill with AI
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Personal Info */}
        <div>
          <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">First Name</label>
          <input
            type="text"
            className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
            value={data.firstName}
            onChange={(e) => handleChange('firstName', e.target.value)}
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">Last Name</label>
          <input
            type="text"
            className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
            value={data.lastName}
            onChange={(e) => handleChange('lastName', e.target.value)}
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">Father's Name</label>
          <input
            type="text"
            className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
            value={data.fatherName}
            onChange={(e) => handleChange('fatherName', e.target.value)}
          />
        </div>
        
        <div>
          <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">National ID</label>
          <input
            type="text"
            className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all font-mono"
            value={data.nationalId}
            onChange={(e) => handleChange('nationalId', e.target.value)}
          />
        </div>

        {/* Academic Info */}
        <div className="md:col-span-2 pt-2 border-t border-gray-100 mt-2">
            <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">Academic Details</h4>
        </div>

        <div>
          <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">Student ID</label>
          <input
            type="text"
            className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all font-mono"
            value={data.studentId}
            onChange={(e) => handleChange('studentId', e.target.value)}
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">Degree Level</label>
           <select 
             className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
             value={data.degreeLevel}
             onChange={(e) => handleChange('degreeLevel', e.target.value)}
           >
             <option>Associate's Degree</option>
             <option>Bachelor's Degree</option>
             <option>Master's Degree</option>
             <option>PhD</option>
             <option>Post-Doc</option>
           </select>
        </div>

        <div className="md:col-span-2">
          <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">Major / Field of Study</label>
          <input
            type="text"
            className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
            value={data.major}
            onChange={(e) => handleChange('major', e.target.value)}
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">Academic Year</label>
          <input
            type="text"
            placeholder="e.g. 2024-2025"
            className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all font-mono"
            value={data.academicYear}
            onChange={(e) => handleChange('academicYear', e.target.value)}
          />
        </div>
        
        <div>
           <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">Card Expiry</label>
           <input
            type="text"
            placeholder="YYYY/MM/DD"
            className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all font-mono"
            value={data.expiryDate}
            onChange={(e) => handleChange('expiryDate', e.target.value)}
          />
        </div>

        {/* Certificate Specific */}
        <div className="md:col-span-2 pt-2 border-t border-gray-100 mt-2">
            <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">Certificate Settings</h4>
        </div>
        
        <div>
          <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">Certificate Date</label>
          <input
            type="text"
            placeholder="YYYY/MM/DD"
            className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all font-mono"
            value={data.issueDate}
            onChange={(e) => handleChange('issueDate', e.target.value)}
          />
        </div>

        <div className="md:col-span-2 mt-4 p-4 border-2 border-red-200 rounded-lg bg-red-50">
           <label className="flex items-center gap-3 cursor-pointer">
             <input 
               type="checkbox" 
               checked={data.isVirtual}
               onChange={(e) => handleChange('isVirtual', e.target.checked)}
               className="w-6 h-6 text-red-600 rounded focus:ring-red-500 border-gray-300"
             />
             <div className="flex flex-col">
                <span className="text-sm font-bold text-red-900">Online / Virtual Student</span>
                <span className="text-xs text-red-600">Check this box to show the "Virtual Student" status on the card and certificate.</span>
             </div>
           </label>
        </div>

        <div className="md:col-span-2 mt-4 pt-4 border-t border-gray-100">
          <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">Student Photo (For ID Card)</label>
          <div className="flex items-center gap-4">
            <button 
              onClick={() => fileInputRef.current?.click()}
              className="px-4 py-2 bg-gray-100 text-gray-700 hover:bg-gray-200 rounded-lg text-sm font-medium transition-colors border border-gray-300"
            >
              Upload Photo
            </button>
            <input 
              ref={fileInputRef}
              type="file" 
              accept="image/*" 
              onChange={handleFileChange}
              className="hidden"
            />
            {data.photoUrl && (
               <button 
                onClick={() => onChange({...data, photoUrl: null})}
                className="text-red-500 text-sm hover:underline"
               >
                 Remove
               </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
