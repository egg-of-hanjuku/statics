document.getElementById('solve_btn').addEventListener('click', function(){
    const txt=document.getElementById('solve');

    if(txt.style.display=='none'){
        txt.style.display='block';
        this.innerText="解法を非表示";
    }else{
        txt.style.display='none';
        this.innerText="解法を表示";
    }
})