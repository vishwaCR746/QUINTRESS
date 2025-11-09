import { Link } from 'react-router-dom';
import { Package, ArrowRight } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

const Products = () => {
  const products = [
    {
      name: 'Single Loop Bag',
      path: '/products/single-loop',
      description: 'Versatile FIBC bags with a single loop at the top for easy lifting and handling.',
      features: ['Single lifting loop', 'Cost-effective', 'Suitable for various materials'],
    },
    {
      name: 'Two Loop Bag',
      path: '/products/two-loop',
      description: 'Enhanced stability with two lifting loops for balanced load distribution.',
      features: ['Two lifting loops', 'Better stability', 'Balanced weight distribution'],
    },
    {
      name: 'Garden Bag',
      path: '/products/garden-bag',
      description: 'Specially designed bags for garden waste, compost, and landscaping materials.',
      features: ['Breathable fabric', 'UV resistant', 'Perfect for outdoor use'],
    },
    {
      name: 'Baffle Bag',
      path: '/products/baffle-bag',
      description: 'Internal baffles maintain square shape when filled, maximizing storage space.',
      features: ['Square shape retention', 'Space efficient', 'Internal baffle support'],
    },
    {
      name: 'Tunnel Bag',
      path: '/products/tunnel-bag',
      description: 'Elongated design perfect for cylindrical or long materials storage.',
      features: ['Elongated design', 'Specialized applications', 'Custom dimensions'],
    },
    {
      name: 'Panel Bag',
      path: '/products/panel-bag',
      description: 'Constructed with flat panels for enhanced structural integrity.',
      features: ['Flat panel construction', 'High structural strength', 'Stable base'],
    },
    {
      name: 'U-Panel Bag',
      path: '/products/u-panel-bag',
      description: 'U-shaped panel design provides excellent load stability and capacity.',
      features: ['U-shaped panels', 'Superior stability', 'High load capacity'],
    },
    {
      name: 'Circular Bag',
      path: '/products/circular-bag',
      description: 'Round bottom design ideal for flowing materials and easy discharge.',
      features: ['Circular bottom', 'Easy discharge', 'Ideal for flowing materials'],
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Page Header */}
      <section className="bg-primary text-primary-foreground py-16 animate-fade-in">
        <div className="container-custom">
          <h1 className="font-heading text-4xl md:text-5xl font-bold mb-4 animate-fade-in" style={{ animationDelay: '0.2s', animationFillMode: 'both' }}>Our Products</h1>
          <p className="text-lg opacity-95 max-w-2xl animate-fade-in" style={{ animationDelay: '0.4s', animationFillMode: 'both' }}>
            Comprehensive range of FIBC bags designed for various industrial applications
          </p>
        </div>
      </section>

      {/* Products Introduction */}
      <section className="section-padding bg-muted">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="font-heading text-3xl md:text-4xl font-bold mb-6">
              High-Quality FIBC Bags
            </h2>
            <p className="text-lg text-muted-foreground mb-4">
              At Quintress Distributors, we manufacture a wide range of Flexible Intermediate Bulk Containers (FIBC) 
              also known as bulk bags, designed to meet diverse industrial requirements.
            </p>
            <p className="text-muted-foreground">
              All our products are manufactured under strict quality control measures and comply with 
              international standards, ensuring durability, safety, and reliability.
            </p>
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.map((product, index) => (
              <Card
                key={index}
                className="border-none shadow-custom-md hover:shadow-custom-lg transition-all hover:-translate-y-1 group animate-fade-in"
                style={{ animationDelay: `${index * 0.1}s`, animationFillMode: 'both' }}
              >
                <CardContent className="pt-6">
                  <div className="w-16 h-16 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                    <Package className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="font-heading text-xl font-semibold mb-3 group-hover:text-primary transition-colors">
                    {product.name}
                  </h3>
                  <p className="text-muted-foreground mb-4">{product.description}</p>
                  <ul className="space-y-2 mb-6">
                    {product.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-sm">
                        <div className="w-1.5 h-1.5 rounded-full bg-secondary mt-1.5 flex-shrink-0" />
                        <span className="text-muted-foreground">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Button variant="outline" className="w-full group/btn" asChild>
                    <Link to={product.path}>
                      Learn More
                      <ArrowRight className="ml-2 h-4 w-4 group-hover/btn:translate-x-1 transition-transform" />
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="section-padding bg-muted">
        <div className="container-custom">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="font-heading text-3xl md:text-4xl font-bold mb-4">
              Why Choose Our FIBC Bags?
            </h2>
            <p className="text-lg text-muted-foreground">
              Quality features that set our products apart
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                title: 'Premium Materials',
                description: 'Made from high-quality polypropylene fabric for durability and strength',
              },
              {
                title: 'Custom Solutions',
                description: 'Tailored specifications to meet your specific industry requirements',
              },
              {
                title: 'Quality Testing',
                description: 'Rigorous testing procedures to ensure safety and performance standards',
              },
              {
                title: 'UV Protection',
                description: 'UV-stabilized options available for outdoor storage applications',
              },
              {
                title: 'Food Grade Options',
                description: 'Food-safe FIBC bags certified for storing edible products',
              },
              {
                title: 'Competitive Pricing',
                description: 'Cost-effective solutions without compromising on quality',
              },
            ].map((feature, index) => (
              <Card key={index} className="border-none shadow-custom-md">
                <CardContent className="pt-6">
                  <h3 className="font-heading text-lg font-semibold mb-2">{feature.title}</h3>
                  <p className="text-muted-foreground text-sm">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="font-heading text-3xl md:text-4xl font-bold mb-6">
              Need a Custom Solution?
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              Contact our team to discuss your specific requirements. We can customize FIBC bags 
              according to your dimensions, capacity, and application needs.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" asChild>
                <Link to="/contact">
                  Request Quote
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <a href="tel:+919626823440">Call Us Now</a>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Products;
