import { ver_score } from "./score.js";
import { connaissances } from "./pol.js";
export function a_map(token){
const resultat=connaissances.map(function(info){
    return{
        nom:info.Nom,
        objet:info.Objet,
        relation:info.Relation,
        categorie:info.Categorie,
        score: ver_score(token,info),
    };
});
return resultat;
}
export function b_map(infos){
    const resultat = infos.map(function(info){
        return info.relation +" : "+ info.objet;
    });
    return resultat
}