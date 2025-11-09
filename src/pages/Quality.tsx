import { Shield, CheckCircle, Award, FileCheck, Target, Microscope } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import isoCert from '@/assets/iso-certification.png';

const Quality = () => {
  const qualityPoints = [
    {
      icon: Shield,
      title: 'ISO 9001:2015 Certified',
      description: 'Internationally recognized quality management system ensuring consistent product excellence.',
    },
    {
      icon: Microscope,
      title: 'Advanced Testing',
      description: 'State-of-the-art laboratory for testing fabric strength, UV resistance, and durability.',
    },
    {
      icon: FileCheck,
      title: 'Quality Documentation',
      description: 'Comprehensive documentation and traceability for every batch of products.',
    },
    {
      icon: Target,
      title: 'Zero Defect Goal',
      description: 'Continuous improvement processes aimed at achieving zero defect production.',
    },
  ];

  const processes = [
    {
      title: 'Raw Material Inspection',
      description: 'Thorough quality checks on incoming raw materials to ensure they meet our standards.',
    },
    {
      title: 'In-Process Quality Control',
      description: 'Regular monitoring and testing at each stage of the manufacturing process.',
    },
    {
      title: 'Final Product Testing',
      description: 'Comprehensive testing of finished products including load tests and inspections.',
    },
    {
      title: 'Documentation & Certification',
      description: 'Complete documentation with test certificates for every product batch.',
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Page Header */}
      <section className="bg-primary text-primary-foreground py-16">
        <div className="container-custom">
          <h1 className="font-heading text-4xl md:text-5xl font-bold mb-4">Quality Excellence</h1>
          <p className="text-lg opacity-95 max-w-2xl">
            Commitment to delivering world-class FIBC bags through stringent quality measures
          </p>
        </div>
      </section>

      {/* ISO Certification Section */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-block px-4 py-2 bg-secondary/10 text-secondary rounded-full text-sm font-semibold mb-4">
                Our Certification
              </div>
              <h2 className="font-heading text-3xl md:text-4xl font-bold mb-6">
                ISO 9001:2015 Certified
              </h2>
              <p className="text-lg text-muted-foreground mb-6">
                Quintress Distributors is proud to be ISO 9001:2015 certified, demonstrating our commitment to 
                maintaining the highest quality management standards in the industry.
              </p>
              <p className="text-muted-foreground mb-6">
                This certification validates our systematic approach to quality management and our dedication 
                to continuous improvement, customer satisfaction, and operational excellence.
              </p>
              <ul className="space-y-3">
                {[
                  'Internationally recognized quality standards',
                  'Systematic quality management processes',
                  'Regular audits and compliance checks',
                  'Continuous improvement framework',
                  'Customer-focused approach',
                ].map((item, index) => (
                  <li key={index} className="flex items-center gap-3">
                    <CheckCircle className="h-5 w-5 text-secondary flex-shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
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

      {/* Quality Features */}
      <section className="section-padding bg-muted">
        <div className="container-custom">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <div className="inline-block px-4 py-2 bg-secondary/10 text-secondary rounded-full text-sm font-semibold mb-4">
              Quality Pillars
            </div>
            <h2 className="font-heading text-3xl md:text-4xl font-bold mb-4">
              Our Quality Commitment
            </h2>
            <p className="text-lg text-muted-foreground">
              Four pillars that define our approach to quality excellence
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {qualityPoints.map((point, index) => (
              <Card key={index} className="border-none shadow-custom-md hover:shadow-custom-lg transition-shadow">
                <CardContent className="pt-6 text-center">
                  <div className="w-16 h-16 rounded-lg bg-primary/10 flex items-center justify-center mx-auto mb-4">
                    <point.icon className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="font-heading text-lg font-semibold mb-3">{point.title}</h3>
                  <p className="text-muted-foreground text-sm">{point.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Quality Process */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <div className="inline-block px-4 py-2 bg-secondary/10 text-secondary rounded-full text-sm font-semibold mb-4">
              Our Process
            </div>
            <h2 className="font-heading text-3xl md:text-4xl font-bold mb-4">
              Quality Control Process
            </h2>
            <p className="text-lg text-muted-foreground">
              Multi-stage quality assurance at every step of production
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {processes.map((process, index) => (
              <Card key={index} className="border-none shadow-custom-md">
                <CardContent className="pt-6">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold flex-shrink-0">
                      {index + 1}
                    </div>
                    <div>
                      <h3 className="font-heading text-lg font-semibold mb-2">{process.title}</h3>
                      <p className="text-muted-foreground text-sm">{process.description}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Testing Standards */}
      <section className="section-padding bg-muted">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <div className="inline-block px-4 py-2 bg-secondary/10 text-secondary rounded-full text-sm font-semibold mb-4">
                Testing Standards
              </div>
              <h2 className="font-heading text-3xl md:text-4xl font-bold">
                Comprehensive Quality Testing
              </h2>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {[
                {
                  title: 'Fabric Strength Testing',
                  items: ['Tensile strength', 'Tear resistance', 'Breaking load'],
                },
                {
                  title: 'UV Resistance Testing',
                  items: ['UV stabilization', 'Weathering tests', 'Color fastness'],
                },
                {
                  title: 'Load Testing',
                  items: ['Static load tests', 'Dynamic load tests', 'Safety factor verification'],
                },
                {
                  title: 'Dimension Checks',
                  items: ['Size accuracy', 'Weight verification', 'Seam strength'],
                },
              ].map((test, index) => (
                <Card key={index} className="border-none shadow-custom-md">
                  <CardContent className="pt-6">
                    <div className="flex items-start gap-3 mb-4">
                      <Award className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
                      <h3 className="font-heading text-lg font-semibold">{test.title}</h3>
                    </div>
                    <ul className="space-y-2">
                      {test.items.map((item, idx) => (
                        <li key={idx} className="flex items-center gap-2 text-sm">
                          <div className="w-1.5 h-1.5 rounded-full bg-secondary" />
                          <span className="text-muted-foreground">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Quality Assurance Promise */}
      <section className="section-padding">
        <div className="container-custom">
          <Card className="border-none shadow-custom-lg bg-primary text-primary-foreground">
            <CardContent className="py-12 px-8 text-center">
              <h2 className="font-heading text-3xl md:text-4xl font-bold mb-6">
                Our Quality Promise
              </h2>
              <p className="text-lg opacity-95 max-w-3xl mx-auto mb-8">
                At Quintress Distributors, quality is not just a goal – it's a commitment. We ensure every FIBC bag 
                that leaves our facility meets the highest standards of safety, durability, and performance. 
                Your trust in our products drives our relentless pursuit of excellence.
              </p>
              <div className="flex items-center justify-center gap-2">
                <Shield className="h-8 w-8" />
                <span className="font-heading text-2xl font-bold">Quality Guaranteed</span>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
};

export default Quality;
