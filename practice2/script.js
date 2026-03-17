let heading =document.getElementById("demo");
let btn=document.getElementById('btn');
function handleclick(){
    heading.textContent="welcome to st.mary Engineering college";
}

btn.addEventListener('click',handleclick);
