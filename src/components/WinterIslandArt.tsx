import { useId } from 'react';

/** A winter evening on Sonya's floating island, in the same 340 × 210 frame as the summer scene. */
export function WinterIslandArt({ size = 340 }: { size?: number }) {
  const id = useId();
  const sky = `${id}-sky`, rock = `${id}-rock`, snow = `${id}-snow`, glow = `${id}-glow`;
  return <svg width={size} height={size * 0.62} viewBox="0 0 340 210" role="img" aria-label="Заснеженный остров Сонечки" className="w-full h-auto">
    <style>{`
      @keyframes sonya-winter-garland-colors {
        0%, 100% { fill: #ffda74; }
        25% { fill: #ffaaa0; }
        50% { fill: #a9e8d0; }
        75% { fill: #b9c9ff; }
      }
      .sonya-winter-garland-bulb { animation: sonya-winter-garland-colors 6s linear infinite; }
      @media (prefers-reduced-motion: reduce) {
        .sonya-winter-garland-bulb { animation: none; }
      }
    `}</style>
    <defs>
      <linearGradient id={sky} x2="0" y2="1"><stop stopColor="#303b78"/><stop offset=".55" stopColor="#7a9ac5"/><stop offset="1" stopColor="#d9d2e8"/></linearGradient>
      <linearGradient id={rock} x2="0.2" y2="1"><stop stopColor="#9baccb"/><stop offset=".55" stopColor="#686d9c"/><stop offset="1" stopColor="#393e72"/></linearGradient>
      <linearGradient id={snow} x2="0" y2="1"><stop stopColor="#fffdf9"/><stop offset="1" stopColor="#c8e3f3"/></linearGradient>
      <radialGradient id={glow}><stop stopColor="#fff2bd" stopOpacity=".8"/><stop offset="1" stopColor="#ffe9aa" stopOpacity="0"/></radialGradient>
      <clipPath id={`${id}-clip`}><rect width="340" height="210" rx="24"/></clipPath>
    </defs>
    <g clipPath={`url(#${id}-clip)`}>
      <rect width="340" height="210" fill={`url(#${sky})`}/>
      <circle cx="278" cy="42" r="39" fill={`url(#${glow})`} opacity=".55"/><circle cx="278" cy="42" r="14" fill="#fff1cd"/><circle cx="284" cy="37" r="13" fill="#849dbe"/>
      <g fill="#fff9e9" opacity=".85"><circle cx="36" cy="29" r="1.3"/><circle cx="70" cy="53" r="1"/><circle cx="121" cy="25" r="1.3"/><circle cx="203" cy="29" r="1"/><circle cx="234" cy="58" r="1.5"/><circle cx="312" cy="68" r="1.2"/><path className="twinkle" d="M91 22l2 5 5 2-5 2-2 5-2-5-5-2 5-2z"/><path className="twinkle" d="M221 16l1.5 4 4 1.5-4 1.5-1.5 4-1.5-4-4-1.5 4-1.5z"/></g>
      <path d="M0 133 Q48 102 93 118 Q144 97 195 119 Q250 91 340 120 V210 H0Z" fill="#a4b9d1" opacity=".4"/>
      <ellipse cx="170" cy="185" rx="129" ry="10" fill="#34416c" opacity=".23"/>
      <path d="M46 131 Q58 105 170 100 Q274 105 295 130 Q281 154 249 162 L225 176 199 174 181 188 160 179 143 185 116 171 Q67 161 46 131Z" fill={`url(#${rock})`} stroke="#454c79" strokeWidth="2"/>
      <path d="M63 140l25 9 10 12 13 3m31-19 10 26 10 8m28-31-8 27m35-28-12 20m34-25 16-3" fill="none" stroke="#c2cbe0" strokeWidth="2" opacity=".45"/>
      <path d="M47 130 Q59 109 96 107 Q128 94 169 99 Q221 94 251 108 Q285 109 295 130 Q282 142 253 141 Q236 150 211 144 Q191 151 170 145 Q145 150 124 144 Q94 149 76 140 Q56 141 47 130Z" fill={`url(#${snow})`} stroke="#7c9bb8" strokeWidth="1.7"/>
      <path d="M57 131 Q87 120 119 125 M197 128 Q237 116 281 130 M114 139 Q164 130 210 139" fill="none" stroke="#a8d1e4" strokeWidth="2" opacity=".8"/>
      {/* Distant spruce silhouettes frame the house. */}
      <g stroke="#315d62" strokeWidth="1.3" strokeLinejoin="round">
        <path d="M65 120l14-37 14 37z" fill="#477c78"/><path d="M244 119l16-48 17 48z" fill="#3e7674"/><path d="M82 124l17-55 18 55z" fill="#2f6966"/><path d="M221 125l18-62 19 62z" fill="#315f68"/>
      </g>
      <g fill="none" stroke="#e9f8f6" strokeWidth="3" strokeLinecap="round"><path d="M70 111q9 4 18 0 M73 101q6 3 12 0 M89 110q10 5 21 0 M93 98q7 4 13 0 M96 85q4 2 7 0 M227 111q11 5 23 0 M230 97q8 4 17 0 M234 83q5 3 10 0 M250 107q10 4 20 0 M254 95q6 3 12 0"/></g>
      {/* Warm cottage and roof drifts. */}
      <ellipse cx="170" cy="105" rx="63" ry="51" fill={`url(#${glow})`} opacity=".4"/>
      <path d="M135 91 L169 60 L205 91 L201 128 Q169 136 139 128Z" fill="#ad7f7d" stroke="#624f64" strokeWidth="2" strokeLinejoin="round"/>
      <path d="M132 91 L168 57 Q171 54 174 58 L209 91 L203 97 L171 69 L140 97Z" fill="#794e67" stroke="#55465f" strokeWidth="2" strokeLinejoin="round"/>
      <path d="M131 89 L167 55 Q170 52 174 56 L210 89 Q207 93 201 90 L171 65 L143 91 Q136 95 131 89Z" fill="#fffefa" stroke="#b6d2e3" strokeWidth="1.4"/>
      <path d="M190 70 V54 h10 v25" fill="#8f6674" stroke="#624f64" strokeWidth="2"/><path d="M188 54 q7-4 14 0" fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round"/>
      <path d="M145 104h13v13h-13z M183 104h13v13h-13z" fill="#ffd77b" stroke="#674d62" strokeWidth="2"/><path d="M151.5 104v13m-6.5-6.5h13m31-6.5v13m-6.5-6.5h13" stroke="#a56d65" strokeWidth="1.2"/>
      <path d="M161 131v-18a9 9 0 0 1 18 0v18" fill="#72506a" stroke="#564458" strokeWidth="2"/><circle cx="175" cy="121" r="1.4" fill="#ffd77b"/>
      <path d="M138 96 Q171 104 204 96" fill="none" stroke="#637367" strokeWidth="1.5"/><g><circle className="sonya-winter-garland-bulb" cx="145" cy="97" r="2" fill="#ffda74"/><circle className="sonya-winter-garland-bulb" style={{ animationDelay: '-1s' }} cx="155" cy="100" r="2" fill="#ffaaa0"/><circle className="sonya-winter-garland-bulb" style={{ animationDelay: '-2s' }} cx="166" cy="101" r="2" fill="#fff2a1"/><circle className="sonya-winter-garland-bulb" style={{ animationDelay: '-3s' }} cx="177" cy="101" r="2" fill="#ffb3a5"/><circle className="sonya-winter-garland-bulb" style={{ animationDelay: '-4s' }} cx="188" cy="100" r="2" fill="#ffe47e"/><circle className="sonya-winter-garland-bulb" style={{ animationDelay: '-5s' }} cx="198" cy="98" r="2" fill="#ffafa4"/></g>
      <path d="M160 132 Q150 140 140 144 M179 132 Q188 140 202 144" fill="none" stroke="#e2edf2" strokeWidth="4" strokeLinecap="round"/>
      <g fill="#f7fcff"><circle cx="30" cy="82" r="1.6"/><circle cx="55" cy="63" r="1.3"/><circle cx="123" cy="53" r="1.5"/><circle cx="213" cy="47" r="1.4"/><circle cx="290" cy="98" r="1.8"/><circle cx="317" cy="121" r="1.2"/></g>
      <g fill="#c9e6f4" opacity=".8"><path d="M81 148l5 8 2-7m34 5 4 9 2-8m99-3 3 8 3-10"/></g>
    </g>
  </svg>;
}
