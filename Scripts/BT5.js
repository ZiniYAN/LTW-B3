   function startProgress() {
        const bars = document.querySelectorAll('.progress-bar-fill');
        bars.forEach(bar => {
            const finalValue = parseInt(bar.getAttribute('data-value'));
    let currentValue = 0;
            
            const interval = setInterval(() => {
        currentValue++;
    bar.style.width = currentValue + '%';
    bar.textContent = currentValue + '%';
                
                if (currentValue >= finalValue) {
        clearInterval(interval);
                }
            }, 20);
        });
    }