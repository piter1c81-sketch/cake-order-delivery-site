import { Link } from 'react-router-dom';
import PageLayout from '@/components/PageLayout';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';

const DessertsPage = () => {
  const desserts = [
    { id: 601, name: 'Macarons Box 🌈', qty: '12 pcs', price: 1800, image: 'https://images.unsplash.com/photo-1569864358642-9d1684040f43?w=500' },
    { id: 602, name: 'Cheesecake Slice 🍰', qty: 'per slice', price: 450, image: 'https://images.unsplash.com/photo-1533134242443-d4bda714fb97?w=500' },
    { id: 603, name: 'Chocolate Mousse 🍫', qty: 'per cup', price: 380, image: 'https://images.unsplash.com/photo-1541599468348-e96984315921?w=500' },
    { id: 604, name: 'Tiramisu Cup ☕', qty: 'per cup', price: 420, image: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=500' },
    { id: 605, name: 'Fruit Tart 🍓', qty: 'per piece', price: 520, image: 'https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?w=500' },
    { id: 606, name: 'Eclairs Box 🥐', qty: '6 pcs', price: 980, image: 'https://images.unsplash.com/photo-1612201078225-e0c83de6b278?w=500' },
  ];

  return (
    <PageLayout>
      <section className="bg-gradient-to-r from-yellow-100 via-pink-100 to-purple-100 py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold mb-6 animate-fade-in">
            Desserts & Sweets 🍰
          </h1>
          <p className="text-xl text-gray-700 mb-8 max-w-2xl mx-auto">
            Indulge in our selection of French pastries and gourmet desserts
          </p>
          <Link to="/custom-order">
            <Button size="lg" className="bg-yellow-500 hover:bg-yellow-600">
              Order Now 🛒
            </Button>
          </Link>
        </div>
      </section>

      <div className="container mx-auto px-4 py-4">
        <div className="flex gap-2 text-sm text-gray-600">
          <Link to="/" className="hover:text-pink-500">Home</Link>
          <span>/</span>
          <span className="text-gray-900 font-medium">Desserts</span>
        </div>
      </div>

      <section className="container mx-auto px-4 py-8">
        <h2 className="text-3xl font-bold mb-8">Our Dessert Selection</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {desserts.map((dessert) => (
            <Card key={dessert.id} className="hover:shadow-xl transition-shadow animate-fade-in">
              <CardHeader className="p-0">
                <img src={dessert.image} alt={dessert.name} className="w-full h-48 object-cover rounded-t-lg" />
              </CardHeader>
              <CardContent className="pt-4">
                <CardTitle className="text-lg mb-2">{dessert.name}</CardTitle>
                <p className="text-sm text-gray-600 mb-2">{dessert.qty}</p>
                <p className="text-2xl font-bold text-yellow-600">{dessert.price}₽</p>
              </CardContent>
              <CardFooter>
                <Button className="w-full bg-yellow-500 hover:bg-yellow-600">
                  Add to Cart
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </section>

      <section className="container mx-auto px-4 py-16">
        <Card className="bg-gradient-to-r from-yellow-100 to-pink-100">
          <CardContent className="py-12 text-center">
            <h2 className="text-3xl font-bold mb-4">Dessert Platters for Events 🎉</h2>
            <p className="text-lg text-gray-700 mb-6">Custom assortments available for parties and events</p>
            <Link to="/custom-order">
              <Button size="lg" className="bg-yellow-500 hover:bg-yellow-600">
                Create Platter
              </Button>
            </Link>
          </CardContent>
        </Card>
      </section>
    </PageLayout>
  );
};

export default DessertsPage;
