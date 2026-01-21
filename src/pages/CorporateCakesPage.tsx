import { Link } from 'react-router-dom';
import PageLayout from '@/components/PageLayout';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';

const CorporateCakesPage = () => {
  const corporateCakes = [
    { id: 401, name: 'Corporate Logo Cake 💼', purpose: 'branding', price: 8000, image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=500' },
    { id: 402, name: 'Anniversary Celebration 🎊', purpose: 'anniversary', price: 12000, image: 'https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=500' },
    { id: 403, name: 'Team Building Treat 🤝', purpose: 'team', price: 6500, image: 'https://images.unsplash.com/photo-1588195538326-c5b1e5b027ab?w=500' },
    { id: 404, name: 'Product Launch Special 🚀', purpose: 'launch', price: 15000, image: 'https://images.unsplash.com/photo-1586985289688-ca3cf47d3e6e?w=500' },
  ];

  return (
    <PageLayout>
      <section className="bg-gradient-to-r from-blue-100 via-purple-100 to-pink-100 py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold mb-6 animate-fade-in">
            Corporate Cakes 💼
          </h1>
          <p className="text-xl text-gray-700 mb-8 max-w-2xl mx-auto">
            Professional cakes for business events, celebrations, and team building
          </p>
          <Link to="/custom-order">
            <Button size="lg" className="bg-blue-600 hover:bg-blue-700">
              Request Quote 📊
            </Button>
          </Link>
        </div>
      </section>

      <div className="container mx-auto px-4 py-4">
        <div className="flex gap-2 text-sm text-gray-600">
          <Link to="/" className="hover:text-pink-500">Home</Link>
          <span>/</span>
          <Link to="/cakes" className="hover:text-pink-500">Cakes</Link>
          <span>/</span>
          <span className="text-gray-900 font-medium">Corporate Cakes</span>
        </div>
      </div>

      <section className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <Card><CardContent className="pt-6 text-center">
            <div className="text-5xl mb-3">🎨</div>
            <h3 className="font-bold mb-2">Custom Branding</h3>
            <p className="text-gray-600">Add your logo and company colors</p>
          </CardContent></Card>
          <Card><CardContent className="pt-6 text-center">
            <div className="text-5xl mb-3">📦</div>
            <h3 className="font-bold mb-2">Bulk Orders</h3>
            <p className="text-gray-600">Discounts for large quantities</p>
          </CardContent></Card>
          <Card><CardContent className="pt-6 text-center">
            <div className="text-5xl mb-3">🚚</div>
            <h3 className="font-bold mb-2">Office Delivery</h3>
            <p className="text-gray-600">Delivered to your office</p>
          </CardContent></Card>
        </div>
      </section>

      <section className="container mx-auto px-4 py-8">
        <h2 className="text-3xl font-bold mb-8">Corporate Cake Options</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {corporateCakes.map((cake) => (
            <Card key={cake.id} className="hover:shadow-xl transition-shadow">
              <CardHeader className="p-0">
                <img src={cake.image} alt={cake.name} className="w-full h-48 object-cover rounded-t-lg" />
              </CardHeader>
              <CardContent className="pt-4">
                <CardTitle className="text-lg mb-2">{cake.name}</CardTitle>
                <p className="text-2xl font-bold text-blue-600">{cake.price}₽</p>
              </CardContent>
              <CardFooter>
                <Link to="/custom-order" className="w-full">
                  <Button className="w-full bg-blue-600 hover:bg-blue-700">Request Quote</Button>
                </Link>
              </CardFooter>
            </Card>
          ))}
        </div>
      </section>
    </PageLayout>
  );
};

export default CorporateCakesPage;
