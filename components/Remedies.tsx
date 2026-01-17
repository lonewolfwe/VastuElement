import React from 'react';
import { Defect, SelectedRemedy } from '../types';
import { CheckCircle2, AlertTriangle, AlertOctagon, Info } from 'lucide-react';

interface RemediesProps {
  defects: Defect[];
  selectedRemedies: SelectedRemedy[];
  onToggleRemedy: (defectId: string, remedyText: string) => void;
  isLoading: boolean;
}

const Remedies: React.FC<RemediesProps> = ({ defects, selectedRemedies, onToggleRemedy, isLoading }) => {
  
  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center space-y-4">
        <div className="w-16 h-16 border-4 border-orange-200 border-t-orange-600 rounded-full animate-spin"></div>
        <h3 className="text-xl font-serif text-gray-800">वास्तु विश्लेषण सुरू आहे...</h3>
        <p className="text-gray-500">कृपया थोडा वेळ प्रतीक्षा करा.</p>
      </div>
    );
  }

  if (defects.length === 0) {
    return (
      <div className="text-center py-10 bg-green-50 rounded-xl border border-green-200">
        <CheckCircle2 className="w-12 h-12 text-green-600 mx-auto mb-3" />
        <h3 className="text-lg font-bold text-green-800">कोणतेही मोठे दोष आढळले नाहीत!</h3>
        <p className="text-green-700">दिलेल्या माहितीनुसार तुमची वास्तू संतुलित असल्याचे दिसते.</p>
      </div>
    );
  }

  const getSeverityColor = (s: string) => {
    switch (s) {
      case 'High': return 'text-red-600 bg-red-50 border-red-200';
      case 'Medium': return 'text-orange-600 bg-orange-50 border-orange-200';
      default: return 'text-blue-600 bg-blue-50 border-blue-200';
    }
  };

  const getSeverityIcon = (s: string) => {
    switch (s) {
      case 'High': return <AlertOctagon size={20} />;
      case 'Medium': return <AlertTriangle size={20} />;
      default: return <Info size={20} />;
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-blue-50 p-4 rounded-lg border border-blue-100 mb-6">
        <p className="text-sm text-blue-800">
          <strong>सूचना:</strong> खाली दिलेले वास्तुदोष तपासा. तुम्हाला करायचे असलेले उपाय निवडा, जे अंतिम अहवालात समाविष्ट केले जातील.
        </p>
      </div>

      {defects.map((defect) => (
        <div key={defect.id} className="bg-white border border-gray-200 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow">
          <div className={`px-6 py-3 flex items-center justify-between border-b ${getSeverityColor(defect.severity)} bg-opacity-30`}>
            <div className="flex items-center gap-2 font-bold">
              {getSeverityIcon(defect.severity)}
              <span>{defect.area}</span>
            </div>
            <span className={`text-xs px-2 py-1 rounded-full border ${getSeverityColor(defect.severity)}`}>
              {defect.severity} तीव्रता
            </span>
          </div>
          
          <div className="p-6">
            <p className="text-gray-700 font-medium mb-4">{defect.issue}</p>
            
            <h4 className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-3">सुचवलेले उपाय (Remedies)</h4>
            <div className="space-y-3">
              {defect.suggestedRemedies.map((remedy, idx) => {
                const isSelected = selectedRemedies.some(sr => sr.defectId === defect.id && sr.remedy === remedy);
                return (
                  <label key={idx} className={`flex items-start gap-3 p-3 rounded-lg border cursor-pointer transition-colors ${isSelected ? 'bg-orange-50 border-orange-300' : 'bg-gray-50 border-gray-200 hover:bg-gray-100'}`}>
                    <div className={`mt-0.5 w-5 h-5 rounded border flex items-center justify-center flex-shrink-0 ${isSelected ? 'bg-orange-500 border-orange-500' : 'bg-white border-gray-400'}`}>
                      {isSelected && <CheckCircle2 size={14} className="text-white" />}
                    </div>
                    <input 
                      type="checkbox" 
                      className="hidden" 
                      checked={isSelected}
                      onChange={() => onToggleRemedy(defect.id, remedy)}
                    />
                    <span className={`text-sm ${isSelected ? 'text-gray-900 font-medium' : 'text-gray-600'}`}>{remedy}</span>
                  </label>
                );
              })}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Remedies;