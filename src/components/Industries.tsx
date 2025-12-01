import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { FlaskConical, Beaker, Fuel, Paintbrush } from "lucide-react";

export default function Industries() {
  const industries = [
    {
      icon: <FlaskConical className="w-8 h-8" />,
      title: "Pharma Industries",
      description: "We specialize in providing comprehensive mechanical works for pharmaceutical industries, ensuring the highest standards of quality and safety. Our expertise includes precision equipment installation, cleanroom environments, and specialized fabrication services tailored to meet the stringent requirements of pharmaceutical production facilities."
    },
    {
      icon: <Beaker className="w-8 h-8" />,
      title: "Chemical Industries",
      description: "Our specialization in chemical industries encompasses a deep understanding of chemical processes and their mechanical requirements. We provide reliable installation, maintenance, and fabrication services that prioritize safety, efficiency, and compliance with industry standards, ensuring optimal performance of chemical processing equipment."
    },
    {
      icon: <Fuel className="w-8 h-8" />,
      title: "Petroleum Refinery Industries",
      description: "With extensive experience in petroleum refinery operations, we handle challenging mechanical tasks with precision and expertise. Our services focus on minimizing downtime, enhancing operational efficiency, and ensuring the highest levels of safety and precision in refining processes, making us a trusted partner for refinery projects."
    },
    {
      icon: <Paintbrush className="w-8 h-8" />,
      title: "Painting Industries",
      description: "We offer specialized mechanical services for painting industries, managing large-scale painting operations with efficiency and precision. Our expertise includes maintenance, setup of painting booths and equipment, and comprehensive support services, all delivered with an unwavering commitment to quality and safety standards."
    }
  ];

  return (
    <section className="py-24 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <Badge variant="outline" className="mb-4">Industries We Serve</Badge>
          <h2 className="text-4xl font-bold text-foreground mb-4">
            Industries We Are Specialised In
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            With years of experience across diverse industrial sectors, we deliver 
            specialized solutions tailored to the unique requirements of each industry.
          </p>
        </div>

        {/* Industries Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {industries.map((industry, index) => (
            <Card key={index} className="hover-elevate">
              <CardContent className="p-8">
                <div className="flex items-start gap-6">
                  <div className="w-16 h-16 bg-primary/10 rounded-lg flex items-center justify-center text-primary shrink-0">
                    {industry.icon}
                  </div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold text-foreground mb-4">{industry.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">{industry.description}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

