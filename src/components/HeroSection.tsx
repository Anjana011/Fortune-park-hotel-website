import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Link } from "react-router-dom";

import { Card, CardContent } from '@/components/ui/card';
import { Calendar, MapPin, Phone, Mail, Users, Bed } from 'lucide-react';
import hotelFacade from '@/assets/7.jpg';
import BookingDialog from "@/components/BookingDialog";

export function HeroSection() {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Parallax Background */}
      <div 
        className="absolute inset-0 z-0"
        style={{
          transform: `translateY(${scrollY * 0.5}px)`,
        }}
      >
        <img 
          src={hotelFacade} 
          alt="Fortune Park Palampur - Luxury Hotel Facade"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-hero"></div>
      </div>

      {/* Navigation */}
      <nav className="absolute top-0 left-0 right-0 z-50 bg-white shadow-md">
  <div className="container mx-auto px-6 py-4">
    <div className="flex items-center justify-between">
      {/* 🔹 Logo */}
      <Link to="/" className="flex items-center">
        <img 
          src="src/assets/24.jpg"  
          alt="Fortune Park Palampur Logo"
          className="h-16 w-auto object-contain" 
        />
      </Link>
             <div className="hidden md:flex space-x-8 text-black">
        <a href="#overview" className="hover:text-gray-600 transition-colors">Overview</a>
        <a href="#rooms" className="hover:text-gray-600 transition-colors">Rooms</a>
        <a href="#dining" className="hover:text-gray-600 transition-colors">Dining</a>
        <a href="#wellness" className="hover:text-gray-600 transition-colors">Wellness</a>
        <Link to="/contact" className="hover:text-gray-600 transition-colors">
          Contact
        </Link>
      </div>
          </div>
        </div>
      </nav>

      {/* Hero Content */}
      <div className="relative z-10 container mx-auto px-6 text-center">
        <div className="animate-fade-in-up">
          <h2 className="text-5xl md:text-7xl font-luxury-serif font-bold text-primary-foreground mb-6 leading-tight">
            Fortune Park
            <span className="block gradient-text">Palampur</span>
          </h2>
          <p className="text-xl md:text-2xl text-primary-foreground/90 mb-8 max-w-3xl mx-auto leading-relaxed">
            Nestled in the heart of Himachal Pradesh with panoramic views of the majestic Dhauladhar ranges
          </p>
        </div>

        {/* Booking Card */}
        <Card className="animate-scale-in glass-effect max-w-4xl mx-auto mt-12">
          <CardContent className="p-8">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 items-end">
              <div className="space-y-2">
                <label className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                  <Calendar className="w-4 h-4" />
                  Check-in / Check-out
                </label>
                <div className="text-lg font-semibold">Sep 20 - Sep 21, 1N</div>
              </div>
              
              <div className="space-y-2">
                <label className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                  <Bed className="w-4 h-4" />
                  Rooms
                </label>
                <div className="text-lg font-semibold">1 Room</div>
              </div>
              
              <div className="space-y-2">
                <label className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                  <Users className="w-4 h-4" />
                  Guests
                </label>
                <div className="text-lg font-semibold">1 Adult, 0 Children</div>
              </div>
              
              {/* BookingDialog wraps the Book Now button */}
              <BookingDialog>
                <Button variant="luxury" size="xl" className="w-full">
                  BOOK NOW
                </Button>
              </BookingDialog>
            </div>
          </CardContent>
        </Card>

        {/* Contact Info */}
        <div className="animate-slide-in-left mt-8 flex flex-wrap justify-center gap-8 text-primary-foreground/80">
          <div className="flex items-center gap-2">
            <MapPin className="w-5 h-5" />
            <span>Main Bazar, Palampur, Himachal Pradesh</span>
          </div>
          <div className="flex items-center gap-2">
            <Phone className="w-5 h-5" />
            <span>+91 1894-233233</span>
          </div>
          <div className="flex items-center gap-2">
            <Mail className="w-5 h-5" />
            <span>palampur@fortunehotels.in</span>
          </div>
        </div>
      </div>

      {/* Floating Elements */}
      <div className="absolute top-1/4 left-10 animate-float opacity-20">
        <div className="w-20 h-20 bg-secondary rounded-full blur-xl"></div>
      </div>
      <div className="absolute bottom-1/4 right-10 animate-float opacity-20" style={{ animationDelay: '2s' }}>
        <div className="w-16 h-16 bg-primary rounded-full blur-xl"></div>
      </div>
    </section>
  );
}