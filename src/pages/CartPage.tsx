import { useState } from 'react';
import { Link } from 'react-router-dom';
import PageLayout from '@/components/PageLayout';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';

const CartPage = () => {
  const { toast } = useToast();
  const [promoCode, setPromoCode] = useState('');
  const [cartItems, setCartItems] = useState([
    { id: 1, name: 'Chocolate Dream Cake 🍫', price: 4500, quantity: 1, weight: '1kg', image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=200' },
    { id: 2, name: 'Strawberry Bliss 🍓', price: 4200, quantity: 2, weight: '1kg', image: 'https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=200' },
  ]);

  const updateQuantity = (id: number, newQuantity: number) => {
    if (newQuantity < 1) return;
    setCartItems(cartItems.map(item => 
      item.id === id ? { ...item, quantity: newQuantity } : item
    ));
  };

  const removeItem = (id: number) => {
    setCartItems(cartItems.filter(item => item.id !== id));
    toast({ title: "Item Removed", description: "Item has been removed from your cart" });
  };

  const applyPromo = () => {
    toast({ title: "Promo Applied! 🎉", description: "Discount has been applied to your order" });
  };

  const subtotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const delivery = subtotal > 3000 ? 0 : 300;
  const discount = 0;
  const total = subtotal + delivery - discount;

  return (
    <PageLayout>
      <section className="bg-gradient-to-r from-pink-100 via-purple-100 to-blue-100 py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold mb-6 animate-fade-in">Shopping Cart 🛒</h1>
          <p className="text-xl text-gray-700 max-w-2xl mx-auto">
            Review your order and proceed to checkout
          </p>
        </div>
      </section>

      <div className="container mx-auto px-4 py-4">
        <div className="flex gap-2 text-sm text-gray-600">
          <Link to="/" className="hover:text-pink-500">Home</Link>
          <span>/</span>
          <span className="text-gray-900 font-medium">Cart</span>
        </div>
      </div>

      <section className="container mx-auto px-4 py-12">
        {cartItems.length === 0 ? (
          <Card className="text-center py-16">
            <div className="text-6xl mb-6">🛒</div>
            <h2 className="text-2xl font-bold mb-4">Your Cart is Empty</h2>
            <p className="text-gray-600 mb-6">Add some delicious cakes to get started!</p>
            <Link to="/cakes">
              <Button size="lg" className="bg-pink-500 hover:bg-pink-600">
                Browse Cakes 🎂
              </Button>
            </Link>
          </Card>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-4">
              {cartItems.map((item) => (
                <Card key={item.id}>
                  <CardContent className="pt-6">
                    <div className="flex gap-4">
                      <img 
                        src={item.image} 
                        alt={item.name}
                        className="w-24 h-24 object-cover rounded-lg"
                      />
                      <div className="flex-1">
                        <h3 className="font-bold text-lg mb-2">{item.name}</h3>
                        <p className="text-gray-600 mb-2">Weight: {item.weight}</p>
                        <p className="text-xl font-bold text-pink-600">{item.price}₽</p>
                      </div>
                      <div className="flex flex-col items-end justify-between">
                        <Button 
                          variant="ghost" 
                          size="sm"
                          onClick={() => removeItem(item.id)}
                        >
                          ❌
                        </Button>
                        <div className="flex items-center gap-2">
                          <Button 
                            variant="outline" 
                            size="sm"
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          >
                            -
                          </Button>
                          <span className="w-8 text-center font-bold">{item.quantity}</span>
                          <Button 
                            variant="outline" 
                            size="sm"
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          >
                            +
                          </Button>
                        </div>
                        <p className="text-lg font-bold">
                          {(item.price * item.quantity).toLocaleString()}₽
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}

              <Card>
                <CardHeader>
                  <CardTitle>Promo Code 🎟️</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex gap-2">
                    <Input 
                      placeholder="Enter promo code"
                      value={promoCode}
                      onChange={(e) => setPromoCode(e.target.value)}
                    />
                    <Button onClick={applyPromo} className="bg-pink-500 hover:bg-pink-600">
                      Apply
                    </Button>
                  </div>
                  <Link to="/promotions" className="text-sm text-pink-600 hover:underline mt-2 inline-block">
                    View available promotions →
                  </Link>
                </CardContent>
              </Card>
            </div>

            <div>
              <Card className="sticky top-4">
                <CardHeader>
                  <CardTitle>Order Summary</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex justify-between">
                    <span>Subtotal:</span>
                    <span className="font-bold">{subtotal.toLocaleString()}₽</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Delivery:</span>
                    <span className="font-bold">
                      {delivery === 0 ? 'FREE 🎉' : `${delivery}₽`}
                    </span>
                  </div>
                  {discount > 0 && (
                    <div className="flex justify-between text-green-600">
                      <span>Discount:</span>
                      <span className="font-bold">-{discount}₽</span>
                    </div>
                  )}
                  {subtotal < 3000 && (
                    <p className="text-sm text-gray-600 bg-yellow-50 p-3 rounded">
                      💡 Add {(3000 - subtotal).toLocaleString()}₽ more for free delivery!
                    </p>
                  )}
                  <div className="border-t pt-4 flex justify-between text-xl">
                    <span className="font-bold">Total:</span>
                    <span className="font-bold text-pink-600">{total.toLocaleString()}₽</span>
                  </div>
                  <Link to="/order">
                    <Button className="w-full bg-pink-500 hover:bg-pink-600" size="lg">
                      Proceed to Checkout 💳
                    </Button>
                  </Link>
                  <Link to="/cakes">
                    <Button variant="outline" className="w-full">
                      Continue Shopping 🛍️
                    </Button>
                  </Link>
                </CardContent>
              </Card>

              <Card className="mt-4">
                <CardContent className="pt-6">
                  <h3 className="font-bold mb-3">We Accept:</h3>
                  <div className="flex gap-2 flex-wrap">
                    <div className="text-2xl">💳</div>
                    <div className="text-2xl">💵</div>
                    <div className="text-2xl">📱</div>
                    <div className="text-2xl">🏦</div>
                  </div>
                  <Link to="/payment" className="text-sm text-pink-600 hover:underline mt-3 inline-block">
                    View all payment methods →
                  </Link>
                </CardContent>
              </Card>
            </div>
          </div>
        )}
      </section>
    </PageLayout>
  );
};

export default CartPage;
