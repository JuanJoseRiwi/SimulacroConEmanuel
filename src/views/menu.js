import { getFood } from "../services/jsonServices.js"
import { FoodCard } from "../components/FoodCard.js";

 export async function Menu() {
    const data = await getFood();
    const cards = data.map(data=>FoodCard(data)).join('');


    return `
    <header class="header">
        <div class="header-content">
            <div class="logo">
                <svg class="logo-icon" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M11 9H9V2H15V9H13" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                    <path d="M3 11V13H21V11" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                    <path d="M8 13L6 22H18L16 13" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
                <span class="logo-text">RestorApp</span>
            </div>
            <nav class="nav">
                <a href="#" class="nav-link active">Menu</a>
                <a href="#" class="nav-link">My Orders</a>
                <a href="#" class="nav-link">Profile</a>
            </nav>
        </div>
    </header>

    <main class="layout">
        <section class="content">
            <h1 class="page-title">Our Menu</h1>

            <div class="search-wrapper">
                <svg class="search-icon" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <circle cx="11" cy="11" r="8" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                    <path d="M21 21L16.65 16.65" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
                <input type="search" class="search" placeholder="Search food...">
            </div>

            <div class="filter-group">
                <button class="filter-button active">All</button>
                <button class="filter-button">
                    <svg class="filter-icon" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M12 2C8.13 2 5 5.13 5 9C5 14.25 12 22 12 22C12 22 19 14.25 19 9C19 5.13 15.87 2 12 2Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                        <circle cx="12" cy="9" r="2.5" stroke="currentColor" stroke-width="2"/>
                    </svg>
                    Burgers
                </button>
                <button class="filter-button">
                    <svg class="filter-icon" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M3 11L12 2L21 11" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                        <path d="M3 11V20C3 20.5523 3.44772 21 4 21H9V16C9 15.4477 9.44772 15 10 15H14C14.5523 15 15 15.4477 15 16V21H20C20.5523 21 21 20.5523 21 20V11" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                    </svg>
                    Sides
                </button>
                <button class="filter-button">
                    <svg class="filter-icon" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M18 8H19C20.1046 8 21 8.89543 21 10V20C21 21.1046 20.1046 22 19 22H5C3.89543 22 3 21.1046 3 20V10C3 8.89543 3.89543 8 5 8H6" stroke="currentColor" stroke-width="2"/>
                        <path d="M12 2V11M12 11L9 8M12 11L15 8" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                    </svg>
                    Drinks
                </button>
            </div>

            <div class="grid">
                ${cards}
            </div>
        </section>

        <aside class="sidebar">
            <div class="sidebar-header">
                <h2 class="sidebar-title">Your Order</h2>
                <span class="order-count">2</span>
                <button class="link-button">Clear all</button>
            </div>

            <div class="order-items">
                <div class="order-item">
                    <img src="https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=100" alt="Classic Beef Burger" class="item-image">
                    <div class="item-details">
                        <h4 class="item-name">Classic Beef Burger</h4>
                        <p class="item-price">$8.99</p>
                        <p class="item-note">No onions</p>
                        <div class="quantity-control">
                            <button class="quantity-button">−</button>
                            <span class="quantity">1</span>
                            <button class="quantity-button">+</button>
                            <button class="remove-button">Remove</button>
                        </div>
                    </div>
                </div>

                <div class="order-item">
                    <img src="https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=100" alt="Golden Fries" class="item-image">
                    <div class="item-details">
                        <h4 class="item-name">Golden Fries</h4>
                        <p class="item-price">$3.99</p>
                        <p class="item-note">Extra salt</p>
                        <div class="quantity-control">
                            <button class="quantity-button">−</button>
                            <span class="quantity">1</span>
                            <button class="quantity-button">+</button>
                            <button class="remove-button">Remove</button>
                        </div>
                    </div>
                </div>
            </div>

            <div class="order-summary">
                <div class="summary-row">
                    <span class="summary-label">Subtotal</span>
                    <span class="summary-value">$12.98</span>
                </div>
                <div class="summary-row">
                    <span class="summary-label">Tax (8%)</span>
                    <span class="summary-value">$1.04</span>
                </div>
                <div class="summary-row total">
                    <span class="summary-label">Total</span>
                    <span class="summary-value">$14.02</span>
                </div>
            </div>

            <button class="button primary">
                Confirm Order
                <svg class="button-icon-right" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M5 12H19M19 12L12 5M19 12L12 19" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
            </button>
        </aside>
    </main>
`}

