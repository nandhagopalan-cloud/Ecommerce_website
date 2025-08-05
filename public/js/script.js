document.addEventListener('DOMContentLoaded', function() {
    // Search functionality enhancement
    const searchForm = document.querySelector('form[action="/search"]');
    if (searchForm) {
        searchForm.addEventListener('submit', function(e) {
            const searchInput = this.querySelector('input[name="q"]');
            if (searchInput.value.trim() === '') {
                e.preventDefault();
                window.location.href = '/products';
            }
        });
    }

    // Quantity input controls for product detail page
    const quantityInput = document.getElementById('quantity');
    if (quantityInput) {
        const incrementBtn = document.getElementById('increment');
        const decrementBtn = document.getElementById('decrement');
        
        incrementBtn.addEventListener('click', function() {
            let value = parseInt(quantityInput.value);
            const max = parseInt(quantityInput.max);
            if (value < max) {
                quantityInput.value = value + 1;
            }
        });
        
        decrementBtn.addEventListener('click', function() {
            let value = parseInt(quantityInput.value);
            if (value > 1) {
                quantityInput.value = value - 1;
            }
        });
    }
});