import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Factory, Users, Award, TrendingUp, Package, Shield, Clock, Globe } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import heroBg from '@/assets/hero-bg.jpg';
import isoCert from '@/assets/iso-certification.png';

const Home = () => {
  const features = [
    {
      icon: Factory,
      title: 'Large Production Capacity',
      description: 'State-of-the-art manufacturing facility with high-volume production capabilities.',
    },
    {
      icon: Clock,
      title: 'Timely Deliveries',
      description: 'Reliable and flexible delivery schedules to meet your project timelines.',
    },
    {
      icon: Shield,
      title: 'Quality Assured',
      description: 'ISO 9001:2015 certified with stringent quality control at every stage.',
    },
    {
      icon: Globe,
      title: 'Global Reach',
      description: 'Serving customers across India and international markets with excellence.',
    },
  ];

  const products = [
    { name: 'Single Loop Bag', path: '/products/single-loop' },
    { name: 'Two Loop Bag', path: '/products/two-loop' },
    { name: 'Garden Bag', path: '/products/garden-bag' },
    { name: 'Baffle Bag', path: '/products/baffle-bag' },
    { name: 'Tunnel Bag', path: '/products/tunnel-bag' },
    { name: 'Panel Bag', path: '/products/panel-bag' },
    { name: 'U-Panel Bag', path: '/products/u-panel-bag' },
    { name: 'Circular Bag', path: '/products/circular-bag' },
  ];

  const stats = [
    { value: '15+', label: 'Years Experience' },
    { value: '500+', label: 'Happy Clients' },
    { value: '100K+', label: 'Bags Produced' },
    { value: '99%', label: 'Quality Rate' },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[600px] md:h-[700px] flex items-center">
        <div
          className="absolute inset-0 bg-cover bg-center animate-fade-in"
          style={{ backgroundImage: `url(${heroBg})` }}
        >
          <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary/90 to-secondary/80" />
        </div>
        
        <div className="container-custom relative z-10">
          <div className="max-w-3xl text-primary-foreground">
            <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold mb-6 animate-fade-up">
              Welcome to Quintress Distributors
            </h1>
            <p className="text-lg md:text-xl mb-8 opacity-95 animate-fade-up" style={{ animationDelay: '0.1s' }}>
              Fully flexible and quickly timely deliveries with large production capacity and traceability. 
              Official distributors of ISO 9001:2015 certified manufacturer SDR Polymers.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 animate-fade-up" style={{ animationDelay: '0.2s' }}>
              <Button size="lg" variant="default" className="bg-secondary hover:bg-secondary/90 text-secondary-foreground hover-scale" asChild>
                <Link to="/about">
                  Learn More
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" className="bg-primary-foreground/10 border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary hover-scale" asChild>
                <Link to="/contact">Contact Us</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="section-padding bg-muted">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <Card key={index} className="border-none shadow-custom-md hover:shadow-custom-lg transition-all hover-scale animate-fade-in" style={{ animationDelay: `${index * 0.1}s`, animationFillMode: 'both' }}>
                <CardContent className="pt-6">
                  <div className="w-14 h-14 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                    <feature.icon className="h-7 w-7 text-primary" />
                  </div>
                  <h3 className="font-heading text-xl font-semibold mb-2">{feature.title}</h3>
                  <p className="text-muted-foreground">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-block px-4 py-2 bg-secondary/10 text-secondary rounded-full text-sm font-semibold mb-4">
                About Quintress Distributors
              </div>
              <h2 className="font-heading text-3xl md:text-4xl font-bold mb-6">
                What We Do
              </h2>
              <p className="text-lg text-muted-foreground mb-6">
                We provide all types of FIBC Bags and manufacture all types of FIBC bags to export to our 
                prestigious customers across the globe and India.
              </p>
              <p className="text-muted-foreground mb-6">
                Quintress Distributors are OFFICIAL POLYMER Distributors OF SDR POLYMERS AN ISO CERTIFICATED 
                COMPANY INCORPORATED IN 2008. Official distributors of ISO 9001:2015 certified manufacturer 
                SDR Polymers. We are a flagship company of the Quintress Group of Companies, a leading business 
                house located in Tuticorin, Tamil Nadu, India. Our core business is the manufacture of woven sacks and FIBC bags.
              </p>
              <ul className="space-y-3 mb-8">
                {[
                  'ISO 9001:2015 Certified',
                  'High-quality woven sacks and FIBC bags',
                  'Large production capacity and traceability',
                  'Fully flexible and quickly timely deliveries',
                  'Export to global markets',
                ].map((item, index) => (
                  <li key={index} className="flex items-center gap-3">
                    <CheckCircle2 className="h-5 w-5 text-secondary flex-shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <Button size="lg" asChild>
                <Link to="/about">
                  Learn More About Us
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
            </div>
            <div className="relative">
              <img
                src={isoCert}
                alt="ISO 9001:2015 Certification"
                className="rounded-lg shadow-custom-lg w-full max-w-md mx-auto"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="section-padding bg-gradient-to-r from-primary to-secondary text-primary-foreground">
        <div className="container-custom">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="font-heading text-4xl md:text-5xl font-bold mb-2">{stat.value}</div>
                <div className="text-primary-foreground/80">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <div className="inline-block px-4 py-2 bg-secondary/10 text-secondary rounded-full text-sm font-semibold mb-4">
              Our Products
            </div>
            <h2 className="font-heading text-3xl md:text-4xl font-bold mb-4">
              Wide Range of FIBC Bags
            </h2>
            <p className="text-lg text-muted-foreground">
              High-quality bulk bags designed for various industrial applications
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {products.map((product, index) => (
              <Link key={index} to={product.path}>
                <Card className="h-full border-none shadow-custom-md hover:shadow-custom-lg transition-all hover:-translate-y-1 group animate-fade-in" style={{ animationDelay: `${index * 0.1}s`, animationFillMode: 'both' }}>
                  <CardContent className="pt-6">
                    <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                      <Package className="h-6 w-6 text-primary" />
                    </div>
                    <h3 className="font-heading text-lg font-semibold mb-2 group-hover:text-primary transition-colors">
                      {product.name}
                    </h3>
                    <p className="text-sm text-muted-foreground mb-4">
                      High-quality {product.name.toLowerCase()} for various industrial applications
                    </p>
                    <div className="flex items-center text-primary text-sm font-medium group-hover:gap-2 transition-all">
                      View Details
                      <ArrowRight className="h-4 w-4 ml-1 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>

          <div className="text-center mt-12">
            <Button size="lg" variant="outline" asChild>
              <Link to="/products">
                View All Products
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-muted">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="font-heading text-3xl md:text-4xl font-bold mb-6">
              Ready to Work With Us?
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              Get in touch with our team to discuss your FIBC bag requirements. 
              We're here to provide the best solutions for your business.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" asChild>
                <Link to="/contact">
                  Get a Quote
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link to="/products">Browse Products</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
