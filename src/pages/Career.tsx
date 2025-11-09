import { Link } from 'react-router-dom';
import { Briefcase, TrendingUp, Users, Award, ArrowRight, Send } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

const Career = () => {
  const benefits = [
    {
      icon: TrendingUp,
      title: 'Career Growth',
      description: 'Opportunities for professional development and career advancement.',
    },
    {
      icon: Users,
      title: 'Team Culture',
      description: 'Collaborative work environment with supportive team members.',
    },
    {
      icon: Award,
      title: 'Recognition',
      description: 'Performance-based rewards and recognition programs.',
    },
    {
      icon: Briefcase,
      title: 'Work-Life Balance',
      description: 'Flexible schedules and family-friendly workplace policies.',
    },
  ];

  const openPositions = [
    {
      title: 'Production Supervisor',
      department: 'Manufacturing',
      type: 'Full-time',
      location: 'Tuticorin, Tamil Nadu',
    },
    {
      title: 'Quality Control Inspector',
      department: 'Quality Assurance',
      type: 'Full-time',
      location: 'Tuticorin, Tamil Nadu',
    },
    {
      title: 'Sales Executive',
      department: 'Sales & Marketing',
      type: 'Full-time',
      location: 'Tuticorin, Tamil Nadu',
    },
    {
      title: 'Machine Operator',
      department: 'Production',
      type: 'Full-time',
      location: 'Tuticorin, Tamil Nadu',
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Page Header */}
      <section className="bg-primary text-primary-foreground py-16">
        <div className="container-custom">
          <h1 className="font-heading text-4xl md:text-5xl font-bold mb-4">Career Opportunities</h1>
          <p className="text-lg opacity-95 max-w-2xl">
            Join our team and be part of a growing organization committed to excellence
          </p>
        </div>
      </section>

      {/* Why Join Us */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <div className="inline-block px-4 py-2 bg-secondary/10 text-secondary rounded-full text-sm font-semibold mb-4">
              Why Quintress Distributors
            </div>
            <h2 className="font-heading text-3xl md:text-4xl font-bold mb-4">
              Build Your Career With Us
            </h2>
            <p className="text-lg text-muted-foreground">
              At Quintress Distributors, we believe our employees are our greatest asset. We offer a dynamic 
              work environment where talent is nurtured and excellence is rewarded.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {benefits.map((benefit, index) => (
              <Card key={index} className="border-none shadow-custom-md hover:shadow-custom-lg transition-shadow">
                <CardContent className="pt-6 text-center">
                  <div className="w-14 h-14 rounded-lg bg-primary/10 flex items-center justify-center mx-auto mb-4">
                    <benefit.icon className="h-7 w-7 text-primary" />
                  </div>
                  <h3 className="font-heading text-lg font-semibold mb-2">{benefit.title}</h3>
                  <p className="text-muted-foreground text-sm">{benefit.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Company Values */}
      <section className="section-padding bg-muted">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <div className="inline-block px-4 py-2 bg-secondary/10 text-secondary rounded-full text-sm font-semibold mb-4">
                Our Values
              </div>
              <h2 className="font-heading text-3xl md:text-4xl font-bold">
                What We Stand For
              </h2>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {[
                {
                  title: 'Excellence',
                  description: 'We strive for excellence in everything we do, from product quality to customer service.',
                },
                {
                  title: 'Innovation',
                  description: 'We encourage creative thinking and innovative solutions to drive continuous improvement.',
                },
                {
                  title: 'Integrity',
                  description: 'We conduct business with honesty, transparency, and ethical practices.',
                },
              ].map((value, index) => (
                <Card key={index} className="border-none shadow-custom-md">
                  <CardContent className="pt-6">
                    <h3 className="font-heading text-xl font-semibold mb-3">{value.title}</h3>
                    <p className="text-muted-foreground">{value.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Open Positions */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <div className="inline-block px-4 py-2 bg-secondary/10 text-secondary rounded-full text-sm font-semibold mb-4">
              Current Openings
            </div>
            <h2 className="font-heading text-3xl md:text-4xl font-bold mb-4">
              Open Positions
            </h2>
            <p className="text-lg text-muted-foreground">
              Explore career opportunities and find the perfect role for you
            </p>
          </div>

          <div className="max-w-4xl mx-auto space-y-4">
            {openPositions.map((position, index) => (
              <Card key={index} className="border-none shadow-custom-md hover:shadow-custom-lg transition-shadow">
                <CardContent className="pt-6">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div className="flex-1">
                      <h3 className="font-heading text-xl font-semibold mb-2">{position.title}</h3>
                      <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <Briefcase className="h-4 w-4" />
                          {position.department}
                        </span>
                        <span>•</span>
                        <span>{position.type}</span>
                        <span>•</span>
                        <span>{position.location}</span>
                      </div>
                    </div>
                    <Button variant="default" className="shrink-0" asChild>
                      <Link to="/contact">
                        Apply Now
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </Link>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="mt-12 text-center">
            <p className="text-muted-foreground mb-6">
              Don't see a position that matches your skills? Send us your resume anyway.
            </p>
            <Button size="lg" variant="outline" asChild>
              <Link to="/contact">
                <Send className="mr-2 h-5 w-5" />
                Submit Your Resume
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Application Process */}
      <section className="section-padding bg-muted">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <div className="inline-block px-4 py-2 bg-secondary/10 text-secondary rounded-full text-sm font-semibold mb-4">
                How to Apply
              </div>
              <h2 className="font-heading text-3xl md:text-4xl font-bold">
                Application Process
              </h2>
            </div>

            <div className="grid md:grid-cols-4 gap-6">
              {[
                {
                  step: '1',
                  title: 'Apply',
                  description: 'Submit your application through our contact form',
                },
                {
                  step: '2',
                  title: 'Review',
                  description: 'Our HR team reviews your application',
                },
                {
                  step: '3',
                  title: 'Interview',
                  description: 'Shortlisted candidates are called for interview',
                },
                {
                  step: '4',
                  title: 'Join Us',
                  description: 'Selected candidates receive offer letter',
                },
              ].map((process, index) => (
                <Card key={index} className="border-none shadow-custom-md text-center">
                  <CardContent className="pt-6">
                    <div className="w-12 h-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold text-xl mx-auto mb-4">
                      {process.step}
                    </div>
                    <h3 className="font-heading text-lg font-semibold mb-2">{process.title}</h3>
                    <p className="text-muted-foreground text-sm">{process.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding">
        <div className="container-custom">
          <Card className="border-none shadow-custom-lg bg-primary text-primary-foreground">
            <CardContent className="py-12 px-8 text-center">
              <h2 className="font-heading text-3xl md:text-4xl font-bold mb-6">
                Ready to Start Your Journey?
              </h2>
              <p className="text-lg opacity-95 max-w-2xl mx-auto mb-8">
                Join Quintress Distributors and become part of a team that values innovation, quality, and growth. 
                Take the first step towards an exciting career opportunity.
              </p>
              <Button size="lg" variant="secondary" asChild>
                <Link to="/contact">
                  <Send className="mr-2 h-5 w-5" />
                  Contact HR Department
                </Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
};

export default Career;
