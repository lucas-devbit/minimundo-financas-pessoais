/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';

interface IFLogoProps {
  size?: 'sm' | 'md' | 'lg';
  theme?: 'dark' | 'light';
}

export default function IFLogo({ size = 'md', theme = 'light' }: IFLogoProps) {
  // Sizing definitions
  const dimensions = {
    sm: { svg: 'w-12 h-10', text: 'text-[9px] tracking-[0.1em]' },
    md: { svg: 'w-24 h-20', text: 'text-sm tracking-[0.12em]' },
    lg: { svg: 'w-36 h-30', text: 'text-xl tracking-[0.15em]' },
  };

  const textColor = theme === 'dark' ? 'text-white' : 'text-gray-900';

  return (
    <div className="flex flex-col items-center justify-center select-none">
      {/* Símbolo do Instituto Federal */}
      <div className={`bg-white p-2 rounded-lg shadow-sm border border-gray-100 flex items-center justify-center ${dimensions[size].svg}`}>
        <svg
          viewBox="0 0 110 80"
          className="w-full h-full"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Letra I: Coluna vertical de 3 elementos */}
          {/* Elemento 1 (Topo): Esfera vermelha */}
          <circle cx="29" cy="15" r="9" fill="#e21a22" />
          
          {/* Elemento 2 (Meio): Quadrado verde */}
          <rect x="19" y="30" width="18" height="18" rx="2" fill="#00913f" />
          
          {/* Elemento 3 (Base): Quadrado verde */}
          <rect x="19" y="55" width="18" height="18" rx="2" fill="#00913f" />

          {/* Letra F: 7 quadrados verdes posicionados à direita do I */}
          {/* Coluna vertical do F */}
          {/* F Topo Esquerda */}
          <rect x="49" y="6" width="18" height="18" rx="2" fill="#00913f" />
          {/* F Meio Esquerda */}
          <rect x="49" y="30" width="18" height="18" rx="2" fill="#00913f" />
          {/* F Base Esquerda */}
          <rect x="49" y="55" width="18" height="18" rx="2" fill="#00913f" />

          {/* Barra Horizontal Superior do F */}
          {/* F Topo Centro */}
          <rect x="73" y="6" width="18" height="18" rx="2" fill="#00913f" />

          {/* Barra Horizontal do Meio do F */}
          {/* F Meio Centro */}
          <rect x="73" y="30" width="18" height="18" rx="2" fill="#00913f" />
        </svg>
      </div>

      {/* Tipografia */}
      <div className={`mt-2 text-center font-sans font-bold flex flex-col uppercase select-none ${textColor}`}>
        <span className={`${dimensions[size].text} leading-none font-extrabold`}>
          Instituto
        </span>
        <span className={`${dimensions[size].text} leading-tight font-extrabold text-green-700`}>
          Federal
        </span>
      </div>
    </div>
  );
}
