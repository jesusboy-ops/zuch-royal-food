    
 (function () {
    const wrapper = document.getElementById('galleryWrapper');
    const track = document.getElementById('galleryTrack');

    // Settings
    const STEP = 1.5;            // pixels per tick (adjust speed; smaller = slower)
    const TICK = 19;             // ms between frames (~60fps)
    const PAUSE_ON_HOVER = true;

    let rafId = null;
    let isPaused = false;
    let isDragging = false;
    let dragStartX = 0;
    let dragStartScroll = 0;

    // Make wrapper scrollable by forcing overflow-x (Tailwind overflow-hidden kept for clipping)
    wrapper.style.overflowX = 'auto';
    wrapper.style.scrollBehavior = 'smooth';
    wrapper.style.webkitOverflowScrolling = 'touch';
    wrapper.style.msOverflowStyle = 'none'; // hide scrollbar for IE/Edge
    wrapper.style.scrollbarWidth = 'none'; // hide scrollbar for Firefox
    // hide scrollbar for webkit browsers via CSS added to document
    const styleEl = document.createElement('style');
    styleEl.innerHTML = `
      #galleryWrapper::-webkit-scrollbar { display: none; }
    `;
    document.head.appendChild(styleEl);

    // Auto-scroll function using requestAnimationFrame
    function tick() {
      if (!isPaused && !isDragging) {
        // Advance scrollLeft
        wrapper.scrollLeft += STEP;
        // If we've reached the end, reset to start smoothly
        if (wrapper.scrollLeft + wrapper.clientWidth >= wrapper.scrollWidth - 1) {
          // small timeout to allow smooth end, then reset to 0 (no jump if duplicates present)
          wrapper.scrollTo({ left: 0, behavior: 'smooth' });
        }
      }
      rafId = requestAnimationFrame(tick);
    }

    // Start the loop
    rafId = requestAnimationFrame(tick);

    // Pause on hover / focus
    if (PAUSE_ON_HOVER) {
      wrapper.addEventListener('mouseenter', () => (isPaused = true));
      wrapper.addEventListener('mouseleave', () => (isPaused = false));
      wrapper.addEventListener('focusin', () => (isPaused = true));
      wrapper.addEventListener('focusout', () => (isPaused = false));
    }

    // Pointer drag (mouse & touch) to allow manual scroll and pause while dragging
    wrapper.addEventListener('pointerdown', (e) => {
      isDragging = true;
      isPaused = true;
      dragStartX = e.clientX;
      dragStartScroll = wrapper.scrollLeft;
      wrapper.setPointerCapture(e.pointerId);
    });

    wrapper.addEventListener('pointermove', (e) => {
      if (!isDragging) return;
      const dx = e.clientX - dragStartX;
      wrapper.scrollLeft = dragStartScroll - dx;
    });

    wrapper.addEventListener('pointerup', (e) => {
      isDragging = false;
      isPaused = false;
      try { wrapper.releasePointerCapture(e.pointerId); } catch (err) {}
    });

    wrapper.addEventListener('pointercancel', () => {
      isDragging = false;
      isPaused = false;
    });

    // Optional: stop animation when page hidden to save CPU
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        cancelAnimationFrame(rafId);
      } else {
        rafId = requestAnimationFrame(tick);
      }
    });

    // Resize: ensure smooth reset if layout changes
    window.addEventListener('resize', () => {
      // small debounce
      clearTimeout(window._galleryResizeTimer);
      window._galleryResizeTimer = setTimeout(() => {
        // nothing special needed here — track uses scrollLeft
      }, 150);
    });
  })();


        // Products Data
        const products = [
            {id: 1, name: 'Classic Tiger Nut', category: 'drinks', price: 700, image: 'https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=300', description: 'Rich, creamy tiger nut drink', popular: true},
            {id: 2, name: 'Original Zobo', category: 'drinks', price: 600, image: 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?w=300', description: 'Refreshing hibiscus drink', popular: true},
            {id: 3, name: 'Ginger Tiger Nut', category: 'drinks', price: 800, image: 'https://images.unsplash.com/photo-1546173159-315724a31696?w=300', description: 'Spicy ginger infused', popular: false},
            {id: 4, name: 'Pineapple Zobo', category: 'drinks', price: 700, image: 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?w=300', description: 'Tropical fruit fusion', popular: true},
            {id: 5, name: 'Coconut Tiger Nut', category: 'drinks', price: 900, image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2a3?w=300', description: 'Creamy coconut blend', popular: false},
            {id: 6, name: 'Spiced Zobo', category: 'drinks', price: 650, image: 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?w=300', description: 'Traditional spiced recipe', popular: false},
            {id: 7, name: 'Classic Chin-Chin', category: 'snacks', price: 500, image: 'https://images.unsplash.com/photo-1599599810769-bcde5a160d32?w=300', description: 'Crunchy fried dough snack', popular: true},
            {id: 8, name: 'Coconut Cookies', category: 'snacks', price: 600, image: 'https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=300', description: 'Sweet coconut biscuits', popular: false},
            {id: 9, name: 'Peanut Brittle', category: 'snacks', price: 550, image: 'https://images.unsplash.com/photo-1582058091505-f87a2e55a40f?w=300', description: 'Crunchy peanut candy', popular: false},
            {id: 10, name: 'Plantain Chips', category: 'snacks', price: 450, image: 'https://images.unsplash.com/photo-1621939514649-280e2ee25f60?w=300', description: 'Crispy plantain slices', popular: true},
            {id: 11, name: 'Cashew Nuts Pack', category: 'snacks', price: 800, image: 'https://images.unsplash.com/photo-1585518419759-7fe2e0fbf8a6?w=300', description: 'Premium roasted cashews', popular: false},
            {id: 12, name: 'Mixed Nuts', category: 'snacks', price: 900, image: 'https://images.unsplash.com/photo-1599599810769-bcde5a160d32?w=300', description: 'Assorted nut selection', popular: false}
        ];

        let cart = [];
        let currentFilter = 'all';

        // Render Products
        function renderProducts(filter = 'all') {
            const grid = document.getElementById('productsGrid');
            let filtered = products;
            
            if (filter === 'drinks') filtered = products.filter(p => p.category === 'drinks');
            if (filter === 'snacks') filtered = products.filter(p => p.category === 'snacks');
            if (filter === 'popular') filtered = products.filter(p => p.popular);
            
            grid.innerHTML = filtered.map(product => `
                <div class="bg-white rounded-xl overflow-hidden shadow-lg hover-lift">
                    <img src="${product.image}" alt="${product.name}" class="w-full h-48 object-cover">
                    <div class="p-6">
                        <h3 class="text-xl font-bold mb-2 text-gray-900">${product.name}</h3>
                        <p class="text-gray-600 mb-4 text-sm">${product.description}</p>
                        <div class="flex justify-between items-center">
                            <span class="text-2xl font-bold text-amber-600">₦${product.price}</span>
                            <button onclick="addToCart(${product.id})" class="bg-amber-600 text-white px-4 py-2 rounded-lg hover:bg-amber-700 transition font-medium">
                                <i class="fas fa-cart-plus"></i> Add
                            </button>
                        </div>
                    </div>
                </div>
            `).join('');
        }

        // Filter Products
        function filterProducts(filter) {
            currentFilter = filter;
            renderProducts(filter);
            
            document.querySelectorAll('.filter-btn').forEach(btn => {
                btn.classList.remove('bg-amber-600', 'text-white');
                btn.classList.add('bg-gray-200', 'text-gray-700');
            });
            event.target.classList.add('bg-amber-600', 'text-white');
            event.target.classList.remove('bg-gray-200', 'text-gray-700');
        }

        // Add to Cart
        function addToCart(productId) {
            const product = products.find(p => p.id === productId);
            const existingItem = cart.find(item => item.id === productId);
            
            if (existingItem) {
                existingItem.quantity++;
            } else {
                cart.push({...product, quantity: 1});
            }
            
            updateCart();
        }

        // Remove from Cart
        function removeFromCart(productId) {
            cart = cart.filter(item => item.id !== productId);
            updateCart();
        }

        // Update Cart Display
        function updateCart() {
            const cartCount = document.getElementById('cartCount');
            const cartItems = document.getElementById('cartItems');
            
            const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
            cartCount.textContent = totalItems;
            
            if (cart.length === 0) {
                cartItems.innerHTML = '<p class="text-gray-500 text-center py-8">Your cart is empty</p>';
            } else {
                const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
                cartItems.innerHTML = `
                    ${cart.map(item => `
                        <div class="flex items-center justify-between mb-4 pb-4 border-b border-gray-200">
                            <div class="flex items-center space-x-3">
                                <img src="${item.image}" class="w-16 h-16 object-cover rounded-lg">
                                <div>
                                    <h4 class="font-semibold text-sm">${item.name}</h4>
                                    <p class="text-gray-600 text-sm">₦${item.price} x ${item.quantity}</p>
                                </div>
                            </div>
                            <button onclick="removeFromCart(${item.id})" class="text-red-600 hover:text-red-700">
                                <i class="fas fa-trash"></i>
                            </button>
                        </div>
                    `).join('')}
                    <div class="pt-4 border-t border-gray-200">
                        <div class="flex justify-between items-center mb-4">
                            <span class="font-semibold">Subtotal:</span>
                            <span class="font-bold text-amber-600">₦${subtotal.toLocaleString()}</span>
                        </div>
                        <button onclick="openCheckout()" class="w-full bg-amber-600 text-white py-3 rounded-lg font-semibold hover:bg-amber-700 transition">
                            Checkout
                        </button>
                    </div>
                `;
            }
        }

        // Toggle Cart Dropdown
        function toggleCart() {
            const dropdown = document.getElementById('cartDropdown');
            dropdown.classList.toggle('active');
        }

        // Open Checkout
        function openCheckout() {
            if (cart.length === 0) {
                alert('Your cart is empty!');
                return;
            }
            
            const modal = document.getElementById('checkoutModal');
            const checkoutItems = document.getElementById('checkoutItems');
            const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
            const total = subtotal + 500;
            
            checkoutItems.innerHTML = cart.map(item => `
                <div class="flex items-center justify-between py-3 border-b border-gray-200">
                    <div class="flex items-center space-x-3">
                        <img src="${item.image}" class="w-16 h-16 object-cover rounded-lg">
                        <div>
                            <h4 class="font-semibold">${item.name}</h4>
                            <p class="text-gray-600 text-sm">₦${item.price} x ${item.quantity}</p>
                        </div>
                    </div>
                    <span class="font-semibold">₦${(item.price * item.quantity).toLocaleString()}</span>
                </div>
            `).join('');
            
            document.getElementById('subtotalAmount').textContent = `₦${subtotal.toLocaleString()}`;
            document.getElementById('totalAmount').textContent = `₦${total.toLocaleString()}`;
            
            modal.classList.remove('hidden');
            modal.classList.add('flex');
            toggleCart();
        }

        // Close Checkout
        function closeCheckout() {
            const modal = document.getElementById('checkoutModal');
            modal.classList.add('hidden');
            modal.classList.remove('flex');
        }

        // Toggle Mobile Menu
        function toggleMobileMenu() {
            const menu = document.getElementById('mobileMenu');
            menu.classList.toggle('active');
        }

        // Sticky Header on Scroll
        window.addEventListener('scroll', () => {
            const header = document.querySelector('.sticky-header');
            if (window.scrollY > 50) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
        });

        // Close cart dropdown when clicking outside
        document.addEventListener('click', (e) => {
            const cartDropdown = document.getElementById('cartDropdown');
            const cartButton = e.target.closest('[onclick="toggleCart()"]');
            
            if (!cartDropdown.contains(e.target) && !cartButton) {
                cartDropdown.classList.remove('active');
            }
        });

        // Initialize
        renderProducts();