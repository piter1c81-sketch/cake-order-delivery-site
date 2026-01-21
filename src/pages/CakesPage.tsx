import { useState } from 'react';
import { Link } from 'react-router-dom';
import PageLayout from '@/components/PageLayout';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';

const CakesPage = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [category, setCategory] = useState('all');
  const [priceRange, setPriceRange] = useState('all');

  const cakes = [
    { id: 1, name: 'Chocolate Dream 🍫', category: 'chocolate', price: 4500, image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=500', popular: true },
    { id: 2, name: 'Strawberry Bliss 🍓', category: 'fruit', price: 4200, image: 'https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=500', new: true },
    { id: 3, name: 'Vanilla Classic 🤍', category: 'classic', price: 3800, image: 'https://images.unsplash.com/photo-1588195538326-c5b1e5b027ab?w=500' },
    { id: 4, name: 'Red Velvet Luxury ❤️', category: 'special', price: 5200, image: 'https://images.unsplash.com/photo-1586985289688-ca3cf47d3e6e?w=500', popular: true },
    { id: 5, name: 'Lemon Zest 🍋', category: 'fruit', price: 4000, image: 'https://images.unsplash.com/photo-1519915212116-715e13af7bb1?w=500' },
    { id: 6, name: 'Caramel Delight 🍮', category: 'special', price: 4800, image: 'https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?w=500', new: true },
    { id: 7, name: 'Black Forest 🌲', category: 'chocolate', price: 4600, image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=500' },
    { id: 8, name: 'Tiramisu Cake ☕', category: 'special', price: 5000, image: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=500', popular: true },
  ];

  const filteredCakes = cakes.filter(cake => {
    const matchesSearch = cake.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = category === 'all' || cake.category === category;
    const matchesPrice = priceRange === 'all' || 
      (priceRange === 'low' && cake.price < 4000) ||
      (priceRange === 'medium' && cake.price >= 4000 && cake.price < 5000) ||
      (priceRange === 'high' && cake.price >= 5000);
    return matchesSearch && matchesCategory && matchesPrice;
  });

  return (
    <PageLayout>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-pink-100 via-purple-100 to-blue-100 py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold mb-6 animate-fade-in">
            Our Cake Collection 🎂
          </h1>
          <p className="text-xl text-gray-700 mb-8 max-w-2xl mx-auto animate-fade-in">
            Discover our handcrafted cakes made with premium ingredients and lots of love
          </p>
          <div className="flex gap-4 justify-center flex-wrap animate-scale-in">
            <Link to="/custom-order">
              <Button size="lg" className="bg-pink-500 hover:bg-pink-600">
                Order Custom Cake 🎨
              </Button>
            </Link>
            <Link to="/constructor">
              <Button size="lg" variant="outline">
                Build Your Own 🏗️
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
          <span className="text-gray-900 font-medium">Cakes</span>
        </div>
      </div>

      {/* Filters Section */}
      <section className="container mx-auto px-4 py-8">
        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle>Filter & Search 🔍</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div>
                <Label htmlFor="search">Search</Label>
                <Input
                  id="search"
                  placeholder="Search cakes..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
              <div>
                <Label htmlFor="category">Category</Label>
                <Select value={category} onValueChange={setCategory}>
                  <SelectTrigger id="category">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Categories</SelectItem>
                    <SelectItem value="chocolate">Chocolate</SelectItem>
                    <SelectItem value="fruit">Fruit</SelectItem>
                    <SelectItem value="classic">Classic</SelectItem>
                    <SelectItem value="special">Special</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="price">Price Range</Label>
                <Select value={priceRange} onValueChange={setPriceRange}>
                  <SelectTrigger id="price">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Prices</SelectItem>
                    <SelectItem value="low">Under 4000₽</SelectItem>
                    <SelectItem value="medium">4000₽ - 5000₽</SelectItem>
                    <SelectItem value="high">Over 5000₽</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="flex items-end">
                <Button 
                  variant="outline" 
                  className="w-full"
                  onClick={() => {
                    setSearchQuery('');
                    setCategory('all');
                    setPriceRange('all');
                  }}
                >
                  Clear Filters
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Cakes Grid */}
      <section className="container mx-auto px-4 py-8">
        <div className="mb-6">
          <h2 className="text-2xl font-bold">
            Found {filteredCakes.length} cakes
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredCakes.map((cake) => (
            <Card key={cake.id} className="hover:shadow-xl transition-shadow animate-fade-in">
              <CardHeader className="p-0">
                <img 
                  src={cake.image} 
                  alt={cake.name}
                  className="w-full h-48 object-cover rounded-t-lg"
                />
                {(cake.popular || cake.new) && (
                  <div className="absolute top-2 right-2 flex gap-2">
                    {cake.popular && <Badge className="bg-yellow-500">Popular</Badge>}
                    {cake.new && <Badge className="bg-green-500">New</Badge>}
                  </div>
                )}
              </CardHeader>
              <CardContent className="pt-4">
                <CardTitle className="text-lg mb-2">{cake.name}</CardTitle>
                <p className="text-2xl font-bold text-pink-600">{cake.price}₽</p>
                <p className="text-sm text-gray-600 mt-1">Per kilogram</p>
              </CardContent>
              <CardFooter className="flex gap-2">
                <Link to={`/cake/${cake.id}`} className="flex-1">
                  <Button variant="outline" className="w-full">
                    Details
                  </Button>
                </Link>
                <Button className="flex-1 bg-pink-500 hover:bg-pink-600">
                  Add to Cart
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </section>

      {/* Categories Quick Links */}
      <section className="container mx-auto px-4 py-16">
        <h2 className="text-3xl font-bold text-center mb-12">
          Browse by Occasion 🎉
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Link to="/cakes/wedding">
            <Card className="hover:shadow-xl transition-shadow cursor-pointer">
              <CardContent className="pt-6 text-center">
                <div className="text-6xl mb-4">💒</div>
                <h3 className="text-xl font-bold mb-2">Wedding Cakes</h3>
                <p className="text-gray-600">Elegant designs for your special day</p>
              </CardContent>
            </Card>
          </Link>
          <Link to="/cakes/birthday">
            <Card className="hover:shadow-xl transition-shadow cursor-pointer">
              <CardContent className="pt-6 text-center">
                <div className="text-6xl mb-4">🎂</div>
                <h3 className="text-xl font-bold mb-2">Birthday Cakes</h3>
                <p className="text-gray-600">Make every birthday memorable</p>
              </CardContent>
            </Card>
          </Link>
          <Link to="/cakes/corporate">
            <Card className="hover:shadow-xl transition-shadow cursor-pointer">
              <CardContent className="pt-6 text-center">
                <div className="text-6xl mb-4">💼</div>
                <h3 className="text-xl font-bold mb-2">Corporate Cakes</h3>
                <p className="text-gray-600">Professional cakes for business events</p>
              </CardContent>
            </Card>
          </Link>
        </div>
      </section>
    </PageLayout>
  );
};

export default CakesPage;
