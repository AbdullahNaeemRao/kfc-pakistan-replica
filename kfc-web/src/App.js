import React, { useState, useRef, useEffect } from "react";
import "./App.css";

// --- ASSETS ---
const kfcLogo = "data:image/png;base64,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";

const sliderImages = [
  "https://www.kfcpakistan.com/images/4ab99930-dca4-11f0-b09e-d9b8ffecece1-BaarishKVWebBanner_desktop_image-2025-12-19063103.jpg",
  "https://www.kfcpakistan.com/images/cb203070-e672-11f0-b14a-dd9b2cfb2ebf-WebBanner_desktop_image-2025-12-31180155.jpg",
  "https://www.kfcpakistan.com/images/356cc7f0-b1d4-11f0-a11e-dfd9b60dad48-App-Banner-&-Web_desktop_image-2025-10-25185543.jpg",
  "https://www.kfcpakistan.com/images/ed974f10-ffe7-11f0-8723-afb84ce3aa86-WebBanner_desktop_image-2026-02-02033323.jpg",
  "https://www.kfcpakistan.com/images/1ed644e0-d8e3-11f0-91d1-0f5595246f76-WebBanner_desktop_image-2025-12-14115043.jpg",
  "https://www.kfcpakistan.com/images/9fe8e0f0-f112-11f0-97d3-1f3c40e25119-Merch_desktop_image-2026-01-14063114.jpeg"
];

const categories = [
  { name: "Promotion", img: "https://www.kfcpakistan.com/images/ed974f10-ffe7-11f0-8723-afb84ce3aa86-GroupThumbnailcopyMIADSTACKERCOMBO-2026-02-02033323.png" },
  { name: "Everyday Value", img: "https://www.kfcpakistan.com/images/12dd14f0-c523-11ee-a0b2-43ac3530dd54-KRUNCH-590X480-2024-02-06190812.png" },
  { name: "Ala-Carte-&-Combos", img: "https://www.kfcpakistan.com/images/98cb1040-7688-11f0-b1e7-2930b7ece6e7-KentuckyComboGT-2025-08-11075549.png" },
  { name: "Signature-Boxes", img: "https://www.kfcpakistan.com/images/448c6f10-c38b-11f0-b78b-ebc0384838d8-GroupThumbnailSCD1person-2025-11-17075856.png" },
  { name: "Sharing", img: "https://www.kfcpakistan.com/images/97a8fe70-7688-11f0-9a86-dbbfcb55fbdd-FF2GT-2025-08-11075548.png" },
  { name: "Snacks-&-Beverages", img: "https://www.kfcpakistan.com/images/eeca6610-781a-11f0-bafb-1557a3ab909e-snackandbeveragescopy-2025-08-13075551.png" },
  { name: "Midnight (Start at 12am)", img: "https://www.kfcpakistan.com/images/ee7b82c0-781a-11f0-a0e6-275ef3706e5f-MidnightDeal3GT-2025-08-13075551.png" }
];

const bestSellers = [
  { id: 1, name: "Krunch Burger", price: "Rs 310", img: "https://www.kfcpakistan.com/images/29700d60-f1a2-11ef-9e56-b384176afb2a-Krunchburger_variant_0-2025-02-23045345.png" },
  { id: 2, name: "Mighty Zinger", price: "Rs 770", img: "https://www.kfcpakistan.com/images/65428500-ea56-11ef-bf82-75f537a23a2b-Mighty_variant_0-2025-02-13220345.png" },
  { id: 3, name: "Hot Wings Bucket", price: "Rs 670", img: "https://www.kfcpakistan.com/images/fccb1390-51f5-11f0-a06d-7b4baa759cfb-13-min_variant_0-2025-06-25185539.png" },
  { id: 4, name: "Chicken & Chips", price: "Rs 620", img: "https://www.kfcpakistan.com/images/43a98620-ffaa-11ed-b6b3-6970cc1cd666-chicken-n-chips_variant_0-2023-05-31115706.png" },
  { id: 5, name: "Krunch Combo", price: "Rs 550", img: "https://www.kfcpakistan.com/images/fd32bd40-9789-11f0-83b4-4163beaff48f-KrunchCombo-2025-09-22075856.png" }
];

const topDeals = [
  { id: 1, name: "Strips Chips N Dips", desc: "4 Boneless Strips, Fries, 2 Dips", price: "Rs 750", img: "https://www.kfcpakistan.com/images/356c79d0-b1d4-11f0-9b43-bded89df9d26-Deal-PNG-2025-10-25185543.png" },
  { id: 2, name: "Value Bucket", desc: "9 pcs of Signature Chicken", price: "Rs 2050", img: "https://www.kfcpakistan.com/images/87ef3cb0-7be7-11f0-a76e-319aa2038f18-1-2025-08-18035759.png" },
  { id: 3, name: "Family Festival 3", desc: "4 Zinger burgers + 4 pcs Chicken", price: "Rs 2590", img: "https://www.kfcpakistan.com/images/ff4103d0-9789-11f0-b6e5-d9c08b0eb28c-FamilyFestival3-2025-09-22075859.png" },
  { id: 4, name: "Xtreme Duo Box", desc: "2 Signature Zingers + 2 pcs Chicken", price: "Rs 1560", img: "https://www.kfcpakistan.com/images/97a8fe70-7688-11f0-9442-f17609a5500f-XtremeDuoBoxcopy-2025-08-11075548.png" }
];

// --- APP COMPONENT ---

function App() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const menuRef = useRef(null);

  useEffect(() => {
    document.title = "KFC Replica";
    let link = document.querySelector("link[rel~='icon']");
    if (!link) {
      link = document.createElement('link');
      link.rel = 'icon';
      document.getElementsByTagName('head')[0].appendChild(link);
    }
    link.href = 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRtRnYA-ZaQLgmohpXUActNMqK4b5r2ZbyxHQ&s';
  }, []);

  const handlePlaceholderClick = (e) => {
    e.preventDefault(); 
    alert("Only Frontend Homepage is designed right now, Abdullah Naeem Rao will update it soon!");
  };

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev === sliderImages.length - 1 ? 0 : prev + 1));
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => {
    setCurrentSlide(currentSlide === sliderImages.length - 1 ? 0 : currentSlide + 1);
  };
  const prevSlide = () => {
    setCurrentSlide(currentSlide === 0 ? sliderImages.length - 1 : currentSlide - 1);
  };

  const scrollMenu = (direction) => {
    if (menuRef.current) {
      const scrollAmount = 300;
      menuRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth"
      });
    }
  };

  return (
    <div className="App">
      
      {/* --- NAVBAR --- */}
      <nav className="navbar">
        <div className="nav-left">
          <div className="hamburger" onClick={handlePlaceholderClick}>
            <div className="line"></div>
            <div className="line"></div>
            <div className="line"></div>
          </div>
          <img src={kfcLogo} alt="KFC Logo" className="kfc-logo" />
          
          <div className="nav-buttons-container">
            <button className="nav-btn delivery-btn" onClick={handlePlaceholderClick}>
               <img src="https://www.kfcpakistan.com/static/media/Delivery.793adbaa710baf75ba78.png" alt="Delivery" />
               <span>DELIVERY</span>
            </button>
            <button className="nav-btn pickup-btn" onClick={handlePlaceholderClick}>
               <img src="https://www.kfcpakistan.com/static/media/pickup.47bb874f83ea6acb5a47.png" alt="Pickup" />
               <span>PICKUP</span>
            </button>
            <button className="nav-btn merch-btn" onClick={handlePlaceholderClick}>
               <img src="https://www.kfcpakistan.com/static/media/kfc_merch_icon.2fbdafb9a4c96d69df4a.png" alt="Merch" />
               <span>MERCH</span>
            </button>
          </div>
        </div>

        <div className="nav-right">
          
          {/* THE FIXED BUCKET BUTTON (SVG) */}
          <button className="bucket-btn" onClick={handlePlaceholderClick}>
            <svg 
              xmlns="http://www.w3.org/2000/svg" 
              viewBox="0 0 50 50" 
              width="45" height="45"
            >
              {/* Bucket Body (White with Black Outline) */}
              <path d="M10 15 L12 45 Q12 48 25 48 Q38 48 38 45 L40 15 Z" fill="white" stroke="black" strokeWidth="2.5" />
              
              {/* Left Red Stripe */}
              <path d="M12 17 L13 44 Q13 46 18 46 L16 17 Z" fill="#E4002B" />
              
              {/* Right Red Stripe */}
              <path d="M38 17 L37 44 Q37 46 32 46 L34 17 Z" fill="#E4002B" />
              
              {/* Chicken Bone Handle (Simplified) */}
              <path d="M22 15 Q25 5 28 15" stroke="black" strokeWidth="2.5" fill="none" />
              <circle cx="28" cy="8" r="2" fill="white" stroke="black" strokeWidth="1.5" />
              
              {/* Top Rim */}
              <ellipse cx="25" cy="15" rx="15" ry="3" fill="none" stroke="black" strokeWidth="2.5" />
              
              {/* Number 0 */}
              <text x="50%" y="68%" textAnchor="middle" fill="black" fontSize="16" fontWeight="bold" fontFamily="Arial">0</text>
            </svg>
          </button>

          <button className="login-btn" onClick={handlePlaceholderClick}>LOGIN</button>
        </div>
      </nav>

      {/* --- HERO SLIDER --- */}
      <section className="hero-section">
        <div 
          className="slider-track" 
          style={{ transform: `translateX(-${currentSlide * 100}%)` }}
        >
          {sliderImages.map((img, index) => (
            <div 
              key={index} 
              className="slide"
              style={{ backgroundImage: `url(${img})` }}
            ></div>
          ))}
        </div>
        <button className="slider-arrow left" onClick={prevSlide}>‹</button>
        <button className="slider-arrow right" onClick={nextSlide}>›</button>
        <div className="slider-dots">
           {sliderImages.map((_, idx) => (
             <div key={idx} className={currentSlide === idx ? "dot active" : "dot"}></div>
           ))}
        </div>
      </section>

      {/* --- REORDER BUTTON --- */}
      <div className="reorder-section">
        <button className="reorder-bar-btn" onClick={handlePlaceholderClick}>REORDER</button>
      </div>

      {/* --- EXPLORE MENU --- */}
      <section className="section-container bg-gray">
        <div className="section-header">
          <h2>EXPLORE MENU</h2>
          <span className="view-all" onClick={handlePlaceholderClick}>VIEW ALL</span>
        </div>
        <div className="menu-carousel-wrapper">
          <button className="carousel-arrow" onClick={() => scrollMenu("left")}>‹</button>
          <div className="categories-row" ref={menuRef}>
            {categories.map((cat, index) => (
              <div className="category-item" key={index} onClick={handlePlaceholderClick}>
                <div className="teardrop-wrapper">
                   <img src={cat.img} alt={cat.name} />
                </div>
                <p>{cat.name}</p>
                <div className="red-dash"></div>
              </div>
            ))}
          </div>
          <button className="carousel-arrow" onClick={() => scrollMenu("right")}>›</button>
        </div>
      </section>

      {/* --- BEST SELLERS --- */}
      <section className="section-container bg-white">
        <div className="section-header">
          <h2>BEST SELLERS</h2>
        </div>
        <div className="scroll-row no-scrollbar">
          {bestSellers.map((item) => (
            <div className="product-card" key={item.id} onClick={handlePlaceholderClick}>
              <div className="stripes-top">
                 <span></span><span></span><span></span>
              </div>
              <h3>{item.name}</h3>
              <div className="card-img-large">
                <img src={item.img} alt={item.name} />
              </div>
              <div className="price-ribbon">
                 <span>{item.price}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* --- TOP DEALS --- */}
      <section className="section-container bg-white">
        <div className="section-header">
          <h2>TOP DEALS</h2>
        </div>
        <div className="deals-grid">
          {topDeals.map((deal) => (
            <div className="deal-card" key={deal.id} onClick={handlePlaceholderClick}>
              <div className="card-header-icons">
                 <div className="stripes-top"><span></span><span></span><span></span></div>
                 <span className="heart-icon">♡</span>
              </div>
              <div className="deal-img-wrapper">
                <img src={deal.img} alt={deal.name} />
              </div>
              <div className="deal-info">
                <h3>{deal.name}</h3>
                <p>{deal.desc}</p>
                <h3>{deal.price}</h3>
                <button className="add-bucket-btn" onClick={handlePlaceholderClick}>+ ADD TO BUCKET</button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* --- PROMO GRID --- */}
      <section className="section-container bg-white">
         <div className="promo-grid">
            <div className="promo-item" onClick={handlePlaceholderClick}>
               <img src="https://www.kfcpakistan.com/static/media/pickup.a1ba2c21d4d480d9de3a.jpg" alt="Pickup" />
            </div>
            <div className="promo-item" onClick={handlePlaceholderClick}>
               <img src="https://www.kfcpakistan.com/static/media/mitaoBhook.22dd9e0f28c298811242.jpg" alt="Value Bucket" />
            </div>
            <div className="promo-item" onClick={handlePlaceholderClick}>
               <img src="https://www.kfcpakistan.com/static/media/downloadApp.fb1cf20145aa7fa4225e.png" alt="Download App" />
            </div>
            <div className="promo-item promo-text-card" onClick={handlePlaceholderClick}>
               <img src="https://www.kfcpakistan.com/static/media/explore_new.dd614d3889384f4db081.jpg" alt="Explore" className="mini-icon" />
               <p>Adding 11 herbs and spices, Explore our menu and add items to your cart.</p>
               <button className="explore-btn" onClick={handlePlaceholderClick}>EXPLORE MENU</button>
            </div>
         </div>
      </section>

      {/* --- FOOTER --- */}
      <footer className="footer">
        <div className="footer-top">
          <img src={kfcLogo} alt="KFC Logo" className="footer-logo-img" />
          <div className="social-icons">
             <a href="#" className="social-circle" onClick={handlePlaceholderClick}>
                <img src="https://cdn-icons-png.flaticon.com/512/1384/1384060.png" alt="YouTube" width="18" />
             </a>
             <a href="#" className="social-circle" onClick={handlePlaceholderClick}>
                <img src="https://cdn-icons-png.flaticon.com/512/1384/1384063.png" alt="Instagram" width="18" />
             </a>
             <a href="#" className="social-circle" onClick={handlePlaceholderClick}>
                <img src="https://cdn-icons-png.flaticon.com/512/124/124010.png" alt="Facebook" width="18" />
             </a>
          </div>
        </div>
        <div className="footer-links-grid">
          <div className="link-col">
             <a href="#" onClick={handlePlaceholderClick}>About Us</a>
             <a href="#" onClick={handlePlaceholderClick}>Mitao Bhook</a>
             <a href="#" onClick={handlePlaceholderClick}>Mitao Bhook - Scholarship</a>
             <a href="#" onClick={handlePlaceholderClick}>Privacy Policy</a>
             <a href="#" onClick={handlePlaceholderClick}>Careers</a>
          </div>
          <div className="link-col">
             <a href="#" onClick={handlePlaceholderClick}>Contact Us</a>
             <a href="#" onClick={handlePlaceholderClick}>Store Locator</a>
             <a href="#" onClick={handlePlaceholderClick}>Track Order</a>
          </div>
          <div className="link-col">
             <a href="#" onClick={handlePlaceholderClick}>Terms & Conditions</a>
          </div>
          <div className="link-col app-buttons">
             <img src="https://upload.wikimedia.org/wikipedia/commons/3/3c/Download_on_the_App_Store_Badge.svg" alt="App Store" width="120" onClick={handlePlaceholderClick} />
             <img src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg" alt="Google Play" width="120" onClick={handlePlaceholderClick} />
          </div>
        </div>
        <div className="footer-bottom">
          <p>2026 KFC. All rights reserved</p>
          <p className="powered-link">Developed By <span>Abdullah Naeem Rao</span></p>
        </div>
      </footer>
    </div>
  );
}

export default App;