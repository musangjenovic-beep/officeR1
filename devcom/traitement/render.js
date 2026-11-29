export function gen_reponses(infos){
    let d_n=null;
    let l_n=null;
    let pfs=null;
    let nm=infos[0].nom;
    let sexe=null;
    for(let info of infos){
        if(info.relation=="date_naissance"){
            d_n=info.objet.replace("T00:00:00Z","");
        }
        if(info.relation=="lieu_naissance"){
            l_n=info.objet;
        }
        if(info.relation=="professions"){
            pfs=info.objet;
        }
        if(info.relation=="sexe"){
            sexe=info.objet;
        }
    };
    let cc=pfs.split(" ");
    if(sexe=="masculin"){
        pfs=cc[0];
    }
    console.log(cc);
    const reponse=`vous parlez de ${nm} c'est un ${pfs} il est nee le ${d_n} a ${l_n}`;
    return reponse;
}