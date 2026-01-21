import { Link } from 'react-router-dom';
import PageLayout from '@/components/PageLayout';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

const BirthdayCakesPage = () => {
  const kidsCakes = [
    { id: 201, name: 'Unicorn Magic 🦄', age: '3-10', price: 4500, image: 'https://images.unsplash.com/photo-1558636508-e0db3814bd1d?w=500', popular: true },
    { id: 202, name: 'Superhero Power 🦸', age: '5-12', price: 4800, image: 'https://images.unsplash.com/photo-1586985289688-ca3cf47d3e6e?w=500' },
    { id: 203, name: 'Princess Castle 👸', age: '3-10', price: 5200, image: 'https://images.unsplash.com/photo-1535141192574-5d4897c12636?w=500', popular: true },
    { id: 204, name: 'Dinosaur Adventure 🦕', age: '4-10', price: 4600, image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=500' },
  ];

  const adultCakes = [
    { id: 301, name: 'Elegant Rose 🌹', occasion: 'any', price: 4200, image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=500', bestseller: true },
    { id: 302, name: 'Chocolate Heaven 🍫', occasion: 'any', price: 4000, image: 'https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=500' },
    { id: 303, name: 'Gold Celebration ✨', occasion: 'milestone', price: 5500, image: 'https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?w=500', bestseller: true },
    { id: 304, name: 'Vintage Floral 🌸', occasion: 'any', price: 4800, image: 'https://images.unsplash.com/photo-1588195538326-c5b1e5b027ab?w=500' },
  ];

  return (
    <PageLayout>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-yellow-100 via-pink-100 to-purple-100 py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold mb-6 animate-fade-in">
            Birthday Cakes 🎂
          </h1>
          <p className="text-xl text-gray-700 mb-8 max-w-2xl mx-auto animate-fade-in">
            Celebrate every year with a cake as special as the birthday person
          </p>
          <div className="flex gap-4 justify-center flex-wrap animate-scale-in">
            <Link to="/constructor">
              <Button size="lg" className="bg-yellow-500 hover:bg-yellow-600">
                Build Your Cake 🎨
              </Button>
            </Link>
            <Link to="/custom-order">
              <Button size="lg" variant="outline">
                Custom Order 💝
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
          <span className="text-gray-900 font-medium">Birthday Cakes</span>
        </div>
      </div>

      {/* Features */}
      <section className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
          <Card className="text-center">
            <CardContent className="pt-6">
              <div className="text-4xl mb-3">🎈</div>
              <h3 className="font-bold mb-2">Any Age</h3>
              <p className="text-sm text-gray-600">From 1 to 100 years</p>
            </CardContent>
          </Card>
          <Card className="text-center">
            <CardContent className="pt-6">
              <div className="text-4xl mb-3">🎨</div>
              <h3 className="font-bold mb-2">Custom Design</h3>
              <p className="text-sm text-gray-600">Your theme, your style</p>
            </CardContent>
          </Card>
          <Card className="text-center">
            <CardContent className="pt-6">
              <div className="text-4xl mb-3">📸</div>
              <h3 className="font-bold mb-2">Photo Cakes</h3>
              <p className="text-sm text-gray-600">Add photos to cake</p>
            </CardContent>
          </Card>
          <Card className="text-center">
            <CardContent className="pt-6">
              <div className="text-4xl mb-3">⚡</div>
              <h3 className="font-bold mb-2">Fast Delivery</h3>
              <p className="text-sm text-gray-600">Same day available</p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Cakes Tabs */}
      <section className="container mx-auto px-4 py-8">
        <Tabs defaultValue="kids" className="w-full">
          <TabsList className="grid w-full max-w-md mx-auto grid-cols-2 mb-12">
            <TabsTrigger value="kids">Kids Birthday 🧒</TabsTrigger>
            <TabsTrigger value="adults">Adults Birthday 🎉</TabsTrigger>
          </TabsList>
          
          <TabsContent value="kids">
            <h2 className="text-3xl font-bold mb-8 text-center">
              Fun & Magical Cakes for Kids
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {kidsCakes.map((cake) => (
                <Card key={cake.id} className="hover:shadow-xl transition-shadow animate-fade-in">
                  <CardHeader className="p-0">
                    <img 
                      src={cake.image} 
                      alt={cake.name}
                      className="w-full h-48 object-cover rounded-t-lg"
                    />
                    {cake.popular && (
                      <Badge className="absolute top-2 right-2 bg-yellow-500">Popular</Badge>
                    )}
                  </CardHeader>
                  <CardContent className="pt-4">
                    <CardTitle className="text-lg mb-2">{cake.name}</CardTitle>
                    <p className="text-sm text-gray-600 mb-2">Age: {cake.age} years</p>
                    <p className="text-2xl font-bold text-yellow-600">{cake.price}₽</p>
                    <p className="text-xs text-gray-500">Starting from</p>
                  </CardContent>
                  <CardFooter className="flex gap-2">
                    <Link to={`/cake/${cake.id}`} className="flex-1">
                      <Button variant="outline" className="w-full">Details</Button>
                    </Link>
                    <Button className="flex-1 bg-yellow-500 hover:bg-yellow-600">
                      Order
                    </Button>
                  </CardFooter>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="adults">
            <h2 className="text-3xl font-bold mb-8 text-center">
              Elegant Cakes for Adult Celebrations
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {adultCakes.map((cake) => (
                <Card key={cake.id} className="hover:shadow-xl transition-shadow animate-fade-in">
                  <CardHeader className="p-0">
                    <img 
                      src={cake.image} 
                      alt={cake.name}
                      className="w-full h-48 object-cover rounded-t-lg"
                    />
                    {cake.bestseller && (
                      <Badge className="absolute top-2 right-2 bg-pink-500">Bestseller</Badge>
                    )}
                  </CardHeader>
                  <CardContent className="pt-4">
                    <CardTitle className="text-lg mb-2">{cake.name}</CardTitle>
                    <p className="text-sm text-gray-600 mb-2">
                      {cake.occasion === 'milestone' ? 'Perfect for milestones' : 'Any occasion'}
                    </p>
                    <p className="text-2xl font-bold text-pink-600">{cake.price}₽</p>
                    <p className="text-xs text-gray-500">Starting from</p>
                  </CardContent>
                  <CardFooter className="flex gap-2">
                    <Link to={`/cake/${cake.id}`} className="flex-1">
                      <Button variant="outline" className="w-full">Details</Button>
                    </Link>
                    <Button className="flex-1 bg-pink-500 hover:bg-pink-600">
                      Order
                    </Button>
                  </CardFooter>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-4 py-16">
        <Card className="bg-gradient-to-r from-yellow-100 to-pink-100">
          <CardContent className="py-12 text-center">
            <h2 className="text-3xl font-bold mb-4">
              Can't Find What You're Looking For? 🎁
            </h2>
            <p className="text-lg text-gray-700 mb-6 max-w-2xl mx-auto">
              We specialize in custom birthday cakes! Tell us your idea and we'll make it come true
            </p>
            <Link to="/custom-order">
              <Button size="lg" className="bg-yellow-500 hover:bg-yellow-600">
                Create Custom Cake 🎨
              </Button>
            </Link>
          </CardContent>
        </Card>
      </section>
    </PageLayout>
  );
};

export default BirthdayCakesPage;
