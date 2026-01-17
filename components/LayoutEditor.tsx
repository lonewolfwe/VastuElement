import React, { useState, useRef, useEffect } from 'react';
import { Upload, RotateCw, Move, Eye, MousePointer2, ZoomIn } from 'lucide-react';
import VastuCompass from './VastuCompass';

interface LayoutEditorProps {
  layoutImage: string | null;
  onImageUpload: (file: File) => void;
  compassRotation: number;
  setCompassRotation: (deg: number) => void;
  scale: number;
  setScale: (s: number) => void;
  position: { x: number; y: number };
  setPosition: (p: { x: number; y: number }) => void;
  layoutScale: number;
  setLayoutScale: (s: number) => void;
}

const LayoutEditor: React.FC<LayoutEditorProps> = ({ 
  layoutImage, 
  onImageUpload, 
  compassRotation, 
  setCompassRotation,
  scale,
  setScale,
  position,
  setPosition,
  layoutScale,
  setLayoutScale
}) => {
  const [opacity, setOpacity] = useState(0.7);
  const [isDragging, setIsDragging] = useState(false);
  const dragStartRef = useRef({ x: 0, y: 0 });
  const containerRef = useRef<HTMLDivElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      onImageUpload(e.target.files[0]);
      setPosition({ x: 0, y: 0 });
      setCompassRotation(0);
      setScale(1);
      setLayoutScale(1);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      onImageUpload(e.dataTransfer.files[0]);
      setPosition({ x: 0, y: 0 });
      setCompassRotation(0);
      setScale(1);
      setLayoutScale(1);
    }
  };

  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    dragStartRef.current = { x: e.clientX - position.x, y: e.clientY - position.y };
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (isDragging) {
      const newX = e.clientX - dragStartRef.current.x;
      const newY = e.clientY - dragStartRef.current.y;
      setPosition({ x: newX, y: newY });
    }
  };
  
  // Touch support for mobile dragging
  const handleTouchStart = (e: React.TouchEvent) => {
    if(e.touches.length === 1) {
      setIsDragging(true);
      const touch = e.touches[0];
      dragStartRef.current = { x: touch.clientX - position.x, y: touch.clientY - position.y };
    }
  };

  const handleTouchMove = (e: React.TouchEvent) => {
     if (isDragging && e.touches.length === 1) {
       // Prevent scrolling while dragging
       e.preventDefault();
       const touch = e.touches[0];
       const newX = touch.clientX - dragStartRef.current.x;
       const newY = touch.clientY - dragStartRef.current.y;
       setPosition({ x: newX, y: newY });
     }
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  useEffect(() => {
    const handleGlobalMouseUp = () => {
      if (isDragging) setIsDragging(false);
    };
    window.addEventListener('mouseup', handleGlobalMouseUp);
    window.addEventListener('touchend', handleGlobalMouseUp);
    return () => {
        window.removeEventListener('mouseup', handleGlobalMouseUp);
        window.removeEventListener('touchend', handleGlobalMouseUp);
    };
  }, [isDragging]);

  return (
    <div className="w-full flex flex-col gap-6">
      
      {!layoutImage ? (
        <div 
          className="border-2 border-dashed border-orange-300 rounded-xl p-8 md:p-12 flex flex-col items-center justify-center bg-orange-50 cursor-pointer hover:bg-orange-100 transition-colors h-64 md:h-96"
          onDrop={handleDrop}
          onDragOver={(e) => e.preventDefault()}
        >
          <input 
            type="file" 
            accept="image/*" 
            className="hidden" 
            id="layout-upload"
            onChange={handleFileChange}
          />
          <label htmlFor="layout-upload" className="flex flex-col items-center cursor-pointer text-center">
            <div className="bg-orange-100 p-4 rounded-full mb-4">
              <Upload className="w-8 h-8 text-orange-600" />
            </div>
            <h3 className="text-xl font-semibold text-gray-800">नकाशा अपलोड करा (Upload Layout)</h3>
            <p className="text-gray-500 mt-2 text-sm">येथे क्लिक करा किंवा फोटो ड्रॅग करा</p>
          </label>
        </div>
      ) : (
        <div className="flex flex-col lg:flex-row gap-6">
          {/* Main Editor Area */}
          <div 
            className="w-full lg:flex-1 relative bg-gray-100 rounded-xl overflow-hidden border border-gray-300 h-[400px] md:h-[600px] select-none flex items-center justify-center cursor-default touch-none" 
            ref={containerRef}
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUp}
            onMouseLeave={handleMouseUp}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleMouseUp}
          >
            
            {/* Background Image */}
            <div className="absolute inset-0 flex items-center justify-center p-4">
               <img 
                 src={layoutImage} 
                 alt="Floor Plan" 
                 className="max-w-full max-h-full object-contain pointer-events-none transition-transform duration-100"
                 style={{ transform: `scale(${layoutScale})` }}
               />
            </div>

            {/* Compass Overlay - Draggable */}
            <div 
              className="absolute flex items-center justify-center"
              style={{ 
                width: '100%', 
                height: '100%',
                pointerEvents: 'none'
              }}
            >
              <div 
                onMouseDown={handleMouseDown}
                onTouchStart={handleTouchStart}
                style={{
                   width: `${500 * scale}px`,
                   height: `${500 * scale}px`,
                   transform: `translate(${position.x}px, ${position.y}px)`,
                   cursor: isDragging ? 'grabbing' : 'grab',
                   pointerEvents: 'auto',
                   transition: isDragging ? 'none' : 'width 0.1s, height 0.1s'
                }}
              >
                <VastuCompass rotation={compassRotation} opacity={opacity} />
              </div>
            </div>
            
            <div className="absolute bottom-4 left-4 right-4 bg-white/90 p-2 rounded shadow text-xs text-gray-600 flex flex-col gap-1 z-10 pointer-events-none">
              <span className="font-semibold text-orange-700">सूचना:</span>
              <span>• होकायंत्र हलवण्यासाठी त्यावर ड्रॅग करा (Drag to move)</span>
              <span>• ब्रह्मा (केंद्र) घराच्या मध्यभागी सेट करा</span>
            </div>
          </div>

          {/* Controls */}
          <div className="w-full lg:w-72 flex flex-col gap-5 bg-white p-5 rounded-xl shadow-sm border border-gray-200">
            
            {/* Layout Controls */}
             <div className="space-y-4 border-b border-gray-100 pb-4">
              <h3 className="font-semibold text-gray-800 flex items-center gap-2">
                 <ZoomIn size={18} /> नकाशा सेटिंग्ज (Layout)
              </h3>
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-600 flex items-center gap-2">
                   नकाशा झूम (Image Zoom)
                </label>
                <input 
                  type="range" 
                  min="0.5" 
                  max="3.0" 
                  step="0.1"
                  value={layoutScale} 
                  onChange={(e) => setLayoutScale(Number(e.target.value))}
                  className="w-full h-8 bg-transparent cursor-pointer accent-orange-600"
                />
                <p className="text-xs text-gray-400 text-right">{Math.round(layoutScale * 100)}%</p>
              </div>
            </div>

            <h3 className="font-semibold text-gray-800 flex items-center gap-2 pt-2">
              <RotateCw size={18} />
              होकायंत्र सेटिंग्ज (Compass)
            </h3>
            
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-600">दिशा फिरवा (Rotate): {Math.round(compassRotation)}°</label>
              <input 
                type="range" 
                min="0" 
                max="359" 
                value={compassRotation} 
                onChange={(e) => setCompassRotation(Number(e.target.value))}
                className="w-full h-8 bg-transparent cursor-pointer accent-orange-600"
              />
              <div className="flex justify-between text-xs text-gray-400">
                <span>0° (N)</span>
                <span>180° (S)</span>
                <span>360°</span>
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-600 flex items-center gap-2">
                 <Move size={14}/> आकार (Size / Zoom)
              </label>
              <input 
                type="range" 
                min="0.2" 
                max="3.0" 
                step="0.05"
                value={scale} 
                onChange={(e) => setScale(Number(e.target.value))}
                className="w-full h-8 bg-transparent cursor-pointer accent-orange-600"
              />
            </div>

             <div className="space-y-2">
              <label className="text-sm font-medium text-gray-600 flex items-center gap-2">
                 <Eye size={14}/> पारदर्शकता (Transparency)
              </label>
              <input 
                type="range" 
                min="0.1" 
                max="1.0" 
                step="0.1"
                value={opacity} 
                onChange={(e) => setOpacity(Number(e.target.value))}
                className="w-full h-8 bg-transparent cursor-pointer accent-orange-600"
              />
            </div>
            
             <div className="space-y-2">
              <label className="text-sm font-medium text-gray-600 flex items-center gap-2">
                 <MousePointer2 size={14}/> स्थिती (Position)
              </label>
              <div>
                  <button 
                    onClick={() => setPosition({ x: 0, y: 0 })}
                    className="w-full px-3 py-2 text-sm bg-gray-100 hover:bg-gray-200 rounded text-gray-700 font-medium transition-colors"
                  >
                    मध्यभागी आणा (Center)
                  </button>
              </div>
            </div>

            <div className="mt-auto pt-4 border-t border-gray-100">
               <button 
                onClick={() => {
                  onImageUpload(null as any);
                  setCompassRotation(0);
                  setPosition({ x: 0, y: 0 });
                  setLayoutScale(1);
                }}
                className="w-full text-sm text-red-500 hover:text-red-700 font-medium"
               >
                 फोटो बदला (Reset Image)
               </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default LayoutEditor;