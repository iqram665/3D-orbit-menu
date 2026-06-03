function toggleCard(element) {
    const orbitWrap = document.querySelector('.orbit-wrap');
    
    if (element.classList.contains('active')) {
        element.classList.remove('active');
        orbitWrap.classList.remove('paused');
    } else {
        document.querySelectorAll('.orbit-item').forEach(item => {
            item.classList.remove('active');
        });
        
        element.classList.add('active');
        orbitWrap.classList.add('paused');
    }
}

document.addEventListener('click', function(e) {
    if (!e.target.closest('.orbit-item')) {
        document.querySelectorAll('.orbit-item').forEach(item => {
            item.classList.remove('active');
        });
        const orbitWrap = document.querySelector('.orbit-wrap');
        if (orbitWrap) {
            orbitWrap.classList.remove('paused');
        }
    }
});