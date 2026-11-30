import React from "react";
import userImage1 from "../assets/user-image-2bbd4f88556f46bda12750ff675afdcd-1";

export function PixelBackground() {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
      {/* Attached user image as an artistic textured backdrop overlay */}
      <div 
        className="absolute inset-0 opacity-15 mix-blend-overlay bg-cover bg-center filter contrast-125"
        style={{ backgroundImage: `url(${userImage1})` }}
      />
      
      {/* Subtle pixel grid pattern using brand colors #201658, #1D24CA, #98ABEE, #F9E8C9 */}
      <div 
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage: `
            radial-gradient(circle at 25px 25px, #98ABEE 1.5px, transparent 0),
            radial-gradient(circle at 75px 75px, #F9E8C9 1.2px, transparent 0)
          `,
          backgroundSize: '100px 100px'
        }}
      />
      
      {/* Soft ambient glow spots in theme colors */}
      <div className="absolute top-10 left-10 w-96 h-96 bg-[#1D24CA] rounded-full filter blur-[120px] opacity-40" />
      <div className="absolute bottom-20 right-10 w-[500px] h-[500px] bg-[#98ABEE] rounded-full filter blur-[150px] opacity-20" />
    </div>
  );
}
