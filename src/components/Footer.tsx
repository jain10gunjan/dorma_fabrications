import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Settings2, Phone, Mail, MapPin, Linkedin, Facebook, Twitter } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();
  
  const quickLinks = [
    { href: "/", label: "Home" },
    { href: "/about", label: "About Us" },
    { href: "/services", label: "Services" },
    { href: "/contact", label: "Contact" },
  ];

  const services = [
    "Steel Piping Systems",
    "Equipment Erection",
    "Heavy Structural Work",
    "Site Fabrication",
    "Maintenance Services",
    "Project Management"
  ];

  return (
    <footer className="bg-muted border-t">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer Content */}
        <div className="py-12 grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <Settings2 className="w-6 h-6 text-primary" />
              <span className="text-lg font-bold text-foreground">Doma Fabricators</span>
            </div>
            <p className="text-sm text-muted-foreground">
              Leading provider of precision industrial fabrication services with over 
              15 years of proven experience in quality engineering solutions.
            </p>
            <div className="flex space-x-2">
              <Button 
                variant="outline" 
                size="icon" 
                className="w-8 h-8"
                data-testid="button-linkedin"
                onClick={() => console.log('LinkedIn clicked')}
              >
                <Linkedin className="w-4 h-4" />
              </Button>
              <Button 
                variant="outline" 
                size="icon" 
                className="w-8 h-8"
                data-testid="button-facebook"
                onClick={() => console.log('Facebook clicked')}
              >
                <Facebook className="w-4 h-4" />
              </Button>
              <Button 
                variant="outline" 
                size="icon" 
                className="w-8 h-8"
                data-testid="button-twitter"
                onClick={() => console.log('Twitter clicked')}
              >
                <Twitter className="w-4 h-4" />
              </Button>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-foreground mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link 
                    href={link.href}
                    data-testid={`footer-link-${link.label.toLowerCase().replace(' ', '-')}`}
                  >
                    <span className="text-sm text-muted-foreground hover:text-primary transition-colors">
                      {link.label}
                    </span>
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/projects" data-testid="footer-link-projects">
                  <span className="text-sm text-muted-foreground hover:text-primary transition-colors">
                    Projects
                  </span>
                </Link>
              </li>
              <li>
                <Link href="/careers" data-testid="footer-link-careers">
                  <span className="text-sm text-muted-foreground hover:text-primary transition-colors">
                    Careers
                  </span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-semibold text-foreground mb-4">Our Services</h3>
            <ul className="space-y-2">
              {services.map((service, index) => (
                <li key={index}>
                  <span className="text-sm text-muted-foreground">
                    {service}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-semibold text-foreground mb-4">Contact Info</h3>
            <div className="space-y-3">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                <div className="text-sm text-muted-foreground">
                  <p>Plot No: 1 J, Kheda, Sagorekutti</p>
                  <p>Pithampur Industrial Area, Sector-3</p>
                  <p>Pithampur, Dhar (M.P) 454 775</p>
                </div>
              </div>
              
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-primary shrink-0" />
                <span className="text-sm text-muted-foreground">+91 9826051620</span>
              </div>
              
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-primary shrink-0" />
                <span className="text-sm text-muted-foreground">domafabricators@gmail.com</span>
              </div>
            </div>

            <div className="mt-4">
              <Button 
                size="sm"
                data-testid="button-footer-quote"
                onClick={() => window.location.href = '/contact'}
              >
                <Phone className="w-4 h-4 mr-2" />
                Get Quote
              </Button>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="py-6 border-t border-border">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-muted-foreground">
              © {currentYear} Doma Fabricators. All rights reserved.
            </p>
            <div className="flex space-x-6">
              <Link href="/privacy" data-testid="footer-link-privacy">
                <span className="text-sm text-muted-foreground hover:text-primary transition-colors">
                  Privacy Policy
                </span>
              </Link>
              <Link href="/terms" data-testid="footer-link-terms">
                <span className="text-sm text-muted-foreground hover:text-primary transition-colors">
                  Terms of Service
                </span>
              </Link>
              <Link href="/sitemap" data-testid="footer-link-sitemap">
                <span className="text-sm text-muted-foreground hover:text-primary transition-colors">
                  Sitemap
                </span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}