import { Link } from 'react-router-dom';
import PageLayout from '@/components/PageLayout';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

const WeddingCakesPage = () => {
  const weddingCakes = [
    { id: 101, name: 'Royal Romance 👑', tiers: 4, price: 25000, image: 'https://images.unsplash.com/photo-1535254973040-607b474cb50d?w=500', bestseller: true },
    { id: 102, name: 'Classic Elegance 💎', tiers: 3, price: 18000, image: 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=500' },
    { id: 103, name: 'Garden Dream 🌸', tiers: 3, price: 22000, image: 'https://images.unsplash.com/photo-1515001836-5693c68d6253?w=500', new: true },
    { id: 104, name: 'Golden Majesty ✨', tiers: 5, price: 35000, image: 'https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?w=500', bestseller: true },
    { id: 105, name: 'Rose Cascade 🌹', tiers: 4, price: 28000, image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=500' },
    { id: 106, name: 'Minimalist Chic 🤍', tiers: 2, price: 15000, image: 'https://images.unsplash.com/photo-1588195538326-c5b1e5b027ab?w=500', new: true },
  ];

  return (
    <PageLayout>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-pink-50 via-purple-50 to-blue-50 py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold mb-6 animate-fade-in">
            Wedding Cakes 💒
          </h1>
          <p className="text-xl text-gray-700 mb-8 max-w-2xl mx-auto animate-fade-in">
            Make your special day even more magical with our stunning wedding cakes
          </p>
          <div className="flex gap-4 justify-center flex-wrap animate-scale-in">
            <Link to="/custom-order">
              <Button size="lg" className="bg-pink-500 hover:bg-pink-600">
                Consult with Designer 💕
              </Button>
            </Link>
            <Link to="/gallery">
              <Button size="lg" variant="outline">
                View Portfolio 📸
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Breadcrumbs */}
      <div className="container mx-auto px-4 py-4">
        <div className="flex gap-2 text-sm text-gray-600">
          <Link to="/" className="hover:text-pink-500">Home</Link>
          <span>/</span>
          <Link to="/cakes" className="hover:text-pink-500">Cakes</Link>
          <span>/</span>
          <span className="text-gray-900 font-medium">Wedding Cakes</span>
        </div>
      </div>

      {/* Info Cards */}
      <section className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <Card className="text-center border-pink-200">
            <CardContent className="pt-6">
              <div className="text-5xl mb-4">🎨</div>
              <h3 className="font-bold text-lg mb-2">Custom Design</h3>
              <p className="text-gray-600">Every cake is designed to match your wedding theme</p>
            </CardContent>
          </Card>
          <Card className="text-center border-purple-200">
            <CardContent className="pt-6">
              <div className="text-5xl mb-4">🍰</div>
              <h3 className="font-bold text-lg mb-2">Premium Ingredients</h3>
              <p className="text-gray-600">Only the finest ingredients for your celebration</p>
            </CardContent>
          </Card>
          <Card className="text-center border-blue-200">
            <CardContent className="pt-6">
              <div className="text-5xl mb-4">🚚</div>
              <h3 className="font-bold text-lg mb-2">Safe Delivery</h3>
              <p className="text-gray-600">Professional delivery and setup included</p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Wedding Cakes Grid */}
      <section className="container mx-auto px-4 py-8">
        <h2 className="text-3xl font-bold mb-8">Our Wedding Cake Collection</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {weddingCakes.map((cake) => (
            <Card key={cake.id} className="hover:shadow-xl transition-shadow animate-fade-in">
              <CardHeader className="p-0">
                <img 
                  src={cake.image} 
                  alt={cake.name}
                  className="w-full h-64 object-cover rounded-t-lg"
                />
                {(cake.bestseller || cake.new) && (
                  <div className="absolute top-2 right-2 flex gap-2">
                    {cake.bestseller && <Badge className="bg-yellow-500">Bestseller</Badge>}
                    {cake.new && <Badge className="bg-green-500">New</Badge>}
                  </div>
                )}
              </CardHeader>
              <CardContent className="pt-6">
                <CardTitle className="text-xl mb-3">{cake.name}</CardTitle>
                <div className="space-y-2 text-gray-600">
                  <p className="flex items-center gap-2">
                    <span>🎂</span>
                    <span>{cake.tiers} Tiers</span>
                  </p>
                  <p className="flex items-center gap-2">
                    <span>👥</span>
                    <span>Serves {cake.tiers * 30}+ people</span>
                  </p>
                </div>
                <p className="text-3xl font-bold text-pink-600 mt-4">
                  {cake.price.toLocaleString()}₽
                </p>
              </CardContent>
              <CardFooter className="flex gap-2">
                <Link to={`/cake/${cake.id}`} className="flex-1">
                  <Button variant="outline" className="w-full">
                    View Details
                  </Button>
                </Link>
                <Link to="/custom-order" className="flex-1">
                  <Button className="w-full bg-pink-500 hover:bg-pink-600">
                    Customize
                  </Button>
                </Link>
              </CardFooter>
            </Card>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-4 py-16">
        <Card className="bg-gradient-to-r from-pink-100 to-purple-100">
          <CardContent className="py-12 text-center">
            <h2 className="text-3xl font-bold mb-4">
              Ready to Create Your Dream Wedding Cake? 💝
            </h2>
            <p className="text-lg text-gray-700 mb-6 max-w-2xl mx-auto">
              Schedule a consultation with our wedding cake specialists and let's create something extraordinary together
            </p>
            <div className="flex gap-4 justify-center flex-wrap">
              <Link to="/contacts">
                <Button size="lg" className="bg-pink-500 hover:bg-pink-600">
                  Book Consultation 📅
                </Button>
              </Link>
              <Link to="/reviews">
                <Button size="lg" variant="outline">
                  Read Reviews ⭐
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </section>
    </PageLayout>
  );
};

export default WeddingCakesPage;
