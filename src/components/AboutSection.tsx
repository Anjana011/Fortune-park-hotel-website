import { Card, CardContent } from '@/components/ui/card';
import { Star, MapPin } from 'lucide-react';
import hotelLobby from '@/assets/14.jpg';

export function AboutSection() {
  return (
    <section id="overview" className="py-20 bg-background">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-luxury-serif font-bold mb-6 gradient-text">
            About The Hotel
          </h2>
          <div className="w-24 h-1 bg-gradient-primary mx-auto mb-8"></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="animate-slide-in-left">
            <div className="relative group">
              <img 
                src={hotelLobby} 
                alt="Fortune Park Palampur Lobby"
                className="w-full h-96 object-cover rounded-2xl shadow-luxury group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute top-4 right-4 glass-effect rounded-lg px-4 py-2">
                <div className="flex items-center gap-2 text-primary-foreground">
                  <Star className="w-5 h-5 fill-secondary text-secondary" />
                  <span className="font-semibold">170 Reviews</span>
                </div>
              </div>
            </div>
          </div>

          <div className="animate-slide-in-right space-y-6">
            <p className="text-lg text-muted-foreground leading-relaxed">
              Fortune Park Palampur, nestled in the city's heart, beckons travelers to a serene haven with 
              panoramic views of the majestic Dhauladhar ranges. This retreat harmoniously blends contemporary 
              elegance with natural beauty, creating an idyllic escape for leisure seekers.
            </p>
            
            <p className="text-lg text-muted-foreground leading-relaxed">
              Unwind in thoughtfully designed rooms, savour gourmet delights in exquisite dining venues, and 
              enjoy a host of amenities crafted for comfort and relaxation. At Fortune Park Palampur, each 
              moment is an experience to be cherished, where warm hospitality and breathtaking landscapes 
              create unforgettable memories.
            </p>

            <div className="grid grid-cols-2 gap-6 mt-8">
              <Card className="hover:shadow-elegant transition-shadow duration-300">
                <CardContent className="p-6 text-center">
                  <div className="text-3xl font-bold text-primary mb-2">43</div>
                  <div className="text-muted-foreground">Rooms & Suites</div>
                </CardContent>
              </Card>
              
              <Card className="hover:shadow-elegant transition-shadow duration-300">
                <CardContent className="p-6 text-center">
                  <div className="text-3xl font-bold text-primary mb-2">2</div>
                  <div className="text-muted-foreground">F&B Outlets</div>
                </CardContent>
              </Card>
            </div>

            <div className="flex items-start gap-3 mt-8 p-6 bg-muted rounded-xl">
              <MapPin className="w-6 h-6 text-primary mt-1 flex-shrink-0" />
              <div>
                <h4 className="font-semibold text-foreground mb-2">Location</h4>
                <p className="text-muted-foreground">
                  Main Bazar, Palampur Road, Berachah, Palampur, Kangra, Himachal Pradesh
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}