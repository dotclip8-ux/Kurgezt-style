// film time -> frame. Scene borders come from timing.json (measured narration). Add your own transitions in JOIN.
const TOTAL=TIMING?TIMING.total:0;
// p = 0..1, centred on the border between two scenes. Set one for EVERY scene after the first:
// shots() (templates/t_shots.js) ignores the join of a scene's first shot.
//   for(const[id,kind,d]of[['s02','w',.6],['s03','x',.5]])
//     JOIN[id]={d,f:(A,B,p)=>kind=='x'?xfade(A,B,p):kind=='i'?iris(A,B,p):wipe(A,B,p)};
const JOIN={};
const FILM=T=>{const L=TIMING.scenes;let i=L.findIndex(s=>T<s.t1);if(i<0)i=L.length-1;for(const k of[i,i+1]){const s=L[k],j=s&&JOIN[s.id];if(k>0&&j&&Math.abs(T-s.t0)<j.d/2)return j.f(S[L[k-1].id](T),S[s.id](T),(T-s.t0)/j.d+.5,T)}return S[L[i].id](T)};
