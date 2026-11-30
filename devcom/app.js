import { Btn } from "./Btn.js";
import { normaliser } from "./normaliser.js";
import { tokeniser } from "./tokeniser.js";
import { a_map } from "./neo_map.js";
import { classer } from "./classer.js";
import { N_filter,P_filter } from "./neo_filter.js";
import { gen_reponses } from "./render.js";

function man(){
let af=document.getElementById("rp");
let tx=document.getElementById("txt");
const ttx=tx.value;
const txn=normaliser(ttx);
const token=tokeniser(txn);
af.innerText=txn;
const resultat=a_map(token);
const cla=classer(resultat);
const m=cla[0];
const x=N_filter(m.nom);
const v=gen_reponses(x);



}
Btn("dam",man);