import { useId } from 'react';

import { WinterPetArt, type WinterPetKind } from './WinterPetArt';

const colors = ['#d89866', '#78bd9b', '#eaf8ff', '#d2b5ee', '#f7c994'];
const accents = ['#bb4552', '#d65c68', '#ed7c57', '#7b68bc', '#db7357'];

export function WinterEggArt({ kind, size = 120 }: { kind: WinterPetKind; size?: number }) {
  const id = useId();
  return <svg width={size} height={size} viewBox="0 0 200 200" role="img" aria-label={`Праздничное яйцо ${kind + 1}`}>
    <defs><linearGradient id={id} x2="1" y2="1"><stop stopColor="#fff"/><stop offset=".28" stopColor={colors[kind]}/><stop offset="1" stopColor={accents[kind]}/></linearGradient></defs>
    <ellipse cx="100" cy="175" rx="47" ry="8" fill="#493451" opacity=".12"/>
    <path d="M100 22 C69 22 42 91 42 124 C42 157 66 172 100 172 C134 172 158 157 158 124 C158 91 131 22 100 22Z" fill={`url(#${id})`} stroke="#493451" strokeWidth="3"/>
    <path d="M48 110 Q100 128 152 110 L155 130 Q100 149 45 130Z" fill={accents[kind]} stroke="#493451" strokeWidth="2"/>
    <path d="M52 119 Q100 137 148 119" fill="none" stroke="#fff4d8" strokeWidth="3" strokeDasharray="3 7"/>
    <circle cx="100" cy="124" r="15" fill="#fff4d8" stroke="#493451" strokeWidth="2"/><path d="M100 113v22m-10-16 20 10m-20 0 20-10" stroke={accents[kind]} strokeWidth="2.5" strokeLinecap="round"/>
    <path d="M68 76 Q73 57 84 45" stroke="#fff" strokeWidth="7" opacity=".55" fill="none" strokeLinecap="round"/>
    <g fill="#fff4d8"><circle cx="72" cy="93" r="3"/><circle cx="126" cy="84" r="3"/><path d="M100 55l3 7 7 3-7 3-3 7-3-7-7-3 7-3z"/></g>
  </svg>;
}
export function WinterSnowman({ size = 80 }: { size?: number }) { return <WinterPetArt kind={2} size={size} className="w-full h-auto"/>; }
