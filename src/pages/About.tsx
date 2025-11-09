import { Building2, Target, Award, Users, TrendingUp, Globe2 } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

const About = () => {
  const values = [
    {
      icon: Target,
      title: 'Our Mission',
      description: 'To manufacture and deliver high-quality FIBC bags that exceed customer expectations through innovation and excellence.',
    },
    {
      icon: Award,
      title: 'Quality First',
      description: 'ISO 9001:2015 certified with stringent quality control processes at every stage of production.',
    },
    {
      icon: Globe2,
      title: 'Global Presence',
      description: 'Serving customers across India and international markets with reliable and timely deliveries.',
    },
    {
      icon: TrendingUp,
      title: 'Continuous Growth',
      description: 'Investing in technology and infrastructure to scale our production and improve efficiency.',
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Page Header */}
      <section className="bg-primary text-primary-foreground py-16 animate-fade-in">
        <div className="container-custom">
          <h1 className="font-heading text-4xl md:text-5xl font-bold mb-4 animate-fade-in" style={{ animationDelay: '0.2s', animationFillMode: 'both' }}>About Quintress Distributors</h1>
          <p className="text-lg opacity-95 max-w-2xl animate-fade-in" style={{ animationDelay: '0.4s', animationFillMode: 'both' }}>
            Leading manufacturer of FIBC bags and woven sacks since 2008
          </p>
        </div>
      </section>

      {/* Company Overview */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-block px-4 py-2 bg-secondary/10 text-secondary rounded-full text-sm font-semibold mb-4">
                Who We Are
              </div>
              <h2 className="font-heading text-3xl md:text-4xl font-bold mb-6">
                Quintress Distributors
              </h2>
              <p className="text-lg text-muted-foreground mb-4">
                An ISO 9001:2015 certified company incorporated in 2008, Quintress Distributors is a flagship company 
                of the Quintress Group of Companies, a leading business house located in Tuticorin, Tamil Nadu, India.
              </p>
              <p className="text-muted-foreground mb-4">
                Our core business is the manufacture of Woven Sacks and FIBC Bags. We provide all types of 
                FIBC Bags and manufacture them to export to our prestigious customers across the globe and India.
              </p>
              <p className="text-muted-foreground">
                With state-of-the-art manufacturing facilities and a dedicated team, we have established 
                ourselves as a trusted partner for businesses requiring high-quality bulk packaging solutions.
              </p>
            </div>
            <div className="relative">
              <Card className="border-none shadow-custom-lg">
                <CardContent className="p-8">
                  <div className="space-y-6">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                        <Building2 className="h-6 w-6 text-primary" />
                      </div>
                      <div>
                        <h3 className="font-heading text-lg font-semibold mb-2">Established</h3>
                        <p className="text-muted-foreground">2008 - Over 15 years of excellence</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                        <Award className="h-6 w-6 text-primary" />
                      </div>
                      <div>
                        <h3 className="font-heading text-lg font-semibold mb-2">Certification</h3>
                        <p className="text-muted-foreground">ISO 9001:2015 Certified</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                        <Users className="h-6 w-6 text-primary" />
                      </div>
                      <div>
                        <h3 className="font-heading text-lg font-semibold mb-2">Team</h3>
                        <p className="text-muted-foreground">Skilled workforce dedicated to quality</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="section-padding bg-muted">
        <div className="container-custom">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <div className="inline-block px-4 py-2 bg-secondary/10 text-secondary rounded-full text-sm font-semibold mb-4">
              Our Values
            </div>
            <h2 className="font-heading text-3xl md:text-4xl font-bold mb-4">
              What Drives Us
            </h2>
            <p className="text-lg text-muted-foreground">
              Core principles that guide our business operations and relationships
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <Card key={index} className="border-none shadow-custom-md hover:shadow-custom-lg transition-all hover-scale animate-fade-in" style={{ animationDelay: `${index * 0.1}s`, animationFillMode: 'both' }}>
                <CardContent className="pt-6">
                  <div className="w-14 h-14 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                    <value.icon className="h-7 w-7 text-primary" />
                  </div>
                  <h3 className="font-heading text-xl font-semibold mb-2">{value.title}</h3>
                  <p className="text-muted-foreground">{value.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* MD's Message */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <div className="inline-block px-4 py-2 bg-secondary/10 text-secondary rounded-full text-sm font-semibold mb-4">
                From MD's Desk
              </div>
              <h2 className="font-heading text-3xl md:text-4xl font-bold">
                Message from Managing Director
              </h2>
            </div>

            <Card className="border-none shadow-custom-lg">
              <CardContent className="p-8 md:p-12">
                <div className="space-y-6 text-lg">
                  <p className="text-muted-foreground italic">
                    "At Quintress Distributors, we believe in building lasting relationships with our customers through 
                    consistent quality, innovation, and reliable service."
                  </p>
                  <p className="text-muted-foreground">
                    Since our inception in 2008, we have grown from strength to strength, establishing ourselves 
                    as one of the leading manufacturers of FIBC bags in the region. Our commitment to quality and 
                    customer satisfaction has been the cornerstone of our success.
                  </p>
                  <p className="text-muted-foreground">
                    We continuously invest in state-of-the-art technology and infrastructure to ensure that we 
                    deliver products that meet international standards. Our ISO 9001:2015 certification is a 
                    testament to our dedication to quality management.
                  </p>
                  <p className="text-muted-foreground">
                    As we look to the future, we remain committed to sustainable practices, employee welfare, 
                    and creating value for all our stakeholders. Thank you for your continued trust and support.
                  </p>
                  <div className="pt-4">
                    <p className="font-semibold text-foreground">Managing Director</p>
                    <p className="text-muted-foreground">Quintress Distributors</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Infrastructure */}
      <section className="section-padding bg-muted">
        <div className="container-custom">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <div className="inline-block px-4 py-2 bg-secondary/10 text-secondary rounded-full text-sm font-semibold mb-4">
              Infrastructure
            </div>
            <h2 className="font-heading text-3xl md:text-4xl font-bold mb-4">
              Our Manufacturing Facility
            </h2>
            <p className="text-lg text-muted-foreground">
              Modern infrastructure designed for efficiency and quality
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                title: 'Production Lines',
                description: 'Multiple high-capacity production lines equipped with latest machinery',
              },
              {
                title: 'Quality Testing Lab',
                description: 'State-of-the-art testing facility to ensure product quality standards',
              },
              {
                title: 'Storage Facility',
                description: 'Large warehousing capacity for raw materials and finished products',
              },
            ].map((item, index) => (
              <Card key={index} className="border-none shadow-custom-md">
                <CardContent className="pt-6">
                  <h3 className="font-heading text-xl font-semibold mb-3">{item.title}</h3>
                  <p className="text-muted-foreground">{item.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
