document.addEventListener('DOMContentLoaded', () => {
    const conductedInput = document.getElementById('conducted');
    const attendedInput = document.getElementById('attended');
    
    const percentageValue = document.getElementById('percentage-value');
    const statusMessage = document.getElementById('status-message');
    
    const warningSignboard = document.getElementById('warning-signboard');
    const successSignboard = document.getElementById('success-signboard');
    const predictionText = document.getElementById('prediction-text');
    const successText = document.getElementById('success-text');
    
    const progressCircle = document.getElementById('progress-circle');
    const appBody = document.getElementById('app-body');

    // Circle initialization
    const radius = progressCircle.r.baseVal.value;
    const circumference = radius * 2 * Math.PI;
    progressCircle.style.strokeDasharray = `${circumference} ${circumference}`;
    progressCircle.style.strokeDashoffset = `${circumference}`;

    function setProgress(percent) {
        // Let CSS dictate stroke color via current theme
        const displayPercent = Math.min(100, Math.max(0, percent));
        const offset = circumference - (displayPercent / 100) * circumference;
        progressCircle.style.strokeDashoffset = offset;
    }

    function calculate() {
        const conducted = parseInt(conductedInput.value, 10);
        const attended = parseInt(attendedInput.value, 10);

        if (isNaN(conducted) || conducted <= 0) {
            resetUI();
            return;
        }

        if (isNaN(attended) || attended < 0) {
            resetUI();
            return;
        }

        if (attended > conducted) {
            statusMessage.textContent = "Attendance cannot exceed conducted classes.";
            appBody.className = '';
            warningSignboard.classList.add('hidden');
            successSignboard.classList.add('hidden');
            setProgress(0);
            percentageValue.textContent = "0";
            return;
        }

        // The expected image rule earlier specified standard rounding
        const percentage = Math.round((attended / conducted) * 100);
        percentageValue.textContent = percentage;

        if (percentage >= 80) {
            // Success Theme
            appBody.className = 'theme-success';
            statusMessage.textContent = "Eligible";
            
            warningSignboard.classList.add('hidden');
            successSignboard.classList.remove('hidden');

            const maxMisses = Math.floor((attended / 0.8) - conducted);
            if (maxMisses > 0) {
                successText.innerHTML = `You can safely miss the next <span class="insight-highlight">${maxMisses} class${maxMisses !== 1 ? 'es' : ''}</span> while still maintaining your 80% requirement.`;
            } else {
                successText.innerHTML = `You are exactly at the 80% margin. Do not miss the next class!`;
            }

        } else {
            // Danger Theme
            appBody.className = 'theme-danger';
            statusMessage.textContent = "Not Eligible";
            
            successSignboard.classList.add('hidden');
            warningSignboard.classList.remove('hidden');

            const classesNeeded = Math.ceil((0.8 * conducted - attended) / 0.2);
            predictionText.innerHTML = `You are currently below 80%. You need to attend the next <span class="insight-highlight">${classesNeeded} class${classesNeeded !== 1 ? 'es' : ''}</span> consecutively to regain your eligibility.`;
        }

        setProgress(percentage);
    }

    function resetUI() {
        appBody.className = '';
        percentageValue.textContent = "0";
        statusMessage.textContent = "Awaiting Input...";
        warningSignboard.classList.add('hidden');
        successSignboard.classList.add('hidden');
        setProgress(0);
    }

    conductedInput.addEventListener('input', calculate);
    attendedInput.addEventListener('input', calculate);

    // Initial state setup
    resetUI();
});
