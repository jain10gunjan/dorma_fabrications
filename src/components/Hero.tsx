import { Button } from "@/components/ui/button";
import { ArrowRight, Shield, Clock, Award } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-background via-background to-muted">
      {/* Background Image with Dark Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&w=1600&q=80" 
          alt="Professional industrial fabrication"
          className="w-full h-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-primary/80 via-primary/60 to-primary/40" />
      </div>
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="text-center lg:text-left">
            <h1 className="text-4xl lg:text-6xl font-bold text-primary-foreground mb-6">
              Precision Steel 
              <span className="block text-chart-2">Fabrication</span>
              <span className="block text-primary-foreground">Excellence</span>
            </h1>
            
            <p className="text-xl text-primary-foreground/90 mb-8 max-w-2xl">
              Dorma Fabrications delivers uncompromising quality in industrial 
              steel fabrication, equipment erection, and structural engineering 
              with over two decades of expertise.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-12">
              <Button 
                size="lg" 
                variant="secondary"
                data-testid="button-view-services"
                className="bg-chart-2 text-primary-foreground border-chart-2 hover:bg-chart-2/90"
                onClick={() => window.location.href = '/services'}
              >
                View Our Services
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
              <Button 
                size="lg" 
                variant="outline"
                data-testid="button-get-quote"
                className="border-primary-foreground text-primary-foreground hover:bg-primary-foreground/10"
                onClick={() => window.location.href = '/contact'}
              >
                Get Free Quote
              </Button>
            </div>

            {/* Key Features */}
            <div className="grid grid-cols-3 gap-8 text-center lg:text-left">
              <div className="flex flex-col items-center lg:items-start">
                <Shield className="w-8 h-8 text-chart-2 mb-2" />
                <h3 className="font-semibold text-primary-foreground mb-1">Quality Assured</h3>
                <p className="text-sm text-primary-foreground/80">ISO 9002 Certified</p>
              </div>
              <div className="flex flex-col items-center lg:items-start">
                <Clock className="w-8 h-8 text-chart-2 mb-2" />
                <h3 className="font-semibold text-primary-foreground mb-1">On-Time Delivery</h3>
                <p className="text-sm text-primary-foreground/80">Reliable Schedules</p>
              </div>
              <div className="flex flex-col items-center lg:items-start">
                <Award className="w-8 h-8 text-chart-2 mb-2" />
                <h3 className="font-semibold text-primary-foreground mb-1">20+ Years</h3>
                <p className="text-sm text-primary-foreground/80">Industry Experience</p>
              </div>
            </div>
          </div>

          {/* Stats Card */}
          <div className="lg:flex lg:justify-end">
            <div className="bg-background/95 backdrop-blur-sm rounded-lg p-8 shadow-xl max-w-md w-full">
              <h3 className="text-2xl font-bold text-foreground mb-6">Our Track Record</h3>
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">Projects Completed</span>
                  <span className="text-3xl font-bold text-primary" data-testid="text-projects-count">500+</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">Satisfied Clients</span>
                  <span className="text-3xl font-bold text-primary" data-testid="text-clients-count">150+</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">Safety Record</span>
                  <span className="text-3xl font-bold text-primary" data-testid="text-safety-score">99.8%</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">On-Time Delivery</span>
                  <span className="text-3xl font-bold text-primary" data-testid="text-delivery-rate">98%</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}