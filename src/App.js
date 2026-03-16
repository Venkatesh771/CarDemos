import React, { useState } from 'react';
import './App.css';
import logo from './assets/Logo.png';

// Sample mock credentials
const ADMIN_EMAIL = 'admin@wheelwise.com';
const ADMIN_PASSWORD = 'admin123';
const USER_EMAIL = 'user@wheelwise.com';
const USER_PASSWORD = 'user123';

function App() {
  const [activePage, setActivePage] = useState('home');
  const [userRole, setUserRole] = useState(null); // 'admin' or 'user'

  // Lifted admin data so it persists across admin subpages
  const [cars, setCars] = useState([]);
  const [users, setUsers] = useState([]);
  const [demoCar, setDemoCar] = useState(null); // new state to hold which car is being demoed
  const [leads] = useState([
    { id: 1, name: 'John Doe', email: 'john@example.com', phone: '+1 234 567 890', car: 'Tesla Model S', date: '2026-03-10' },
    { id: 2, name: 'Jane Smith', email: 'jane@example.com', phone: '+1 987 654 321', car: 'BMW X5', date: '2026-03-12' },
    { id: 3, name: 'Michael Lee', email: 'michael@example.com', phone: '+1 555 111 222', car: 'Audi Q7', date: '2026-03-14' },
  ]);

  const handleNavClick = (page, e) => {
    e.preventDefault();
    setActivePage(page);
  };

  const handleLoginSubmit = (e) => {
    e.preventDefault();
    const email = e.target['login-email'].value;
    const password = e.target['login-password'].value;

    let role = null;
    if (email === ADMIN_EMAIL && password === ADMIN_PASSWORD) {
      role = 'admin';
    } else if (email === USER_EMAIL && password === USER_PASSWORD) {
      role = 'user';
    }

    if (!role) {
      alert('Invalid credentials.\nTry admin@wheelwise.com / admin123 or user@wheelwise.com / user123');
      return;
    }

    setUserRole(role);
    setActivePage(role === 'admin' ? 'adminDashboard' : 'home');
    e.target.reset();
  };

  const handleRegisterSubmit = (e) => {
    e.preventDefault();
    const role = e.target['register-role'].value || 'user';
    setUserRole(role);
    setActivePage(role === 'admin' ? 'adminDashboard' : 'home');
    e.target.reset();
    alert(`Registered as ${role}`);
  };

  const handleLogout = () => {
    setUserRole(null);
    setActivePage('home');
  };

  // helper when clicking any Demo button
  const handleDemoClick = (carInfo) => {
    setDemoCar(carInfo);
    setActivePage('demo');
  };

  return (
    <>
      <header className="main-header">
        <nav className="main-nav">
          <div
            className="logo-title logo-clickable"
            onClick={(e) => handleNavClick('home', e)}
          >
            <img src={logo} alt="Logo" className="logo-img" />
            WheelWise
          </div>
          <div className="nav-links">
            <a href="#" className="nav-link" onClick={(e) => handleNavClick('home', e)}>Home</a>
            <a href="#" className="nav-link" onClick={(e) => handleNavClick('models', e)}>Models</a>
            <a href="#" className="nav-link" onClick={(e) => handleNavClick('compare', e)}>Compare</a>
            <a href="#" className="nav-link" onClick={(e) => handleNavClick('contact', e)}>Contact</a>
            {!userRole && (
              <>
                <a href="#" className="nav-link" onClick={(e) => handleNavClick('login', e)}>Login</a>
                <a href="#" className="nav-link" onClick={(e) => handleNavClick('register', e)}>Register</a>
              </>
            )}
            {userRole === 'admin' && (
              <a
                href="#"
                className="nav-link"
                onClick={(e) => handleNavClick('adminDashboard', e)}
              >
                Admin
              </a>
            )}
            {userRole && (
              <button className="nav-link nav-link-button" onClick={handleLogout}>
                Logout
              </button>
            )}
          </div>
        </nav>

        {/* Font Awesome CDN for icons */}
        <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css" />
      </header>

      {/* Everything below the fixed nav; spacing handled by .page-content */}
      <div className="page-content">
        {activePage === 'home' && (
          <>
            <img src={require('./assets/Car1.jpg')} alt="Car Main" className="header-bg-img" />
            <div className="header-gradient">
              <form className="search-form">
                <div className="search-select-wrapper">
                  <select className="search-select">
                    <option>Car Brand</option>
                    <option>Tesla</option>
                    <option>BMW</option>
                    <option>Audi</option>
                    <option>Toyota</option>
                    <option>Ford</option>
                    <option>Honda</option>
                    <option>Hyundai</option>
                  </select>
                  <span className="select-arrow"><i className="fa fa-angle-down"></i></span>
                </div>
                <div className="search-select-wrapper">
                  <select className="search-select">
                    <option>Car Type</option>
                    <option>Sedan</option>
                    <option>SUV</option>
                    <option>Coupe</option>
                    <option>Hatchback</option>
                    <option>Convertible</option>
                    <option>Pickup</option>
                    <option>Wagon</option>
                  </select>
                  <span className="select-arrow"><i className="fa fa-angle-down"></i></span>
                </div>
                <div className="search-select-wrapper">
                  <select className="search-select">
                    <option>Car Price</option>
                    <option>Low to High</option>
                    <option>High to Low</option>
                    <option>Under $30,000</option>
                    <option>$30,000 - $60,000</option>
                    <option>Above $60,000</option>
                    <option>Luxury</option>
                  </select>
                  <span className="select-arrow"><i className="fa fa-angle-down"></i></span>
                </div>
                <button type="submit" className="search-btn">
                  Search
                  <i className="fa fa-search"></i>
                </button>
              </form>
            </div>
            <div className="header-title-block">
              <span className="header-title">
                SEARCH YOUR<br />
                <span className="header-title-best">BEST <span className="header-title-cars">CARS</span></span>
              </span>
            </div>

            {/* Upcoming Cars Section */}
            <section className="upcoming-cars-section">
              <div className="upcoming-cars-left">
                <div className="upcoming-cars-count">3</div>
                <div className="upcoming-cars-label">UPCOMING CARS</div>
                <div className="upcoming-cars-arrows">
                  <button className="upcoming-arrow-btn"><i className="fa fa-arrow-left"></i></button>
                  <button className="upcoming-arrow-btn"><i className="fa fa-arrow-right"></i></button>
                </div>
              </div>
              <div className="upcoming-cars-list slow-slide">
                <div className="upcoming-car-card">
                  <img src={require('./assets/Car2.jpg')} alt="Car 1" className="upcoming-car-img" />
                  <div className="upcoming-car-date">November 6, 2018</div>
                  <div className="upcoming-car-title">TOYOTA AVALON HYBRID <i className="fa fa-chevron-right"></i></div>
                </div>
                <div className="upcoming-car-card">
                  <img src={require('./assets/Car3.jpg')} alt="Car 2" className="upcoming-car-img" />
                  <div className="upcoming-car-date">December 12, 2019</div>
                  <div className="upcoming-car-title">BMW X5 <i className="fa fa-chevron-right"></i></div>
                </div>
                <div className="upcoming-car-card">
                  <img src={require('./assets/Car4.jpg')} alt="Car 3" className="upcoming-car-img" />
                  <div className="upcoming-car-date">March 8, 2020</div>
                  <div className="upcoming-car-title">AUDI Q7 <i className="fa fa-chevron-right"></i></div>
                </div>
              </div>
            </section>
            {/* Compare Your Dream Car Section */}
            <section className="compare-section">
              <div className="compare-content">
                <h2 className="compare-title">Compare Your Dream Car</h2>
                <p className="compare-desc">See how your favorite car stacks up against the competition. Select models, features, and prices to make the best choice for your needs.</p>
                <button className="compare-btn">Compare Now</button>
              </div>
            </section>

            {/* Brand Logos Section */}
            <section className="brand-logos-section">
              <div className="brand-logos-header">
                <h2 className="brand-logos-title">Popular Brands</h2>
                <p className="brand-logos-subtitle">Choose from a wide range of trusted global manufacturers.</p>
              </div>
              <div className="brand-logos-grid">
                {Array.from({ length: 16 }).map((_, index) => (
                  <div className="brand-logo-item" key={index}>
                    <img
                      src={require(`./assets/Brand${index + 1}.png`)}
                      alt={`Car brand logo ${index + 1}`}
                      className="brand-logo-img"
                    />
                  </div>
                ))}
              </div>
            </section>

            {/* Latest Cars Section */}
            <section className="latest-cars-section">
              <div className="latest-cars-header">
                <h2 className="latest-cars-title">Latest Cars</h2>
                <p className="latest-cars-subtitle">Explore our handpicked latest models with attractive prices and modern features.</p>
              </div>
              <div className="latest-cars-grid">
                <div className="latest-car-card">
                  <img src={require('./assets/Car2.jpg')} alt="Latest Car 1" className="latest-car-img" />
                  <div className="latest-car-body">
                    <div className="latest-car-header-row">
                      <h3 className="latest-car-name">SMART GT AA-211</h3>
                      <div className="latest-car-price-badge">$34,500</div>
                    </div>
                    <p className="latest-car-type">SPORT CAR</p>
                    <div className="latest-car-specs-header">
                      <span>Transmation</span>
                      <span>Fuel</span>
                      <span>Passenger</span>
                    </div>
                    <div className="latest-car-specs-values">
                      <span>Automatic</span>
                      <span>Electric</span>
                      <span>2 Person</span>
                    </div>
                    <div className="latest-car-actions">
                      <button className="latest-btn latest-btn-buy">Buy</button>
                      <button
                        className="latest-btn latest-btn-demo"
                        onClick={() => handleDemoClick({
                          name: 'SMART GT AA-211',
                          price: '$34,500',
                          type: 'SPORT CAR',
                          transmission: 'Automatic',
                          fuel: 'Electric',
                          passengers: '2 Person',
                          image: require('./assets/Car2.jpg'),
                        })}
                      >
                        Demo
                      </button>
                    </div>
                  </div>
                </div>

                <div className="latest-car-card">
                  <img src={require('./assets/Car3.jpg')} alt="Latest Car 2" className="latest-car-img" />
                  <div className="latest-car-body">
                    <div className="latest-car-header-row">
                      <h3 className="latest-car-name">SMART GT AA-211</h3>
                      <div className="latest-car-price-badge">$34,500</div>
                    </div>
                    <p className="latest-car-type">SPORT CAR</p>
                    <div className="latest-car-specs-header">
                      <span>Transmation</span>
                      <span>Fuel</span>
                      <span>Passenger</span>
                    </div>
                    <div className="latest-car-specs-values">
                      <span>Automatic</span>
                      <span>Electric</span>
                      <span>2 Person</span>
                    </div>
                    <div className="latest-car-actions">
                      <button className="latest-btn latest-btn-buy">Buy</button>
                      <button
                        className="latest-btn latest-btn-demo"
                        onClick={() => handleDemoClick({
                          name: 'SMART GT AA-211',
                          price: '$34,500',
                          type: 'SPORT CAR',
                          transmission: 'Automatic',
                          fuel: 'Electric',
                          passengers: '2 Person',
                          image: require('./assets/Car3.jpg'),
                        })}
                      >
                        Demo
                      </button>
                    </div>
                  </div>
                </div>

                <div className="latest-car-card">
                  <img src={require('./assets/Car4.jpg')} alt="Latest Car 3" className="latest-car-img" />
                  <div className="latest-car-body">
                    <div className="latest-car-header-row">
                      <h3 className="latest-car-name">SMART GT AA-211</h3>
                      <div className="latest-car-price-badge">$34,500</div>
                    </div>
                    <p className="latest-car-type">SPORT CAR</p>
                    <div className="latest-car-specs-header">
                      <span>Transmation</span>
                      <span>Fuel</span>
                      <span>Passenger</span>
                    </div>
                    <div className="latest-car-specs-values">
                      <span>Automatic</span>
                      <span>Electric</span>
                      <span>2 Person</span>
                    </div>
                    <div className="latest-car-actions">
                      <button className="latest-btn latest-btn-buy">Buy</button>
                      <button
                        className="latest-btn latest-btn-demo"
                        onClick={() => handleDemoClick({
                          name: 'SMART GT AA-211',
                          price: '$34,500',
                          type: 'SPORT CAR',
                          transmission: 'Automatic',
                          fuel: 'Electric',
                          passengers: '2 Person',
                          image: require('./assets/Car4.jpg'),
                        })}
                      >
                        Demo
                      </button>
                    </div>
                  </div>
                </div>

                <div className="latest-car-card">
                  <img src={require('./assets/Car2.jpg')} alt="Latest Car 4" className="latest-car-img" />
                  <div className="latest-car-body">
                    <div className="latest-car-header-row">
                      <h3 className="latest-car-name">SMART GT AA-211</h3>
                      <div className="latest-car-price-badge">$34,500</div>
                    </div>
                    <p className="latest-car-type">SPORT CAR</p>
                    <div className="latest-car-specs-header">
                      <span>Transmation</span>
                      <span>Fuel</span>
                      <span>Passenger</span>
                    </div>
                    <div className="latest-car-specs-values">
                      <span>Automatic</span>
                      <span>Electric</span>
                      <span>2 Person</span>
                    </div>
                    <div className="latest-car-actions">
                      <button className="latest-btn latest-btn-buy">Buy</button>
                      <button
                        className="latest-btn latest-btn-demo"
                        onClick={() => handleDemoClick({
                          name: 'SMART GT AA-211',
                          price: '$34,500',
                          type: 'SPORT CAR',
                          transmission: 'Automatic',
                          fuel: 'Electric',
                          passengers: '2 Person',
                          image: require('./assets/Car2.jpg'),
                        })}
                      >
                        Demo
                      </button>
                    </div>
                  </div>
                </div>

                <div className="latest-car-card">
                  <img src={require('./assets/Car3.jpg')} alt="Latest Car 5" className="latest-car-img" />
                  <div className="latest-car-body">
                    <div className="latest-car-header-row">
                      <h3 className="latest-car-name">SMART GT AA-211</h3>
                      <div className="latest-car-price-badge">$34,500</div>
                    </div>
                    <p className="latest-car-type">SPORT CAR</p>
                    <div className="latest-car-specs-header">
                      <span>Transmation</span>
                      <span>Fuel</span>
                      <span>Passenger</span>
                    </div>
                    <div className="latest-car-specs-values">
                      <span>Automatic</span>
                      <span>Electric</span>
                      <span>2 Person</span>
                    </div>
                    <div className="latest-car-actions">
                      <button className="latest-btn latest-btn-buy">Buy</button>
                      <button
                        className="latest-btn latest-btn-demo"
                        onClick={() => handleDemoClick({
                          name: 'SMART GT AA-211',
                          price: '$34,500',
                          type: 'SPORT CAR',
                          transmission: 'Automatic',
                          fuel: 'Electric',
                          passengers: '2 Person',
                          image: require('./assets/Car3.jpg'),
                        })}
                      >
                        Demo
                      </button>
                    </div>
                  </div>
                </div>

                <div className="latest-car-card">
                  <img src={require('./assets/Car4.jpg')} alt="Latest Car 6" className="latest-car-img" />
                  <div className="latest-car-body">
                    <div className="latest-car-header-row">
                      <h3 className="latest-car-name">SMART GT AA-211</h3>
                      <div className="latest-car-price-badge">$34,500</div>
                    </div>
                    <p className="latest-car-type">SPORT CAR</p>
                    <div className="latest-car-specs-header">
                      <span>Transmation</span>
                      <span>Fuel</span>
                      <span>Passenger</span>
                    </div>
                    <div className="latest-car-specs-values">
                      <span>Automatic</span>
                      <span>Electric</span>
                      <span>2 Person</span>
                    </div>
                    <div className="latest-car-actions">
                      <button className="latest-btn latest-btn-buy">Buy</button>
                      <button
                        className="latest-btn latest-btn-demo"
                        onClick={() => handleDemoClick({
                          name: 'SMART GT AA-211',
                          price: '$34,500',
                          type: 'SPORT CAR',
                          transmission: 'Automatic',
                          fuel: 'Electric',
                          passengers: '2 Person',
                          image: require('./assets/Car4.jpg'),
                        })}
                      >
                        Demo
                      </button>
                    </div>
                  </div>
                </div>
              </div>
              <div className="latest-cars-cta">
                <button className="latest-cars-cta-btn">
                  Find a Car
                  <i className="fa fa-car latest-cars-cta-icon"></i>
                </button>
              </div>
            </section>

            {/* Contact / Question CTA Section */}
            <section className="question-cta-section">
              <div className="question-cta-wrapper">
                <div className="question-cta-left">
                  <h2 className="question-cta-title">Have any question<br />about us?</h2>
                  <div className="question-cta-actions">
                    <button className="question-cta-call">
                      <span className="question-cta-call-icon"><i className="fa fa-phone"></i></span>
                      <span className="question-cta-call-text">224 000 22 11 33</span>
                    </button>
                    <button className="question-cta-contact">Contact Us</button>
                  </div>
                </div>
                <div className="question-cta-right">
                  <div className="question-cta-dots">
                    {Array.from({ length: 4 }).map((_, rowIdx) => (
                      <div className="question-cta-dots-row" key={rowIdx}>
                        {Array.from({ length: 4 }).map((_, colIdx) => (
                          <span className="question-cta-dot" key={colIdx}></span>
                        ))}
                      </div>
                    ))}
                  </div>
                  <div className="question-cta-image-wrapper">
                    <img
                      src={require('./assets/AnyQuestion.jpg')}
                      alt="Contact Car"
                      className="question-cta-image"
                    />
                  </div>
                  <div className="question-cta-circle"></div>
                </div>
              </div>
            </section>

            {/* FAQ Section */}
            <section className="faq-section">
              <div className="faq-container">
                <div className="faq-header">
                  <h2 className="faq-title">Frequently Asked Questions</h2>
                  <p className="faq-subtitle">Answers to common questions about finding, comparing, and buying your next car with WheelWise.</p>
                </div>
                <div className="faq-grid">
                  <div className="faq-item">
                    <h3 className="faq-question">How does WheelWise help me find the right car?</h3>
                    <p className="faq-answer">Use our search filters and comparison tools to narrow down cars by brand, body type, price range, and key features. You can then compare models side by side before contacting a dealer.</p>
                  </div>
                  <div className="faq-item">
                    <h3 className="faq-question">Can I compare multiple cars at the same time?</h3>
                    <p className="faq-answer">Yes. Add any car to your comparison list and we will show you specs, price, and key highlights in a single view so you can make a confident decision.</p>
                  </div>
                  <div className="faq-item">
                    <h3 className="faq-question">Are the prices on WheelWise final?</h3>
                    <p className="faq-answer">Prices displayed are estimated on-road prices from trusted partners. Final pricing may vary slightly based on location, taxes, and available offers from the dealer.</p>
                  </div>
                  <div className="faq-item">
                    <h3 className="faq-question">Can I book a test drive from here?</h3>
                    <p className="faq-answer">You can send a demo or test-drive request using the Demo and Contact buttons. Our team or the respective dealer will reach out to confirm your preferred date and time.</p>
                  </div>
                </div>
              </div>
            </section>
          </>
        )}

        {activePage === 'models' && (
          <ModelsPage />
        )}

        {activePage === 'compare' && (
          <ComparePage />
        )}

        {activePage === 'contact' && (
          <ContactPage />
        )}

        {activePage === 'demo' && demoCar && (
          <DemoPage car={demoCar} onBack={() => setActivePage('home')} />
        )}

        {activePage === 'login' && (
          <section className="auth-page auth-login-page">
            <div className="auth-page-inner">
              <h1 className="auth-title">Login</h1>
              <p className="auth-subtitle">Access your WheelWise account.</p>
              <form className="auth-form" onSubmit={handleLoginSubmit}>
                <div className="auth-form-group">
                  <label htmlFor="login-email">Email</label>
                  <input id="login-email" name="login-email" type="email" placeholder="you@example.com" required />
                </div>
                <div className="auth-form-group">
                  <label htmlFor="login-password">Password</label>
                  <input id="login-password" name="login-password" type="password" placeholder="Enter your password" required />
                </div>
                <button type="submit" className="auth-submit">Login</button>
                <p style={{ fontSize: '0.8rem', marginTop: '0.75rem', color: '#6b7280' }}>
                  Demo credentials: <br />
                  Admin - {ADMIN_EMAIL} / {ADMIN_PASSWORD} <br />
                  User - {USER_EMAIL} / {USER_PASSWORD}
                </p>
              </form>
            </div>
          </section>
        )}

        {activePage === 'register' && (
          <section className="auth-page auth-register-page">
            <div className="auth-page-inner">
              <h1 className="auth-title">Register</h1>
              <p className="auth-subtitle">Create a new WheelWise account.</p>
              <form className="auth-form" onSubmit={handleRegisterSubmit}>
                <div className="auth-form-group">
                  <label htmlFor="register-name">Full Name</label>
                  <input id="register-name" name="register-name" type="text" placeholder="John Doe" required />
                </div>
                <div className="auth-form-group">
                  <label htmlFor="register-email">Email</label>
                  <input id="register-email" name="register-email" type="email" placeholder="you@example.com" required />
                </div>
                <div className="auth-form-group">
                  <label htmlFor="register-phone">Phone Number</label>
                  <input id="register-phone" name="register-phone" type="tel" placeholder="+1 234 567 890" />
                </div>
                <div className="auth-form-group auth-select-wrapper">
                  <label htmlFor="register-role">Register as</label>
                  <select id="register-role" name="register-role" className="auth-select">
                    <option value="user">User</option>
                    <option value="admin">Admin</option>
                  </select>
                  <span className="auth-select-arrow">
                    <i className="fa fa-angle-down"></i>
                  </span>
                </div>
                <div className="auth-form-group">
                  <label htmlFor="register-password">Password</label>
                  <input id="register-password" name="register-password" type="password" placeholder="Create a password" required />
                </div>
                <button type="submit" className="auth-submit">Register</button>
              </form>
            </div>
          </section>
        )}

        {activePage === 'adminDashboard' && userRole === 'admin' && (
          <AdminDashboard cars={cars} setCars={setCars} users={users} setUsers={setUsers} leads={leads} />
        )}
      </div>

      {/* Restored original footer */}
      <footer className="main-footer">
        <div className="footer-inner">
          <div className="footer-brand">
            <span className="footer-logo">WheelWise</span>
            <p className="footer-tagline">Your smart partner for finding and comparing cars that fit your life.</p>
          </div>
          <div className="footer-links">
            <a href="#" className="footer-link">About</a>
            <a href="#" className="footer-link">How it Works</a>
            <a href="#" className="footer-link">Support</a>
            <a href="#" className="footer-link">Privacy</a>
          </div>
          <div className="footer-meta">
            <span className="footer-copy">© {new Date().getFullYear()} WheelWise. All rights reserved.</span>
          </div>
        </div>
      </footer>
    </>
  );
}

function ModelsPage() {
  return (
    <section className="models-page">
      <div className="models-layout">
        <aside className="models-filters">
          <h2 className="models-filters-title">Filter Cars</h2>
          <div className="models-filter-group">
            <label className="models-filter-label">By Brand</label>
            <select className="models-filter-select">
              <option>All Brands</option>
              <option>Tesla</option>
              <option>BMW</option>
              <option>Audi</option>
              <option>Toyota</option>
              <option>Ford</option>
              <option>Honda</option>
              <option>Hyundai</option>
            </select>
          </div>
          <div className="models-filter-group">
            <label className="models-filter-label">By Car Type</label>
            <select className="models-filter-select">
              <option>All Types</option>
              <option>Sedan</option>
              <option>SUV</option>
              <option>Coupe</option>
              <option>Hatchback</option>
              <option>Convertible</option>
              <option>Pickup</option>
            </select>
          </div>
          <div className="models-filter-group">
            <label className="models-filter-label">By Price</label>
            <select className="models-filter-select">
              <option>Any Price</option>
              <option>Under $30,000</option>
              <option>$30,000 - $60,000</option>
              <option>Above $60,000</option>
              <option>Luxury</option>
            </select>
          </div>
        </aside>

        <div className="models-cards-wrapper">
          <h2 className="models-title">All Car Models</h2>
          <p className="models-subtitle">Browse all available models and use filters on the left to quickly find the one that fits you best.</p>
          <div className="models-cards-grid">
            {/* Reuse the same card style as Latest Cars */}
            {Array.from({ length: 12 }).map((_, index) => (
              <div className="latest-car-card" key={index}>
                <img src={require('./assets/Car2.jpg')} alt={`Model ${index + 1}`} className="latest-car-img" />
                <div className="latest-car-body">
                  <div className="latest-car-header-row">
                    <h3 className="latest-car-name">SMART GT AA-211</h3>
                    <div className="latest-car-price-badge">$34,500</div>
                  </div>
                  <p className="latest-car-type">SPORT CAR</p>
                  <div className="latest-car-specs-header">
                    <span>Transmation</span>
                    <span>Fuel</span>
                    <span>Passenger</span>
                  </div>
                  <div className="latest-car-specs-values">
                    <span>Automatic</span>
                    <span>Electric</span>
                    <span>2 Person</span>
                  </div>
                  <div className="latest-car-actions">
                    <button className="latest-btn latest-btn-buy">Buy</button>
                    <button className="latest-btn latest-btn-demo">Demo</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function ComparePage() {
  return (
    <section className="compare-page">
      <div className="compare-page-inner">
        <header className="compare-page-header">
          <h1 className="compare-page-title">Compare Two Cars</h1>
          <p className="compare-page-subtitle">
            Select two cars side by side to quickly understand differences in price, performance, and key specs.
          </p>
        </header>

        <div className="compare-page-grid">
          <div className="compare-column">
            <h2 className="compare-column-title">Car 1</h2>
            <div className="compare-select-group">
              <label>Brand</label>
              <select>
                <option>Tesla</option>
                <option>BMW</option>
                <option>Audi</option>
                <option>Toyota</option>
                <option>Ford</option>
              </select>
            </div>
            <div className="compare-select-group">
              <label>Model</label>
              <select>
                <option>Model S</option>
                <option>Model 3</option>
                <option>Model X</option>
                <option>Model Y</option>
              </select>
            </div>
            <div className="compare-card">
              <img src={require('./assets/Car2.jpg')} alt="Car 1" className="compare-card-img" />
              <div className="compare-card-body">
                <h3 className="compare-card-name">TESLA MODEL S</h3>
                <p className="compare-card-price">$89,990</p>
                <ul className="compare-card-specs">
                  <li><span>Engine</span><span>Dual Motor Electric</span></li>
                  <li><span>Power</span><span>670 hp</span></li>
                  <li><span>0-100 km/h</span><span>3.2 s</span></li>
                  <li><span>Range</span><span>652 km (WLTP)</span></li>
                </ul>
              </div>
            </div>
          </div>

          <div className="compare-column">
            <h2 className="compare-column-title">Car 2</h2>
            <div className="compare-select-group">
              <label>Brand</label>
              <select>
                <option>BMW</option>
                <option>Tesla</option>
                <option>Audi</option>
                <option>Toyota</option>
                <option>Ford</option>
              </select>
            </div>
            <div className="compare-select-group">
              <label>Model</label>
              <select>
                <option>i4</option>
                <option>3 Series</option>
                <option>5 Series</option>
                <option>X5</option>
              </select>
            </div>
            <div className="compare-card">
              <img src={require('./assets/Car3.jpg')} alt="Car 2" className="compare-card-img" />
              <div className="compare-card-body">
                <h3 className="compare-card-name">BMW i4 M50</h3>
                <p className="compare-card-price">$72,500</p>
                <ul className="compare-card-specs">
                  <li><span>Engine</span><span>Dual Motor Electric</span></li>
                  <li><span>Power</span><span>536 hp</span></li>
                  <li><span>0-100 km/h</span><span>3.9 s</span></li>
                  <li><span>Range</span><span>435 km (WLTP)</span></li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        <div className="compare-summary">
          <h2>Quick Highlights</h2>
          <div className="compare-summary-grid">
            <div className="compare-summary-item">
              <span className="compare-summary-label">Price Difference</span>
              <span className="compare-summary-value">$17,490</span>
            </div>
            <div className="compare-summary-item">
              <span className="compare-summary-label">Power Advantage</span>
              <span className="compare-summary-value">Model S +134 hp</span>
            </div>
            <div className="compare-summary-item">
              <span className="compare-summary-label">Range Advantage</span>
              <span className="compare-summary-value">Model S +217 km</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ContactPage() {
  return (
    <section className="contact-page">
      <div className="contact-page-inner">
        <header className="contact-page-header">
          <h1 className="contact-page-title">Contact Us</h1>
          <p className="contact-page-subtitle">
            Have questions about WheelWise, need help comparing cars, or want to talk to our team? Send us a message and we&apos;ll get back to you.
          </p>
        </header>

        <div className="contact-page-grid">
          <div className="contact-form-wrapper">
            <form className="contact-form">
              <div className="contact-form-row">
                <div className="contact-form-group">
                  <label htmlFor="contact-name">Full Name</label>
                  <input id="contact-name" type="text" placeholder="John Doe" />
                </div>
                <div className="contact-form-group">
                  <label htmlFor="contact-email">Email</label>
                  <input id="contact-email" type="email" placeholder="you@example.com" />
                </div>
              </div>

              <div className="contact-form-row">
                <div className="contact-form-group">
                  <label htmlFor="contact-phone">Phone</label>
                  <input id="contact-phone" type="tel" placeholder="+1 234 567 890" />
                </div>
                <div className="contact-form-group">
                  <label htmlFor="contact-topic">Topic</label>
                  <select id="contact-topic">
                    <option>General Question</option>
                    <option>Help with Comparing Cars</option>
                    <option>Partnerships</option>
                    <option>Support</option>
                  </select>
                </div>
              </div>

              <div className="contact-form-group">
                <label htmlFor="contact-message">Message</label>
                <textarea
                  id="contact-message"
                  rows="5"
                  placeholder="Tell us how we can help you..."
                ></textarea>
              </div>

              <button type="submit" className="contact-form-submit">
                Send Message
              </button>
            </form>
          </div>

          <aside className="contact-info">
            <h2 className="contact-info-title">Reach us directly</h2>
            <p className="contact-info-text">
              Prefer to talk to a real person? Our support team is available on weekdays to help you with anything from
              choosing a car to understanding on-road pricing.
            </p>
            <div className="contact-info-item">
              <i className="fa fa-phone"></i>
              <span>+1 (224) 000 22 11 33</span>
            </div>
            <div className="contact-info-item">
              <i className="fa fa-envelope"></i>
              <span>support@wheelwise.com</span>
            </div>
            <div className="contact-info-item">
              <i className="fa fa-location-dot"></i>
              <span>123 Auto Drive, Motor City, CA 90001</span>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}

function DemoPage({ car, onBack }) {
  const galleryImages = [car.image, car.image, car.image];
  const [activeIndex, setActiveIndex] = useState(0);

  const prevImage = () => {
    setActiveIndex((prev) => (prev === 0 ? galleryImages.length - 1 : prev - 1));
  };

  const nextImage = () => {
    setActiveIndex((prev) => (prev === galleryImages.length - 1 ? 0 : prev + 1));
  };

  return (
    <section className="demo-page">
      <div className="demo-page-inner">
        <button className="demo-back" onClick={onBack}>
          ← Back
        </button>
        <div className="demo-layout">
          <div className="demo-left">
            <div className="demo-image-wrapper">
              <img src={galleryImages[activeIndex]} alt={car.name} className="demo-image" />
              <div className="demo-image-arrows">
                <button type="button" className="demo-arrow-btn" onClick={prevImage}>
                  <i className="fa fa-chevron-left" />
                </button>
                <button type="button" className="demo-arrow-btn" onClick={nextImage}>
                  <i className="fa fa-chevron-right" />
                </button>
              </div>
              <div className="demo-thumbs-row">
                {galleryImages.map((img, idx) => (
                  <button
                    key={idx}
                    type="button"
                    className={`demo-thumb ${idx === activeIndex ? 'demo-thumb-active' : ''}`}
                    onClick={() => setActiveIndex(idx)}
                  >
                    <img src={img} alt={`${car.name} ${idx + 1}`} />
                  </button>
                ))}
              </div>
            </div>
          </div>
          <div className="demo-right">
            <h1 className="demo-title">{car.name}</h1>
            <p className="demo-price">{car.price}</p>
            <p className="demo-type">{car.type}</p>

            <div className="demo-section">
              <h2>Key Specifications</h2>
              <ul className="demo-spec-list">
                <li><span>Transmission</span><span>{car.transmission}</span></li>
                <li><span>Fuel Type</span><span>{car.fuel}</span></li>
                <li><span>Passenger Capacity</span><span>{car.passengers}</span></li>
              </ul>
            </div>

            <div className="demo-section">
              <h2>Overview</h2>
              <p>
                Experience a thrilling combination of performance, comfort, and efficiency. This model is designed for
                drivers who want a sporty driving feel without compromising on everyday practicality.
              </p>
            </div>

            <div className="demo-section">
              <h2>Features</h2>
              <ul className="demo-features-list">
                <li>Advanced driver-assistance systems (ADAS)</li>
                <li>Touchscreen infotainment with smartphone connectivity</li>
                <li>Premium interior with sport seats</li>
                <li>Multiple driving modes for city and highway</li>
                <li>Comprehensive safety package with multiple airbags</li>
              </ul>
            </div>

            <div className="demo-section">
              <h2>Why this car?</h2>
              <p>
                Whether you are commuting daily or planning weekend getaways, this car offers a refined, engaging drive
                with low running costs and modern technology to keep you safe and connected.
              </p>
            </div>

            <div className="demo-cta-row">
              <button className="demo-primary-btn">Book a Test Drive</button>
              <button className="demo-secondary-btn">Contact Dealer</button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function AdminDashboard({ cars, setCars, users, setUsers, leads }) {
  const [subPage, setSubPage] = useState('dashboard'); // 'dashboard' | 'addCar' | 'viewCars' | 'addUser' | 'viewUsers' | 'viewLeads'

  const [carForm, setCarForm] = useState({ id: null, name: '', brand: '', price: '', imageUrl: '' });
  const [userForm, setUserForm] = useState({ id: null, name: '', email: '', role: 'user' });
  const [carEditingId, setCarEditingId] = useState(null);
  const [userEditingId, setUserEditingId] = useState(null);

  const goDashboard = () => setSubPage('dashboard');

  const handleCarChange = (e) => {
    const { name, value } = e.target;
    setCarForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleUserChange = (e) => {
    const { name, value } = e.target;
    setUserForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleCarSubmit = (e) => {
    e.preventDefault();
    if (carEditingId) {
      setCars((prev) => prev.map((c) => (c.id === carEditingId ? { ...carForm, id: carEditingId } : c)));
    } else {
      setCars((prev) => [...prev, { ...carForm, id: Date.now() }]);
    }
    setCarForm({ id: null, name: '', brand: '', price: '', imageUrl: '' });
    setCarEditingId(null);
    setSubPage('viewCars');
  };

  const handleUserSubmit = (e) => {
    e.preventDefault();
    if (userEditingId) {
      setUsers((prev) => prev.map((u) => (u.id === userEditingId ? { ...userForm, id: userEditingId } : u)));
    } else {
      setUsers((prev) => [...prev, { ...userForm, id: Date.now() }]);
    }
    setUserForm({ id: null, name: '', email: '', role: 'user' });
    setUserEditingId(null);
    setSubPage('viewUsers');
  };

  const editCar = (car) => {
    setCarForm(car);
    setCarEditingId(car.id);
    setSubPage('addCar');
  };

  const deleteCar = (id) => {
    setCars((prev) => prev.filter((c) => c.id !== id));
  };

  const editUser = (user) => {
    setUserForm(user);
    setUserEditingId(user.id);
    setSubPage('addUser');
  };

  const deleteUser = (id) => {
    setUsers((prev) => prev.filter((u) => u.id !== id));
  };

  const renderCards = () => (
    <div className="admin-cards-row">
      {/* Add Car */}
      <div
        className={`admin-card ${subPage === 'addCar' ? 'admin-card-active' : ''}`}
        onClick={() => setSubPage('addCar')}
      >
        <div className="admin-card-icon">
          <i className="fa fa-car"></i>
        </div>
        <h3>Add Car</h3>
        <p>Create a new car with details and image.</p>
      </div>

      {/* View / Edit Cars */}
      <div
        className={`admin-card ${subPage === 'viewCars' ? 'admin-card-active' : ''}`}
        onClick={() => setSubPage('viewCars')}
      >
        <div className="admin-card-icon">
          <i className="fa fa-list"></i>
        </div>
        <h3>View / Edit Cars</h3>
        <p>See all cars and edit or delete them.</p>
      </div>

      {/* Add User */}
      <div
        className={`admin-card ${subPage === 'addUser' ? 'admin-card-active' : ''}`}
        onClick={() => setSubPage('addUser')}
      >
        <div className="admin-card-icon">
          <i className="fa fa-user-plus"></i>
        </div>
        <h3>Add User</h3>
        <p>Add a new user account.</p>
      </div>

      {/* View / Edit Users */}
      <div
        className={`admin-card ${subPage === 'viewUsers' ? 'admin-card-active' : ''}`}
        onClick={() => setSubPage('viewUsers')}
      >
        <div className="admin-card-icon">
          <i className="fa fa-users"></i>
        </div>
        <h3>View / Edit Users</h3>
        <p>Manage existing users and roles.</p>
      </div>

      {/* View Recent Leads */}
      <div
        className={`admin-card ${subPage === 'viewLeads' ? 'admin-card-active' : ''}`}
        onClick={() => setSubPage('viewLeads')}
      >
        <div className="admin-card-icon">
          <i className="fa fa-address-book"></i>
        </div>
        <h3>View Recent Leads</h3>
        <p>See latest customer enquiries and interested cars.</p>
      </div>
    </div>
  );

  const renderSectionHeader = () => {
    if (subPage === 'addCar') {
      return (
        <div className="admin-section-header">
          <span className="admin-section-icon"><i className="fa fa-car" /></span>
          <span className="admin-section-title">Add Car</span>
        </div>
      );
    }
    if (subPage === 'viewCars') {
      return (
        <div className="admin-section-header">
          <span className="admin-section-icon"><i className="fa fa-list" /></span>
          <span className="admin-section-title">View / Edit Cars</span>
        </div>
      );
    }
    if (subPage === 'addUser') {
      return (
        <div className="admin-section-header">
          <span className="admin-section-icon"><i className="fa fa-user-plus" /></span>
          <span className="admin-section-title">Add User</span>
        </div>
      );
    }
    if (subPage === 'viewUsers') {
      return (
        <div className="admin-section-header">
          <span className="admin-section-icon"><i className="fa fa-users" /></span>
          <span className="admin-section-title">View / Edit Users</span>
        </div>
      );
    }
    if (subPage === 'viewLeads') {
      return (
        <div className="admin-section-header">
          <span className="admin-section-icon"><i className="fa fa-address-book" /></span>
          <span className="admin-section-title">View Recent Leads</span>
        </div>
      );
    }
    return null;
  };

  return (
    <section className="admin-page">
      <div className="admin-page-inner">
        <h1 className="admin-title">Admin Dashboard</h1>
        <p className="admin-subtitle">Manage cars and users for WheelWise.</p>

        {subPage === 'dashboard' && (
          <>
            {renderCards()}
          </>
        )}

        {subPage === 'addCar' && (
          <>
            <div className="admin-back-row">
              <button type="button" className="admin-back" onClick={goDashboard}>
                ← Back to Dashboard
              </button>
            </div>
            {renderSectionHeader()}
            <div className="admin-grid">
              <div className="admin-panel">
                <h2 className="admin-panel-title">Add / Edit Car</h2>
                <form className="admin-form" onSubmit={handleCarSubmit}>
                  <div className="admin-form-group">
                    <label>Car Name</label>
                    <input
                      name="name"
                      type="text"
                      value={carForm.name}
                      onChange={handleCarChange}
                      placeholder="e.g. Tesla Model S"
                      required
                    />
                  </div>
                  <div className="admin-form-group">
                    <label>Brand</label>
                    <input
                      name="brand"
                      type="text"
                      value={carForm.brand}
                      onChange={handleCarChange}
                      placeholder="Tesla"
                      required
                    />
                  </div>
                  <div className="admin-form-group">
                    <label>Price</label>
                    <input
                      name="price"
                      type="text"
                      value={carForm.price}
                      onChange={handleCarChange}
                      placeholder="$80,000"
                      required
                    />
                  </div>
                  <div className="admin-form-group">
                    <label>Image URL</label>
                    <input
                      name="imageUrl"
                      type="text"
                      value={carForm.imageUrl}
                      onChange={handleCarChange}
                      placeholder="https://example.com/car.jpg"
                    />
                  </div>
                  <button type="submit" className="admin-submit">
                    {carEditingId ? 'Update Car' : 'Add Car'}
                  </button>
                </form>
              </div>
            </div>
          </>
        )}

        {subPage === 'viewCars' && (
          <>
            <div className="admin-back-row">
              <button type="button" className="admin-back" onClick={goDashboard}>
                ← Back to Dashboard
              </button>
            </div>
            {renderSectionHeader()}
            <div className="admin-grid">
              <div className="admin-panel">
                <h2 className="admin-panel-title">View Cars</h2>
                <table className="admin-table">
                  <thead>
                    <tr>
                      <th>Name</th>
                      <th>Brand</th>
                      <th>Price</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {cars.length === 0 && (
                      <tr>
                        <td colSpan="4" className="admin-empty">No cars added yet.</td>
                      </tr>
                    )}
                    {cars.map((car) => (
                      <tr key={car.id}>
                        <td>{car.name}</td>
                        <td>{car.brand}</td>
                        <td>{car.price}</td>
                        <td>
                          <button className="admin-action" onClick={() => editCar(car)}>Edit</button>
                          <button className="admin-action admin-action-danger" onClick={() => deleteCar(car.id)}>Delete</button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </>
        )}

        {subPage === 'addUser' && (
          <>
            <div className="admin-back-row">
              <button type="button" className="admin-back" onClick={goDashboard}>
                ← Back to Dashboard
              </button>
            </div>
            {renderSectionHeader()}
            <div className="admin-grid">
              <div className="admin-panel">
                <h2 className="admin-panel-title">Add / Edit User</h2>
                <form className="admin-form" onSubmit={handleUserSubmit}>
                  <div className="admin-form-group">
                    <label>Full Name</label>
                    <input
                      name="name"
                      type="text"
                      value={userForm.name}
                      onChange={handleUserChange}
                      placeholder="John Doe"
                      required
                    />
                  </div>
                  <div className="admin-form-group">
                    <label>Email</label>
                    <input
                      name="email"
                      type="email"
                      value={userForm.email}
                      onChange={handleUserChange}
                      placeholder="you@example.com"
                      required
                    />
                  </div>
                  <div className="admin-form-group">
                    <label>Role</label>
                    <select name="role" value={userForm.role} onChange={handleUserChange}>
                      <option value="user">User</option>
                      <option value="admin">Admin</option>
                    </select>
                  </div>
                  <button type="submit" className="admin-submit">
                    {userEditingId ? 'Update User' : 'Add User'}
                  </button>
                </form>
              </div>
            </div>
          </>
        )}

        {subPage === 'viewUsers' && (
          <>
            <div className="admin-back-row">
              <button type="button" className="admin-back" onClick={goDashboard}>
                ← Back to Dashboard
              </button>
            </div>
            {renderSectionHeader()}
            <div className="admin-grid">
              <div className="admin-panel">
                <h2 className="admin-panel-title">View Users</h2>
                <table className="admin-table">
                  <thead>
                    <tr>
                      <th>Name</th>
                      <th>Email</th>
                      <th>Role</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {users.length === 0 && (
                      <tr>
                        <td colSpan="4" className="admin-empty">No users added yet.</td>
                      </tr>
                    )}
                    {users.map((user) => (
                      <tr key={user.id}>
                        <td>{user.name}</td>
                        <td>{user.email}</td>
                        <td>{user.role}</td>
                        <td>
                          <button className="admin-action" onClick={() => editUser(user)}>Edit</button>
                          <button className="admin-action admin-action-danger" onClick={() => deleteUser(user.id)}>Delete</button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </>
        )}

        {subPage === 'viewLeads' && (
          <>
            <div className="admin-back-row">
              <button type="button" className="admin-back" onClick={goDashboard}>
                ← Back to Dashboard
              </button>
            </div>
            {renderSectionHeader()}
            <div className="admin-grid">
              <div className="admin-panel">
                <h2 className="admin-panel-title">Recent Leads</h2>
                <table className="admin-table">
                  <thead>
                    <tr>
                      <th>Customer Name</th>
                      <th>Email</th>
                      <th>Phone</th>
                      <th>Interested Car</th>
                      <th>Date</th>
                    </tr>
                  </thead>
                  <tbody>
                    {leads.length === 0 && (
                      <tr>
                        <td colSpan="5" className="admin-empty">No leads found.</td>
                      </tr>
                    )}
                    {leads.map((lead) => (
                      <tr key={lead.id}>
                        <td>{lead.name}</td>
                        <td>{lead.email}</td>
                        <td>{lead.phone}</td>
                        <td>{lead.car}</td>
                        <td>{lead.date}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </>
        )}
      </div>
    </section>
  );
}

export default App;
