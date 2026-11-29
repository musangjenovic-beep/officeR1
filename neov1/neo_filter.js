import { connaissances } from "./connaisence.js";


export function N_filter(nom){
    const elmt=connaissances.filter(item=> item.nom===nom);
    return elmt;
}