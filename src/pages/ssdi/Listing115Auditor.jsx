import { useState } from 'react';
import { Stethoscope, CheckCircle, AlertCircle, ArrowRight } from 'lucide-react';
import ChapterPage from './ChapterPage.jsx';

export default function Listing115Auditor() {
  const [evidence, setEvidence] = useState({
    neuroPain: false,
    motionLimits: false,
    motorLoss: false,
    slrTest: false,
  });

  const allMet = Object.values(evidence).every(Boolean);

  return (
    <ChapterPage slug="listing-1-15-auditor">
      <h1 className="font-serif text-3xl font-bold text-navy m-0 mb-6">Listing 1.15 Clinical Dossier Audit</h1>
      
      <p className="text-lg leading-relaxed m-0 mb-8">
        Use this tool to see if your medical file currently contains the four "pillars" required for a presumptive allowance under SSA Listing 1.15 (Spinal Stenosis).
      </p>

      <div className="bg-white rounded-2xl shadow-card border border-gray-100 p-8 space-y-6">
        {[
          { id: 'neuroPain', label: 'Neuro-anatomic distribution of pain' },
          { id: 'motionLimits', label: 'Limitation of motion of the spine' },
          { id: 'motorLoss', label: 'Motor loss (atrophy/weakness) with sensory or reflex loss' },
          { id: 'slrTest', label: 'Positive straight-leg raising (SLR) test (sitting and supine)' },
        ].map((item) => (
          <div key={item.id} className="flex items-start gap-4">
            <input
              type="checkbox"
              className="mt-1.5 h-5 w-5 rounded border-gray-300 text-gold focus:ring-gold"
              checked={evidence[item.id]}
              onChange={() => setEvidence(prev => ({ ...prev, [item.id]: !prev[item.id] }))}
            />
            <label className="text-navy font-medium">{item.label}</label>
          </div>
        ))}
      </div>

      <div className={`mt-8 p-6 rounded-xl ${allMet ? 'bg-green-50 border border-green-200' : 'bg-amber-50 border border-amber-200'}`}>
        <div className="flex items-center gap-3 mb-2">
          {allMet ? <CheckCircle className="text-green-600" /> : <AlertCircle className="text-amber-600" />}
          <h3 className="font-bold text-lg">{allMet ? 'Clinical Pillars Met' : 'Evidence Gaps Detected'}</h3>
        </div>
        <p className="text-sm">
          {allMet 
            ? 'Your file currently contains all four clinical pillars for Listing 1.15. Ensure your treating physician has documented these in your formal medical record.'
            : 'Your file is missing one or more required clinical pillars for Listing 1.15. Please discuss these gaps with your specialist at your next appointment.'}
        </p>
      </div>
    </ChapterPage>
  );
}
