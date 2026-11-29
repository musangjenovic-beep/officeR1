import {aBtn, Btn, dBtn} from "./Btn.js";
import { normaliser } from "./normaliser.js";
import { tokeniser } from "./tokeniser.js";
import { a_map } from "./neo_map.js";
import { classer } from "./classer.js";
import { N_filter } from "./neo_filter.js";
import { gen_reponses } from "./render.js";
import {aff} from "./Af.js";

const aceuil=document.createElement("div");
aceuil.classList.add("acc");
aceuil.innerText="BIENVENUE SUR Neochat AI RDC";
document.body.appendChild(aceuil);

const cadre=document.createElement("div");
cadre.classList.add("cadre");
aceuil.appendChild(cadre);

const brr=document.createElement("div");
brr.classList.add("brr");
cadre.appendChild(brr);

const bjj=document.createElement("div");
bjj.classList.add("bjj");
cadre.appendChild(bjj);

const bbb=document.createElement("div");
bbb.classList.add("bbb");
cadre.appendChild(bbb);
let qws=0;

function afb(){
     if(qws>=1 && document.body.contains(aceuil)){
    document.body.removeChild(aceuil);
};
};
function trs() {
    const af=document.getElementById('box_msg');
    const texte = document.getElementById("mot");
    const qs=texte.value;
    if(qs.trim()==="")return;
    const qsn=normaliser(qs);
    const token=tokeniser(qsn);
    const resultat=a_map(token);
    const rl=classer(resultat);
    const m_rl=rl[0];
    const x=N_filter(m_rl.nom);
    const v=gen_reponses(x);
    texte.value="";
    qws+=1;
   afb();
console.log(qws);
    const div_prs=document.createElement("div");
    div_prs.classList.add("prs");
    div_prs.innerText=qs;
    af.appendChild(div_prs);

    const div_char=document.createElement("div");
    div_char.classList.add("rps");
    div_char.innerText="L'ia est entrain d'ecrire...";
    af.appendChild(div_char);
    dBtn("btn");

setTimeout(()=>{
    af.removeChild(div_char);
    aBtn("btn");
     const div_ai=document.createElement("div");
    div_ai.classList.add("rps");
    af.appendChild(div_ai);
    
    
if(m_rl.score<1){
    
     aff("je ne rien trouver dans ma base",div_ai);
}else{
 aff(v,div_ai);
};

},800);

   
    
}
Btn("btn", trs);