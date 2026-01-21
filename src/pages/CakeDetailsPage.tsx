import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import PageLayout from '@/components/PageLayout';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';

const CakeDetailsPage = () => {
  const { id } = useParams();
  const { toast } = useToast();
  const [selectedWeight, setSelectedWeight] = useState('1kg');
  const [quantity, setQuantity] = useState(1);

  // Mock cake data - in real app would fetch from API
  const cake = {
    id,
    name: 'Chocolate Dream Cake 🍫',
    category: 'Chocolate',
    basePrice: 4500,
    image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=800',
    images: [
      'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=800',
      'https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=800',
      'https://images.unsplash.com/photo-1588195538326-c5b1e5b027ab?w=800',
    ],
    description: 'A rich, decadent chocolate cake with layers of moist chocolate sponge and silky chocolate ganache. Finished with chocolate shavings and fresh berries.',
    ingredients: ['Premium cocoa', 'Belgian chocolate', 'Fresh eggs', 'Butter', 'Sugar', 'Vanilla'],
    allergens: ['Gluten', 'Eggs', 'Dairy'],
    features: ['Handmade', 'Fresh daily', 'No preservatives', 'Customizable'],
    ratings: { average: 4.8, count: 127 },
    popular: true,
  };

  const handleAddToCart = () => {
    toast({
      title: "Added to Cart! 🛒",
      description: `${quantity} x ${cake.name} (${selectedWeight})`,
    });
  };

  const calculatePrice = () => {
    const weights: Record<string, number> = { '1kg': 1, '2kg': 2, '3kg': 3, '4kg': 4 };
    return cake.basePrice * (weights[selectedWeight] || 1) * quantity;
  };

  return (
    <PageLayout>
      <div className="container mx-auto px-4 py-8">
        {/* Breadcrumbs */}
        <div className="flex gap-2 text-sm text-gray-600 mb-8">
          <Link to="/" className="hover:text-pink-500">Home</Link>
          <span>/</span>
          <Link to="/cakes" className="hover:text-pink-500">Cakes</Link>
          <span>/</span>
          <span className="text-gray-900 font-medium">{cake.name}</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-12">
          {/* Image Gallery */}
          <div>
            <div className="mb-4">
              <img 
                src={cake.image} 
                alt={cake.name}
                className="w-full h-96 object-cover rounded-lg shadow-lg"
              />
              {cake.popular && (
                <Badge className="absolute top-4 right-4 bg-yellow-500">Popular</Badge>
              )}
            </div>
            <div className="grid grid-cols-3 gap-4">
              {cake.images.map((img, idx) => (
                <img 
                  key={idx}
                  src={img} 
                  alt={`${cake.name} ${idx + 1}`}
                  className="w-full h-24 object-cover rounded-lg cursor-pointer hover:opacity-75 transition"
                />
              ))}
            </div>
          </div>

          {/* Product Info */}
          <div>
            <h1 className="text-4xl font-bold mb-4">{cake.name}</h1>
            <div className="flex items-center gap-4 mb-6">
              <div className="flex items-center gap-1">
                <span className="text-yellow-500">⭐</span>
                <span className="font-bold">{cake.ratings.average}</span>
                <span className="text-gray-500">({cake.ratings.count} reviews)</span>
              </div>
              <Badge>{cake.category}</Badge>
            </div>

            <p className="text-gray-700 text-lg mb-6">{cake.description}</p>

            <Card className="mb-6">
              <CardContent className="pt-6">
                <div className="space-y-4">
                  <div>
                    <label className="block font-bold mb-2">Weight</label>
                    <Select value={selectedWeight} onValueChange={setSelectedWeight}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="1kg">1 kg (6-8 people)</SelectItem>
                        <SelectItem value="2kg">2 kg (12-15 people)</SelectItem>
                        <SelectItem value="3kg">3 kg (18-20 people)</SelectItem>
                        <SelectItem value="4kg">4 kg (24-30 people)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <label className="block font-bold mb-2">Quantity</label>
                    <Select value={quantity.toString()} onValueChange={(v) => setQuantity(parseInt(v))}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {[1, 2, 3, 4, 5].map(n => (
                          <SelectItem key={n} value={n.toString()}>{n}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="border-t pt-4">
                    <div className="flex justify-between items-center mb-4">
                      <span className="text-2xl font-bold">Total Price:</span>
                      <span className="text-3xl font-bold text-pink-600">
                        {calculatePrice().toLocaleString()}₽
                      </span>
                    </div>
                    <Button 
                      className="w-full mb-3 bg-pink-500 hover:bg-pink-600" 
                      size="lg"
                      onClick={handleAddToCart}
                    >
                      Add to Cart 🛒
                    </Button>
                    <Link to="/custom-order">
                      <Button variant="outline" className="w-full" size="lg">
                        Customize This Cake 🎨
                      </Button>
                    </Link>
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="grid grid-cols-2 gap-4">
              <Card>
                <CardContent className="pt-4 text-center">
                  <div className="text-3xl mb-2">🚚</div>
                  <p className="font-bold">Free Delivery</p>
                  <p className="text-sm text-gray-600">Orders over 3,000₽</p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="pt-4 text-center">
                  <div className="text-3xl mb-2">🎂</div>
                  <p className="font-bold">Fresh Daily</p>
                  <p className="text-sm text-gray-600">Baked to order</p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>

        {/* Detailed Info Tabs */}
        <Tabs defaultValue="description" className="mb-12">
          <TabsList className="grid w-full max-w-2xl mx-auto grid-cols-3">
            <TabsTrigger value="description">Description</TabsTrigger>
            <TabsTrigger value="ingredients">Ingredients</TabsTrigger>
            <TabsTrigger value="reviews">Reviews</TabsTrigger>
          </TabsList>

          <TabsContent value="description" className="mt-8">
            <Card>
              <CardHeader>
                <CardTitle>About This Cake</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-700 leading-relaxed mb-4">{cake.description}</p>
                <h3 className="font-bold mb-3">Features:</h3>
                <ul className="grid grid-cols-2 gap-2">
                  {cake.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center gap-2">
                      <span className="text-green-500">✓</span>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="ingredients" className="mt-8">
            <Card>
              <CardHeader>
                <CardTitle>Ingredients & Allergens</CardTitle>
              </CardHeader>
              <CardContent>
                <h3 className="font-bold mb-3">Main Ingredients:</h3>
                <div className="flex flex-wrap gap-2 mb-6">
                  {cake.ingredients.map((ing, idx) => (
                    <Badge key={idx} variant="secondary">{ing}</Badge>
                  ))}
                </div>
                <h3 className="font-bold mb-3 text-red-600">Allergens:</h3>
                <div className="flex flex-wrap gap-2">
                  {cake.allergens.map((allergen, idx) => (
                    <Badge key={idx} variant="destructive">{allergen}</Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="reviews" className="mt-8">
            <Card>
              <CardHeader>
                <CardTitle>Customer Reviews</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {[
                    { name: 'Anna K.', rating: 5, date: '2 weeks ago', text: 'Absolutely delicious! The chocolate was rich and not too sweet. Perfect for our celebration!' },
                    { name: 'Dmitry M.', rating: 5, date: '1 month ago', text: 'Best chocolate cake I\'ve ever had. Moist, flavorful, and beautifully decorated.' },
                    { name: 'Elena S.', rating: 4, date: '1 month ago', text: 'Great cake! Only minor issue was delivery timing, but the taste made up for it.' },
                  ].map((review, idx) => (
                    <div key={idx} className="border-b pb-4 last:border-0">
                      <div className="flex justify-between items-start mb-2">
                        <div>
                          <p className="font-bold">{review.name}</p>
                          <div className="flex gap-1">
                            {[...Array(review.rating)].map((_, i) => (
                              <span key={i} className="text-yellow-500">⭐</span>
                            ))}
                          </div>
                        </div>
                        <span className="text-sm text-gray-500">{review.date}</span>
                      </div>
                      <p className="text-gray-700">{review.text}</p>
                    </div>
                  ))}
                </div>
                <Link to="/reviews">
                  <Button variant="outline" className="w-full mt-6">
                    Read All Reviews
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Related Products */}
        <section>
          <h2 className="text-3xl font-bold mb-8">You May Also Like</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[1, 2, 3, 4].map((n) => (
              <Card key={n} className="hover:shadow-xl transition">
                <CardHeader className="p-0">
                  <img 
                    src={`https://images.unsplash.com/photo-${1578985545062 + n}?w=400`}
                    alt={`Related cake ${n}`}
                    className="w-full h-40 object-cover rounded-t-lg"
                  />
                </CardHeader>
                <CardContent className="pt-4">
                  <CardTitle className="text-sm mb-2">Related Cake {n}</CardTitle>
                  <p className="text-xl font-bold text-pink-600">4,200₽</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>
      </div>
    </PageLayout>
  );
};

export default CakeDetailsPage;
