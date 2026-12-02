import React, { useState } from 'react';
import { X, Check, ShieldCheck, Upload, Glasses, ArrowRight, ArrowLeft, Info, HelpCircle } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { formatPrice, LENS_OPTIONS } from '../utils/helpers';
import Swal from 'sweetalert2';

const PrescriptionModal = ({ product, selectedColor, isOpen, onClose }) => {
  const { addToCart } = useCart();
  const { user } = useAuth();

  const [step, setStep] = useState(1); // 1: Select Lens, 2: Prescription Entry
  const [selectedLens, setSelectedLens] = useState(LENS_OPTIONS[0]);
  const [prescriptionType, setPrescriptionType] = useState('manual'); // 'manual', 'file', 'send_later'

  // Prescription values
  const [prescription, setPrescription] = useState({
    od_sph: '0.00',
    od_cyl: '0.00',
    od_axis: '0',
    od_add: '0.00',
    os_sph: '0.00',
    os_cyl: '0.00',
    os_axis: '0',
    os_add: '0.00',
    pd: '63',
    notes: '',
    prescriptionImageUrl: ''
  });

  const [uploadFileName, setUploadFileName] = useState('');

  if (!isOpen || !product) return null;

  const requiresPrescription = selectedLens.id !== 'frame_only' && selectedLens.id !== 'zero_power_blue_cut';

  const handleNext = () => {
    if (requiresPrescription) {
      setStep(2);
    } else {
      // Add directly to cart
      addToCart(product, selectedColor, selectedLens, { type: 'none' }, 1);
      onClose();
    }
  };

  const handleApplySavedPrescription = (saved) => {
    setPrescription({
      ...prescription,
      od_sph: saved.od_sph || '0.00',
      od_cyl: saved.od_cyl || '0.00',
      od_axis: saved.od_axis || '0',
      od_add: saved.od_add || '0.00',
      os_sph: saved.os_sph || '0.00',
      os_cyl: saved.os_cyl || '0.00',
      os_axis: saved.os_axis || '0',
      os_add: saved.os_add || '0.00',
      pd: saved.pd || '63',
      notes: saved.notes || ''
    });
    Swal.fire({
      icon: 'success',
      title: 'Prescription Applied',
      text: `Loaded values from "${saved.title}"`,
      timer: 1500,
      showConfirmButton: false,
      toast: true,
      position: 'top-end'
    });
  };

  const handleFinishAdd = () => {
    let finalPrescription = { type: 'none' };

    if (requiresPrescription) {
      if (prescriptionType === 'manual') {
        finalPrescription = {
          type: 'manual',
          ...prescription
        };
      } else if (prescriptionType === 'file') {
        finalPrescription = {
          type: 'file',
          prescriptionImageUrl: prescription.prescriptionImageUrl || 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=400',
          fileName: uploadFileName || 'Prescription_Document.pdf'
        };
      } else {
        finalPrescription = {
          type: 'send_later',
          notes: 'Customer will WhatsApp prescription after placing order.'
        };
      }
    }

    addToCart(product, selectedColor, selectedLens, finalPrescription, 1);
    onClose();
  };

  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      setUploadFileName(file.name);
      setPrescription((prev) => ({
        ...prev,
        prescriptionImageUrl: URL.createObjectURL(file)
      }));
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      <div
        className="fixed inset-0 bg-black/70 backdrop-blur-xs transition-opacity"
        onClick={onClose}
      />

      <div className="flex min-h-full items-center justify-center p-3 sm:p-6">
        <div className="relative bg-white rounded-3xl max-w-3xl w-full overflow-hidden shadow-2xl border border-stone-200">
          
          {/* Header */}
          <div className="p-5 sm:p-6 border-b border-stone-100 flex items-center justify-between bg-[#FCFBF9]">
            <div>
              <div className="flex items-center space-x-2 text-xs font-bold uppercase tracking-wider text-[#A87938]">
                <span>Step {step} of {requiresPrescription ? '2' : '1'}</span>
                <span>•</span>
                <span>{step === 1 ? 'Choose Lens Technology' : 'Enter Prescription Values'}</span>
              </div>
              <h3 className="font-serif text-xl sm:text-2xl font-bold text-stone-900 mt-0.5">
                {product.title}
              </h3>
            </div>

            <button
              onClick={onClose}
              className="p-2 text-stone-400 hover:text-stone-900 hover:bg-stone-100 rounded-full transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Step 1: Lens Packages */}
          {step === 1 && (
            <div className="p-5 sm:p-6 max-h-[70vh] overflow-y-auto space-y-3">
              <p className="text-xs text-stone-500 mb-2">
                All ChashmaWala lenses are manufactured with precision German surfacing technology, UV400 blocking, and anti-reflective scratch coatings.
              </p>

              <div className="grid grid-cols-1 gap-3">
                {LENS_OPTIONS.map((lens) => {
                  const isSelected = selectedLens.id === lens.id;
                  return (
                    <div
                      key={lens.id}
                      onClick={() => setSelectedLens(lens)}
                      className={`p-4 rounded-2xl border-2 transition-all cursor-pointer flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                        isSelected
                          ? 'border-[#C5A880] bg-[#FAF6F0] shadow-sm ring-1 ring-[#C5A880]'
                          : 'border-stone-200 hover:border-stone-300 bg-white'
                      }`}
                    >
                      <div className="flex items-start space-x-3.5">
                        <div
                          className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 mt-0.5 ${
                            isSelected ? 'bg-stone-900 text-white' : 'border border-stone-300'
                          }`}
                        >
                          {isSelected && <Check className="w-4 h-4 text-[#C5A880]" />}
                        </div>
                        <div>
                          <div className="flex items-center space-x-2">
                            <h4 className="font-semibold text-sm sm:text-base text-stone-900">
                              {lens.name}
                            </h4>
                            <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-stone-100 text-stone-600">
                              {lens.badge}
                            </span>
                          </div>
                          <p className="text-xs text-stone-500 mt-0.5">
                            {lens.idealFor}
                          </p>
                          <div className="flex flex-wrap gap-1.5 mt-2">
                            {lens.features.slice(0, 3).map((f, i) => (
                              <span key={i} className="text-[10px] px-2 py-0.5 rounded bg-stone-100 text-stone-700">
                                ✓ {f}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>

                      <div className="text-right sm:shrink-0 pl-9 sm:pl-0">
                        <span className="text-base font-bold text-stone-900">
                          {lens.price === 0 ? 'FREE' : `+${formatPrice(lens.price)}`}
                        </span>
                        <span className="block text-[10px] text-stone-400">
                          {lens.price === 0 ? 'Included' : 'Lens Upgrade'}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Step 2: Prescription Entry */}
          {step === 2 && (
            <div className="p-5 sm:p-6 max-h-[70vh] overflow-y-auto space-y-6">
              
              {/* Type Switcher */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-1.5 sm:gap-2 p-1 bg-stone-100 rounded-xl text-xs font-semibold">
                <button
                  type="button"
                  onClick={() => setPrescriptionType('manual')}
                  className={`py-2 px-3 rounded-lg transition-all ${
                    prescriptionType === 'manual'
                      ? 'bg-white text-stone-900 shadow-xs'
                      : 'text-stone-500 hover:text-stone-900'
                  }`}
                >
                  Enter Power Manually
                </button>
                <button
                  type="button"
                  onClick={() => setPrescriptionType('file')}
                  className={`py-2 px-3 rounded-lg transition-all ${
                    prescriptionType === 'file'
                      ? 'bg-white text-stone-900 shadow-xs'
                      : 'text-stone-500 hover:text-stone-900'
                  }`}
                >
                  Upload Slip / PDF
                </button>
                <button
                  type="button"
                  onClick={() => setPrescriptionType('send_later')}
                  className={`py-2 px-3 rounded-lg transition-all ${
                    prescriptionType === 'send_later'
                      ? 'bg-white text-stone-900 shadow-xs'
                      : 'text-stone-500 hover:text-stone-900'
                  }`}
                >
                  Send Later on WhatsApp
                </button>
              </div>

              {/* Saved Prescriptions quick fill */}
              {user?.savedPrescriptions?.length > 0 && prescriptionType === 'manual' && (
                <div className="p-3 bg-amber-50/70 border border-amber-200/60 rounded-xl text-xs">
                  <span className="font-bold text-amber-900 block mb-1.5">
                    Saved Prescriptions in Your Account:
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {user.savedPrescriptions.map((sp) => (
                      <button
                        key={sp._id}
                        type="button"
                        onClick={() => handleApplySavedPrescription(sp)}
                        className="px-3 py-1 bg-white border border-amber-300 rounded-lg text-amber-950 font-medium hover:bg-amber-100 transition-colors"
                      >
                        ⚡ Fill "{sp.title}"
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Manual Input Grid */}
              {prescriptionType === 'manual' && (
                <div className="space-y-4">
                  <div className="overflow-x-auto">
                    <table className="w-full text-xs text-left">
                      <thead>
                        <tr className="border-b border-stone-200 text-stone-500 uppercase font-semibold text-[11px]">
                          <th className="py-2 px-3">Eye</th>
                          <th className="py-2 px-3">SPH (Sphere)</th>
                          <th className="py-2 px-3">CYL (Cylinder)</th>
                          <th className="py-2 px-3">AXIS (0°-180°)</th>
                          <th className="py-2 px-3">ADD (Near / Read)</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-stone-100">
                        {/* Right Eye OD */}
                        <tr>
                          <td className="py-3 px-3 font-bold text-stone-900">
                            Right Eye (OD)
                          </td>
                          <td className="p-2">
                            <input
                              type="text"
                              value={prescription.od_sph}
                              onChange={(e) => setPrescription({ ...prescription, od_sph: e.target.value })}
                              placeholder="-1.25"
                              className="w-20 px-2 py-1.5 border border-stone-300 rounded-lg text-center font-medium focus:border-stone-900 outline-none"
                            />
                          </td>
                          <td className="p-2">
                            <input
                              type="text"
                              value={prescription.od_cyl}
                              onChange={(e) => setPrescription({ ...prescription, od_cyl: e.target.value })}
                              placeholder="-0.50"
                              className="w-20 px-2 py-1.5 border border-stone-300 rounded-lg text-center font-medium focus:border-stone-900 outline-none"
                            />
                          </td>
                          <td className="p-2">
                            <input
                              type="text"
                              value={prescription.od_axis}
                              onChange={(e) => setPrescription({ ...prescription, od_axis: e.target.value })}
                              placeholder="90"
                              className="w-20 px-2 py-1.5 border border-stone-300 rounded-lg text-center font-medium focus:border-stone-900 outline-none"
                            />
                          </td>
                          <td className="p-2">
                            <input
                              type="text"
                              value={prescription.od_add}
                              onChange={(e) => setPrescription({ ...prescription, od_add: e.target.value })}
                              placeholder="+0.75"
                              className="w-20 px-2 py-1.5 border border-stone-300 rounded-lg text-center font-medium focus:border-stone-900 outline-none"
                            />
                          </td>
                        </tr>

                        {/* Left Eye OS */}
                        <tr>
                          <td className="py-3 px-3 font-bold text-stone-900">
                            Left Eye (OS)
                          </td>
                          <td className="p-2">
                            <input
                              type="text"
                              value={prescription.os_sph}
                              onChange={(e) => setPrescription({ ...prescription, os_sph: e.target.value })}
                              placeholder="-1.50"
                              className="w-20 px-2 py-1.5 border border-stone-300 rounded-lg text-center font-medium focus:border-stone-900 outline-none"
                            />
                          </td>
                          <td className="p-2">
                            <input
                              type="text"
                              value={prescription.os_cyl}
                              onChange={(e) => setPrescription({ ...prescription, os_cyl: e.target.value })}
                              placeholder="-0.25"
                              className="w-20 px-2 py-1.5 border border-stone-300 rounded-lg text-center font-medium focus:border-stone-900 outline-none"
                            />
                          </td>
                          <td className="p-2">
                            <input
                              type="text"
                              value={prescription.os_axis}
                              onChange={(e) => setPrescription({ ...prescription, os_axis: e.target.value })}
                              placeholder="85"
                              className="w-20 px-2 py-1.5 border border-stone-300 rounded-lg text-center font-medium focus:border-stone-900 outline-none"
                            />
                          </td>
                          <td className="p-2">
                            <input
                              type="text"
                              value={prescription.os_add}
                              onChange={(e) => setPrescription({ ...prescription, os_add: e.target.value })}
                              placeholder="+0.75"
                              className="w-20 px-2 py-1.5 border border-stone-300 rounded-lg text-center font-medium focus:border-stone-900 outline-none"
                            />
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>

                  {/* Pupillary Distance (PD) */}
                  <div className="flex items-center justify-between p-3.5 bg-stone-50 rounded-xl border border-stone-200">
                    <div>
                      <span className="font-bold text-stone-900 text-xs block">
                        Pupillary Distance (PD in mm)
                      </span>
                      <span className="text-[11px] text-stone-500">
                        Standard adult PD is between 60mm and 66mm (Default 63mm)
                      </span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <input
                        type="number"
                        min="50"
                        max="75"
                        value={prescription.pd}
                        onChange={(e) => setPrescription({ ...prescription, pd: e.target.value })}
                        className="w-20 px-3 py-1.5 border border-stone-300 rounded-lg text-center font-bold text-stone-900 focus:border-stone-900 outline-none"
                      />
                      <span className="text-xs text-stone-500 font-semibold">mm</span>
                    </div>
                  </div>
                </div>
              )}

              {/* File Upload Option */}
              {prescriptionType === 'file' && (
                <div className="border-2 border-dashed border-stone-300 rounded-2xl p-8 text-center bg-stone-50/60 hover:bg-stone-50 transition-colors">
                  <Upload className="w-10 h-10 text-stone-400 mx-auto mb-3" />
                  <p className="text-sm font-bold text-stone-800">
                    Upload Doctor's Optical Prescription
                  </p>
                  <p className="text-xs text-stone-500 mt-1 mb-4">
                    Supports JPG, PNG, PDF up to 10MB. Our optometrists will review and verify.
                  </p>
                  <label className="inline-block px-5 py-2.5 bg-stone-900 hover:bg-black text-white text-xs font-bold uppercase tracking-wider rounded-xl cursor-pointer transition-colors">
                    <span>{uploadFileName ? 'Replace File' : 'Browse Prescription'}</span>
                    <input
                      type="file"
                      accept="image/*,.pdf"
                      onChange={handleFileUpload}
                      className="hidden"
                    />
                  </label>
                  {uploadFileName && (
                    <p className="mt-3 text-xs font-bold text-emerald-600 flex items-center justify-center">
                      <Check className="w-4 h-4 mr-1" /> Attached: {uploadFileName}
                    </p>
                  )}
                </div>
              )}

              {/* Send Later Option */}
              {prescriptionType === 'send_later' && (
                <div className="p-6 bg-emerald-50/60 border border-emerald-200/80 rounded-2xl text-center space-y-2">
                  <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto">
                    <Glasses className="w-6 h-6" />
                  </div>
                  <h4 className="font-bold text-emerald-950 text-sm">
                    No Prescription Handy Right Now? No Problem!
                  </h4>
                  <p className="text-xs text-emerald-800 max-w-md mx-auto leading-relaxed">
                    You can finish your order now to lock in the frame & discount. After ordering, simply send a photo of your prescription to our WhatsApp optician (+91 96626 18984) or reply to your order confirmation email.
                  </p>
                </div>
              )}

            </div>
          )}

          {/* Footer CTAs */}
          <div className="p-4 sm:p-6 border-t border-stone-200 bg-[#FCFBF9] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            {step === 2 ? (
              <button
                type="button"
                onClick={() => setStep(1)}
                className="px-4 py-2 text-xs font-semibold text-stone-600 hover:text-black flex items-center space-x-1"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Back to Lenses</span>
              </button>
            ) : (
              <div className="text-xs text-stone-500">
                Total with Lenses: <strong>{formatPrice(product.basePrice + selectedLens.price)}</strong>
              </div>
            )}

            {step === 1 ? (
              <button
                type="button"
                onClick={handleNext}
                className="px-6 py-3 bg-stone-900 hover:bg-black text-[#F5E6D3] text-xs font-bold uppercase tracking-widest rounded-xl transition-all shadow-md flex items-center space-x-2"
              >
                <span>{requiresPrescription ? 'Continue to Prescription' : 'Add to Bag'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                type="button"
                onClick={handleFinishAdd}
                className="px-6 py-3 bg-stone-900 hover:bg-black text-[#F5E6D3] text-xs font-bold uppercase tracking-widest rounded-xl transition-all shadow-md flex items-center space-x-2"
              >
                <Check className="w-4 h-4" />
                <span>Confirm & Add to Bag</span>
              </button>
            )}
          </div>

        </div>
      </div>
    </div>
  );
};

export default PrescriptionModal;
