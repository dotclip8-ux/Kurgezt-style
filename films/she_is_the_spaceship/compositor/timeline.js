// film time -> frame. Scene borders come from timing.json (measured narration). Add your own transitions in JOIN.
const TOTAL=TIMING?TIMING.total:0;
const JOIN={};   // example: JOIN.s02={d:.7,f:(A,B,p,T)=>wipe(A,B,p)}   p = 0..1, centred on the border
const FILM=T=>{if(!TIMING)return S.sheet(T);const L=TIMING.scenes;let i=L.findIndex(s=>T<s.t1);if(i<0)i=L.length-1;for(const k of[i,i+1]){const s=L[k],j=s&&JOIN[s.id];if(k>0&&j&&Math.abs(T-s.t0)<j.d/2)return j.f(S[L[k-1].id](T),S[s.id](T),(T-s.t0)/j.d+.5,T)}return S[L[i].id](T)};
JOIN.s07={d:.62,f:(A,B,p)=>wipe(A,B,p,{line:'#FDFDFD',lw:14})};
