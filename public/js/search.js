document.addEventListener('DOMContentLoaded', function() {
    // Basic form handling
    const searchForm = document.querySelector('form[action="/products"]');
    if (searchForm) {
        searchForm.addEventListener('submit', function(e) {
            const searchInput = this.querySelector('input[name="q"]');
            if (searchInput && searchInput.value.trim() === '') {
                e.preventDefault();
                window.location.href = '/products';
            }
        });
    }
    
    // Optional: Add debounced search for real-time results
    // const searchInput = document.querySelector('input[name="q"]');
    // if (searchInput) {
    //     let timeout;
    //     searchInput.addEventListener('input', function() {
    //         clearTimeout(timeout);
    //         timeout = setTimeout(() => {
    //             // Implement AJAX search here if needed
    //         }, 300);
    //     });
    // }
});