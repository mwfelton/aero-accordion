const accordionItems = document.querySelectorAll(".accordion__item");

function toggleAccordion() {
    const button = this.querySelector('.accordion__button');
    const itemToggle = button.getAttribute('aria-expanded');
    const color = button.dataset.bgColor;
    
    accordionItems.forEach(item => {
        const btn = item.querySelector('.accordion__button');
        btn.setAttribute('aria-expanded', 'false');
    });
    
    if (itemToggle === 'false') {
        button.setAttribute('aria-expanded', 'true');

        document.querySelectorAll('.accordion__image-wrapper').forEach(wrapper => {
            wrapper.style.backgroundColor = color;
        });
    }
}

accordionItems.forEach(item => item.addEventListener('click', toggleAccordion));
