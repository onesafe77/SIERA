import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
    ChevronRight,
    ChevronLeft,
    CheckCircle2,
    ClipboardList,
    // AlertCircle,
    Truck,
    Zap,
    Wind,
    Thermometer,
    Settings,
    LayoutGrid
} from 'lucide-react';

const steps = [
    { id: 1, title: 'Info Dasar', icon: ClipboardList },
    { id: 2, title: 'Mesin', icon: Settings },
    { id: 3, title: 'Under Carriage', icon: Truck },
    { id: 4, title: 'Attachment', icon: LayoutGrid },
    { id: 5, title: 'Cabin', icon: Wind }, // Using Wind for AC/Cabin environment
    { id: 6, title: 'Electrical', icon: Zap },
    { id: 7, title: 'Hydraulic', icon: Thermometer }, // Using Thermometer for fluid/pressure
    { id: 8, title: 'Review', icon: CheckCircle2 },
];

const P2HForm: React.FC = () => {
    const navigate = useNavigate();
    const [currentStep, setCurrentStep] = useState(1);
    const [formData, setFormData] = useState<any>({
        unitId: '',
        hm: '',
        location: '',
        engineOil: 'Good',
        radiator: 'Good',
        battery: 'Good',
        tracks: 'Good',
        rollers: 'Good',
        bucket: 'Good',
        lights: 'Good',
        ac: 'Good',
        hoses: 'Good',
        leaks: 'No',
        notes: ''
    });

    const handleNext = () => {
        if (currentStep < steps.length) {
            setCurrentStep(prev => prev + 1);
        } else {
            // Submit
            navigate('/dashboard');
        }
    };

    const handleBack = () => {
        if (currentStep > 1) {
            setCurrentStep(prev => prev - 1);
        }
    };

    const updateField = (field: string, value: string) => {
        setFormData((prev: any) => ({ ...prev, [field]: value }));
    };

    const renderStepContent = () => {
        switch (currentStep) {
            case 1: // Info Dasar
                return (
                    <div className="space-y-6 animate-fade-in">
                        <h2 className="text-xl font-bold text-slate-800 mb-4">Informasi Dasar Unit</h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-2">Unit ID / Code</label>
                                <input
                                    type="text"
                                    className="input-field"
                                    placeholder="e.g. DT-405"
                                    value={formData.unitId}
                                    onChange={(e) => updateField('unitId', e.target.value)}
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-2">Hour Meter (HM)</label>
                                <input
                                    type="number"
                                    className="input-field"
                                    placeholder="e.g. 12500.5"
                                    value={formData.hm}
                                    onChange={(e) => updateField('hm', e.target.value)}
                                />
                            </div>
                            <div className="md:col-span-2">
                                <label className="block text-sm font-medium text-slate-700 mb-2">Lokasi / Pit</label>
                                <input
                                    type="text"
                                    className="input-field"
                                    placeholder="e.g. Pit Utara, Bench 5"
                                    value={formData.location}
                                    onChange={(e) => updateField('location', e.target.value)}
                                />
                            </div>
                        </div>
                    </div>
                );
            case 2: // Pemeriksaan Mesin
                return (
                    <div className="space-y-6 animate-fade-in">
                        <h2 className="text-xl font-bold text-slate-800 mb-4">Pemeriksaan Mesin (Engine)</h2>
                        <div className="space-y-4">
                            <CheckItem label="Level Oli Mesin" field="engineOil" value={formData.engineOil} onChange={updateField} />
                            <CheckItem label="Air Radiator / Coolant" field="radiator" value={formData.radiator} onChange={updateField} />
                            <CheckItem label="Kondisi Fan Belt" field="fanBelt" value={formData.fanBelt || 'Good'} onChange={updateField} />
                            <CheckItem label="Suara Mesin (Noise)" field="engineNoise" value={formData.engineNoise || 'Normal'} onChange={updateField} options={['Normal', 'Abnormal']} />
                        </div>
                    </div>
                );
            case 3: // Undercarriage
                return (
                    <div className="space-y-6 animate-fade-in">
                        <h2 className="text-xl font-bold text-slate-800 mb-4">Pemeriksaan Under Carriage</h2>
                        <div className="space-y-4">
                            <CheckItem label="Kondisi Track / Ban" field="tracks" value={formData.tracks} onChange={updateField} />
                            <CheckItem label="Rollers (Carrier & Track)" field="rollers" value={formData.rollers} onChange={updateField} />
                            <CheckItem label="Sprocket & Idler" field="sprocket" value={formData.sprocket || 'Good'} onChange={updateField} />
                            <CheckItem label="Kekencangan Track" field="trackTension" value={formData.trackTension || 'Good'} onChange={updateField} />
                        </div>
                    </div>
                );
            case 4: // Attachment
                return (
                    <div className="space-y-6 animate-fade-in">
                        <h2 className="text-xl font-bold text-slate-800 mb-4">Pemeriksaan Attachment</h2>
                        <div className="space-y-4">
                            <CheckItem label="Kondisi Bucket / Blade" field="bucket" value={formData.bucket} onChange={updateField} />
                            <CheckItem label="Pins & Bushings" field="pins" value={formData.pins || 'Good'} onChange={updateField} />
                            <CheckItem label="Cylinder Arms" field="cylinders" value={formData.cylinders || 'Good'} onChange={updateField} />
                            <CheckItem label="Cutting Edge / Teeth" field="teeth" value={formData.teeth || 'Good'} onChange={updateField} />
                        </div>
                    </div>
                );
            case 5: // Cabin
                return (
                    <div className="space-y-6 animate-fade-in">
                        <h2 className="text-xl font-bold text-slate-800 mb-4">Pemeriksaan Cabin</h2>
                        <div className="space-y-4">
                            <CheckItem label="AC & Ventilasi" field="ac" value={formData.ac} onChange={updateField} />
                            <CheckItem label="Seat Belt & Kursi" field="seatBelt" value={formData.seatBelt || 'Good'} onChange={updateField} />
                            <CheckItem label="Kaca Spion & Jendela" field="mirrors" value={formData.mirrors || 'Good'} onChange={updateField} />
                            <CheckItem label="Instrument Panel / Dashboard" field="panel" value={formData.panel || 'Good'} onChange={updateField} />
                        </div>
                    </div>
                );
            case 6: // Electrical
                return (
                    <div className="space-y-6 animate-fade-in">
                        <h2 className="text-xl font-bold text-slate-800 mb-4">Pemeriksaan Electrical</h2>
                        <div className="space-y-4">
                            <CheckItem label="Lampu Utama (Headlamps)" field="headlamps" value={formData.headlamps || 'Good'} onChange={updateField} />
                            <CheckItem label="Lampu Kerja (Worklamps)" field="worklamps" value={formData.worklamps || 'Good'} onChange={updateField} />
                            <CheckItem label="Lampu Sein & Rem" field="signals" value={formData.signals || 'Good'} onChange={updateField} />
                            <CheckItem label="Battery / Accu" field="battery" value={formData.battery} onChange={updateField} />
                            <CheckItem label="Alarm Mundur" field="alarm" value={formData.alarm || 'Good'} onChange={updateField} />
                        </div>
                    </div>
                );
            case 7: // Hydraulic
                return (
                    <div className="space-y-6 animate-fade-in">
                        <h2 className="text-xl font-bold text-slate-800 mb-4">Pemeriksaan Hydraulic</h2>
                        <div className="space-y-4">
                            <CheckItem label="Hoses & Pipes (Kebocoran)" field="hoses" value={formData.hoses} onChange={updateField} />
                            <CheckItem label="Level Hydraulic Oil" field="hydraulicOil" value={formData.hydraulicOil || 'Good'} onChange={updateField} />
                            <CheckItem label="Control Levers" field="levers" value={formData.levers || 'Normal'} onChange={updateField} options={['Normal', 'Stiff', 'Loose']} />
                            <CheckItem label="Pompa Hydraulic (Suara)" field="pumpNoise" value={formData.pumpNoise || 'Normal'} onChange={updateField} options={['Normal', 'Abnormal']} />
                        </div>
                    </div>
                );
            case 8: // Review
                return (
                    <div className="space-y-6 animate-fade-in">
                        <div className="text-center mb-8">
                            <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                                <CheckCircle2 size={32} />
                            </div>
                            <h2 className="text-2xl font-bold text-slate-800">Ready to Submit?</h2>
                            <p className="text-slate-500">Please review your inspection details below.</p>
                        </div>

                        <div className="bg-slate-50 rounded-xl p-6 border border-slate-200 text-sm space-y-4">
                            <ReviewRow label="Unit ID" value={formData.unitId} />
                            <ReviewRow label="HM" value={formData.hm} />
                            <ReviewRow label="Location" value={formData.location} />
                            <div className="h-px bg-slate-200 my-4"></div>
                            <p className="font-semibold text-slate-700">Summary Issues:</p>
                            {/* Logic to show only non-good items would go here, for now static text */}
                            <p className="text-slate-500 italic">No critical issues reported.</p>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-2">Final Notes / Catatan Tambahan</label>
                            <textarea
                                className="input-field h-24"
                                placeholder="Any other observations..."
                                value={formData.notes}
                                onChange={(e) => updateField('notes', e.target.value)}
                            ></textarea>
                        </div>
                    </div>
                )
            default:
                return null;
        }
    };

    // const currentStepObj = steps.find(s => s.id === currentStep);

    return (
        <div className="min-h-screen bg-slate-50 flex flex-col">
            {/* Header / Nav */}
            <header className="bg-white border-b border-slate-200 px-6 py-4 sticky top-0 z-10">
                <div className="max-w-3xl mx-auto flex items-center justify-between">
                    <button onClick={() => navigate('/dashboard')} className="text-slate-500 hover:text-slate-800 font-medium flex items-center gap-2">
                        &larr; Cancel
                    </button>
                    <div className="font-bold text-slate-800">P2H Inspection</div>
                    <div className="w-16"></div> {/* Spacer for centering */}
                </div>
            </header>

            <div className="flex-1 max-w-3xl w-full mx-auto p-6">
                {/* Progress Bar */}
                <div className="mb-8">
                    <div className="flex items-center justify-between text-xs font-semibold text-slate-500 mb-2 uppercase tracking-wide">
                        <span>Step {currentStep} of {steps.length}</span>
                        <span>{Math.round((currentStep / steps.length) * 100)}% Completed</span>
                    </div>
                    <div className="h-2 bg-slate-200 rounded-full overflow-hidden">
                        <div
                            className="h-full bg-blue-600 transition-all duration-300 ease-out"
                            style={{ width: `${(currentStep / steps.length) * 100}%` }}
                        ></div>
                    </div>

                    {/* Step Indicators (Desktop) */}
                    <div className="hidden md:flex items-center justify-between mt-4">
                        {steps.map((step) => {
                            const isActive = step.id === currentStep;
                            const isCompleted = step.id < currentStep;

                            return (
                                <div key={step.id} className={`flex flex-col items-center gap-2 ${isActive ? 'text-blue-600' : isCompleted ? 'text-green-600' : 'text-slate-300'}`}>
                                    <div className={`w-8 h-8 rounded-full flex items-center justify-center border-2 transition-colors
                                        ${isActive ? 'border-blue-600 bg-blue-50' : isCompleted ? 'border-green-600 bg-green-50' : 'border-slate-200 bg-white'}
                                    `}>
                                        <step.icon size={14} />
                                    </div>
                                    <span className="text-[10px] font-bold uppercase">{step.title.split(' ')[0]}</span>
                                </div>
                            )
                        })}
                    </div>
                </div>

                {/* Form Card */}
                <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
                    <div className="p-6 md:p-8">
                        {renderStepContent()}
                    </div>

                    {/* Footer Actions */}
                    <div className="px-6 py-4 bg-slate-50 border-t border-slate-200 flex items-center justify-between">
                        <button
                            onClick={handleBack}
                            disabled={currentStep === 1}
                            className={`btn ${currentStep === 1 ? 'opacity-0 pointer-events-none' : 'btn-outline'}`}
                        >
                            <ChevronLeft size={18} /> Back
                        </button>

                        <button
                            onClick={handleNext}
                            className="btn btn-primary px-6"
                        >
                            {currentStep === steps.length ? 'Submit P2H' : 'Next Step'}
                            {currentStep !== steps.length && <ChevronRight size={18} />}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

// Helper Components
const CheckItem = ({ label, field, value, onChange, options = ['Good', 'Bad', 'N/A'] }: any) => (
    <div className="flex items-center justify-between p-4 rounded-lg border border-slate-100 bg-slate-50/50 hover:bg-slate-50 transition-colors">
        <span className="font-medium text-slate-700">{label}</span>
        <div className="flex gap-2">
            {options.map((opt: string) => (
                <button
                    key={opt}
                    onClick={() => onChange(field, opt)}
                    className={`px-3 py-1.5 rounded-md text-sm font-medium transition-all
                        ${value === opt
                            ? 'bg-blue-600 text-white shadow-md'
                            : 'bg-white text-slate-500 border border-slate-200 hover:border-blue-300 hover:text-blue-500'
                        }
                    `}
                >
                    {opt}
                </button>
            ))}
        </div>
    </div>
);

const ReviewRow = ({ label, value }: { label: string, value: string }) => (
    <div className="flex justify-between items-center py-1">
        <span className="text-slate-500">{label}</span>
        <span className="font-medium text-slate-900">{value || '-'}</span>
    </div>
);

export default P2HForm;
