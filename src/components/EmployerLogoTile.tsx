import React from 'react';

interface EmployerLogoTileProps {
  company: string;
  logo: string | null;
}

const DARK_TILE_LOGOS = ['/logos/almaster.svg', '/logos/blue.svg', '/logos/3keys.svg'];

export function EmployerLogoTile({ company, logo }: EmployerLogoTileProps) {
  const isDarkTile = logo ? DARK_TILE_LOGOS.includes(logo) : false;

  const getInitials = (name: string) => {
    if (name.startsWith('AL Master')) return 'AL';
    if (name.startsWith('Mixed Miles')) return 'MM';
    if (name.startsWith('United Diamond')) return 'UDT';
    if (name.startsWith('ProCrew')) return 'PC';
    if (name.startsWith('Skills Bank')) return 'SB';
    if (name.startsWith('Blue Holding')) return 'BH';
    return 'FL';
  };

  return (
    <div
      className={`w-12 h-12 shrink-0 flex items-center justify-center border text-xs font-mono-label font-medium tracking-tight select-none ${
        isDarkTile
          ? 'bg-[#18181B] border-[#0D0D0F] text-white'
          : 'bg-[#F4F4F5] border-[#E4E4E7] text-[#0D0D0F]'
      }`}
      aria-label={company}
      title={company}
    >
      {getInitials(company)}
    </div>
  );
}
