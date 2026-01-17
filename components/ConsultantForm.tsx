import React from 'react';
import { ConsultantProfile } from '../types';

interface ConsultantFormProps {
  data: ConsultantProfile;
  onChange: (field: keyof ConsultantProfile, value: string) => void;
}

const ConsultantForm: React.FC<ConsultantFormProps> = ({ data, onChange }) => {
  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div className="text-center mb-8">
        <h3 className="text-xl font-serif font-bold text-gray-800">सल्लागार माहिती (Consultant Info)</h3>
        <p className="text-gray-500">अहवालावर दिसण्यासाठी तुमचा तपशील भरा.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="col-span-1 md:col-span-2 space-y-1">
          <label className="text-sm font-semibold text-gray-700">कंपनी / कन्सल्टंटचे नाव</label>
          <input 
            type="text"
            value={data.companyName}
            onChange={(e) => onChange('companyName', e.target.value)}
            className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-orange-500 outline-none"
            placeholder="उदा. वैदिक वास्तु सोल्युशन्स"
          />
        </div>

        <div className="space-y-1">
          <label className="text-sm font-semibold text-gray-700">तुमचे नाव</label>
          <input 
            type="text"
            value={data.name}
            onChange={(e) => onChange('name', e.target.value)}
            className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-orange-500 outline-none"
            placeholder="उदा. डॉ. ए. शर्मा"
          />
        </div>

        <div className="space-y-1">
          <label className="text-sm font-semibold text-gray-700">ईमेल (Email)</label>
          <input 
            type="email"
            value={data.email}
            onChange={(e) => onChange('email', e.target.value)}
            className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-orange-500 outline-none"
            placeholder="contact@vastu.com"
          />
        </div>

        <div className="space-y-1">
          <label className="text-sm font-semibold text-gray-700">फोन नंबर</label>
          <input 
            type="tel"
            value={data.phone}
            onChange={(e) => onChange('phone', e.target.value)}
            className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-orange-500 outline-none"
            placeholder="+91 98765 43210"
          />
        </div>
        
         <div className="space-y-1">
          <label className="text-sm font-semibold text-gray-700">लोगो URL (ऐच्छिक)</label>
          <input 
            type="text"
            value={data.logoUrl || ''}
            onChange={(e) => onChange('logoUrl', e.target.value)}
            className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-orange-500 outline-none"
            placeholder="https://..."
          />
        </div>
      </div>
    </div>
  );
};

export default ConsultantForm;