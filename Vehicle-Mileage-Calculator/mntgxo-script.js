function vmcl(){
    td=document.getElementById("mlb1").value;
    pppl=document.getElementById("mlb2").value;
    tas=document.getElementById("mlb3").value;
    if(td==0 || pppl==0 || tas==0){
        alert("sorry,you should enter value in all input buttons");
    }
    else{
        mn=tas/pppl;
        document.getElementById("outputm").value="mileage:"+td/mn+"km/litre";
    }

}
function vfcl(){
    td=document.getElementById("mlb4").value;
    afpl=document.getElementById("mlb5").value;
    am=document.getElementById("mlb6").value;
    if(td==0 || afpl==0 || td==0){
        alert("sorry,you should enter value in all input buttons");
    }
    else{
        mn=td/am;
        document.getElementById("outputf").value="price:"+afpl*mn+"rs";
    }

}

function displaymcl(){
    document.getElementById("vmc").style.display="block";
    document.getElementById("vfc").style.display="none";
}
function displayfcl(){
    document.getElementById("vfc").style.display="block";
    document.getElementById("vmc").style.display="none";
}
function clrch1(){
    document.getElementById("mntgxo1").style.backgroundColor="rgba(211, 173, 148, 0.847)";
}
function clrch2(){
    document.getElementById("mntgxo1").style.backgroundColor="";
}
function clrch3(){
    document.getElementById("mntgxo2").style.backgroundColor="rgba(211, 173, 148, 0.847)";
}
function clrch4(){
    document.getElementById("mntgxo2").style.backgroundColor="";
}