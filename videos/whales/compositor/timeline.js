// film time -> frame. Scene borders come from timing.json (measured narration). Add your own transitions in JOIN.
const TOTAL=TIMING?TIMING.total:0;
// p = 0..1, centred on the border between two chapters
const JOIN={};
for(const[id,kind,d]of[['s02','w',.6],['s03','x',.5],['s04','w',.5],['s05','x',.5],['s06','i',.5],['s07','w',.5],['s08','w',.5],['s09','w',.5],['s10','i',.5],['s11','x',.5],['s12','i',.5],['s13','w',.5],['s14','i',.5],['s15','i',.6],['s16','w',.6]])
 JOIN[id]={d,f:(A,B,p)=>kind=='x'?xfade(A,B,p):kind=='i'?iris(A,B,p):wipe(A,B,p,{line:'#EFFCFF'})};
const FILM=T=>{const L=TIMING.scenes;let i=L.findIndex(s=>T<s.t1);if(i<0)i=L.length-1;for(const k of[i,i+1]){const s=L[k],j=s&&JOIN[s.id];if(k>0&&j&&Math.abs(T-s.t0)<j.d/2)return j.f(S[L[k-1].id](T),S[s.id](T),(T-s.t0)/j.d+.5,T)}return S[L[i].id](T)};
