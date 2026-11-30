import { P_filter } from "./neo_filter.js";
import { mod1,mod2 } from "./render_mod.js";

export function gen_reponses(infos){
    let d_n=null;
    let l_n=null;
    let d_m=null;
    let l_m=null;
    let sexe=null;
    let pfs=mod1(infos);
    let fct=mod2(infos);
    let nm=infos[0].Nom;

   

    for(let info of infos){
        if(info.Relation=="Date N"){
            d_n=info.Objet;
        }
        if(info.Relation=="Lieu de N"){
            l_n=info.Objet;
        }
        if(info.Relation=="Sexe"){
            sexe=info.Objet;
        }if(info.Relation=="Date M"){
            d_m=info.Objet;
        }if(info.Relation=="Lieu de M"){
            l_m=info.Objet;
        }
    };
    const reponse=`vous parlez de ${nm} c'est un ${pfs} il est nee le ${d_n} a ${l_n} ${fct}`;
    console.log(reponse);
    return reponse;
}