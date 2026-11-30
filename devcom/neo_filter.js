import { connaissances } from "./pol.js";


export function N_filter(nom){
    const elmt=connaissances.filter(item=> item.Nom===nom);
    console.log(elmt);
    return elmt;
}
export function P_filter(base,pro){
    const elmt=base.filter(item=> item.Relation===pro);
    console.log(elmt);
    return elmt;  
}