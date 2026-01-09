document.addEventListener('DOMContentLoaded', () => {

    // Data Source using the existing structure but adapted
    const allDestinations = [
        { name: 'Baalbek', desc: 'Temple views', rating: '4.98', price: 120, img: 'assets/baalbek.png', cat: 'history' },
        { name: 'Bcharre', desc: 'Mountain retreat', rating: '4.95', price: 180, img: 'assets/hero.png', cat: 'nature' },
        { name: 'Beirut', desc: 'City center', rating: '4.88', price: 250, img: 'assets/beirut.png', cat: 'nightlife' },
        { name: 'Byblos', desc: 'Ancient port', rating: '4.92', price: 150, img: 'assets/baalbek.png', cat: 'history' }, // Reusing asset for demo
        { name: 'Tyre', desc: 'Seafront luxury', rating: '4.85', price: 140, img: 'assets/beirut.png', cat: 'history' }, // Reusing asset
        { name: 'Faraya', desc: 'Ski chalets', rating: '4.90', price: 300, img: 'assets/hero.png', cat: 'nature' }, // Reusing asset
    ];

    const listingsContainer = document.getElementById('listings-container');
    const searchTrigger = document.getElementById('search-trigger');
    const searchModal = document.getElementById('search-modal');
    const closeModal = document.getElementById('close-modal');
    const plannerForm = document.getElementById('planner-form');

    // Initial Load - render all or some
    renderListings(allDestinations);

    // Modal Interactions
    searchTrigger.addEventListener('click', () => {
        searchModal.style.display = 'flex';
    });

    closeModal.addEventListener('click', () => {
        searchModal.style.display = 'none';
    });

    window.addEventListener('click', (e) => {
        if (e.target === searchModal) {
            searchModal.style.display = 'none';
        }
    });

    // Form Interactions - "Search" essentially filters the view
    plannerForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const interest = document.getElementById('interest').value;
        // Check days if we were doing a real itinerary, but for Airbnb style, we filter listings

        let filtered = allDestinations;
        if (interest !== 'all') {
            filtered = allDestinations.filter(d => d.cat === interest);
        }

        renderListings(filtered);
        searchModal.style.display = 'none';
    });


    function renderListings(items) {
        listingsContainer.innerHTML = '';
        items.forEach(item => {
            const card = document.createElement('div');
            card.classList.add('card');

            card.innerHTML = `
                <div class="card-img-wrapper">
                     <span class="fave-icon">❤</span>
                    <img src="${item.img}" alt="${item.name}" class="card-img">
                </div>
                <div class="card-info">
                    <div class="card-title">
                        <span>${item.name}, Lebanon</span>
                        <span class="card-rating">★ ${item.rating}</span>
                    </div>
                    <div class="card-desc">${item.desc}</div>
                    <div class="card-dates">Available now</div>
                    <div class="card-price"><span class="price-bold">$${item.price}</span> night</div>
                </div>
            `;
            listingsContainer.appendChild(card);
        });
    }

    // Category Strip Interactions (Simple active state toggle)
    const catItems = document.querySelectorAll('.category-item');
    catItems.forEach(item => {
        item.addEventListener('click', () => {
            document.querySelector('.category-item.active').classList.remove('active');
            item.classList.add('active');

            // In a real app, this would filter. 
            // Mapping text to category for demo:
            const label = item.querySelector('.cat-label').textContent.toLowerCase();
            let filterKey = 'all';
            if (label.includes('mountain') || label.includes('nature') || label.includes('ski')) filterKey = 'nature';
            if (label.includes('historic')) filterKey = 'history';
            if (label.includes('city')) filterKey = 'nightlife';

            // Just re-triggering render with logic
            let filtered = allDestinations;
            if (filterKey !== 'all') {
                filtered = allDestinations.filter(d => d.cat === filterKey);
            }
            renderListings(filtered);
        });
    });

});
