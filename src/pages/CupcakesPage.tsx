import { Link } from 'react-router-dom';
import PageLayout from '@/components/PageLayout';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

const CupcakesPage = () => {
  const cupcakes = [
    { id: 501, name: 'Vanilla Dream', price: 250, image: 'https://images.unsplash.com/photo-1519869325930-281384150729?w=500', popular: true },
    { id: 502, name: 'Chocolate Fudge', price: 280, image: 'https://images.unsplash.com/photo-1587668178277-295251f900ce?w=500' },
    { id: 503, name: 'Red Velvet', price: 300, image: 'https://images.unsplash.com/photo-1614707267537-b85aaf00c4b7?w=500', popular: true },
    { id: 504, name: 'Lemon Zest', price: 270, image: 'https://images.unsplash.com/photo-1576618148400-f54bed99fcfd?w=500' },
    { id: 505, name: 'Strawberry Bliss', price: 290, image: 'https://images.unsplash.com/photo-1603532648955-039310d9ed75?w=500', new: true },
    { id: 506, name: 'Salted Caramel', price: 320, image: 'https://images.unsplash.com/photo-1599785209796-786432b228bc?w=500', new: true },
  ];

  return (
    <PageLayout>
      <section className="bg-gradient-to-r from-pink-100 via-yellow-100 to-purple-100 py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold mb-6 animate-fade-in">
            Cupcakes 🧁
          </h1>
          <p className="text-xl text-gray-700 mb-8 max-w-2xl mx-auto">
            Perfect individual treats for any occasion
          </p>
          <Link to="/custom-order">
            <Button size="lg" className="bg-pink-500 hover:bg-pink-600">
              Order Cupcakes 🎉
            </Button>
          </Link>
        </div>
      </section>

      <div className="container mx-auto px-4 py-4">
        <div className="flex gap-2 text-sm text-gray-600">
          <Link to="/" className="hover:text-pink-500">Home</Link>
          <span>/</span>
          <span className="text-gray-900 font-medium">Cupcakes</span>
        </div>
      </div>

      <section className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
          <Card><CardContent className="pt-6 text-center">
            <div className="text-4xl mb-3">📦</div>
            <h3 className="font-bold">Box of 6</h3>
            <p className="text-sm text-gray-600">1,500₽</p>
          </CardContent></Card>
          <Card><CardContent className="pt-6 text-center">
            <div className="text-4xl mb-3">🎁</div>
            <h3 className="font-bold">Box of 12</h3>
            <p className="text-sm text-gray-600">2,800₽</p>
          </CardContent></Card>
          <Card><CardContent className="pt-6 text-center">
            <div className="text-4xl mb-3">🎊</div>
            <h3 className="font-bold">Box of 24</h3>
            <p className="text-sm text-gray-600">5,200₽</p>
          </CardContent></Card>
          <Card><CardContent className="pt-6 text-center">
            <div className="text-4xl mb-3">💝</div>
            <h3 className="font-bold">Custom Mix</h3>
            <p className="text-sm text-gray-600">Your choice</p>
          </CardContent></Card>
        </div>
      </section>

      <section className="container mx-auto px-4 py-8">
        <h2 className="text-3xl font-bold mb-8">Our Cupcake Flavors</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {cupcakes.map((cupcake) => (
            <Card key={cupcake.id} className="hover:shadow-xl transition-shadow animate-fade-in">
              <CardHeader className="p-0">
                <img src={cupcake.image} alt={cupcake.name} className="w-full h-48 object-cover rounded-t-lg" />
                {(cupcake.popular || cupcake.new) && (
                  <div className="absolute top-2 right-2">
                    {cupcake.popular && <Badge className="bg-yellow-500">Popular</Badge>}
                    {cupcake.new && <Badge className="bg-green-500">New</Badge>}
                  </div>
                )}
              </CardHeader>
              <CardContent className="pt-4">
                <CardTitle className="text-lg mb-2">{cupcake.name}</CardTitle>
                <p className="text-2xl font-bold text-pink-600">{cupcake.price}₽</p>
                <p className="text-xs text-gray-500">per piece</p>
              </CardContent>
              <CardFooter>
                <Button className="w-full bg-pink-500 hover:bg-pink-600">
                  Add to Order
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </section>

      <section className="container mx-auto px-4 py-16">
        <Card className="bg-gradient-to-r from-pink-100 to-purple-100">
          <CardContent className="py-12 text-center">
            <h2 className="text-3xl font-bold mb-4">Need Cupcakes for an Event? 🎪</h2>
            <p className="text-lg text-gray-700 mb-6">We offer special pricing for bulk orders</p>
            <Link to="/custom-order">
              <Button size="lg" className="bg-pink-500 hover:bg-pink-600">
                Get Bulk Quote
              </Button>
            </Link>
          </CardContent>
        </Card>
      </section>
    </PageLayout>
  );
};

export default CupcakesPage;
