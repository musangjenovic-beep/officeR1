import { connaissances } from "./connaisence.js";
import { normaliser } from "./normaliser.js";
import { tokeniser } from "../tokeniser.js";
import { Btn } from "../Btn.js";
import { a_map, b_map } from "./neo_map.js";
import { classer } from "./classer.js";
import { N_filter } from "./neo_filter.js";

function sas(){
    let aff=document.getElementById("box");
const qs="";
const qsn=normaliser(qs);
const token=tokeniser(qsn);
const resultat=a_map(token);
const rl=classer(resultat);
const m_rl=rl[0];
const x=N_filter(m_rl.nom);

console.log(m_rl.nom);
console.log(rl);
console.log(token);
if(m_rl.score<1){
    
    aff.innerText="je ne rien trouver dans ma base";
    
}else{
    aff.innerText=rl[0].objet;

}

}
Btn("nbn",sas)
