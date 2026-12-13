import { useId } from 'react';

type Kind = 0 | 1 | 2 | 3 | 4;
type Props = { kind: Kind; size?: number; silhouette?: boolean; className?: string };
const colors = ['#d89866', '#78bd9b', '#eaf8ff', '#d2b5ee', '#f7c994'];
const accents = ['#bb4552', '#d65c68', '#ed7c57', '#7b68bc', '#db7357'];
const names = ['Оленёнок', 'Лесной эльф', 'Снежок', 'Зимняя сова', 'Пряничный лис'];

export function WinterPetArt({ kind, size = 160, silhouette = false, className }: Props) {
  const id = useId();
  const ink = '#493451', body = colors[kind], accent = accents[kind];
  return <svg width={size} height={size} className={className} viewBox="0 0 200 200" role="img" aria-label={names[kind]} style={silhouette ? {filter:'brightness(.25) saturate(.35)'} : undefined}>
    <defs><radialGradient id={id}><stop stopColor="#fffdf2"/><stop offset="1" stopColor={['#fbe5da','#e1f7e9','#d9f3ff','#ede5ff','#ffecd5'][kind]}/></radialGradient></defs>
    <circle cx="100" cy="100" r="97" fill={`url(#${id})`}/>
    <g fill="#fff" opacity=".8"><circle cx="35" cy="54" r="3"/><circle cx="161" cy="46" r="4"/><circle cx="158" cy="129" r="2.5"/><path d="M43 114v14m-7-7h14M146 65v12m-6-6h12" stroke="#fff" strokeWidth="3" strokeLinecap="round"/></g>
    <ellipse cx="100" cy="169" rx="48" ry="8" fill={ink} opacity=".12"/>
    <g className="pet-idle" stroke={ink} strokeWidth="2.8" strokeLinejoin="round" strokeLinecap="round">
      {kind === 0 && <g fill="none" stroke="#895a43" strokeWidth="7"><path d="M68 63 Q54 45 53 24 M54 37 L42 29 M54 42 L65 30"/><path d="M132 63 Q146 45 147 24 M146 37 L158 29 M146 42 L135 30"/></g>}
      {kind === 1 && <><path d="M62 88 Q32 84 32 64 Q50 65 67 72M138 88 Q168 84 168 64 Q150 65 133 72" fill="#9fd5b0"/><path d="M60 66 Q65 27 119 22 Q145 21 146 48 Q134 37 124 39 Q106 44 97 64Z" fill="#d65360"/><circle cx="146" cy="47" r="8" fill="#fff5d5"/></>}
      {kind === 3 && <><path d="M58 84 L54 46 L79 60 M142 84 L146 46 L121 60" fill={body}/><path d="M58 87 Q30 103 43 139 L65 124 M142 87 Q170 103 157 139 L135 124" fill="#aa90d8"/></>}
      {kind === 4 && <><path d="M60 83 L48 39 Q70 45 83 63 M140 83 L152 39 Q130 45 117 63" fill="#e9a363"/><path d="M141 131 Q174 112 165 150 Q159 166 139 162" fill="#efa868"/></>}
      <ellipse cx="100" cy="136" rx="42" ry="35" fill={body}/><ellipse cx="100" cy="143" rx="25" ry="23" fill="#fff8e9" opacity=".7" stroke="none"/>
      <ellipse cx="75" cy="163" rx="14" ry="8" fill={body}/><ellipse cx="125" cy="163" rx="14" ry="8" fill={body}/>
      <ellipse cx="100" cy="88" rx="43" ry="37" fill={body}/>
      {kind === 2 && <><path d="M68 59 Q100 48 132 59 L130 65 Q100 58 70 65Z" fill="#b94c5b"/><path d="M76 56 L80 35 Q100 28 120 35 L124 56Z" fill="#b94c5b"/><path d="M83 47h34" stroke="#f5cb70"/></>}
      {kind === 0 && <><ellipse cx="61" cy="78" rx="14" ry="8" transform="rotate(25 61 78)" fill={body}/><ellipse cx="139" cy="78" rx="14" ry="8" transform="rotate(-25 139 78)" fill={body}/></>}
      <ellipse cx="84" cy="88" rx="5" ry="7" fill={ink}/><ellipse cx="116" cy="88" rx="5" ry="7" fill={ink}/><circle cx="82" cy="85" r="1.7" fill="white" stroke="none"/><circle cx="114" cy="85" r="1.7" fill="white" stroke="none"/>
      <ellipse cx="73" cy="100" rx="8" ry="4" fill="#ee8d95" opacity=".55" stroke="none"/><ellipse cx="127" cy="100" rx="8" ry="4" fill="#ee8d95" opacity=".55" stroke="none"/>
      {kind === 2 ? <path d="M99 97 L119 102 L99 104Z" fill="#f59b4e"/> : <><ellipse cx="100" cy="101" rx="5" ry="3.5" fill={kind === 0 ? '#d95a60' : ink}/><path d="M95 108 Q100 113 105 108" fill="none"/></>}
      <path d="M64 120 Q100 130 136 120 L137 132 Q100 143 63 132Z" fill={accent}/><path d="M111 132 L114 151 L126 149 L124 131" fill={accent}/><path d="M75 126 Q100 132 127 126" fill="none" stroke="#fff0c4" strokeWidth="2" strokeDasharray="3 5"/>
      <circle cx="98" cy="139" r="4" fill="#f6ce69"/>
    </g>
  </svg>;
}

export function WinterEggArt({ kind, size = 120 }: Props) {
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
