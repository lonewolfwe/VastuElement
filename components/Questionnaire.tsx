import React from 'react';
import { VastuDetails } from '../types';
import { HelpCircle } from 'lucide-react';

interface QuestionnaireProps {
  data: VastuDetails;
  onChange: (field: keyof VastuDetails, value: string) => void;
}

// Marathi Directions Mapping
const DIRECTIONS_MARATHI = [
  { val: "North", label: "उत्तर (North)" },
  { val: "North-East", label: "ईशान्य (North-East)" },
  { val: "East", label: "पूर्व (East)" },
  { val: "South-East", label: "आग्नेय (South-East)" },
  { val: "South", label: "दक्षिण (South)" },
  { val: "South-West", label: "नैऋत्य (South-West)" },
  { val: "West", label: "पश्चिम (West)" },
  { val: "North-West", label: "वायव्य (North-West)" }
];

const Questionnaire: React.FC<QuestionnaireProps> = ({ data, onChange }) => {
  
  const renderDirectionSelect = (label: string, field: keyof VastuDetails, tooltip?: string) => (
    <div className="flex flex-col gap-1">
      <div className="flex items-center gap-2">
        <label className="text-sm font-semibold text-gray-700">{label}</label>
        {tooltip && (
          <div className="group relative">
            <HelpCircle size={14} className="text-gray-400 cursor-help" />
            <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-48 bg-gray-800 text-white text-xs p-2 rounded hidden group-hover:block z-10">
              {tooltip}
            </div>
          </div>
        )}
      </div>
      <select 
        value={data[field] as string}
        onChange={(e) => onChange(field, e.target.value)}
        className="border border-gray-300 rounded-lg p-2.5 focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none bg-white transition-all w-full"
      >
        <option value="">दिशा निवडा (Select Direction)</option>
        {DIRECTIONS_MARATHI.map(dir => (
          <option key={dir.val} value={dir.label}>{dir.label}</option>
        ))}
      </select>
    </div>
  );

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 animate-in fade-in zoom-in duration-300">
      <div className="space-y-6">
        <h3 className="text-lg font-serif font-bold text-orange-800 border-b border-orange-100 pb-2">प्राथमिक दिशा (Primary Directions)</h3>
        
        {renderDirectionSelect("घराची मुख्य दिशा (Facing Direction)", "facingDirection", "घरातून बाहेर पाहताना समोरची दिशा")}
        {renderDirectionSelect("मुख्य दरवाजाचे स्थान (Entrance Location)", "entranceLocation", "मुख्य दरवाजा कोणत्या झोनमध्ये आहे?")}
      </div>

      <div className="space-y-6">
        <h3 className="text-lg font-serif font-bold text-orange-800 border-b border-orange-100 pb-2">खोल्यांची रचना (Room Placements)</h3>
        
        {renderDirectionSelect("स्वयंपाकघर (Kitchen)", "kitchen", "आदर्श: आग्नेय (Fire Zone)")}
        {renderDirectionSelect("मुख्य बेडरूम (Master Bedroom)", "masterBedroom", "आदर्श: नैऋत्य (Earth Zone)")}
        {renderDirectionSelect("देवघर (Pooja Room)", "poojaRoom", "आदर्श: ईशान्य (Water Zone)")}
        {renderDirectionSelect("शौचालय / बाथरूम (Toilets)", "toilet", "ईशान्य आणि ब्रह्मस्थान टाळा")}
      </div>

      <div className="col-span-1 md:col-span-2 space-y-6 mt-4">
        <h3 className="text-lg font-serif font-bold text-orange-800 border-b border-orange-100 pb-2">वास्तु रचना (Structural Details)</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
           <div className="flex flex-col gap-1">
            <label className="text-sm font-semibold text-gray-700">घराचा आकार (Shape)</label>
            <select 
              value={data.shape}
              onChange={(e) => onChange('shape', e.target.value)}
              className="border border-gray-300 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-orange-500 w-full"
            >
              <option value="">आकार निवडा</option>
              <option value="Square">चौरस (Square)</option>
              <option value="Rectangular">आयताकृती (Rectangular)</option>
              <option value="L-Shaped">L-आकार (L-Shaped)</option>
              <option value="Irregular">अनियमित (Irregular)</option>
              <option value="Triangular">त्रिकोणी (Triangular)</option>
            </select>
          </div>

          <div className="flex flex-col gap-1">
            <label className="text-sm font-semibold text-gray-700">ब्रह्मस्थान (Center Status)</label>
            <select 
              value={data.brahmasthan}
              onChange={(e) => onChange('brahmasthan', e.target.value)}
              className="border border-gray-300 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-orange-500 w-full"
            >
              <option value="">निवडा</option>
              <option value="Empty/Open">मोकळे (Empty / Open)</option>
              <option value="Heavy Furniture">जड फर्निचर (Heavy Furniture)</option>
              <option value="Pillar/Wall">खांब किंवा भिंत (Pillar/Wall)</option>
              <option value="Toilet/Kitchen">शौचालय किंवा किचन (Toilet/Kitchen)</option>
            </select>
          </div>

          <div className="flex flex-col gap-1">
            <label className="text-sm font-semibold text-gray-700">आरसा (Mirrors)</label>
            <input 
              type="text"
              placeholder="उदा. मुख्य दरवाजासमोर, बेडसमोर..."
              value={data.mirrors}
              onChange={(e) => onChange('mirrors', e.target.value)}
              className="border border-gray-300 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-orange-500 w-full"
            />
          </div>

           <div className="flex flex-col gap-1">
            <label className="text-sm font-semibold text-gray-700">हवा आणि प्रकाश (Ventilation)</label>
            <select 
              value={data.ventilation}
              onChange={(e) => onChange('ventilation', e.target.value)}
              className="border border-gray-300 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-orange-500 w-full"
            >
              <option value="">निवडा</option>
              <option value="Good">उत्तम (Good)</option>
              <option value="Average">मध्यम (Average)</option>
              <option value="Poor">कमी (Poor)</option>
            </select>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Questionnaire;