/* Marque les packs LDC pour le style de ldc.css */
/* Marque le pack LDC pour que le style de ldc.css s'applique. L'animation d'origine n'est pas remplacée. */
(function(){
const _lc=packAnim;
packAnim=function(f){
 const r=_lc(f);
 try{const p=st.pc,pk=$("#pk");if(p&&p.ev==="ucl"&&pk){pk.classList.add("ldc");pk.style.setProperty("--yr",'"'+new Date().getFullYear()+'"')}}catch(e){}
 return r;
};
})();