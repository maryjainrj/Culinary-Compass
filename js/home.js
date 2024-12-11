// Team work
$('.nav-link').on('click', function(e) {
    e.preventDefault();
    const sectionId = $(this).data('section');
    
    // Remove active class from all sections and nav links
    $('.section').removeClass('active');
    $('.nav-link').removeClass('active');
    
    // Add active class to current section and nav link
    $(`#${sectionId}`).addClass('active');
    $(this).addClass('active');
});

// Recipe Slider
let currentSlide = 0;
const slides = $('.recipe-slider .slider-images img');

$('#prev').click(() => {
    slides.removeClass('active');
    currentSlide = (currentSlide - 1 + slides.length) % slides.length;
    $(slides[currentSlide]).addClass('active');
});

$('#next').click(() => {
    slides.removeClass('active');
    currentSlide = (currentSlide + 1) % slides.length;
    $(slides[currentSlide]).addClass('active');
});

// Chef Slider
let currentChefSlide = 0;
const chefSlides = $('.chef-slide');

$('.prev-btn').click(() => {
    currentChefSlide = (currentChefSlide - 1 + chefSlides.length) % chefSlides.length;
    $('.chef-slider').css('transform', `translateX(-${currentChefSlide * 100}%)`);
});

$('.next-btn').click(() => {
    currentChefSlide = (currentChefSlide + 1) % chefSlides.length;
    $('.chef-slider').css('transform', `translateX(-${currentChefSlide * 100}%)`);
});

// Store Products and Cart
const products = [
    { 
        id: 1, 
        name: 'Chef\'s Knife', 
        price: 89.99, 
        image: 'assets/chefs-knife.jpg' 
    },
    { 
        id: 2, 
        name: 'Non-Stick Cookware Set', 
        price: 199.99, 
        image: 'assets/cookware-set.jpg' 
    },
    { 
        id: 3, 
        name: 'Digital Kitchen Scale', 
        price: 34.50, 
        image: 'assets/kitchen-scale.jpg' 
    }
];

const cart = [];

function renderProducts() {
    const productGrid = document.getElementById('product-grid');
    productGrid.innerHTML = products.map(product => `
        <div class="product-card">
            <img src="${product.image}" alt="${product.name}">
            <h3>${product.name}</h3>
            <p class="price">$${product.price.toFixed(2)}</p>
            <button class="add-to-cart" onclick="addToCart(${product.id})">Add to Cart</button>
        </div>
    `).join('');
}

function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    cart.push(product);
    updateCart();
}

function updateCart() {
    const cartItems = document.getElementById('cart-items');
    const cartTotal = document.getElementById('cart-total');

    cartItems.innerHTML = cart.map(item => `
        <li>${item.name} - $${item.price.toFixed(2)}</li>
    `).join('');

    cartTotal.textContent = cart.reduce((total, item) => total + item.price, 0).toFixed(2);
}

// Initial renders
renderProducts();