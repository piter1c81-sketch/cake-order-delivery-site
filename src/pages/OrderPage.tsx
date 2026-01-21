import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import PageLayout from '@/components/PageLayout';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Checkbox } from '@/components/ui/checkbox';
import { useToast } from '@/hooks/use-toast';

const OrderPage = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    deliveryType: 'delivery',
    address: '',
    apartment: '',
    date: '',
    time: '',
    paymentMethod: 'card',
    comments: '',
    saveInfo: false,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Order Placed Successfully! 🎉",
      description: "Thank you! We'll contact you shortly to confirm.",
      duration: 5000,
    });
    setTimeout(() => navigate('/'), 2000);
  };

  const cartTotal = 12900;

  return (
    <PageLayout>
      <section className="bg-gradient-to-r from-green-100 via-blue-100 to-purple-100 py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold mb-6 animate-fade-in">Checkout 💳</h1>
          <p className="text-xl text-gray-700 max-w-2xl mx-auto">
            Complete your order in a few simple steps
          </p>
        </div>
      </section>

      <div className="container mx-auto px-4 py-4">
        <div className="flex gap-2 text-sm text-gray-600">
          <Link to="/" className="hover:text-pink-500">Home</Link>
          <span>/</span>
          <Link to="/cart" className="hover:text-pink-500">Cart</Link>
          <span>/</span>
          <span className="text-gray-900 font-medium">Checkout</span>
        </div>
      </div>

      <section className="container mx-auto px-4 py-12">
        <form onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>1. Contact Information 📞</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label htmlFor="name">Full Name *</Label>
                    <Input 
                      id="name" 
                      required 
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                    />
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="phone">Phone *</Label>
                      <Input 
                        id="phone" 
                        type="tel" 
                        required
                        value={formData.phone}
                        onChange={(e) => setFormData({...formData, phone: e.target.value})}
                      />
                    </div>
                    <div>
                      <Label htmlFor="email">Email</Label>
                      <Input 
                        id="email" 
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({...formData, email: e.target.value})}
                      />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>2. Delivery Method 🚚</CardTitle>
                </CardHeader>
                <CardContent>
                  <RadioGroup 
                    value={formData.deliveryType}
                    onValueChange={(v) => setFormData({...formData, deliveryType: v})}
                  >
                    <div className="flex items-center space-x-2 p-4 border rounded hover:bg-gray-50">
                      <RadioGroupItem value="delivery" id="delivery" />
                      <Label htmlFor="delivery" className="flex-1 cursor-pointer">
                        <div className="font-bold">Delivery 🚚</div>
                        <div className="text-sm text-gray-600">We'll deliver to your address</div>
                      </Label>
                      <span className="font-bold">Free (over 3,000₽)</span>
                    </div>
                    <div className="flex items-center space-x-2 p-4 border rounded hover:bg-gray-50">
                      <RadioGroupItem value="pickup" id="pickup" />
                      <Label htmlFor="pickup" className="flex-1 cursor-pointer">
                        <div className="font-bold">Pickup 🏪</div>
                        <div className="text-sm text-gray-600">Pick up from our bakery</div>
                      </Label>
                      <span className="font-bold text-green-600">Free</span>
                    </div>
                  </RadioGroup>

                  {formData.deliveryType === 'delivery' && (
                    <div className="mt-4 space-y-4">
                      <div>
                        <Label htmlFor="address">Delivery Address *</Label>
                        <Input 
                          id="address" 
                          required
                          placeholder="Street, building"
                          value={formData.address}
                          onChange={(e) => setFormData({...formData, address: e.target.value})}
                        />
                      </div>
                      <div>
                        <Label htmlFor="apartment">Apartment/Office</Label>
                        <Input 
                          id="apartment"
                          placeholder="Apt, floor, entrance code"
                          value={formData.apartment}
                          onChange={(e) => setFormData({...formData, apartment: e.target.value})}
                        />
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>3. Delivery Date & Time 📅</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="date">Date *</Label>
                      <Input 
                        id="date" 
                        type="date" 
                        required
                        value={formData.date}
                        onChange={(e) => setFormData({...formData, date: e.target.value})}
                      />
                    </div>
                    <div>
                      <Label htmlFor="time">Preferred Time</Label>
                      <Input 
                        id="time" 
                        type="time"
                        value={formData.time}
                        onChange={(e) => setFormData({...formData, time: e.target.value})}
                      />
                    </div>
                  </div>
                  <p className="text-sm text-gray-600">
                    💡 Orders placed before 12:00 can be delivered same day
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>4. Payment Method 💳</CardTitle>
                </CardHeader>
                <CardContent>
                  <RadioGroup 
                    value={formData.paymentMethod}
                    onValueChange={(v) => setFormData({...formData, paymentMethod: v})}
                  >
                    <div className="flex items-center space-x-2 p-4 border rounded hover:bg-gray-50">
                      <RadioGroupItem value="card" id="card" />
                      <Label htmlFor="card" className="flex-1 cursor-pointer">
                        <div className="font-bold">💳 Card Payment</div>
                        <div className="text-sm text-gray-600">Visa, Mastercard, МИР</div>
                      </Label>
                    </div>
                    <div className="flex items-center space-x-2 p-4 border rounded hover:bg-gray-50">
                      <RadioGroupItem value="cash" id="cash" />
                      <Label htmlFor="cash" className="flex-1 cursor-pointer">
                        <div className="font-bold">💵 Cash on Delivery</div>
                        <div className="text-sm text-gray-600">Pay when you receive</div>
                      </Label>
                    </div>
                    <div className="flex items-center space-x-2 p-4 border rounded hover:bg-gray-50">
                      <RadioGroupItem value="online" id="online" />
                      <Label htmlFor="online" className="flex-1 cursor-pointer">
                        <div className="font-bold">📱 Online Payment</div>
                        <div className="text-sm text-gray-600">Apple Pay, Google Pay, SBP</div>
                      </Label>
                    </div>
                  </RadioGroup>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Additional Comments 📝</CardTitle>
                </CardHeader>
                <CardContent>
                  <Textarea 
                    placeholder="Special requests, delivery instructions, etc."
                    rows={4}
                    value={formData.comments}
                    onChange={(e) => setFormData({...formData, comments: e.target.value})}
                  />
                  <div className="flex items-center space-x-2 mt-4">
                    <Checkbox 
                      id="save"
                      checked={formData.saveInfo}
                      onCheckedChange={(checked) => setFormData({...formData, saveInfo: checked as boolean})}
                    />
                    <Label htmlFor="save">Save my information for faster checkout next time</Label>
                  </div>
                </CardContent>
              </Card>
            </div>

            <div>
              <Card className="sticky top-4">
                <CardHeader>
                  <CardTitle>Order Summary 📦</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span>Chocolate Dream Cake (x1)</span>
                      <span>4,500₽</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Strawberry Bliss (x2)</span>
                      <span>8,400₽</span>
                    </div>
                  </div>
                  <div className="border-t pt-4 space-y-2">
                    <div className="flex justify-between">
                      <span>Subtotal:</span>
                      <span className="font-bold">12,900₽</span>
                    </div>
                    <div className="flex justify-between text-green-600">
                      <span>Delivery:</span>
                      <span className="font-bold">FREE 🎉</span>
                    </div>
                    <div className="border-t pt-2 flex justify-between text-xl">
                      <span className="font-bold">Total:</span>
                      <span className="font-bold text-pink-600">{cartTotal.toLocaleString()}₽</span>
                    </div>
                  </div>
                  <Button type="submit" className="w-full bg-green-600 hover:bg-green-700" size="lg">
                    Place Order 🎉
                  </Button>
                  <p className="text-xs text-gray-600 text-center">
                    By placing an order, you agree to our terms and conditions
                  </p>
                </CardContent>
              </Card>

              <Card className="mt-4">
                <CardContent className="pt-6 space-y-3 text-sm">
                  <div className="flex items-center gap-2">
                    <span>✓</span>
                    <span>Secure payment</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span>✓</span>
                    <span>Free delivery over 3,000₽</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span>✓</span>
                    <span>Fresh, made to order</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span>✓</span>
                    <span>100% satisfaction guarantee</span>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </form>
      </section>
    </PageLayout>
  );
};

export default OrderPage;
