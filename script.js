let planet = document.querySelectorAll('.planet');
let nextBtn = document.getElementById('nxt');
let prevBtn = document.getElementById('prev');
let index = 0;

planet[0].classList.add('active');

nextBtn.addEventListener('click',function(){
    planet[index].classList.remove('active');
    index++;
    if(index >= planet.length){
        index = 0;
    }
    planet[index].classList.add('active');

});
prevBtn.addEventListener('click',function(){
    planet[index].classList.remove('active');
    index--;
    if(index < 0){
        index = planet.length - 1;
    }
    planet[index].classList.add('active');
        
})