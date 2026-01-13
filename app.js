function clock(){
    let n ;
    let clock = document.querySelector('.clock');
    setInterval(function(){
        n = new Date().toLocaleTimeString()
        clock.innerHTML = n;
    }, 1000);
}