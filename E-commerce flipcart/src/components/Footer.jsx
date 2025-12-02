import React from 'react';
import { Mail, HelpCircle, TrendingUp, Gift, ShoppingBag, CreditCard } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="footer">
            <div className="footer-top">
                <div className="container footer-grid">
                    <div className="footer-column">
                        <h4>ABOUT</h4>
                        <ul>
                            <li><a href="#">Contact Us</a></li>
                            <li><a href="#">About Us</a></li>
                            <li><a href="#">Careers</a></li>
                            <li><a href="#">Flipkart Stories</a></li>
                            <li><a href="#">Press</a></li>
                            <li><a href="#">Corporate Information</a></li>
                        </ul>
                    </div>

                    <div className="footer-column">
                        <h4>GROUP COMPANIES</h4>
                        <ul>
                            <li><a href="#">Myntra</a></li>
                            <li><a href="#">Cleartrip</a></li>
                            <li><a href="#">Shopsy</a></li>
                        </ul>
                    </div>

                    <div className="footer-column">
                        <h4>HELP</h4>
                        <ul>
                            <li><a href="#">Payments</a></li>
                            <li><a href="#">Shipping</a></li>
                            <li><a href="#">Cancellation & Returns</a></li>
                            <li><a href="#">FAQ</a></li>
                            <li><a href="#">Report Infringement</a></li>
                        </ul>
                    </div>

                    <div className="footer-column">
                        <h4>CONSUMER POLICY</h4>
                        <ul>
                            <li><a href="#">Cancellation & Returns</a></li>
                            <li><a href="#">Terms Of Use</a></li>
                            <li><a href="#">Security</a></li>
                            <li><a href="#">Privacy</a></li>
                            <li><a href="#">Sitemap</a></li>
                            <li><a href="#">Grievance Redressal</a></li>
                            <li><a href="#">EPR Compliance</a></li>
                        </ul>
                    </div>

                    <div className="footer-column">
                        <h4>MAIL US</h4>
                        <p className="footer-address">
                            Flipkart Internet Private Limited,<br />
                            Buildings Alyssa, Begonia &<br />
                            Clove Embassy Tech Village,<br />
                            Outer Ring Road, Devarabeesanahalli Village,<br />
                            Bengaluru, 560103,<br />
                            Karnataka, India
                        </p>
                    </div>

                    <div className="footer-column">
                        <h4>REGISTERED OFFICE ADDRESS</h4>
                        <p className="footer-address">
                            Flipkart Internet Private Limited,<br />
                            Buildings Alyssa, Begonia &<br />
                            Clove Embassy Tech Village,<br />
                            Outer Ring Road, Devarabeesanahalli Village,<br />
                            Bengaluru, 560103,<br />
                            Karnataka, India<br />
                            CIN : U51109KA2012PTC066107<br />
                            Telephone: <a href="tel:044-45614700">044-45614700</a>
                        </p>
                    </div>
                </div>
            </div>

            <div className="footer-bottom">
                <div className="container footer-bottom-grid">
                    <div className="footer-bottom-item">
                        <ShoppingBag size={20} />
                        <span>Become a Seller</span>
                    </div>
                    <div className="footer-bottom-item">
                        <TrendingUp size={20} />
                        <span>Advertise</span>
                    </div>
                    <div className="footer-bottom-item">
                        <Gift size={20} />
                        <span>Gift Cards</span>
                    </div>
                    <div className="footer-bottom-item">
                        <HelpCircle size={20} />
                        <span>Help Center</span>
                    </div>
                </div>
                <div className="footer-copyright">
                    <p>&copy; 2007-2025 Flipkart.com</p>
                </div>
            </div>

            <div className="footer-payment">
                <div className="container">
                    <div className="payment-methods">
                        <span>Payment Methods:</span>
                        <div className="payment-icons">
                            <CreditCard size={24} />
                            <span className="payment-text">Visa</span>
                            <span className="payment-text">Mastercard</span>
                            <span className="payment-text">UPI</span>
                            <span className="payment-text">Net Banking</span>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
