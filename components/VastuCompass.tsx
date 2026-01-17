import React from 'react';

interface VastuCompassProps {
  rotation: number;
  className?: string;
  style?: React.CSSProperties;
  opacity?: number;
}

const VastuCompass: React.FC<VastuCompassProps> = ({ rotation, className, style, opacity = 0.7 }) => {
  // 16 Zones of Vastu translated to Marathi
  const zones = [
    { code: "N", label: "कामाची संधी", subLabel: "कुबेर", color: "rgba(163, 196, 243, 0.3)" }, // Work/Kuber
    { code: "NNE", label: "आरोग्य", subLabel: "औषध", color: "rgba(184, 212, 249, 0.3)" }, // Health
    { code: "NE", label: "मन / ज्ञान", subLabel: "ध्यान", color: "rgba(253, 230, 138, 0.3)" }, // Mind/Meditation
    { code: "ENE", label: "आनंद", subLabel: "मजा", color: "rgba(254, 240, 138, 0.3)" }, // Fun
    { code: "E", label: "सामाजिक", subLabel: "संपर्क", color: "rgba(253, 186, 116, 0.3)" }, // Social
    { code: "ESE", label: "मंथन", subLabel: "विश्लेषण", color: "rgba(254, 215, 170, 0.3)" }, // Churning
    { code: "SE", label: "संपत्ती", subLabel: "रोकड", color: "rgba(252, 165, 165, 0.3)" }, // Cash/Fire
    { code: "SSE", label: "आत्मविश्वास", subLabel: "बळ", color: "rgba(254, 202, 202, 0.3)" }, // Power/Confidence
    { code: "S", label: "कीर्ती", subLabel: "आराम", color: "rgba(239, 68, 68, 0.3)" }, // Fame
    { code: "SSW", label: "खर्च", subLabel: "व्यय", color: "rgba(248, 113, 113, 0.3)" }, // Disposal
    { code: "SW", label: "नातेसंबंध", subLabel: "कौशल्य", color: "rgba(217, 119, 6, 0.3)" }, // Relationship
    { code: "WSW", label: "शिक्षण", subLabel: "बचत", color: "rgba(251, 191, 36, 0.3)" }, // Knowledge/Savings
    { code: "W", label: "लाभ", subLabel: "प्राप्ती", color: "rgba(156, 163, 175, 0.3)" }, // Gains
    { code: "WNW", label: "नैराश्य", subLabel: "रुदाली", color: "rgba(209, 213, 219, 0.3)" }, // Depression
    { code: "NW", label: "बँकिंग", subLabel: "आधार", color: "rgba(229, 231, 235, 0.3)" }, // Support
    { code: "NNW", label: "आकर्षण", subLabel: "रती", color: "rgba(243, 244, 246, 0.3)" }, // Attraction/Sex
  ];

  return (
    <div 
      className={`relative rounded-full ${className}`}
      style={{
        width: '100%',
        height: '100%',
        transform: `rotate(${rotation}deg)`,
        transition: 'transform 0.1s ease-out',
        opacity: opacity,
        ...style
      }}
    >
      <svg viewBox="0 0 600 600" className="w-full h-full select-none">
        <defs>
          <filter id="shadow" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0" dy="0" stdDeviation="2" floodOpacity="0.5"/>
          </filter>
        </defs>

        {/* 1. Outer Ring - Direction Codes (N, NNE) */}
        {zones.map((zone, i) => {
           const startAngle = i * 22.5 - 11.25;
           const endAngle = startAngle + 22.5;
           
           // Convert Polar to Cartesian
           const cx = 300, cy = 300, rOuter = 295, rInner = 240;
           
           // Coordinates calculation helper
           const rad = (deg: number) => (deg - 90) * Math.PI / 180.0;
           
           const x1 = cx + rOuter * Math.cos(rad(startAngle));
           const y1 = cy + rOuter * Math.sin(rad(startAngle));
           const x2 = cx + rOuter * Math.cos(rad(endAngle));
           const y2 = cy + rOuter * Math.sin(rad(endAngle));
           
           const x3 = cx + rInner * Math.cos(rad(endAngle));
           const y3 = cy + rInner * Math.sin(rad(endAngle));
           const x4 = cx + rInner * Math.cos(rad(startAngle));
           const y4 = cy + rInner * Math.sin(rad(startAngle));

           return (
             <g key={`zone-${i}`}>
               {/* Sector Fill */}
               <path 
                 d={`M ${cx} ${cy} L ${x1} ${y1} A ${rOuter} ${rOuter} 0 0 1 ${x2} ${y2} L ${cx} ${cy} Z`} 
                 fill={zone.color} 
                 stroke="none"
               />
               
               {/* Border Lines */}
               <line x1={cx} y1={cy} x2={x1} y2={y1} stroke="#333" strokeWidth="1" opacity="0.5" />
               
               {/* Direction Text Ring */}
               <path 
                 id={`path-dir-${i}`}
                 d={`M ${x4} ${y4} A ${rInner} ${rInner} 0 0 1 ${x3} ${y3}`}
                 fill="none" 
                 stroke="#333"
                 strokeWidth="1"
               />
               <text 
                 x={cx + 270 * Math.cos(rad(i * 22.5))} 
                 y={cy + 270 * Math.sin(rad(i * 22.5))} 
                 textAnchor="middle" 
                 dominantBaseline="middle"
                 fontSize="18"
                 fontWeight="bold"
                 fill="#1f2937"
                 transform={`rotate(${i * 22.5}, ${cx + 270 * Math.cos(rad(i * 22.5))}, ${cy + 270 * Math.sin(rad(i * 22.5))}) rotate(90, 0, 0)`}
               >
                 {zone.code}
               </text>
               
               {/* Attribute Text */}
                <text 
                 x={cx + 190 * Math.cos(rad(i * 22.5))} 
                 y={cy + 190 * Math.sin(rad(i * 22.5))} 
                 textAnchor="middle" 
                 dominantBaseline="middle"
                 fontSize="14"
                 fontWeight="600"
                 fill="#4b5563"
                 transform={`rotate(${i * 22.5 + 90}, ${cx + 190 * Math.cos(rad(i * 22.5))}, ${cy + 190 * Math.sin(rad(i * 22.5))})`}
               >
                 {zone.label}
               </text>
               <text 
                 x={cx + 160 * Math.cos(rad(i * 22.5))} 
                 y={cy + 160 * Math.sin(rad(i * 22.5))} 
                 textAnchor="middle" 
                 dominantBaseline="middle"
                 fontSize="12"
                 fontWeight="500"
                 fill="#6b7280"
                 transform={`rotate(${i * 22.5 + 90}, ${cx + 160 * Math.cos(rad(i * 22.5))}, ${cy + 160 * Math.sin(rad(i * 22.5))})`}
               >
                 {zone.subLabel}
               </text>
             </g>
           );
        })}

        {/* Concentric Circles for structure */}
        <circle cx="300" cy="300" r="295" fill="none" stroke="#333" strokeWidth="2" />
        <circle cx="300" cy="300" r="240" fill="none" stroke="#333" strokeWidth="1" />
        <circle cx="300" cy="300" r="100" fill="none" stroke="#333" strokeWidth="1" />

        {/* Center Brahma */}
        <circle cx="300" cy="300" r="40" fill="rgba(255,255,255,0.8)" stroke="#d97706" strokeWidth="2" />
        <text x="300" y="300" textAnchor="middle" dy="5" fontSize="14" fontWeight="bold" fill="#d97706">ब्रह्मा</text>

        {/* North Indicator arrow */}
        <g transform="translate(300, 300) rotate(0) translate(0, -295)">
          <path d="M 0,0 L -8,15 L 8,15 Z" fill="#ef4444" />
        </g>
      </svg>
    </div>
  );
};

export default VastuCompass;