const conversionrate=90;
let rps=document.getElementById("rupees");
rps.addEventListener("input",RupeesToDollars);

function RupeesToDollars(){
    let rupees=rps.value ; 
    let dollars=rupees/conversionrate;
    document.getElementById("dollars").value=dollars;
}


