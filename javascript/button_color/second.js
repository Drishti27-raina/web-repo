const parent=document.getElementById('parent');
parent.addEventListener('click',(e)=>{
    // console.log(e.target);//bubbling
    const child=e.target;
    const body=document.querySelector('body');
    body.style.backgroundColor=child.id;
})