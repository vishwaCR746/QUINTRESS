import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Facebook, Twitter, Linkedin, Instagram } from 'lucide-react';
import logo from '@/assets/logo.jpg';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container-custom section-padding">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* Company Info */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <img 
                src={logo} 
                alt="Quintress Distributors Logo" 
                className="w-12 h-12 object-contain"
              />
              <div>
                <h3 className="font-heading text-xl font-bold">QUINTRESS DISTRIBUTORS</h3>
                <p className="text-xs opacity-90">ISO - 9001:2015 Certified</p>
              </div>
            </div>
            <p className="text-sm opacity-90 mb-4">
              Leading manufacturer of FIBC bags and woven sacks, serving customers globally with quality products and timely deliveries.
            </p>
            <div className="flex gap-3">
              <a
                href="#"
                className="w-9 h-9 rounded-full bg-primary-foreground/10 hover:bg-secondary flex items-center justify-center transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="h-4 w-4" />
              </a>
              <a
                href="#"
                className="w-9 h-9 rounded-full bg-primary-foreground/10 hover:bg-secondary flex items-center justify-center transition-colors"
                aria-label="Twitter"
              >
                <Twitter className="h-4 w-4" />
              </a>
              <a
                href="#"
                className="w-9 h-9 rounded-full bg-primary-foreground/10 hover:bg-secondary flex items-center justify-center transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin className="h-4 w-4" />
              </a>
              <a
                href="#"
                className="w-9 h-9 rounded-full bg-primary-foreground/10 hover:bg-secondary flex items-center justify-center transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/about" className="opacity-90 hover:opacity-100 hover:text-secondary transition-all">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/products" className="opacity-90 hover:opacity-100 hover:text-secondary transition-all">
                  Our Products
                </Link>
              </li>
              <li>
                <Link to="/quality" className="opacity-90 hover:opacity-100 hover:text-secondary transition-all">
                  Quality Excellence
                </Link>
              </li>
              <li>
                <Link to="/career" className="opacity-90 hover:opacity-100 hover:text-secondary transition-all">
                  Career
                </Link>
              </li>
              <li>
                <Link to="/contact" className="opacity-90 hover:opacity-100 hover:text-secondary transition-all">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Products */}
          <div>
            <h4 className="font-heading text-lg font-semibold mb-4">Our Products</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/products/single-loop" className="opacity-90 hover:opacity-100 hover:text-secondary transition-all">
                  Single Loop Bag
                </Link>
              </li>
              <li>
                <Link to="/products/two-loop" className="opacity-90 hover:opacity-100 hover:text-secondary transition-all">
                  Two Loop Bag
                </Link>
              </li>
              <li>
                <Link to="/products/baffle-bag" className="opacity-90 hover:opacity-100 hover:text-secondary transition-all">
                  Baffle Bag
                </Link>
              </li>
              <li>
                <Link to="/products/panel-bag" className="opacity-90 hover:opacity-100 hover:text-secondary transition-all">
                  Panel Bag
                </Link>
              </li>
              <li>
                <Link to="/products/circular-bag" className="opacity-90 hover:opacity-100 hover:text-secondary transition-all">
                  Circular Bag
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-heading text-lg font-semibold mb-4">Contact Us</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-3">
                <MapPin className="h-5 w-5 flex-shrink-0 mt-0.5" />
                <span className="opacity-90">
                  Tuticorin, Tamil Nadu, India
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-5 w-5 flex-shrink-0" />
                <a href="tel:+919626823440" className="opacity-90 hover:opacity-100 hover:text-secondary transition-all">
                  +91 9626823440
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-5 w-5 flex-shrink-0" />
                <a href="mailto:info@quintress.co.uk" className="opacity-90 hover:opacity-100 hover:text-secondary transition-all break-all">
                  info@quintress.co.uk
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-primary-foreground/20">
        <div className="container-custom py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm opacity-90">
            <p>© {currentYear} Quintress Distributors. All rights reserved.</p>
            <div className="flex gap-6">
              <Link to="/privacy" className="hover:text-secondary transition-colors">
                Privacy Policy
              </Link>
              <Link to="/terms" className="hover:text-secondary transition-colors">
                Terms & Conditions
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
