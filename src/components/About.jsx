import { Card, CardHeader, CardContent } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { CheckCircle, Target, Eye, Users, ArrowRight } from "lucide-react";

export default function About() {
  const values = [
    {
      icon: <Target className="w-6 h-6" />,
      title: "Quality Excellence",
      description: "Uncompromising commitment to precision and craftsmanship in every project"
    },
    {
      icon: <CheckCircle className="w-6 h-6" />,
      title: "Timely Delivery",
      description: "Adherence to project schedules with reliable completion dates"
    },
    {
      icon: <Users className="w-6 h-6" />,
      title: "Client Satisfaction",
      description: "Building long-term relationships through exceptional service and results"
    }
  ];

  const certifications = [
    "ISO 9002 Quality Management",
    "ASME Pressure Vessel Certification",
    "AWS Certified Welding Procedures",
    "OSHA Safety Compliance"
  ];

  return (
    <section className="py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <Badge variant="outline" className="mb-4">About Doma Fabricators</Badge>
          <h2 className="text-4xl font-bold text-foreground mb-4">
            14 Years of Engineering Excellence
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Professionally managed industrial fabrication company with over 15 years of proven experience 
            in delivering high-quality solutions to meet the diverse needs of industries.
          </p>
        </div>

        {/* Proprietor Section */}
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
          <div>
            <h3 className="text-3xl font-bold text-foreground mb-6">Our Leadership</h3>
            <div className="space-y-4 text-muted-foreground">
              <p>
                <strong className="text-foreground">Mr. Varghese K. A.</strong> is a visionary leader and proprietor of Doma Fabricators. 
                With 14 years of experience in mechanical engineering and fabrication, he brings extensive expertise 
                in mechanical fabrication, precision engineering, and an unwavering commitment to quality.
              </p>
              <p>
                Under his leadership, Doma Fabricators has built lasting relationships with leading companies 
                in pharmaceutical, chemical, and manufacturing industries. His hands-on approach, mentorship, 
                and focus on process improvement and new technologies have established Doma Fabricators as a 
                trusted partner known for reliability, technical excellence, and client satisfaction.
              </p>
            </div>
          </div>
          
          <div className="relative">
            <img 
              src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=80" 
              alt="Mr. Varghese K. A., Proprietor of Doma Fabricators"
              className="rounded-lg shadow-lg w-full"
            />
          </div>
        </div>

        {/* Company Story Section */}
        <div className="mb-20">
          <h3 className="text-3xl font-bold text-foreground mb-6">About Doma Fabricators</h3>
          <div className="space-y-4 text-muted-foreground">
            <p>
              Doma Fabricators is a professionally managed industrial fabrication company with over 15 years 
              of proven experience. We specialize in piping works, heavy structural fabrication, equipment erection, 
              industrial maintenance, shed works, and roofing work, delivering high-quality solutions to meet 
              the diverse needs of industries.
            </p>
            <p>
              We provide end-to-end support for new projects and plant expansions, including heavy structure fabrication, 
              precision piping, equipment erection, and roofing/shed construction. Our team maintains strict compliance 
              with quality, safety, and timely delivery standards, making us a trusted partner for large-scale industrial projects. 
              We also offer comprehensive maintenance services to optimize efficiency, minimize downtime, and extend equipment lifecycle.
            </p>
            <p>
              Our dedicated in-house fabrication facilities enable us to manufacture and assemble specialized industrial equipment 
              such as <strong className="text-foreground">tank farms, SS/MS tanks, EOT cranes, reactors, chimneys, silos</strong>, and more. 
              We also have on-site fabrication capabilities for complex, customized installations.
            </p>
            <p>
              At Doma Fabricators, we combine technical expertise, skilled manpower, and modern fabrication techniques to deliver 
              solutions that create long-term value. Our commitment to safety, quality, and client satisfaction has established us 
              as a dependable partner for leading companies.
            </p>
            <div className="mt-8">
              <Button 
                variant="outline"
                data-testid="button-view-projects"
                onClick={() => window.location.href = '/contact'}
              >
                Contact Us for Projects
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </div>
          </div>
        </div>

        {/* Values */}
        <div className="mb-20">
          <h3 className="text-3xl font-bold text-foreground text-center mb-12">Our Core Values</h3>
          <div className="grid md:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <Card key={index} className="text-center hover-elevate">
                <CardContent className="pt-8">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4 text-primary">
                    {value.icon}
                  </div>
                  <h4 className="text-xl font-semibold text-foreground mb-2">{value.title}</h4>
                  <p className="text-muted-foreground">{value.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Mission & Vision */}
        <div className="grid lg:grid-cols-2 gap-12 mb-20">
          <Card className="p-8">
            <CardHeader className="pb-4">
              <div className="flex items-center gap-2">
                <Target className="w-6 h-6 text-primary" />
                <h3 className="text-2xl font-bold text-foreground">Our Mission</h3>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                To deliver exceptional fabrication solutions that exceed client 
                expectations through innovative engineering, superior craftsmanship, 
                and unwavering commitment to quality and safety standards.
              </p>
            </CardContent>
          </Card>
          
          <Card className="p-8">
            <CardHeader className="pb-4">
              <div className="flex items-center gap-2">
                <Eye className="w-6 h-6 text-primary" />
                <h3 className="text-2xl font-bold text-foreground">Our Vision</h3>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                To be recognized as the premier industrial fabrication partner, 
                known for innovation, reliability, and excellence in every project 
                we undertake, while fostering long-term client relationships.
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Team & Certifications */}
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h3 className="text-3xl font-bold text-foreground mb-6">Expert Team</h3>
            <p className="text-muted-foreground mb-6">
              Our team consists of highly skilled mechanical engineers, certified 
              welders, project managers, and safety professionals who bring decades 
              of combined experience to every project.
            </p>
            
            <div className="space-y-4">
              <h4 className="text-lg font-semibold text-foreground">Certifications & Standards</h4>
              <div className="grid grid-cols-1 gap-2">
                {certifications.map((cert, index) => (
                  <div key={index} className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-primary shrink-0" />
                    <span className="text-sm text-muted-foreground">{cert}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
          
          <div className="relative">
            <img 
              src="https://images.unsplash.com/photo-1542744094-24638eff58bb?auto=format&fit=crop&w=1200&q=80" 
              alt="Professional fabrication team"
              className="rounded-lg shadow-lg w-full"
            />
          </div>
        </div>
      </div>
    </section>
  );
}