let text = document.querySelector('input[type="text"]');
let corps = document.querySelector('body')
let lu = document.querySelector('ul');
let i = 0;


text.addEventListener('keypress',(e)=>{
    if (e.key === 'Enter'){
        let li1 = document.createElement('li');
        li1.classList.add('p'+i);
        i ++;
        lu.appendChild(li1);
        li1.textContent=e.target.value;
        li1.style.listStyle='armenian'
        li1.style.color='blue'
        e.target.value='';
        if (li1.textContent === ''){
            li1.remove()
        }
        
    }
})
lu.addEventListener('mouseenter',()=>{
    corps.style.cursor='pointer'
})
lu.addEventListener('click',(e)=>{
    let pip = document.querySelector('.'+e.target.className)
    if (pip.style.listStyle === 'armenian'){
        pip.style.color='red'
        pip.style.listStyle='circle';  
    } else if(
        pip.style.listStyle ==='circle'){
            e.target.remove()

    }

})
