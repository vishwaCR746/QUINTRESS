import { useParams, Link, Navigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import singleLoopImage from '@/assets/single-loop-bag.png';
import twoLoopImage from '@/assets/two-loop-bag.png';
import gardenBagImage from '@/assets/garden-bag.png';
import baffleBagImage from '@/assets/baffle-bag.png';
import tunnelBagImage from '@/assets/tunnel-bag.png';
import panelBagImage from '@/assets/panel-bag.png';
import uPanelBagImage from '@/assets/u-panel-bag.png';
import circularBagImage from '@/assets/circular-bag.png';

const ProductDetail = () => {
  const { productType } = useParams();

  const productData: Record<string, {
    name: string;
    description: string;
    detailedDescription: string[];
    specifications?: string[];
    image: string;
  }> = {
    'single-loop': {
      name: 'Single Loop Bag',
      description: 'Cost-effective solution for bulk handling with a single lifting loop',
      image: singleLoopImage,
      detailedDescription: [
        'The Single Loop bags are very cost effective and suitable for bulk handling solutions. These are ideal for storing larger volume and high capacity contents like fertilizers, fish-feed, cement, seeds, chemicals, minerals, food grains, etc.',
        'These bags are made using the same material i.e., Polypropylene and are available in both inner liner and outer liner options. A variety of different designs of both the outer bag and the liner are available, i.e., filling and discharge spout, tray-based, suspended liner, multi-trip, UN approved for hazardous goods, etc.'
      ],
      specifications: [
        'Single lifting loop at the top',
        'Cost-effective bulk packaging',
        'Available with/without liner',
        'Customizable dimensions',
        'Suitable for various materials'
      ]
    },
    'two-loop': {
      name: 'Two Loop Bag',
      description: 'Enhanced stability with dual lifting loops for balanced load distribution',
      image: twoLoopImage,
      detailedDescription: [
        'Two Loop Bags provide enhanced stability and balanced weight distribution during lifting and transportation. The dual loop design ensures better handling and reduces the risk of load imbalance.',
        'These bags are particularly suitable for heavier materials and applications where stability is crucial. Made from high-quality polypropylene fabric, they offer excellent durability and strength.'
      ],
      specifications: [
        'Two lifting loops for balance',
        'Better stability during handling',
        'Suitable for heavy materials',
        'Enhanced load distribution',
        'Available in various capacities'
      ]
    },
    'garden-bag': {
      name: 'Garden Bag',
      description: 'Breathable bags designed for garden waste and landscaping materials',
      image: gardenBagImage,
      detailedDescription: [
        'We export, manufacture & supply Garden Bags to agriculture sector. Garden bags are used to carry garden waste and make it possible for the green waste to breathe. We have this bag as a solution to customers, who wants to collect their garden waste and recycling that again.',
        'This bag is an environment friendly product for agricultural use. The breathable fabric allows proper aeration while maintaining structural integrity for outdoor storage applications.'
      ],
      specifications: [
        'UV resistant material',
        'Breathable fabric design',
        'Perfect for outdoor use',
        'Eco-friendly solution',
        'Ideal for green waste collection'
      ]
    },
    'baffle-bag': {
      name: 'Baffle Bag',
      description: 'Internal baffles maintain square shape for maximum storage efficiency',
      image: baffleBagImage,
      detailedDescription: [
        'Baffle Bags are designed with internal baffle panels that maintain a square shape when filled, maximizing storage space and improving warehouse efficiency. The internal structure prevents bulging and ensures consistent dimensions.',
        'These bags are ideal for applications where space optimization is critical. The baffle construction provides superior stability and makes stacking easier and safer.'
      ],
      specifications: [
        'Square shape retention',
        'Internal baffle support system',
        'Space-efficient design',
        'Better stacking capability',
        'Optimal warehouse utilization'
      ]
    },
    'tunnel-bag': {
      name: 'Tunnel Bag',
      description: 'Elongated design perfect for cylindrical or long materials',
      image: tunnelBagImage,
      detailedDescription: [
        'Tunnel Bags feature an elongated cylindrical design that makes them ideal for storing long or cylindrical materials. The unique shape provides efficient storage solutions for specialized applications.',
        'These bags are customizable in length and diameter to meet specific requirements. They offer excellent strength and durability for various industrial applications.'
      ],
      specifications: [
        'Elongated cylindrical design',
        'Custom dimensions available',
        'Ideal for specialized materials',
        'High strength construction',
        'Versatile applications'
      ]
    },
    'panel-bag': {
      name: 'Panel Bag',
      description: 'Flat panel construction for enhanced structural integrity',
      image: panelBagImage,
      detailedDescription: [
        'Panel Bags are constructed with flat panels sewn together, providing enhanced structural integrity and a stable base. This construction method results in a bag that maintains its shape well and provides excellent stability.',
        'The flat panel design makes these bags ideal for products that require a stable, rectangular shape. They offer superior stacking characteristics and are perfect for warehouse storage.'
      ],
      specifications: [
        'Flat panel construction',
        'High structural strength',
        'Stable rectangular base',
        'Excellent for stacking',
        'Durable seam construction'
      ]
    },
    'u-panel-bag': {
      name: 'U-Panel Bag',
      description: 'U-shaped panel design for superior load stability',
      image: uPanelBagImage,
      detailedDescription: [
        'U-Panel Bags feature a unique U-shaped panel design that provides superior load stability and capacity. The single U-shaped panel forms the base and two sides, with additional panels completing the structure.',
        'This design offers excellent strength-to-weight ratio and is highly economical. U-Panel bags are ideal for heavy-duty applications and provide reliable performance for various bulk materials.'
      ],
      specifications: [
        'U-shaped panel construction',
        'Superior load stability',
        'High load capacity',
        'Economical design',
        'Ideal for heavy materials'
      ]
    },
    'circular-bag': {
      name: 'Circular Bag',
      description: 'Round bottom design for easy discharge of flowing materials',
      image: circularBagImage,
      detailedDescription: [
        'Circular Bags feature a round bottom design that makes them ideal for flowing materials and ensures easy discharge. The circular shape allows for smooth material flow during emptying operations.',
        'These bags are particularly suitable for granular materials, powders, and other free-flowing products. The design minimizes material retention and makes cleaning easier.'
      ],
      specifications: [
        'Circular bottom design',
        'Easy material discharge',
        'Ideal for flowing materials',
        'Minimal material retention',
        'Smooth emptying operation'
      ]
    }
  };

  const product = productType ? productData[productType] : null;

  if (!product) {
    return <Navigate to="/products" replace />;
  }

  const allProducts = Object.entries(productData).map(([key, value]) => ({
    path: key,
    name: value.name
  }));

  return (
    <div className="min-h-screen">
      {/* Header */}
      <section className="bg-primary text-primary-foreground py-12">
        <div className="container-custom">
          <Button variant="ghost" className="mb-4 text-primary-foreground hover:bg-primary-foreground/10" asChild>
            <Link to="/products">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Products
            </Link>
          </Button>
          <h1 className="font-heading text-3xl md:text-4xl font-bold">{product.name}</h1>
          <p className="text-lg opacity-95 mt-2">{product.description}</p>
        </div>
      </section>

      <div className="section-padding">
        <div className="container-custom">
          <div className="grid lg:grid-cols-4 gap-8">
            {/* Product Navigation Sidebar */}
            <aside className="lg:col-span-1">
              <Card className="sticky top-24 border-none shadow-custom-md">
                <CardContent className="p-4">
                  <h3 className="font-heading font-semibold mb-4 text-lg">All Products</h3>
                  <nav className="space-y-2">
                    {allProducts.map((item) => (
                      <Link
                        key={item.path}
                        to={`/products/${item.path}`}
                        className={`block px-4 py-3 rounded-lg transition-colors border-l-4 ${
                          item.path === productType
                            ? 'bg-secondary/10 border-secondary text-secondary font-semibold'
                            : 'bg-muted border-transparent hover:border-secondary/50 hover:bg-secondary/5'
                        }`}
                      >
                        {item.name}
                      </Link>
                    ))}
                  </nav>
                </CardContent>
              </Card>
            </aside>

            {/* Product Details */}
            <div className="lg:col-span-3 space-y-8">
              {/* Product Image */}
              <Card className="border-none shadow-custom-md">
                <CardContent className="p-8 md:p-12">
                  <div className="max-w-2xl mx-auto">
                    <div className="relative aspect-video rounded-lg overflow-hidden bg-muted">
                      <img 
                        src={product.image} 
                        alt={product.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <p className="text-center text-sm text-muted-foreground mt-4">
                      Quintress Distributors {product.name}
                    </p>
                  </div>
                </CardContent>
              </Card>

              {/* Product Description */}
              <Card className="border-none shadow-custom-md">
                <CardContent className="p-6 md:p-8">
                  <h2 className="font-heading text-2xl font-bold mb-6">Product Details</h2>
                  <div className="space-y-4 text-muted-foreground leading-relaxed">
                    {product.detailedDescription.map((paragraph, index) => (
                      <p key={index}>{paragraph}</p>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Specifications */}
              {product.specifications && (
                <Card className="border-none shadow-custom-md">
                  <CardContent className="p-6 md:p-8">
                    <h2 className="font-heading text-2xl font-bold mb-6">Key Features</h2>
                    <ul className="space-y-3">
                      {product.specifications.map((spec, index) => (
                        <li key={index} className="flex items-start gap-3">
                          <div className="w-2 h-2 rounded-full bg-secondary mt-2 flex-shrink-0" />
                          <span className="text-muted-foreground">{spec}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              )}

              {/* CTA */}
              <Card className="border-none shadow-custom-md bg-primary text-primary-foreground">
                <CardContent className="p-6 md:p-8 text-center">
                  <h3 className="font-heading text-2xl font-bold mb-4">
                    Interested in {product.name}?
                  </h3>
                  <p className="mb-6 opacity-95">
                    Contact us for specifications, pricing, and custom requirements
                  </p>
                  <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <Button size="lg" variant="secondary" asChild>
                      <Link to="/contact">Request Quote</Link>
                    </Button>
                    <Button size="lg" variant="outline" className="bg-transparent border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary" asChild>
                      <a href="tel:+919626823440">Call Now</a>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
