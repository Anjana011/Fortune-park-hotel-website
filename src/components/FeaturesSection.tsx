import { Card, CardContent } from '@/components/ui/card';
import { Wifi, Coffee, UtensilsCrossed, Headphones } from 'lucide-react';
import breakfastImage from '@/assets/22.jpg';
import wifi from '@/assets/20.jpg';
import utensils from '@/assets/17.jpg';
import fortune from '@/assets/12.jpg';

const features = [
  {
    icon: Coffee,
    title: 'Complimentary Breakfast',
    description: 'Indulge in a wholesome breakfast at our all day diner',
    image: breakfastImage,
  },
  {
    icon: Wifi,
    title: 'Free Wi-Fi',
    description: 'Stay connected with high-speed internet at all Fortune Hotels',
    image: wifi,
    gradient: true,
  },
  {
    icon: UtensilsCrossed,
    title: 'Branded Cuisine Offerings',  
    description: 'Satisfy your taste buds from an array of culinary delights at our multi-cuisine restaurants',
    image: utensils,
    gradient: true,
  },
  {
    icon: Headphones,
    title: 'Fortune Assistance',
    description: 'Need something? Just dial #6 to get Fortune assistance',
    image: fortune,
    gradient: true,
  },
];

export function FeaturesSection() {
  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-luxury-serif font-bold mb-6">
            Find Your Fortune
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Celebrating the spirit of travel at Fortune Hotels to enrich your experience
          </p>
          <div className="w-24 h-1 bg-gradient-primary mx-auto mt-8"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <Card 
              key={feature.title}
              className={`luxury-hover group animate-fade-in-up overflow-hidden ${
                index === 0 ? 'md:col-span-2 lg:col-span-1' : ''
              }`}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <CardContent className="p-0">
                {feature.image ? (
                  <div className="relative h-48 overflow-hidden">
                    <img 
                      src={feature.image} 
                      alt={feature.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-hero opacity-60"></div>
                    <div className="absolute bottom-0 left-0 right-0 p-6 text-primary-foreground">
                      <feature.icon className="w-8 h-8 mb-3" />
                      <h3 className="text-xl font-luxury-serif font-semibold mb-2">
                        {feature.title}
                      </h3>
                      <p className="text-sm opacity-90">
                        {feature.description}
                      </p>
                    </div>
                  </div>
                ) : (
                  <div className={`h-48 p-6 flex flex-col justify-center ${
                    feature.gradient ? 'bg-gradient-primary text-primary-foreground' : 'bg-background'
                  }`}>
                    <feature.icon className="w-12 h-12 mb-4 animate-float" />
                    <h3 className="text-xl font-luxury-serif font-semibold mb-3">
                      {feature.title}
                    </h3>
                    <p className="text-sm opacity-90">
                      {feature.description}
                    </p>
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