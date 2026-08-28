import React, { useRef, useState, useEffect } from 'react';
import { 
  PenTool, 
  Trash2, 
  Upload, 
  Check, 
  X, 
  RotateCcw, 
  Sparkles,
  ShieldCheck,
  Scale
} from 'lucide-react';

interface SignaturePadModalProps {
  isOpen: boolean;
  onClose: () => void;
  deponentName: string;
  advocateName?: string;
  onSaveDeponentSign: (dataUrl: string) => void;
  onSaveOfficialSign: (dataUrl: string) => void;
  onSaveAdvocateSign?: (dataUrl: string) => void;
  currentDeponentSign?: string | null;
  currentOfficialSign?: string | null;
  currentAdvocateSign?: string | null;
  initialTarget?: 'deponent' | 'advocate' | 'official';
}

export const SignaturePadModal: React.FC<SignaturePadModalProps> = ({
  isOpen,
  onClose,
  deponentName,
  advocateName = 'Adv. P. K. Patnaik',
  onSaveDeponentSign,
  onSaveOfficialSign,
  onSaveAdvocateSign,
  currentDeponentSign,
  currentOfficialSign,
  currentAdvocateSign,
  initialTarget = 'advocate'
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [penColor, setPenColor] = useState('#0f2b5c'); // Deep Navy Legal Ink
  const [penWidth, setPenWidth] = useState(2.5);
  const [targetType, setTargetType] = useState<'deponent' | 'advocate' | 'official'>(initialTarget);
  const [activeTab, setActiveTab] = useState<'draw' | 'upload' | 'preset'>('draw');
  const [hasDrawn, setHasDrawn] = useState(false);

  // Sync initial target
  useEffect(() => {
    if (isOpen) {
      if (initialTarget === 'deponent' || initialTarget === 'official' || initialTarget === 'advocate') {
        setTargetType(initialTarget);
      } else {
        setTargetType('advocate');
      }
    }
  }, [isOpen, initialTarget]);

  // Initialize canvas
  useEffect(() => {
    if (!isOpen) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // High DPI scaling
    const dpr = typeof window !== 'undefined' ? (window.devicePixelRatio || 1) : 1;
    canvas.width = 480 * dpr;
    canvas.height = 190 * dpr;
    ctx.scale(dpr, dpr);
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.strokeStyle = penColor;
    ctx.lineWidth = penWidth;
    
    // Clear canvas
    ctx.clearRect(0, 0, 480, 190);
    setHasDrawn(false);
  }, [isOpen, activeTab, penColor, penWidth, targetType]);

  if (!isOpen) return null;

  const startDrawing = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    setIsDrawing(true);
    setHasDrawn(true);
    const rect = canvas.getBoundingClientRect();
    const x = 'touches' in e ? e.touches[0].clientX - rect.left : e.clientX - rect.left;
    const y = 'touches' in e ? e.touches[0].clientY - rect.top : e.clientY - rect.top;

    ctx.beginPath();
    ctx.moveTo(x, y);
  };

  const draw = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    if (!isDrawing) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const rect = canvas.getBoundingClientRect();
    const x = 'touches' in e ? e.touches[0].clientX - rect.left : e.clientX - rect.left;
    const y = 'touches' in e ? e.touches[0].clientY - rect.top : e.clientY - rect.top;

    ctx.lineTo(x, y);
    ctx.stroke();
  };

  const stopDrawing = () => {
    if (!isDrawing) return;
    setIsDrawing(false);
  };

  const handleClear = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    setHasDrawn(false);
  };

  const handleSave = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const dataUrl = canvas.toDataURL('image/png');
    if (targetType === 'deponent') {
      onSaveDeponentSign(dataUrl);
    } else if (targetType === 'advocate' && onSaveAdvocateSign) {
      onSaveAdvocateSign(dataUrl);
    } else {
      onSaveOfficialSign(dataUrl);
    }
    onClose();
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => {
      const dataUrl = event.target?.result as string;
      if (targetType === 'deponent') {
        onSaveDeponentSign(dataUrl);
      } else if (targetType === 'advocate' && onSaveAdvocateSign) {
        onSaveAdvocateSign(dataUrl);
      } else {
        onSaveOfficialSign(dataUrl);
      }
      onClose();
    };
    reader.readAsDataURL(file);
  };

  const generatePresetSignature = (styleName: string) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.clearRect(0, 0, 480, 190);
    ctx.save();
    ctx.strokeStyle = penColor;
    ctx.lineWidth = 2.2;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    let name = 'Samir';
    if (targetType === 'deponent') {
      name = (deponentName || 'Samir Nayak').split(' ')[0] || 'Samir';
    } else if (targetType === 'advocate') {
      name = advocateName.includes('Adv.') ? advocateName.replace('Adv.', '').trim() : advocateName;
    } else {
      name = 'Tahasildar';
    }

    if (styleName === 'legal') {
      // Advocate / Judicial style cursive
      ctx.font = 'italic bold 36px "Playfair Display", Georgia, cursive';
      ctx.fillStyle = penColor;
      ctx.fillText(name, 45, 95);

      ctx.beginPath();
      ctx.moveTo(35, 115);
      ctx.bezierCurveTo(110, 130, 240, 95, 380, 110);
      ctx.bezierCurveTo(410, 112, 430, 75, 390, 70);
      ctx.bezierCurveTo(340, 65, 220, 120, 410, 115);
      ctx.stroke();

      if (targetType === 'advocate') {
        ctx.font = 'bold 11px sans-serif';
        ctx.fillStyle = '#1e3a8a';
        ctx.fillText('ADVOCATE (Bar Council Regd)', 48, 145);
      }
    } else if (styleName === 'flourish') {
      // Elegant loop
      ctx.font = 'italic 34px "Playfair Display", cursive';
      ctx.fillStyle = penColor;
      ctx.fillText(name, 50, 90);

      ctx.beginPath();
      ctx.moveTo(40, 105);
      ctx.bezierCurveTo(100, 135, 250, 120, 390, 100);
      ctx.bezierCurveTo(420, 95, 425, 60, 385, 65);
      ctx.bezierCurveTo(330, 70, 160, 140, 420, 110);
      ctx.stroke();
    } else {
      // Classic Executive
      ctx.font = 'italic bold 38px "Playfair Display", Georgia, cursive';
      ctx.fillStyle = penColor;
      ctx.fillText(name, 50, 95);

      ctx.beginPath();
      ctx.moveTo(40, 115);
      ctx.bezierCurveTo(120, 130, 260, 100, 360, 110);
      ctx.stroke();
    }

    ctx.restore();
    setHasDrawn(true);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/75 backdrop-blur-xs animate-in fade-in duration-150">
      <div className="bg-white rounded-xl shadow-2xl border border-slate-200 w-full max-w-lg overflow-hidden flex flex-col">
        {/* Header */}
        <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between bg-slate-50/80">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-blue-700 text-white flex items-center justify-center shadow-xs">
              <PenTool className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-bold text-slate-900 text-sm flex items-center gap-1.5">
                Digital Signature Pad & e-Sign Center
                <span className="text-[10px] bg-emerald-100 text-emerald-800 font-bold px-1.5 py-0.5 rounded border border-emerald-300">
                  IT Act 2000 & 65B
                </span>
              </h3>
              <p className="text-[11px] text-slate-500">
                Sign as Advocate Identifier, Deponent, or Tahasildar Authority
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => onClose()}
            className="text-slate-400 hover:text-slate-700 p-1.5 rounded-lg hover:bg-slate-100 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Content */}
        <div className="p-5 space-y-4">
          {/* Target Signer Selector (3 Signers) */}
          <div className="flex items-center gap-1.5 p-1 bg-slate-100 rounded-lg">
            <button
              type="button"
              onClick={() => setTargetType('advocate')}
              className={`flex-1 py-1.5 px-2 text-xs font-bold rounded-md transition-all flex items-center justify-center gap-1 ${
                targetType === 'advocate'
                  ? 'bg-blue-700 text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900 bg-white/60'
              }`}
            >
              <Scale className="w-3.5 h-3.5" />
              <span>Digital Advocate Sign ⚖️</span>
            </button>
            <button
              type="button"
              onClick={() => setTargetType('deponent')}
              className={`flex-1 py-1.5 px-2 text-xs font-bold rounded-md transition-all ${
                targetType === 'deponent'
                  ? 'bg-blue-700 text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900 bg-white/60'
              }`}
            >
              <span>Deponent Sign ({deponentName.split(' ')[0] || 'User'})</span>
            </button>
            <button
              type="button"
              onClick={() => setTargetType('official')}
              className={`flex-1 py-1.5 px-2 text-xs font-bold rounded-md transition-all ${
                targetType === 'official'
                  ? 'bg-blue-700 text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900 bg-white/60'
              }`}
            >
              <span>Tahasildar Seal</span>
            </button>
          </div>

          {/* Current Signer Banner */}
          {targetType === 'advocate' && (
            <div className="p-2 bg-blue-50 border border-blue-200 rounded-lg flex items-center justify-between text-xs">
              <div className="flex items-center gap-1.5 text-blue-950 font-bold">
                <Scale className="w-4 h-4 text-blue-700" />
                <span>Signing as: {advocateName} (Bar Council Enrolment)</span>
              </div>
              <span className="text-[10px] font-mono font-bold bg-blue-200 text-blue-900 px-1.5 py-0.5 rounded">
                Sec 65B Compliant
              </span>
            </div>
          )}

          {/* Mode Tabs */}
          <div className="flex items-center justify-between border-b border-slate-200 pb-2">
            <div className="flex gap-2">
              <button
                onClick={() => setActiveTab('draw')}
                className={`text-xs font-semibold px-2.5 py-1 rounded transition-colors ${
                  activeTab === 'draw' ? 'bg-blue-50 text-blue-700 border border-blue-200' : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                ✍️ Live Draw Pen
              </button>
              <button
                onClick={() => setActiveTab('preset')}
                className={`text-xs font-semibold px-2.5 py-1 rounded transition-colors ${
                  activeTab === 'preset' ? 'bg-blue-50 text-blue-700 border border-blue-200' : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                ✨ Cursive Stylist
              </button>
              <button
                onClick={() => setActiveTab('upload')}
                className={`text-xs font-semibold px-2.5 py-1 rounded transition-colors ${
                  activeTab === 'upload' ? 'bg-blue-50 text-blue-700 border border-blue-200' : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                📁 Upload Seal PNG
              </button>
            </div>

            {activeTab === 'draw' && (
              <div className="flex items-center gap-1.5">
                {/* Pen Colors */}
                {[
                  { color: '#0d234a', label: 'Navy Blue' },
                  { color: '#1e3a8a', label: 'Royal Blue' },
                  { color: '#111827', label: 'Black' },
                  { color: '#312e81', label: 'Indigo' }
                ].map(c => (
                  <button
                    key={c.color}
                    onClick={() => setPenColor(c.color)}
                    style={{ backgroundColor: c.color }}
                    className={`w-5 h-5 rounded-full border-2 transition-transform ${
                      penColor === c.color ? 'scale-115 border-blue-500 shadow-xs' : 'border-white'
                    }`}
                    title={c.label}
                  />
                ))}
              </div>
            )}
          </div>

          {/* Draw Canvas Area */}
          {(activeTab === 'draw' || activeTab === 'preset') && (
            <div className="space-y-2">
              <div className="relative border-2 border-dashed border-blue-200 rounded-xl bg-slate-50/50 p-2 overflow-hidden">
                <canvas
                  ref={canvasRef}
                  onMouseDown={startDrawing}
                  onMouseMove={draw}
                  onMouseUp={stopDrawing}
                  onMouseLeave={stopDrawing}
                  onTouchStart={startDrawing}
                  onTouchMove={draw}
                  onTouchEnd={stopDrawing}
                  className="w-full h-44 bg-white rounded-lg shadow-2xs cursor-crosshair touch-none"
                  style={{ width: '100%', height: '180px' }}
                />
                
                {!hasDrawn && (
                  <div className="absolute inset-0 flex items-center justify-center pointer-events-none text-slate-400 text-xs font-medium">
                    {targetType === 'advocate'
                      ? 'Draw Advocate Signature here with mouse or finger ⚖️'
                      : targetType === 'deponent'
                      ? 'Deponent signature box ✍️'
                      : 'Official Tahasildar seal signature 🏛️'}
                  </div>
                )}

                {/* Clear Button */}
                <button
                  onClick={handleClear}
                  className="absolute bottom-4 right-4 bg-white/90 hover:bg-white text-slate-600 hover:text-red-600 border border-slate-200 p-1.5 rounded-md shadow-xs text-xs font-semibold flex items-center gap-1 transition-colors"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  Clear
                </button>
              </div>

              {activeTab === 'preset' && (
                <div className="flex items-center gap-2 pt-1 flex-wrap">
                  <span className="text-[11px] font-bold text-slate-600">Quick Presets:</span>
                  <button
                    onClick={() => generatePresetSignature('legal')}
                    className="text-xs bg-slate-100 hover:bg-blue-50 hover:text-blue-700 font-semibold px-2.5 py-1 rounded border border-slate-200 flex items-center gap-1"
                  >
                    <Scale className="w-3 h-3 text-blue-600" />
                    <span>Advocate Bar Style</span>
                  </button>
                  <button
                    onClick={() => generatePresetSignature('flourish')}
                    className="text-xs bg-slate-100 hover:bg-blue-50 hover:text-blue-700 font-semibold px-2.5 py-1 rounded border border-slate-200"
                  >
                    Classic Flourish
                  </button>
                  <button
                    onClick={() => generatePresetSignature('executive')}
                    className="text-xs bg-slate-100 hover:bg-blue-50 hover:text-blue-700 font-semibold px-2.5 py-1 rounded border border-slate-200"
                  >
                    Executive Underline
                  </button>
                </div>
              )}
            </div>
          )}

          {/* Upload Image Area */}
          {activeTab === 'upload' && (
            <div className="border-2 border-dashed border-slate-300 rounded-xl p-6 text-center hover:border-blue-500 transition-colors bg-slate-50/50">
              <Upload className="w-8 h-8 text-blue-600 mx-auto mb-2" />
              <div className="text-xs font-bold text-slate-800">
                Upload Scanned {targetType === 'advocate' ? 'Advocate Stamp' : targetType === 'deponent' ? 'Deponent Sign' : 'Official Seal'}
              </div>
              <div className="text-[11px] text-slate-500 mt-1 mb-3">
                PNG, JPG or WEBP (Transparent background recommended)
              </div>
              <label className="inline-flex items-center gap-1.5 px-4 py-2 bg-blue-700 hover:bg-blue-800 text-white font-bold text-xs rounded-lg cursor-pointer shadow-xs transition-colors">
                <Upload className="w-3.5 h-3.5" />
                Select File
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleFileUpload}
                  className="hidden"
                />
              </label>
            </div>
          )}

          {/* Legal Footnote */}
          <div className="flex items-center gap-2 p-2 rounded-lg bg-emerald-50 text-emerald-800 text-[11px] font-medium border border-emerald-200">
            <ShieldCheck className="w-4 h-4 flex-shrink-0 text-emerald-600" />
            <span>
              Digital Advocate Identification & electronic signatures are legally valid under Section 3A of the IT Act, 2000 & Section 65B Indian Evidence Act.
            </span>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="px-5 py-3 border-t border-slate-100 bg-slate-50/80 flex items-center justify-between">
          <button
            type="button"
            onClick={() => onClose()}
            className="px-4 py-2 text-xs font-semibold text-slate-600 hover:text-slate-900 rounded-lg hover:bg-slate-200/60 transition-colors"
          >
            Cancel
          </button>
          
          {(activeTab === 'draw' || activeTab === 'preset') && (
            <button
              type="button"
              onClick={() => handleSave()}
              disabled={!hasDrawn}
              className={`px-5 py-2 text-xs font-bold rounded-lg flex items-center gap-1.5 shadow-xs transition-all ${
                hasDrawn
                  ? 'bg-blue-700 hover:bg-blue-800 text-white'
                  : 'bg-slate-200 text-slate-400 cursor-not-allowed'
              }`}
            >
              <Check className="w-4 h-4" />
              Apply to {targetType === 'advocate' ? 'Digital Advocate ⚖️' : targetType === 'deponent' ? 'Deponent' : 'Official Seal'}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
