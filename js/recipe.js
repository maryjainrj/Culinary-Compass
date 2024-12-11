// Arya Reghu - 8960917
$(document).ready(() => {
 
    $('#theme-toggle').on('click', () => {
        $('body').toggleClass('dark');
        localStorage.setItem('theme', $('body').hasClass('dark') ? 'dark' : 'light');
    });
 
   
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
        $('body').addClass('dark');
    }
 
   
    const recipeData = {
        ingredients: [
            { name: "Basmati Rice", quantityMetric: "500g", quantityImperial: "1.1 lbs", baseServings: 4 },
            { name: "Chicken", quantityMetric: "600g", quantityImperial: "1.3 lbs", baseServings: 4 },
            { name: "Onions", quantityMetric: "2 large", quantityImperial: "2 large", baseServings: 4 },
            { name: "Tomatoes", quantityMetric: "3 medium", quantityImperial: "3 medium", baseServings: 4 },
            { name: "Spices", quantityMetric: "to taste", quantityImperial: "to taste", baseServings: 4 },
            { name: "Yogurt", quantityMetric: "200g", quantityImperial: "7 oz", baseServings: 4 },
            { name: "Salt", quantityMetric: "to taste", quantityImperial: "to taste", baseServings: 4 }
        ],
        methodSteps: [
            "Wash the rice thoroughly and soak for 30 minutes.",
            "Fry onions until golden brown.",
            "Cook chicken with spices and yogurt.",
            "Add tomatoes and cook until soft.",
            "Layer the rice and chicken, cook on low heat for 30 minutes."
        ]
    };
 
   
    function renderIngredients(system = 'metric', servings = 4) {
        const ingredientList = $('#ingredient-list');
        ingredientList.empty();
 
        recipeData.ingredients.forEach(ingredient => {
            const quantityKey = `quantity${system.charAt(0).toUpperCase() + system.slice(1)}`;
            const scaleFactor = servings / ingredient.baseServings;
 
           
            let quantity = ingredient[quantityKey];
            if (/^\d+(\.\d+)?/.test(quantity)) {
                const numericValue = parseFloat(quantity);
                quantity = (numericValue * scaleFactor).toFixed(1) + quantity.replace(/^\d+(\.\d+)?/, '');
            } else {
               
                quantity = ingredient[quantityKey];
            }
 
            ingredientList.append(`<li>${ingredient.name}: ${quantity}</li>`);
        });
    }
 
    // Dynamically rendering cooking steps
    function renderCookingMethod() {
        const methodList = $('#method-list');
        methodList.empty();
 
        recipeData.methodSteps.forEach(step => {
            methodList.append(`<li>${step}</li>`);
        });
    }
 
    renderIngredients();
    renderCookingMethod();
 
    $('#serving-scale').on('input', function () {
        const servings = parseInt($(this).val()) || 4; // Default to 4 if NaN
        const system = $('input[name="measurement"]:checked').val() || 'metric';
        renderIngredients(system, servings);
    });
 
   
    $('input[name="measurement"]').on('change', function () {
        const system = $(this).val();
        const servings = parseInt($('#serving-scale').val()) || 4;
        renderIngredients(system, servings);
    });
 
    let currentSlide = 0;
    const slides = $('.slider-images img');
 
    const updateSlider = () => {
        slides.removeClass('active');
        slides.eq(currentSlide).addClass('active');
    };
 
    $('#prev').on('click', () => {
        currentSlide = (currentSlide - 1 + slides.length) % slides.length;
        updateSlider();
    });
 
    $('#next').on('click', () => {
        currentSlide = (currentSlide + 1) % slides.length;
        updateSlider();
    });
 
 // Stopwatch functionality
    let stopwatchInterval, stopwatchTime = 0;
    let lapTimes = [];
 
    $('#start-stopwatch').on('click', () => {
        clearInterval(stopwatchInterval);
        stopwatchInterval = setInterval(() => {
            stopwatchTime++;
            $('#stopwatch-display').text(formatTime(stopwatchTime));
        }, 1000);
    });
 
    $('#stop-stopwatch').on('click', () => {
        clearInterval(stopwatchInterval);
    });
 
    $('#lap-stopwatch').on('click', () => {
        if (stopwatchInterval) {
            lapTimes.push(formatTime(stopwatchTime));
            updateLapDisplay();
        }
    });
 
    $('#reset-stopwatch').on('click', () => {
        clearInterval(stopwatchInterval);
        stopwatchTime = 0;
        lapTimes = [];
        $('#stopwatch-display').text('00:00:00');
        $('#lap-list').empty();
    });
//Timer functionality
    let timerInterval;
    $('#start-timer').on('click', () => {
        clearInterval(timerInterval);
        const minutes = parseInt($('#countdown-minutes').val()) || 0;
        const seconds = parseInt($('#countdown-seconds').val()) || 0;
        const totalDuration = minutes * 60 + seconds;
 
        let timeLeft = totalDuration;
        timerInterval = setInterval(() => {
            timeLeft--;
            const progress = ((totalDuration - timeLeft) / totalDuration) * 100;
            $('#progress').css('width', `${progress}%`);
            $('#timer-display').text(`${Math.floor(timeLeft / 60)}:${(timeLeft % 60).toString().padStart(2, '0')}`);
 
            if (timeLeft <= 0) {
                clearInterval(timerInterval);
                showNotification('Time is up!');
            }
        }, 1000);
    });
 
    $('#stop-timer').on('click', () => {
        clearInterval(timerInterval);
    });
 
    $('#reset-timer').on('click', () => {
        clearInterval(timerInterval);
        $('#progress').css('width', '0');
        $('#timer-display').text('');
    });
 
    $('#countdown-minutes, #countdown-seconds').on('input', function () {
        const value = parseInt($(this).val());
        if (isNaN(value) || value < 0) {
            $(this).val('');
        }
 
        if (value > 99) {
            $(this).val(99);
        }
    });
 
    // Ingredients Copy Functionality
    $('#copy-ingredients').on('click', () => {
        let ingredientText = '';
        $('#ingredient-list li').each(function () {
            ingredientText += $(this).text() + '\n';
        });
 
        navigator.clipboard.writeText(ingredientText.trim()).then(() => {
            showNotification('Ingredients copied to clipboard!');
        }).catch(err => {
            showNotification('Failed to copy ingredients.');
            console.error('Clipboard copy error:', err);
        });
    });
 
    // FAQ Accordion
    $('.accordion h3').on('click', function () {
        $(this).next('.content').slideToggle();
    });
 
   
    function formatTime(totalSeconds) {
        const hours = Math.floor(totalSeconds / 3600);
        const minutes = Math.floor((totalSeconds % 3600) / 60);
        const seconds = totalSeconds % 60;
        return [hours, minutes, seconds]
            .map(v => v.toString().padStart(2, '0'))
            .join(':');
    }
 
    function updateLapDisplay() {
        const lapList = $('#lap-list');
        lapList.empty();
        lapTimes.forEach((lap, index) => {
            lapList.append(`<li>Lap ${index + 1}: ${lap}</li>`);
        });
    }
 
    function showNotification(message) {
        const notification = $('<div>')
            .addClass('notification')
            .text(message)
            .appendTo('body')
            .fadeIn()
            .delay(3000)
            .fadeOut(function () {
                $(this).remove();
            });
    }
});