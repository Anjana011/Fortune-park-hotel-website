import { Button } from '@/components/ui/button';
import { Phone, Mail, MapPin, Instagram, Facebook, Twitter, Linkedin } from 'lucide-react';

export function FooterSection() {
  const contactInfo = [
    {
      icon: Phone,
      label: 'Hotel Contact',
      value: '+91 1894-233233',
      link: 'tel:+911894233233'
    },
    {
      icon: Mail,
      label: 'Email',
      value: 'palampur@fortunehotels.in',
      link: 'mailto:palampur@fortunehotels.in'
    },
    {
      icon: Phone,
      label: 'Toll Free Reservation',
      value: '1-800-419-6444, 1-800-102-2333',
      link: 'tel:18004196444'
    }
  ];

  const socialLinks = [
    { icon: Instagram, href: 'https://www.instagram.com/fortunehotelsindia/', label: 'Instagram' },
    { icon: Facebook, href: 'https://www.facebook.com/FortuneHotels/', label: 'Facebook' },
    { icon: Twitter, href: 'https://twitter.com/fortune_hotels', label: 'Twitter' },
    { icon: Linkedin, href: 'https://www.linkedin.com/company/fortune-hotels/', label: 'LinkedIn' }
  ];

  const quickLinks = [
    { name: 'Hotels & Resorts', href: '#' },
    { name: 'Dining', href: '#dining' },
    { name: 'Offers & Experiences', href: '#' },
    { name: 'Meetings & Events', href: '#' },
    { name: 'Wellness', href: '#wellness' },
    { name: 'Gallery', href: '#' }
  ];

  return (
    <footer id="contact" className="bg-primary text-primary-foreground">
      {/* Main Footer */}
      <div className="container mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          
          {/* Hotel Info */}
          <div className="lg:col-span-2">
            <h3 className="text-3xl font-luxury-serif font-bold mb-6 gradient-text">
              Fortune Park Palampur
            </h3>
            <p className="text-primary-foreground/80 leading-relaxed mb-6">
              Nestled in the heart of Himachal Pradesh with panoramic views of the majestic 
              Dhauladhar ranges, offering luxury accommodation and world-class amenities.
            </p>
            
            <div className="flex items-start gap-3 mb-6">
              <MapPin className="w-5 h-5 mt-1 flex-shrink-0 text-secondary" />
              <div>
                <p className="text-primary-foreground/90">
                  Main Bazar, Palampur Road, Berachah,<br />
                  Palampur, Kangra, Himachal Pradesh
                </p>
              </div>
            </div>

            <div className="space-y-3">
              {contactInfo.map((contact) => (
                <div key={contact.label} className="flex items-center gap-3">
                  <contact.icon className="w-4 h-4 text-secondary" />
                  <div>
                    <span className="text-sm text-primary-foreground/70">{contact.label}: </span>
                    <a 
                      href={contact.link}
                      className="text-primary-foreground hover:text-secondary transition-colors"
                    >
                      {contact.value}
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-xl font-luxury-serif font-semibold mb-6">Explore</h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a 
                    href={link.href}
                    className="text-primary-foreground/80 hover:text-secondary transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect */}
          <div>
            <h4 className="text-xl font-luxury-serif font-semibold mb-6">Connect With Us</h4>
            
            <div className="flex gap-4 mb-6">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glass-effect p-3 rounded-full hover:bg-secondary hover:text-secondary-foreground transition-all duration-300 hover:scale-110"
                  aria-label={social.label}
                >
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>

            <div className="space-y-3">
              <Button variant="gold" className="w-full" size="sm">
                Book Direct & Save
              </Button>
              <Button variant="elegant" className="w-full" size="sm">
                Join Club ITC
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-primary-foreground/10">
        <div className="container mx-auto px-6 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-primary-foreground/70 text-sm">
              Copyright © Fortune Park Palampur 2025. All rights reserved.
            </p>
            <div className="flex gap-6 text-sm">
              <a href="#" className="text-primary-foreground/70 hover:text-secondary transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="text-primary-foreground/70 hover:text-secondary transition-colors">
                Terms & Conditions
              </a>
              <a href="#" className="text-primary-foreground/70 hover:text-secondary transition-colors">
                Cookie Policy
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Floating Contact Button */}
      <div className="fixed bottom-6 right-6 z-50">
        <Button
          variant="gold"
          size="icon"
          className="rounded-full w-14 h-14 animate-float shadow-luxury"
        >
          <Phone className="w-6 h-6" />
        </Button>
      </div>
    </footer>
  );
}