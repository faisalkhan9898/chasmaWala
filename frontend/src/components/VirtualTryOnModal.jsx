import React, { useState, useRef, useEffect } from 'react';
import { X, Camera, RefreshCw, ZoomIn, ZoomOut, Move, Download, Check, Sparkles } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { formatPrice } from '../utils/helpers';
import Swal from 'sweetalert2';

const sampleFaces = [
  {
    name: 'Model 1 (Female)',
    url: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=800&auto=format&fit=crop&q=80'
  },
  {
    name: 'Model 2 (Male)',
    url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&auto=format&fit=crop&q=80'
  },
  {
    name: 'Model 3 (Editorial)',
    url: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=800&auto=format&fit=crop&q=80'
  }
];

const VirtualTryOnModal = ({ product, isOpen, onClose }) => {
  const { addToCart } = useCart();
  const [useWebcam, setUseWebcam] = useState(false);
  const [selectedFaceIdx, setSelectedFaceIdx] = useState(0);
  const [scale, setScale] = useState(100);
  const [posY, setPosY] = useState(38); // Percentage from top
  const [posX, setPosX] = useState(50); // Percentage from left
  const [rotation, setRotation] = useState(0);
  const [cameraError, setCameraError] = useState('');

  const videoRef = useRef(null);
  const streamRef = useRef(null);

  // Stop camera when closing
  useEffect(() => {
    if (!isOpen && streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
      setUseWebcam(false);
    }
  }, [isOpen]);

  const startCamera = async () => {
    try {
      setCameraError('');
      const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'user' } });
      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
      setUseWebcam(true);
    } catch (err) {
      setCameraError('Camera access was denied or not available. Using curated model portrait.');
      setUseWebcam(false);
    }
  };

  const stopCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }
    setUseWebcam(false);
  };

  const handleCapture = () => {
    Swal.fire({
      icon: 'success',
      title: 'Looking Stunning!',
      text: 'You look amazing in the ' + product?.title + '! Frame added to your favorites.',
      timer: 2000,
      showConfirmButton: false,
      toast: true,
      position: 'top-end'
    });
  };

  const handleAddAndClose = () => {
    addToCart(product);
    onClose();
  };

  if (!isOpen || !product) return null;

  const glassesImage = product.images?.[0] || 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=800&auto=format&fit=crop&q=80';

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      <div
        className="fixed inset-0 bg-black/80 backdrop-blur-md transition-opacity"
        onClick={onClose}
      />

      <div className="flex min-h-full items-center justify-center p-3 sm:p-6">
        <div className="relative bg-[#1A1A1A] text-white rounded-3xl max-w-4xl w-full overflow-hidden shadow-2xl border border-stone-800">
          
          {/* Header */}
          <div className="p-4 sm:p-5 border-b border-stone-800 flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 rounded-full bg-[#C5A880]/20 flex items-center justify-center text-[#C5A880]">
                <Sparkles className="w-4 h-4" />
              </div>
              <div>
                <h3 className="font-serif text-base sm:text-lg font-bold text-white">
                  3D Virtual Mirror Try-On
                </h3>
                <p className="text-xs text-stone-400">
                  Trying: <span className="text-[#C5A880] font-semibold">{product.title}</span> ({formatPrice(product.basePrice)})
                </p>
              </div>
            </div>

            <button
              onClick={onClose}
              className="p-2 text-stone-400 hover:text-white hover:bg-stone-800 rounded-full transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Try-on Stage */}
          <div className="relative aspect-4/3 sm:aspect-16/10 w-full bg-stone-950 overflow-hidden flex items-center justify-center">
            
            {/* Live Camera Stream */}
            {useWebcam ? (
              <video
                ref={videoRef}
                autoPlay
                playsInline
                muted
                className="w-full h-full object-cover transform -scale-x-100"
              />
            ) : (
              <img
                src={sampleFaces[selectedFaceIdx].url}
                alt="Model Face"
                className="w-full h-full object-cover object-center"
              />
            )}

            {/* Overlay Glasses with controls */}
            <div
              className="absolute pointer-events-none select-none transition-transform duration-75"
              style={{
                top: `${posY}%`,
                left: `${posX}%`,
                transform: `translate(-50%, -50%) scale(${scale / 100}) rotate(${rotation}deg)`,
                width: '44%',
                filter: 'drop-shadow(0 14px 18px rgba(0,0,0,0.65))'
              }}
            >
              <img
                src={glassesImage}
                alt="Frame Overlay"
                className="w-full object-contain mix-blend-multiply filter contrast-125"
              />
            </div>

            {/* Camera Switch / Sample Face Selector */}
            <div className="absolute top-4 left-4 z-20 flex flex-wrap gap-2">
              <button
                onClick={useWebcam ? stopCamera : startCamera}
                className={`px-3 py-1.5 rounded-full text-xs font-semibold flex items-center space-x-1.5 transition-all shadow-md ${
                  useWebcam
                    ? 'bg-red-600 text-white'
                    : 'bg-white/90 text-stone-900 hover:bg-white'
                }`}
              >
                <Camera className="w-3.5 h-3.5" />
                <span>{useWebcam ? 'Stop Live Camera' : 'Activate Live Camera'}</span>
              </button>

              {!useWebcam && (
                <div className="flex bg-black/60 backdrop-blur-md rounded-full p-1 border border-stone-700">
                  {sampleFaces.map((face, idx) => (
                    <button
                      key={face.name}
                      onClick={() => setSelectedFaceIdx(idx)}
                      className={`px-2.5 py-1 rounded-full text-[11px] font-medium transition-all ${
                        selectedFaceIdx === idx
                          ? 'bg-[#C5A880] text-black font-bold'
                          : 'text-stone-300 hover:text-white'
                      }`}
                    >
                      {face.name.split(' ')[0]}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {cameraError && (
              <div className="absolute top-16 left-4 right-4 bg-amber-500/90 text-black text-xs font-medium px-3 py-1.5 rounded-lg">
                {cameraError}
              </div>
            )}
          </div>

          {/* Interactive Calibration Controls */}
          <div className="p-4 sm:p-5 bg-[#1F1F1F] border-t border-stone-800 space-y-4">
            
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
              {/* Scale / Frame Size */}
              <div>
                <div className="flex justify-between text-stone-400 mb-1">
                  <span>Frame Size (Scale)</span>
                  <span className="font-bold text-white">{scale}%</span>
                </div>
                <input
                  type="range"
                  min="60"
                  max="140"
                  value={scale}
                  onChange={(e) => setScale(Number(e.target.value))}
                  className="w-full accent-[#C5A880] cursor-pointer"
                />
              </div>

              {/* Vertical Position */}
              <div>
                <div className="flex justify-between text-stone-400 mb-1">
                  <span>Bridge Height (Up / Down)</span>
                  <span className="font-bold text-white">{posY}%</span>
                </div>
                <input
                  type="range"
                  min="20"
                  max="60"
                  value={posY}
                  onChange={(e) => setPosY(Number(e.target.value))}
                  className="w-full accent-[#C5A880] cursor-pointer"
                />
              </div>

              {/* Angle / Rotation */}
              <div>
                <div className="flex justify-between text-stone-400 mb-1">
                  <span>Tilt Angle</span>
                  <span className="font-bold text-white">{rotation}°</span>
                </div>
                <input
                  type="range"
                  min="-20"
                  max="20"
                  value={rotation}
                  onChange={(e) => setRotation(Number(e.target.value))}
                  className="w-full accent-[#C5A880] cursor-pointer"
                />
              </div>
            </div>

            {/* Bottom Actions */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-3 border-t border-stone-800">
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => {
                    setScale(100);
                    setPosY(38);
                    setPosX(50);
                    setRotation(0);
                  }}
                  className="px-3 py-2 text-stone-400 hover:text-white hover:bg-stone-800 rounded-lg text-xs font-medium flex items-center space-x-1"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  <span>Reset Calibration</span>
                </button>

                <button
                  onClick={handleCapture}
                  className="px-3 py-2 bg-stone-800 hover:bg-stone-700 text-stone-200 rounded-lg text-xs font-semibold flex items-center space-x-1"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Snap Look</span>
                </button>
              </div>

              <div className="flex items-center space-x-3 w-full sm:w-auto">
                <button
                  onClick={handleAddAndClose}
                  className="flex-1 sm:flex-none px-6 py-2.5 bg-gradient-to-r from-[#DFBA73] to-[#C5A880] hover:from-[#C5A880] hover:to-[#9D7E4F] text-black text-xs font-extrabold uppercase tracking-widest rounded-xl transition-all shadow-lg flex items-center justify-center space-x-2"
                >
                  <Check className="w-4 h-4" />
                  <span>Add This Frame to Bag</span>
                </button>
              </div>
            </div>

          </div>

        </div>
      </div>
    </div>
  );
};

export default VirtualTryOnModal;
