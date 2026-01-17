import React, { useState } from 'react';
import { Compass, FileText, Layout, User, ChevronRight, ChevronLeft, Check } from 'lucide-react';
import LayoutEditor from './components/LayoutEditor';
import Questionnaire from './components/Questionnaire';
import Remedies from './components/Remedies';
import ConsultantForm from './components/ConsultantForm';
import FinalReport from './components/FinalReport';
import { AppState, VastuDetails, ConsultantProfile } from './types';
import { analyzeVastu } from './services/gemini';

// Initial State
const initialVastuDetails: VastuDetails = {
  facingDirection: '',
  entranceLocation: '',
  kitchen: '',
  masterBedroom: '',
  livingRoom: '',
  poojaRoom: '',
  toilet: '',
  shape: '',
  brahmasthan: '',
  mirrors: '',
  ventilation: ''
};

const initialConsultant: ConsultantProfile = {
  name: '',
  companyName: '',
  email: '',
  phone: ''
};

export default function App() {
  const [state, setState] = useState<AppState>({
    step: 1,
    layoutImage: null,
    compassRotation: 0,
    compassScale: 1.0,
    compassPosition: { x: 0, y: 0 },
    layoutScale: 1.0, // Initial layout zoom
    vastuDetails: initialVastuDetails,
    identifiedDefects: [],
    selectedRemedies: [],
    consultant: initialConsultant,
    isGeneratingAnalysis: false
  });

  const updateVastuDetails = (field: keyof VastuDetails, value: string) => {
    setState(prev => ({
      ...prev,
      vastuDetails: { ...prev.vastuDetails, [field]: value }
    }));
  };

  const updateConsultant = (field: keyof ConsultantProfile, value: string) => {
    setState(prev => ({
      ...prev,
      consultant: { ...prev.consultant, [field]: value }
    }));
  };

  const toggleRemedy = (defectId: string, remedy: string) => {
    setState(prev => {
      const exists = prev.selectedRemedies.find(r => r.defectId === defectId && r.remedy === remedy);
      if (exists) {
        return {
          ...prev,
          selectedRemedies: prev.selectedRemedies.filter(r => !(r.defectId === defectId && r.remedy === remedy))
        };
      } else {
        return {
          ...prev,
          selectedRemedies: [...prev.selectedRemedies, { defectId, remedy }]
        };
      }
    });
  };

  const handleNext = async () => {
    if (state.step === 2) {
      // Analyze before moving to Remedies (Step 3)
      setState(prev => ({ ...prev, isGeneratingAnalysis: true }));
      const defects = await analyzeVastu(state.vastuDetails);
      setState(prev => ({
        ...prev,
        identifiedDefects: defects,
        isGeneratingAnalysis: false,
        step: prev.step + 1
      }));
    } else {
      setState(prev => ({ ...prev, step: prev.step + 1 }));
    }
  };

  const handleBack = () => {
    setState(prev => ({ ...prev, step: prev.step - 1 }));
  };

  // Steps Configuration (Translated)
  const steps = [
    { id: 1, title: "नकाशा (Layout)", icon: <Layout size={20} /> },
    { id: 2, title: "माहिती (Details)", icon: <Compass size={20} /> },
    { id: 3, title: "उपाय (Remedies)", icon: <Check size={20} /> },
    { id: 4, title: "सल्लागार (Profile)", icon: <User size={20} /> },
    { id: 5, title: "अहवाल (Report)", icon: <FileText size={20} /> },
  ];

  const renderStepContent = () => {
    switch (state.step) {
      case 1:
        return (
          <LayoutEditor
            layoutImage={state.layoutImage}
            onImageUpload={(file) => {
              if (file) {
                const url = URL.createObjectURL(file);
                setState(prev => ({ ...prev, layoutImage: url }));
              } else {
                setState(prev => ({ ...prev, layoutImage: null }));
              }
            }}
            compassRotation={state.compassRotation}
            setCompassRotation={(deg) => setState(prev => ({ ...prev, compassRotation: deg }))}
            scale={state.compassScale}
            setScale={(s) => setState(prev => ({ ...prev, compassScale: s }))}
            position={state.compassPosition}
            setPosition={(p) => setState(prev => ({ ...prev, compassPosition: p }))}
            layoutScale={state.layoutScale}
            setLayoutScale={(s) => setState(prev => ({ ...prev, layoutScale: s }))}
          />
        );
      case 2:
        return (
          <Questionnaire
            data={state.vastuDetails}
            onChange={updateVastuDetails}
          />
        );
      case 3:
        return (
          <Remedies
            defects={state.identifiedDefects}
            selectedRemedies={state.selectedRemedies}
            onToggleRemedy={toggleRemedy}
            isLoading={state.isGeneratingAnalysis}
          />
        );
      case 4:
        return (
          <ConsultantForm
            data={state.consultant}
            onChange={updateConsultant}
          />
        );
      case 5:
        return <FinalReport state={state} />;
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-stone-50 text-gray-800 font-sans pb-24 md:pb-20">

      {/* Navigation Header (Hidden in Print) */}
      <nav className="bg-white border-b border-orange-100 shadow-sm sticky top-0 z-50 no-print">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-orange-600 rounded-lg flex items-center justify-center text-white font-bold font-serif">V</div>
              <span className="text-xl font-serif font-bold text-gray-900">Vastu Element</span>
            </div>

            {/* Desktop Stepper */}
            <div className="hidden md:flex items-center space-x-6">
              {steps.map((s, idx) => (
                <div key={s.id} className={`flex items-center gap-2 ${state.step === s.id ? 'text-orange-600 font-semibold' : 'text-gray-400'}`}>
                  <div className={`p-1.5 rounded-full ${state.step === s.id ? 'bg-orange-100' : 'bg-transparent'}`}>
                    {s.icon}
                  </div>
                  <span className="text-sm">{s.title}</span>
                  {idx < steps.length - 1 && <ChevronRight size={14} className="text-gray-300 ml-2" />}
                </div>
              ))}
            </div>

            {/* Mobile Step Indicator */}
            <div className="md:hidden text-sm font-medium text-orange-600 bg-orange-50 px-3 py-1 rounded-full">
              Step {state.step}/{steps.length}
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content Area */}
      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-6 md:py-8">
        {/* Mobile Title */}
        <div className="md:hidden mb-6 pb-2 border-b border-gray-200">
          <h2 className="text-lg font-bold text-gray-800 flex items-center gap-2">
            {steps.find(s => s.id === state.step)?.icon}
            {steps.find(s => s.id === state.step)?.title}
          </h2>
        </div>

        {renderStepContent()}
      </main>

      {/* Footer Navigation (Hidden in Print) */}
      {state.step < 5 && (
        <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-4 no-print z-50 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.1)]">
          <div className="max-w-5xl mx-auto flex justify-between items-center gap-4">
            <button
              onClick={handleBack}
              disabled={state.step === 1}
              className={`flex-1 md:flex-none flex items-center justify-center gap-2 px-6 py-3 rounded-lg border font-medium transition-colors ${state.step === 1 ? 'border-gray-100 text-gray-300 cursor-not-allowed bg-gray-50' : 'border-gray-300 text-gray-700 hover:bg-gray-50 bg-white'}`}
            >
              <ChevronLeft size={18} /> मागे (Back)
            </button>

            <button
              onClick={handleNext}
              disabled={state.isGeneratingAnalysis || (state.step === 1 && !state.layoutImage)}
              className="flex-[2] md:flex-none flex items-center justify-center gap-2 px-8 py-3 rounded-lg bg-orange-600 text-white font-medium hover:bg-orange-700 transition-shadow shadow-md disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {state.isGeneratingAnalysis ? 'प्रोसेसिंग...' : state.step === 4 ? 'अहवाल पहा (Report)' : 'पुढे (Next)'} <ChevronRight size={18} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}