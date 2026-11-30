import { P_filter } from "./neo_filter.js";

export function mod1(infos){
    let pfs=null;
    let as_p=[];
    let group_p=P_filter(infos,"Profession");
    if(group_p.length>1){
        for(let elmt of group_p){
            let prof=elmt.Objet;
            as_p.push(prof);
        };
        let n_pro=as_p.length - 1;
        let ns_sup=as_p.slice(0,n_pro);
        let as_sup=ns_sup.join(", ");
        pfs=`${as_sup} et ${as_p[n_pro]}`
    }else if(group_p.length===1){
        pfs=group_p[0].Objet;
    }else{
        pfs="";
    };
    return pfs;

}
export function mod2(infos){
    let ff=null;
   let dd=[];
let ffs=P_filter(infos,"Fonction");
if(ffs.length>1){
for(let inf of ffs){
    let oinf=inf.Objet;
    let dinf=inf.Début;
    let finf=inf.Fin;
    if(oinf !==null && dinf !==null && finf !==null){
     let aa=`il est ${oinf} de ${dinf} a ${finf}`;
     dd.push(aa);
    }
    if(dinf !==null && finf==null){
    let aa=`il est ${oinf} depuis ${dinf}`;
     dd.push(aa);
    }
    if(dinf==null && finf !==null){
       let aa=`il est ou il etais ${oinf} la date ne pas precise`;
        dd.push(aa);
    }
    if(dinf==null && finf==null){
       let aa=`il est ou il etais ${oinf} la date ne pas precise`;
        dd.push(aa);
    }
    
};
console.log(ffs);
let cc=dd.join(", ");
ff=cc;
}else if(ffs.length===1){
    let inf=ffs[0];
    let oinf=inf.Objet;
    let dinf=inf.Début;
    let finf=inf.Fin;
    if(oinf !==null && dinf !==null && finf !==null){
     ff=`il est ${oinf} de ${dinf} a ${finf}`;
    }
    if(dinf !==null && finf==null){
     ff=`il est ${oinf} depuis ${dinf}`;
    }
    if(dinf==null && finf !==null){
        ff=`il est ou il etais ${oinf} la date ne pas precise`;
    }
}else{
    ff=""
};
return ff
}