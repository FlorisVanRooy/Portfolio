document.addEventListener("DOMContentLoaded", function () {
    const fadeElements = document.querySelectorAll('.fade-in-text');

    function fadeInElements() {
        fadeElements.forEach(function (element) {
            if (isElementPartiallyInViewport(element)) {
                element.classList.add('fade-in');
            }
            else {
                element.classList.remove('fade-in');
            }
        });
    }
    function isElementPartiallyInViewport(el) {
        const rect = el.getBoundingClientRect();
        const windowHeight = window.innerHeight || document.documentElement.clientHeight;

        return (
            (rect.top <= windowHeight && rect.bottom >= 0) ||
            (rect.bottom >= 0 && rect.top <= 0)
        );
    }

    // Attach the fadeInElements function to the scroll event
    document.addEventListener('scroll', fadeInElements);

    // Trigger the fadeInElements function on page load
    fadeInElements();
});