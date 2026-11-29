import { normaliser } from "./normaliser.js";


export function cal_score(token,connaissance){
    let score=0;
    if(token.includes(normaliser(connaissance.nom))){
        score +=5
    }
    if(token.includes(normaliser(connaissance.objet))){
        score +=5
    }
    if(token.includes(normaliser(connaissance.relation))){
        score +=5
    }
    return score
}
export function ver_score(token,connaissance){
    let score=0;
    token.forEach(mot=>{
        if(mot.length<3)return;
    if(normaliser(connaissance.nom).includes(mot)){
        score +=2
    }
    if(normaliser(connaissance.objet).includes(mot)){
        score +=5
    }
    if(normaliser(connaissance.relation).includes(mot)){
        score +=10
    }
        
    });
    
    return score
}
export function cat_score(base){
    let compteur={};
    for(objet of base){
        let categ=objet.categorie;
        if(compteur[categ]){
            compteur[categ]++;
        }else{
            compteur[categ]=1;
        }
    }
    let gagnant =null;
    let max=0;
    for(let cat in compteur){
        if(compteur[cat]>max){
            max=compteur[cat];
            gagnant=cat;
        }
    } 
    return gagnant;
}