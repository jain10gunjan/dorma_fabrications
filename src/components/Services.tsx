import { Card, CardHeader, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, Wrench, Forklift, Building, TestTube } from "lucide-react";

const pipingImage = "https://images.unsplash.com/photo-1697281679290-ad7be1b10682?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8bWFudWZhY3R1cmluZyUyMGZhYnJpY2F0aW9uc3xlbnwwfHwwfHx8MA%3D%3D";
const equipmentImage = "https://images.unsplash.com/photo-1697281679290-ad7be1b10682?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8bWFudWZhY3R1cmluZyUyMGZhYnJpY2F0aW9uc3xlbnwwfHwwfHx8MA%3D%3D";
const structuralImage = "https://images.unsplash.com/photo-1697281679290-ad7be1b10682?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8bWFudWZhY3R1cmluZyUyMGZhYnJpY2F0aW9uc3xlbnwwfHwwfHx8MA%3D%3D";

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
      title: "Steel Piping Systems",
      description: "Precision fabrication and installation of industrial piping systems for various applications including chemical, pharmaceutical, and manufacturing industries.",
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
      title: "Equipment Erection",
      description: "Professional installation and erection of heavy industrial equipment with precision alignment and safety protocols.",
      image: equipmentImage,
      icon: <Forklift className="w-8 h-8" />,
      features: [
        "Heavy machinery installation",
        "Precision alignment services",
        "Forklift operations",
        "Safety-first protocols"
      ]
    },
    {
      title: "Heavy Structural Work",
      description: "Design, fabrication, and erection of heavy steel structures for industrial facilities, bridges, and commercial buildings.",
      image: structuralImage,
      icon: <Building className="w-8 h-8" />,
      features: [
        "Steel frame construction",
        "Bridge fabrication",
        "Industrial buildings",
        "Structural modifications"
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

        {/* Additional Services */}
        <div className="bg-muted/50 rounded-xl p-8">
          <div className="text-center mb-8">
            <h3 className="text-2xl font-bold text-foreground mb-2">Additional Capabilities</h3>
            <p className="text-muted-foreground">Specialized services to meet your unique requirements</p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: <Wrench className="w-6 h-6" />, title: "Maintenance Services", desc: "Annual maintenance & shutdowns" },
              { icon: <Building className="w-6 h-6" />, title: "Site Fabrication", desc: "On-site tank & structure fabrication" },
              { icon: <Forklift className="w-6 h-6" />, title: "Project Management", desc: "End-to-end project coordination" },
              { icon: <TestTube className="w-6 h-6" />, title: "Quality Control", desc: "ISO certified quality assurance" }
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