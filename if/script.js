function submit(){
    name1=document.getElementById("name").value;
    dob=document.getElementById("age").value;
    if(dob<21 || dob>45){
        dob=" you cannot apply for this";
    }
    // else if(dob>45){
    //     dob="we are sorry sir";
    // }
    lang=document.getElementById("langs").value;
    works=document.getElementById("works").value;
    document.writeln(name1+"<br>"+dob+"<br>"+lang+"<br>"+works+"<br>");
}