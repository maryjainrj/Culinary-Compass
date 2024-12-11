// Mary Jain Joshy - 9019215

$(document).ready(function () {
    // Function to calculate days until next week
    function getdaysuntilnext_week() {
        const today = new Date();
        const next_week = new Date(today);
        const daysuntilsunday = 15 - today.getDay(); // day calculation
        next_week.setDate(today.getDate() + daysuntilsunday);  // addition of timeline
        next_week.setHours(23, 59, 59, 999); // timer template setting

        const time_diff = next_week.getTime() - today.getTime();
        const days = Math.floor(time_diff / (1000 * 60 * 60 * 24));
        const hours = Math.floor((time_diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((time_diff % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((time_diff % (1000 * 60)) / 1000); // timer calculation 
        return { days, hours, minutes, seconds };
    }

    // Function to create and update countdown timer
    function weekly_countdown(eventId) { 
        const $event_element = $(`#${eventId}`);
        if (!$event_element.length) return;

        // Create timer element
        const $timerElement = $('<div>').addClass('weekly-countdown');
        $event_element.append($timerElement);

        // Update timer function
        function update_timer() {  // to add dynamic timer
            const { days, hours, minutes, seconds } = getdaysuntilnext_week();
            $timerElement.html(`
                <div class="countdown-container">
                    <div class="countdown-title">Countdown</div>
                    <div class="countdown-time">
                        <div class="countdown-item">
                            <span class="countdown-value">${days}</span>
                            <span class="countdown-label">Days</span>
                        </div>
                        <div class="countdown-item">
                            <span class="countdown-value">${hours}</span>
                            <span class="countdown-label">Hours</span>
                        </div>
                        <div class="countdown-item">
                            <span class="countdown-value">${minutes}</span>
                            <span class="countdown-label">Minutes</span>
                        </div>
                        <div class="countdown-item">
                            <span class="countdown-value">${seconds}</span>
                            <span class="countdown-label">Seconds</span>
                        </div>
                    </div>
                </div>
            `);
        }

        // Initial update and set interval
        update_timer();
        const timer_interval = setInterval(update_timer, 1000); // timer interval

        // Clear interval if element is removed
        return () => clearInterval(timer_interval);
    }

    // Initialize countdown timer
    weekly_countdown('cooking-competition'); // timer

    // Slider functionality
    const $slider = $('.chef-slider');
    const $slides = $('.chef-slide');
    const $prevBtn = $('.prev-btn');
    const $nextBtn = $('.next-btn');
    let current_slide = 0;
    const total_slides = $slides.length;

    function show_slide(index) {
        current_slide = (index + total_slides) % total_slides;
        const offset = -current_slide * 100;
        $slider.css('transform', `translateX(${offset}%)`);
    }

    function next_slide() {
        show_slide(current_slide + 1);
    } // to next slider

    function prevSlide() {
        show_slide(current_slide - 1);
    } // to previous slide

    // Auto-slide functionality
    let auto_slideinterval = setInterval(next_slide, 2000); // chef slider automatic load

    // Event listeners
    $nextBtn.on('click', next_slide);
    $prevBtn.on('click', prevSlide);

    $('.chef-slider-container').on('mouseenter', () => clearInterval(auto_slideinterval));
    $('.chef-slider-container').on('mouseleave', () => {
        auto_slideinterval = setInterval(next_slide, 5000);
    }); // jquery animation

    // Topic cycling functionality to show arrday functioanlity as per rubric
    const masterclass_topics = [
        "Italian Cuisine Basics",
        "Mastering Sushi Rolls",
        "Perfecting Pastries",
        "Vegetarian Delights",
        "Fine Dining Techniques"
    ];
    let current_topicindex = 0;

    $('#next-topic-btn').on('click', () => {
        const $topic_display = $('#topic-display');
        if (current_topicindex >= masterclass_topics.length) {
            $topic_display.text("Meet and greet");
            current_topicindex = 0; // Reset to start cycling again
        } else {
            $topic_display.text(masterclass_topics[current_topicindex]);
            current_topicindex++;
        }
    });

    // Hover effects and accordion
    $(".h2_hover").hover(
        function () {
            $(this).next("p").show().css("color", "#4E0278");
            $(this).first("h2").css("color", "blue");
        },
        function () {
            $(this).next("p").hide().css("color", "black");
            $(this).first("h2").css("color", "black");
        }
    ); // Jquery animation

    $("#accordion").accordion({
        collapsible: true,
        heightStyle: "content",
    });
}); // accordion



