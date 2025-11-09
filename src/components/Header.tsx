import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ChevronDown, Phone, Mail } from 'lucide-react';
import { Button } from '@/components/ui/button';
import logo from '@/assets/logo.jpg';

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [expandedMenu, setExpandedMenu] = useState<string | null>(null);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
    setExpandedMenu(null);
  }, [location]);

  const toggleSubmenu = (menu: string) => {
    setExpandedMenu(expandedMenu === menu ? null : menu);
  };

  const navItems = [
    { name: 'Home', path: '/' },
    {
      name: 'About',
      path: '/about',
      submenu: [
        { name: 'About Quintress', path: '/about' },
        { name: "From MD's Desk", path: '/about/md-desk' },
        { name: 'Infrastructure', path: '/about/infrastructure' },
      ],
    },
    {
      name: 'Products',
      path: '/products',
      submenu: [
        { name: 'Single Loop Bag', path: '/products/single-loop' },
        { name: 'Two Loop Bag', path: '/products/two-loop' },
        { name: 'Garden Bag', path: '/products/garden-bag' },
        { name: 'Baffle Bag', path: '/products/baffle-bag' },
        { name: 'Tunnel Bag', path: '/products/tunnel-bag' },
        { name: 'Panel Bag', path: '/products/panel-bag' },
        { name: 'U-Panel Bag', path: '/products/u-panel-bag' },
        { name: 'Circular Bag', path: '/products/circular-bag' },
      ],
    },
    { name: 'Quality Excellence', path: '/quality' },
    { name: 'Career', path: '/career' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <>
      {/* Top Bar */}
      <div className="bg-primary text-primary-foreground py-2 text-sm">
        <div className="container-custom flex flex-col sm:flex-row items-center justify-between gap-2">
          <div className="flex items-center gap-4">
            <span className="text-lg">🇮🇳</span>
            <a href="tel:+919626823440" className="flex items-center gap-2 hover:text-secondary transition-colors">
              <Phone className="h-4 w-4" />
              <span>+91 9626823440</span>
            </a>
            <span className="hidden sm:inline">|</span>
            <a href="mailto:info@quintress.co.uk" className="flex items-center gap-2 hover:text-secondary transition-colors">
              <Mail className="h-4 w-4" />
              <span>info@quintress.co.uk</span>
            </a>
          </div>
          <div className="text-xs sm:text-sm">
            <span className="font-semibold">Need Any Help?</span>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <header
        className={`sticky top-0 z-50 w-full transition-all duration-300 ${
          isScrolled ? 'bg-background/95 backdrop-blur-md shadow-md' : 'bg-background'
        }`}
      >
        <nav className="container-custom">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-3 group">
              <img 
                src={logo} 
                alt="Quintress Distributors Logo" 
                className="w-12 h-12 object-contain transition-transform group-hover:scale-110"
              />
              <div>
                <h1 className="font-heading text-lg font-bold text-primary leading-tight">
                  QUINTRESS DISTRIBUTORS
                </h1>
                <p className="text-xs text-muted-foreground">ISO - 9001:2015 Certified</p>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-1">
              {navItems.map((item) => (
                <div key={item.name} className="relative group">
                  {item.submenu ? (
                    <>
                      <Button
                        variant="ghost"
                        className="flex items-center gap-1 font-medium"
                        asChild
                      >
                        <Link to={item.path}>
                          {item.name}
                          <ChevronDown className="h-4 w-4" />
                        </Link>
                      </Button>
                      <div className="absolute left-0 mt-0 w-56 bg-popover rounded-md shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 border z-50">
                        <div className="py-2">
                          {item.submenu.map((subitem) => (
                            <Link
                              key={subitem.name}
                              to={subitem.path}
                              className="block px-4 py-2 text-sm hover:bg-muted transition-colors"
                            >
                              {subitem.name}
                            </Link>
                          ))}
                        </div>
                      </div>
                    </>
                  ) : (
                    <Button
                      variant={location.pathname === item.path ? 'default' : 'ghost'}
                      className="font-medium"
                      asChild
                    >
                      <Link to={item.path}>{item.name}</Link>
                    </Button>
                  )}
                </div>
              ))}
              <Button variant="default" className="ml-4" asChild>
                <Link to="/contact">Get Quote</Link>
              </Button>
            </div>

            {/* Mobile Menu Button */}
            <button
              className="lg:hidden p-2 rounded-md hover:bg-muted transition-colors"
              onClick={() => setIsOpen(!isOpen)}
              aria-label="Toggle menu"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </nav>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="lg:hidden bg-background border-t animate-fade-in">
            <div className="container-custom py-4 space-y-2">
              {navItems.map((item) => (
                <div key={item.name}>
                  {item.submenu ? (
                    <>
                      <button
                        onClick={() => toggleSubmenu(item.name)}
                        className="flex items-center justify-between w-full px-4 py-3 text-left font-medium hover:bg-muted rounded-md transition-colors"
                      >
                        {item.name}
                        <ChevronDown
                          className={`h-4 w-4 transition-transform ${
                            expandedMenu === item.name ? 'rotate-180' : ''
                          }`}
                        />
                      </button>
                      {expandedMenu === item.name && (
                        <div className="ml-4 mt-2 space-y-1 animate-fade-in">
                          {item.submenu.map((subitem) => (
                            <Link
                              key={subitem.name}
                              to={subitem.path}
                              className="block px-4 py-2 text-sm hover:bg-muted rounded-md transition-colors"
                            >
                              {subitem.name}
                            </Link>
                          ))}
                        </div>
                      )}
                    </>
                  ) : (
                    <Link
                      to={item.path}
                      className={`block px-4 py-3 font-medium rounded-md transition-colors ${
                        location.pathname === item.path
                          ? 'bg-primary text-primary-foreground'
                          : 'hover:bg-muted'
                      }`}
                    >
                      {item.name}
                    </Link>
                  )}
                </div>
              ))}
              <Button variant="default" className="w-full mt-4" asChild>
                <Link to="/contact">Get Quote</Link>
              </Button>
            </div>
          </div>
        )}
      </header>
    </>
  );
};

export default Header;
