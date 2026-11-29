import { connaissances } from "./connaisence.js";
import { normaliser } from "./normaliser.js";
import { tokeniser } from "../tokeniser.js";
import { Btn } from "../Btn.js";
import { a_map } from "./neo_map.js";
import { classer } from "./classer.js";
import { N_filter } from "./neo_filter.js";
import { gen_reponses } from "./render.js";

function sas(){
    let aff=document.getElementById("box");
let qs=document.getElementById("TTS").value;
const qsn=normaliser(qs);
const token=tokeniser(qsn);
const resultat=a_map(token);
const rl=classer(resultat);
const m_rl=rl[0];
const x=N_filter(m_rl.nom);
const v=gen_reponses(x);

console.log(m_rl.nom);
console.log(rl);
console.log(x);
console.log(v);
if(m_rl.score<1){
    
    aff.innerText="je ne rien trouver dans ma base";
    
}else{
    aff.innerText=v;

}

}
Btn("nbn",sas)
