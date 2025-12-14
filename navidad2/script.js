// 1. GENERAR NIEVE
function createSnow() {
    const container = document.getElementById('snow-container');
    const snowflake = document.createElement('div');
    
    snowflake.innerHTML = '❄';
    snowflake.classList.add('snowflake');
    
    // Posición aleatoria
    snowflake.style.left = Math.random() * 100 + 'vw';
    snowflake.style.fontSize = Math.random() * 15 + 10 + 'px';
    snowflake.style.opacity = Math.random();
    
    // Velocidad de caída
    const duration = Math.random() * 3 + 2;
    snowflake.style.animationDuration = duration + 's';
    
    container.appendChild(snowflake);
    
    // Eliminar copo al terminar para no llenar la memoria
    setTimeout(() => {
        snowflake.remove();
    }, duration * 1000);
}


setInterval(createSnow, 100);



function updateCountdown() {
    const now = new Date();
    const currentYear = now.getFullYear();
    
    
    let christmas = new Date(currentYear, 11, 25); 

   
    if (now.getMonth() === 11 && now.getDate() > 25) {
        christmas.setFullYear(currentYear + 1);
    }

    const diff = christmas - now;

    
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((diff % (1000 * 60)) / 1000);

    const timerElement = document.getElementById('countdown');
    
    
    if (days === 0 && hours === 0 && minutes === 0 && seconds === 0) {
        timerElement.innerHTML = "¡FELIZ NAVIDAD!";
    } else {
        timerElement.innerHTML = `${days}d : ${hours}h : ${minutes}m : ${seconds}s`;
    }
}


setInterval(updateCountdown, 1000);
updateCountdown(); 