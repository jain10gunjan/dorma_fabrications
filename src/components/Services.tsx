import { Card, CardHeader, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, Wrench, Forklift, Building, TestTube, Users, Shield, Sparkles } from "lucide-react";

const pipingImage = "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=800&q=80";
const tankImage = "https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&w=800&q=80";
const equipmentImage = "https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&w=800&q=80";
const structuralImage = "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=800&q=80";
const insulationImage = "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=800&q=80";
const sandblastingImage = "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=800&q=80";

interface ServiceCardProps {
  title: string;
  description: string;
  image: string;
  icon: React.ReactNode;
  features: string[];
}

function ServiceCard({ title, description, image, icon, features }: ServiceCardProps) {
  return (
    <Card className="group hover-elevate transition-all duration-300 overflow-hidden">
      <div className="aspect-video relative overflow-hidden">
        <img 
          src={image} 
          alt={title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-primary/60 to-transparent" />
        <div className="absolute bottom-4 left-4 text-primary-foreground">
          {icon}
        </div>
      </div>
      
      <CardHeader className="pb-4">
        <div className="flex items-center justify-between gap-2">
          <h3 className="text-xl font-bold text-foreground">{title}</h3>
          <Badge variant="secondary" className="shrink-0">Certified</Badge>
        </div>
      </CardHeader>
      
      <CardContent className="space-y-4">
        <p className="text-muted-foreground">{description}</p>
        
        <div className="space-y-2">
          <h4 className="font-semibold text-sm text-foreground">Key Capabilities:</h4>
          <ul className="space-y-1">
            {features.map((feature, index) => (
              <li key={index} className="text-sm text-muted-foreground flex items-center">
                <div className="w-1.5 h-1.5 bg-primary rounded-full mr-2 shrink-0" />
                {feature}
              </li>
            ))}
          </ul>
        </div>
        
        <Button 
          variant="ghost" 
          className="w-full mt-4"
          data-testid={`button-learn-more-${title.toLowerCase().replace(/\s+/g, '-')}`}
          onClick={() => console.log(`Learn more about ${title} clicked`)}
        >
          Learn More
          <ArrowRight className="w-4 h-4 ml-2" />
        </Button>
      </CardContent>
    </Card>
  );
}

export default function Services() {
  const services = [
    {
      title: "Piping",
      description: "With years of industry experience, we are offering Piping Projects. Piping services manufactured from high quality materials. Our Plant Piping Services is highly suitable for diverse industrial applications.",
      image: pipingImage,
      icon: <TestTube className="w-8 h-8" />,
      features: [
        "High-pressure piping systems",
        "Stainless steel fabrication",
        "Custom pipe fittings",
        "Installation & commissioning"
      ]
    },
    {
      title: "Site-Tank Fabrication",
      description: "We have mastered the art of Tank fabrication and continue to grow and evolve to meet the demands of a wide variety of industries and applications.",
      image: tankImage,
      icon: <Building className="w-8 h-8" />,
      features: [
        "100 KL to 500 KL Bulk Storage",
        "M.S/S.S/FRP Lining",
        "Tank farms",
        "SS/MS tanks"
      ]
    },
    {
      title: "Equipment Erection",
      description: "These services can be availed from us at industry leading prices and can be customized according to the customer requirements. We are serving the customers with skilled, experienced engineers.",
      image: equipmentImage,
      icon: <Forklift className="w-8 h-8" />,
      features: [
        "Heavy machinery installation",
        "Precision alignment services",
        "EOT cranes",
        "Reactors & Chimneys"
      ]
    },
    {
      title: "Heavy Structurals",
      description: "We have the uniqueness of expanding our work beyond steel Buildings and undertaking fabrication work for various structural steel projects.",
      image: structuralImage,
      icon: <Building className="w-8 h-8" />,
      features: [
        "Roof Trusses, Industrial Sheds",
        "Column, Gantries",
        "Machinery Structure",
        "Working Platform, Pipe Racks"
      ]
    },
    {
      title: "Man Power Supply",
      description: "Our organization is instrumental in providing the best Man Power Supply to our esteemed clients. In compliance with the specific requirements of clients, we provide man power for various industries.",
      image: equipmentImage,
      icon: <Users className="w-8 h-8" />,
      features: [
        "Skilled welders",
        "Mechanical engineers",
        "Project managers",
        "Safety professionals"
      ]
    },
    {
      title: "Insulation",
      description: "We provide bespoke solutions, offering clients looking for insulation services an end-to-end service to meet their thermal insulation requirements.",
      image: insulationImage,
      icon: <Shield className="w-8 h-8" />,
      features: [
        "Thermal insulation",
        "Pipe insulation",
        "Equipment insulation",
        "Custom solutions"
      ]
    },
    {
      title: "Sand Blasting",
      description: "We are instrumental in offering a wide assortment of Sand Blasting services to our clients. The service offered by us is executed by expert professionals utilizing advanced resources and amenities.",
      image: sandblastingImage,
      icon: <Sparkles className="w-8 h-8" />,
      features: [
        "Surface preparation",
        "Rust removal",
        "Paint stripping",
        "Professional equipment"
      ]
    }
  ];

  return (
    <section className="py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <Badge variant="outline" className="mb-4">Our Services</Badge>
          <h2 className="text-4xl font-bold text-foreground mb-4">
            Comprehensive Fabrication Solutions
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            From precision piping to heavy structural work, we deliver excellence 
            across all aspects of industrial fabrication and engineering.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {services.map((service, index) => (
            <ServiceCard key={index} {...service} />
          ))}
        </div>

        {/* Service Categories */}
        <div className="bg-muted/50 rounded-xl p-8 mb-12">
          <div className="text-center mb-8">
            <h3 className="text-2xl font-bold text-foreground mb-2">Service Categories</h3>
            <p className="text-muted-foreground">Comprehensive solutions for all your industrial needs</p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-6">
            {[
              { icon: <Building className="w-6 h-6" />, title: "New Projects", desc: "Complete project execution" },
              { icon: <Forklift className="w-6 h-6" />, title: "Project Expansions", desc: "Plant expansion services" },
              { icon: <Wrench className="w-6 h-6" />, title: "Annual Maintenance", desc: "Regular maintenance programs" },
              { icon: <Shield className="w-6 h-6" />, title: "Shut Down Activities", desc: "Scheduled shutdown services" },
              { icon: <TestTube className="w-6 h-6" />, title: "Site-Tank Fabrication", desc: "On-site fabrication" }
            ].map((item, index) => (
              <div key={index} className="text-center">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4 text-primary">
                  {item.icon}
                </div>
                <h4 className="font-semibold text-foreground mb-2">{item.title}</h4>
                <p className="text-sm text-muted-foreground">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Specialized Equipment */}
        <div className="bg-card rounded-xl p-8 mb-12">
          <div className="text-center mb-8">
            <h3 className="text-2xl font-bold text-foreground mb-2">Specialized Equipment & Structures</h3>
            <p className="text-muted-foreground">We fabricate and erect specialized industrial equipment</p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="p-6 text-center hover-elevate">
              <CardContent className="p-0">
                <h4 className="font-semibold text-foreground mb-2">Tank Farms</h4>
                <p className="text-sm text-muted-foreground">100 KL to 500 KL Bulk Storage, M.S/S.S/FRP Lining</p>
              </CardContent>
            </Card>
            <Card className="p-6 text-center hover-elevate">
              <CardContent className="p-0">
                <h4 className="font-semibold text-foreground mb-2">Chimney & Ducting</h4>
                <p className="text-sm text-muted-foreground">30 MTR to 60 MTR, Boiler & Furnace</p>
              </CardContent>
            </Card>
            <Card className="p-6 text-center hover-elevate">
              <CardContent className="p-0">
                <h4 className="font-semibold text-foreground mb-2">Silos</h4>
                <p className="text-sm text-muted-foreground">Bulk Storage, Flat/Conical Bottom, M.S/S.S/G.I</p>
              </CardContent>
            </Card>
            <Card className="p-6 text-center hover-elevate">
              <CardContent className="p-0">
                <h4 className="font-semibold text-foreground mb-2">EOT Cranes</h4>
                <p className="text-sm text-muted-foreground">Heavy lifting equipment, SWL: 15T</p>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <Button 
            size="lg"
            data-testid="button-discuss-project"
            onClick={() => window.location.href = '/contact'}
          >
            Discuss Your Project
            <ArrowRight className="w-5 h-5 ml-2" />
          </Button>
        </div>
      </div>
    </section>
  );
}