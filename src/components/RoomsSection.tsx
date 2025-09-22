import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Bed, Square, Mountain, Crown } from 'lucide-react';
import deluxeRoom from '@/assets/deluxe-room.jpg';
import premiumSuite from '@/assets/premium-suite.jpg';
import BookingDialog from "@/components/BookingDialog";

const roomTypes = [
	{
		id: 'deluxe',
		name: 'Deluxe Room',
		description: 'Beautifully designed with warm and plush décor, these spacious rooms come with or without balcony offering premium amenities adding to a blissful and relaxed stay.',
		image: deluxeRoom,
		bedType: 'King Beds',
		area: '40 sq. m.',
		features: ['City View', 'Premium Amenities', 'Modern Décor'],
		category: 'Rooms'
	},
	{
		id: 'premium',
		name: 'Premium Room',
		description: 'These elegantly designed spacious room offer partial or full view of the mountain. Adorned with modern décor and premium amenities, some rooms may come with a balcony or a terrace.',
		image: deluxeRoom,
		bedType: 'King & Twin beds',
		area: '40 sq. m.',
		features: ['Mountain View', 'Balcony/Terrace', 'Premium Amenities'],
		category: 'Rooms'
	},
	{
		id: 'deluxe-suite',
		name: 'Deluxe Suite',
		description: 'An amalgamation of comfort and style, these modish and elegant rooms feature a spacious bedroom and a separate living area.',
		image: premiumSuite,
		bedType: 'King Beds',
		area: '110 sq. m.',
		features: ['Separate Living Area', 'Spacious', 'Elegant Design'],
		category: 'Suites'
	},
	{
		id: 'premium-suite',
		name: 'Premium Suite With Balcony',
		description: 'These elegantly designed, spacious rooms with partial mountain views, add an extra oomph to your stay. Perfect for family and friends.',
		image: premiumSuite,
		bedType: 'King Beds',
		area: '110-120 sq. m.',
		features: ['Mountain Views', 'Private Balcony', 'Family Friendly'],
		category: 'Suites'
	},
	{
		id: 'mountain-suite',
		name: 'Mountain View Suite With Balcony',
		description: 'Elevate your stay with these well-appointed rooms offering refreshing mountain views that come with a balcony.',
		image: premiumSuite,
		bedType: 'King Beds',
		area: '52 sq. m.',
		features: ['Stunning Mountain Views', 'Private Balcony', 'Modern Amenities'],
		category: 'Suites'
	},
	{
		id: 'foxing',
		name: 'Foxing Suites',
		description: 'This plush hip styled suite comes with a master bedroom, spacious living cum party area & a private bar. Features 3 attic styled interconnected rooms.',
		image: premiumSuite,
		bedType: 'King Beds',
		area: '960 sq. m.',
		features: ['Private Bar', 'Party Area', 'Private Terrace', '3 Interconnected Rooms'],
		category: 'Suites',
		premium: true
	},
];

export function RoomsSection() {
	const [selectedCategory, setSelectedCategory] = useState('All');
	const categories = ['All', 'Rooms', 'Suites'];

	const filteredRooms = selectedCategory === 'All'
		? roomTypes
		: roomTypes.filter(room => room.category === selectedCategory);

	return (
		<section id="rooms" className="py-20 bg-background">
			<div className="container mx-auto px-6">
				<div className="text-center mb-16">
					<h2 className="text-4xl md:text-5xl font-luxury-serif font-bold mb-6 gradient-text">
						Accommodation
					</h2>
					<div className="w-24 h-1 bg-gradient-primary mx-auto mb-8"></div>

					{/* Category Filter */}
					<div className="flex justify-center gap-4 mb-8">
						{categories.map((category) => (
							<Button
								key={category}
								variant={selectedCategory === category ? 'luxury' : 'elegant'}
								onClick={() => setSelectedCategory(category)}
								className="min-w-24"
							>
								{category}
							</Button>
						))}
					</div>
				</div>

				<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
					{filteredRooms.map((room, index) => (
						<Card
							key={room.id}
							className="luxury-hover group overflow-hidden animate-fade-in-up"
							style={{ animationDelay: `${index * 0.1}s` }}
						>
							<CardContent className="p-0">
								<div className="relative h-64 overflow-hidden">
									<img
										src={room.image}
										alt={room.name}
										className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
									/>
									<div className="absolute inset-0 bg-gradient-hero opacity-0 group-hover:opacity-60 transition-opacity duration-300"></div>

									{room.premium && (
										<Badge className="absolute top-4 right-4 bg-secondary text-secondary-foreground">
											<Crown className="w-4 h-4 mr-1" />
											Premium
										</Badge>
									)}
								</div>

								<div className="p-6">
									<h3 className="text-xl font-luxury-serif font-semibold mb-3 text-foreground">
										{room.name}
									</h3>

									<p className="text-muted-foreground text-sm leading-relaxed mb-4">
										{room.description}
									</p>

									<div className="space-y-3 mb-6">
										<div className="flex items-center gap-3 text-sm">
											<Bed className="w-4 h-4 text-primary" />
											<span>{room.bedType}</span>
										</div>
										<div className="flex items-center gap-3 text-sm">
											<Square className="w-4 h-4 text-primary" />
											<span>Room Area: {room.area}</span>
										</div>
									</div>

									<div className="flex flex-wrap gap-2 mb-6">
										{room.features.map((feature) => (
											<Badge key={feature} variant="outline" className="text-xs">
												{feature}
											</Badge>
										))}
									</div>

									{/* BookingDialog wraps the Book Now button */}
									<BookingDialog>
										<Button variant="luxury" className="w-full">
											BOOK NOW
										</Button>
									</BookingDialog>
								</div>
							</CardContent>
						</Card>
					))}
				</div>
			</div>
		</section>
	);
}