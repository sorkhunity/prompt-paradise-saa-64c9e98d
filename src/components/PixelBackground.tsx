import React from "react";

export function PixelBackground() {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden z-0 opacity-25">
      {/* Subtle pixel grid pattern using brand colors #201658, #1D24CA, #98ABEE, #F9E8C9 */}
      <div 
        className="absolute inset-0"
        style={{
          backgroundImage: `
            radial-gradient(circle at 25px 25px, #98ABEE 1.5px, transparent 0),
            radial-gradient(circle at 75px 75px, #F9E8C9 1px, transparent 0)
          `,
          backgroundSize: '100px 100px'
        }}
      />
      {/* Soft ambient glow spots */}
      <div className="absolute top-10 left-10 w-96 h-96 bg-[#1D24CA] rounded-full filter blur-[120px] opacity-30" />
      <div className="absolute bottom-20 right-10 w-[500px] h-[500px] bg-[#98ABEE] rounded-full filter blur-[150px] opacity-15" />
    </div>
  );
}
