function searchmn(){
    const sea=document.getElementById("search").value;
    window.location.href=`https://www.youtube.com/results?search_query=${encodeURIComponent(sea)}`;
}
function colorchange(){
    mn=document.getElementById("homebut");
    mn.style.backgroundColor="rgb(216, 219, 221)";
}
function colorchange1(){
    mn=document.getElementById("homebut1");
    mn.style.backgroundColor="rgb(216, 219, 221)";
}
function colorchange2(){
    mn=document.getElementById("homebut2");
    mn.style.backgroundColor="rgb(216, 219, 221)";
}
function colorchange3(){
    mn=document.getElementById("homebut3");
    mn.style.backgroundColor="rgb(216, 219, 221)";
}
function color(){
    mn=document.getElementById("homebut");
    mn.style.backgroundColor="";
}
function color1(){
    mn=document.getElementById("homebut1");
    mn.style.backgroundColor="";
}
function color2(){
    mn=document.getElementById("homebut2");
    mn.style.backgroundColor="";
}
function color3(){
    mn=document.getElementById("homebut3");
    mn.style.backgroundColor="";
}
function color4(){
    mn=document.getElementById("homebut4");
    mn.style.backgroundColor="";
}
function colorchange4(){
    mn=document.getElementById("homebut4");
    mn.style.backgroundColor="rgb(216, 219, 221)";
}
function colorchange5(){
    mn=document.getElementById("outputvoice");
    mn.style.backgroundColor="rgb(216, 219, 221)";
    out=document.getElementById("outputvoice");
    he="search with your voice";
    out.value=he;
    out.style.color="";
}
function color5(){
    mn=document.getElementById("outputvoice");
    mn.style.backgroundColor="";
    out=document.getElementById("outputvoice");
    he="";
    mn.value=he;
}
function colorchange6(){
    mn=document.getElementById("signinb");
    mn.style.backgroundColor="rgba(222, 241, 255)";
}
function color6(){
    mn=document.getElementById("signinb");
    mn.style.backgroundColor="";
}
function openmenu(){
    mn=document.getElementById("homebut");
    mn.style.width="150px";
    mn.style.textAlign="left";
    mn=document.getElementById("home");
    // mn.style.marginLeft="10px";
    mn.style.fontSize="13px";
    mn=document.getElementById("homebut1");
    mn.style.width="150px";
    // mn.style.overflowWrap="";
    mn.style.textAlign="left";
    mn=document.getElementById("short");
    // mn.style.overflowWrap="";
    // mn.style.marginLeft="10px";
    mn.style.fontSize="13px";
    mn=document.getElementById("homebut2");
    mn.style.width="150px";
    // mn.style.overflowWrap="";
    mn.style.textAlign="left";
    mn=document.getElementById("sub");
    // mn.style.marginLeft="10px";
    mn.style.fontSize="10px";
    // mn.style.marginLeft="10px";
    mn=document.getElementById("homebut3");
    mn.style.width="150px";
    // mn.style.overflowWrap="";
    mn.style.textAlign="left";
    mn=document.getElementById("you");
    // mn.style.marginLeft="10px";
    mn.style.fontSize="13px";
    mn=document.getElementById("br");
    mn.style.display="none";
    mn=document.getElementById("back");
    mn.style.display="flex";
    

}
 function backmenu(){
    mn=document.getElementById("homebut");
    mn.style.width="";
    mn.style.textAlign="";
    mn=document.getElementById("home");
    mn.style.marginLeft="";
    mn.style.fontSize="";
    mn=document.getElementById("homebut1");
    mn.style.width="";
    mn.style.textAlign="";
    mn=document.getElementById("short");
    mn.style.marginLeft="";
    mn.style.fontSize="";
    mn=document.getElementById("homebut2");
    mn.style.width="";
    mn.style.textAlign="";
    mn=document.getElementById("sub");
    mn.style.marginLeft="";
    mn.style.fontSize="";
    mn=document.getElementById("homebut3");
    mn.style.width="";
    mn.style.textAlign="";
    mn=document.getElementById("you");
    mn.style.marginLeft="";
    mn.style.fontSize="";
    mn=document.getElementById("br");
    mn.style.display="";
    mn=document.getElementById("back");
    mn.style.display="";
 }
 function yescolor1(){
    mn=document.getElementById("i1");
    mn.style.backgroundColor="antiquewhite";
}
function nocolor1(){
    mn=document.getElementById("i1");
    mn.style.backgroundColor="";
}
function yescolor2(){
    mn=document.getElementById("i2");
    mn.style.backgroundColor="antiquewhite";
}
function nocolor2(){
    mn=document.getElementById("i2");
    mn.style.backgroundColor="";
}
function yescolor3(){
    mn=document.getElementById("i3");
    mn.style.backgroundColor="antiquewhite";
}
function nocolor3(){
    mn=document.getElementById("i3");
    mn.style.backgroundColor="";
}
function yescolor4(){
    mn=document.getElementById("i4");
    mn.style.backgroundColor="antiquewhite";
}
function nocolor4(){
    mn=document.getElementById("i4");
    mn.style.backgroundColor="";
}
function yescolor5(){
    mn=document.getElementById("i5");
    mn.style.backgroundColor="antiquewhite";
}
function nocolor5(){
    mn=document.getElementById("i5");
    mn.style.backgroundColor="";
}
function yescolor6(){
    mn=document.getElementById("i6");
    mn.style.backgroundColor="antiquewhite";
}
function nocolor6(){
    mn=document.getElementById("i6");
    mn.style.backgroundColor="";
}

function moveLeft() {
    document.getElementById("sugg").scrollBy({
        left: -400,
        behavior: "smooth"
    });
}

function moveRight() {
    document.getElementById("sugg").scrollBy({
        left: 400,
        behavior: "smooth"
    });
}
// onmouseover="clr1()" onmouseleave="nclr1()"
function clr1(){
    srb1=document.getElementById("srb1");
    srb1.style.backgroundColor="grey";
}
function nclr1(){
    srb1=document.getElementById("srb1");
    srb1.style.backgroundColor="";
}
function clr2(){
    srb1=document.getElementById("srb2");
    srb1.style.backgroundColor="grey";
}
function nclr2(){
    srb1=document.getElementById("srb2");
    srb1.style.backgroundColor="";
}