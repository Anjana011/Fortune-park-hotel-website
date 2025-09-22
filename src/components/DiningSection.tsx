import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Clock, MapPin, Coffee, Beer } from 'lucide-react';
import restaurantBrewery from '@/assets/restaurant-brewery.jpg';

const diningOptions = [
  {
    name: 'Barrel Island',
    description: 'Located on the terrace, this brewery, bar and multicuisine restaurant is home to Kangra\'s first microbrewery, with three home brews on tap along with an extensive bar selection.',
    image: restaurantBrewery,
    type: 'Casual Dining',
    hours: '1100 till 2300 hours',
    icon: Beer,
    specialty: 'First Microbrewery in Kangra'
  },
  {
    name: 'Fortune Deli',
    description: 'Located on the lobby level, this contemporary pastry shop serving freshly baked and savoury items, features a live kitchen with an interactive tea & coffee station and book nooks.',
    image: null,
    type: 'Bakery & Snacks',
    subType: 'Casual Dining',
    hours: '0730 till 2230 hours',
    icon: Coffee,
    specialty: 'Live Kitchen & Interactive Stations'
  }
];

export function DiningSection() {
  return (
    <section id="dining" className="py-20 bg-muted/30">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-luxury-serif font-bold mb-6 gradient-text">
            Delectable Dining
          </h2>
          <div className="w-24 h-1 bg-gradient-primary mx-auto mb-8"></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {diningOptions.map((option, index) => (
            <Card 
              key={option.name}
              className={`luxury-hover group overflow-hidden animate-slide-in-${index % 2 === 0 ? 'left' : 'right'}`}
            >
              <CardContent className="p-0">
                {option.image ? (
                  <div className="relative h-80 overflow-hidden">
                    <img 
                      src={option.image} 
                      alt={option.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-hero opacity-40"></div>
                    
                    <div className="absolute top-6 left-6">
                      <Badge className="bg-secondary text-secondary-foreground mb-2">
                        <option.icon className="w-4 h-4 mr-1" />
                        {option.specialty}
                      </Badge>
                    </div>

                    <div className="absolute bottom-0 left-0 right-0 p-6 text-primary-foreground">
                      <h3 className="text-2xl font-luxury-serif font-bold mb-2">
                        {option.name}
                      </h3>
                      <p className="text-sm opacity-90 mb-4 leading-relaxed">
                        {option.description}
                      </p>
                      
                      <div className="flex flex-wrap gap-4 text-sm">
                        <div className="flex items-center gap-2">
                          <MapPin className="w-4 h-4" />
                          <span>{option.type}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Clock className="w-4 h-4" />
                          <span>{option.hours}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="h-80 p-8 bg-gradient-primary text-primary-foreground flex flex-col justify-center">
                    <div className="flex items-center gap-3 mb-4">
                      <option.icon className="w-10 h-10 animate-float" />
                      <Badge className="bg-secondary text-secondary-foreground">
                        {option.specialty}
                      </Badge>
                    </div>
                    
                    <h3 className="text-2xl font-luxury-serif font-bold mb-4">
                      {option.name}
                    </h3>
                    
                    <p className="text-sm opacity-90 mb-6 leading-relaxed">
                      {option.description}
                    </p>
                    
                    <div className="space-y-2 text-sm">
                      <div className="flex items-center gap-2">
                        <MapPin className="w-4 h-4" />
                        <span>{option.type}</span>
                        {option.subType && <span>• {option.subType}</span>}
                      </div>
                      <div className="flex items-center gap-2">
                        <Clock className="w-4 h-4" />
                        <span>{option.hours}</span>
                      </div>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}