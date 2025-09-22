import { Card, CardContent } from '@/components/ui/card';
import { Dumbbell, Waves, Sparkles } from 'lucide-react';
import swimmingPool from '@/assets/5.jpg';
import hotelGym from '@/assets/21.jpg';
import hotelSpa from '@/assets/hotel-spa.jpg';

const wellnessOptions = [
  {
    name: 'Gym',
    description: 'The hotel features a well-equipped gym for the guests to keep up with their fitness regime.',
    image: hotelGym,
    icon: Dumbbell,
    features: ['Professional Equipment', 'Mountain Views', 'Modern Facility']
  },
  {
    name: 'Swimming Pool',
    description: 'The indoor temperature controlled swimming pool offers an oasis of peace and tranquility. Alongside lounge, a relaxed zone for the guests to unwind, have a coffee or a swim.',
    image: swimmingPool,
    icon: Waves,
    features: ['Temperature Controlled', 'Indoor Pool', 'Lounge Area', 'Peaceful Environment']
  },
  {
    name: 'Spa',
    description: 'Relax and rejuvenate at the wellness spa. Our specially curated spa services by professionally trained therapists is sure to soothe your soul.',
    image: hotelSpa,
    icon: Sparkles,
    features: ['Professional Therapists', 'Curated Services', 'Rejuvenating Treatments', 'Serene Ambiance']
  }
];

export function WellnessSection() {
  return (
    <section id="wellness" className="py-20 bg-background">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-luxury-serif font-bold mb-6 gradient-text">
            Wellness
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Rejuvenate your mind, body, and soul with our world-class wellness facilities
          </p>
          <div className="w-24 h-1 bg-gradient-primary mx-auto mt-8"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {wellnessOptions.map((option, index) => (
            <Card 
              key={option.name}
              className="luxury-hover group overflow-hidden animate-scale-in"
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              <CardContent className="p-0">
                <div className="relative h-64 overflow-hidden">
                  <img 
                    src={option.image} 
                    alt={option.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-hero opacity-0 group-hover:opacity-70 transition-opacity duration-300"></div>
                  
                  <div className="absolute top-4 left-4 glass-effect rounded-full p-3 group-hover:scale-110 transition-transform duration-300">
                    <option.icon className="w-6 h-6 text-primary" />
                  </div>

                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="text-center text-primary-foreground p-6">
                      <h3 className="text-2xl font-luxury-serif font-bold mb-2">
                        {option.name}
                      </h3>
                      <div className="flex flex-wrap gap-2 justify-center">
                        {option.features.map((feature) => (
                          <span 
                            key={feature}
                            className="text-xs bg-primary-foreground/20 backdrop-blur-sm rounded-full px-3 py-1"
                          >
                            {feature}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="p-6">
                  <div className="flex items-center gap-3 mb-3">
                    <option.icon className="w-6 h-6 text-primary" />
                    <h3 className="text-xl font-luxury-serif font-semibold text-foreground">
                      {option.name}
                    </h3>
                  </div>
                  
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {option.description}
                  </p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-16 text-center">
          <div className="glass-effect rounded-2xl p-8 max-w-2xl mx-auto">
            <h3 className="text-2xl font-luxury-serif font-bold mb-4 gradient-text">
              Complete Wellness Experience
            </h3>
            <p className="text-muted-foreground leading-relaxed">
              From state-of-the-art fitness facilities to serene spa treatments and refreshing pool sessions, 
              our wellness amenities are designed to provide you with a holistic experience that nurtures 
              your well-being throughout your stay.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}