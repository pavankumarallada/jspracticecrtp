const button=document.querySelector('#btn');
function toggleText(){
    const text=document.querySelector('#text');
    if(text.style.display==='none'){
        text.style.display='block';
    }else{
        text.style.display='none';
    }
}
button.onclick=toggleText;
