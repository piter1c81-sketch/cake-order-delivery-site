import { Link } from 'react-router-dom';
import PageLayout from '@/components/PageLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

const PromotionsPage = () => {
  const promotions = [
    { id: 1, title: 'Valentine\'s Day Special 💕', discount: '20%', code: 'LOVE2026', expires: 'Feb 14, 2026', description: 'Get 20% off all heart-shaped cakes and romantic designs', active: true },
    { id: 2, title: 'Birthday Month Bonus 🎂', discount: '15%', code: 'BDAY15', expires: 'Dec 31, 2026', description: 'Show your ID and get 15% off birthday cakes during your birth month', active: true },
    { id: 3, title: 'First Order Discount 🎁', discount: '500₽', code: 'FIRST500', expires: 'Dec 31, 2026', description: 'New customers get 500₽ off their first order over 3,000₽', active: true },
    { id: 4, title: 'Corporate Package Deal 💼', discount: '25%', code: 'CORP25', expires: 'Mar 31, 2026', description: 'Special pricing for corporate orders of 5+ cakes', active: true },
    { id: 5, title: 'Referral Bonus 🤝', discount: '10%', code: 'FRIEND10', expires: 'Ongoing', description: 'Refer a friend and you both get 10% off your next order', active: true },
    { id: 6, title: 'Weekend Special 🌟', discount: '12%', code: 'WEEKEND', expires: 'Every Weekend', description: 'Order Friday-Sunday and save 12% on pickup orders', active: true },
  ];

  return (
    <PageLayout>
      <section className="bg-gradient-to-r from-yellow-100 via-pink-100 to-purple-100 py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold mb-6 animate-fade-in">
            Special Offers & Promotions 🎉
          </h1>
          <p className="text-xl text-gray-700 max-w-2xl mx-auto">
            Save on your favorite cakes with our exclusive deals
          </p>
        </div>
      </section>

      <div className="container mx-auto px-4 py-4">
        <div className="flex gap-2 text-sm text-gray-600">
          <Link to="/" className="hover:text-pink-500">Home</Link>
          <span>/</span>
          <span className="text-gray-900 font-medium">Promotions</span>
        </div>
      </div>

      <section className="container mx-auto px-4 py-12">
        <Card className="mb-12 bg-gradient-to-r from-pink-500 to-purple-500 text-white">
          <CardContent className="py-12 text-center">
            <h2 className="text-4xl font-bold mb-4">🔥 Limited Time Offer!</h2>
            <p className="text-2xl mb-2">20% OFF Valentine's Day Cakes</p>
            <p className="text-lg mb-6">Use code: <span className="font-mono bg-white text-pink-500 px-4 py-2 rounded">LOVE2026</span></p>
            <Link to="/cakes">
              <Button size="lg" variant="secondary">
                Shop Now 🛒
              </Button>
            </Link>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {promotions.map((promo) => (
            <Card key={promo.id} className="hover:shadow-xl transition-shadow">
              <CardHeader>
                <div className="flex justify-between items-start mb-2">
                  <CardTitle className="text-xl">{promo.title}</CardTitle>
                  {promo.active && <Badge className="bg-green-500">Active</Badge>}
                </div>
                <div className="text-3xl font-bold text-pink-600">{promo.discount} OFF</div>
              </CardHeader>
              <CardContent>
                <p className="text-gray-700 mb-4">{promo.description}</p>
                <div className="bg-gray-100 p-3 rounded mb-3">
                  <p className="text-sm text-gray-600 mb-1">Promo Code:</p>
                  <p className="font-mono font-bold text-lg">{promo.code}</p>
                </div>
                <p className="text-sm text-gray-500 mb-4">Valid until: {promo.expires}</p>
                <Link to="/cakes">
                  <Button className="w-full bg-pink-500 hover:bg-pink-600">
                    Use This Offer
                  </Button>
                </Link>
              </CardContent>
            </Card>
          ))}
        </div>

        <Card className="mb-12">
          <CardHeader>
            <CardTitle>How to Use Promo Codes 📝</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <div className="text-center">
                <div className="text-4xl mb-3">🛒</div>
                <h3 className="font-bold mb-2">1. Shop</h3>
                <p className="text-sm text-gray-600">Add items to your cart</p>
              </div>
              <div className="text-center">
                <div className="text-4xl mb-3">🎟️</div>
                <h3 className="font-bold mb-2">2. Enter Code</h3>
                <p className="text-sm text-gray-600">Apply promo at checkout</p>
              </div>
              <div className="text-center">
                <div className="text-4xl mb-3">💰</div>
                <h3 className="font-bold mb-2">3. Save</h3>
                <p className="text-sm text-gray-600">See discount applied</p>
              </div>
              <div className="text-center">
                <div className="text-4xl mb-3">🎂</div>
                <h3 className="font-bold mb-2">4. Enjoy</h3>
                <p className="text-sm text-gray-600">Get your delicious cake</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-r from-yellow-100 to-pink-100">
          <CardContent className="py-12 text-center">
            <h2 className="text-3xl font-bold mb-4">Subscribe for Exclusive Deals 📧</h2>
            <p className="text-lg text-gray-700 mb-6">Get first access to new promotions and special offers</p>
            <div className="flex gap-4 justify-center max-w-md mx-auto">
              <input 
                type="email" 
                placeholder="Enter your email" 
                className="flex-1 px-4 py-2 rounded border"
              />
              <Button className="bg-pink-500 hover:bg-pink-600">
                Subscribe
              </Button>
            </div>
          </CardContent>
        </Card>
      </section>
    </PageLayout>
  );
};

export default PromotionsPage;
