let heading = document.getElementById("heading");
let button = document.getElementById("btn");
let paragraph = document.getElementById("para1");
let paragraph2=document.getElementById("para2");
function handleClick()  {
    heading.textContent = "Button Clicked!";
    paragraph.style.color="red";
    paragraph.style.fontSize="20px";
    paragraph.style.backgroundColor="yellow";
    paragraph2.classList.add("para");

};



button.onclick=handleClick;
//button.addEventListener("click", handleClick);
