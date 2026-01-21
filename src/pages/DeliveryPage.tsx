import { Link } from 'react-router-dom';
import PageLayout from '@/components/PageLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

const DeliveryPage = () => {
  return (
    <PageLayout>
      <section className="bg-gradient-to-r from-blue-100 via-purple-100 to-pink-100 py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold mb-6 animate-fade-in">Delivery & Pickup 🚚</h1>
          <p className="text-xl text-gray-700 max-w-2xl mx-auto">
            Fast, reliable delivery or convenient pickup options
          </p>
        </div>
      </section>

      <div className="container mx-auto px-4 py-4">
        <div className="flex gap-2 text-sm text-gray-600">
          <Link to="/" className="hover:text-pink-500">Home</Link>
          <span>/</span>
          <span className="text-gray-900 font-medium">Delivery</span>
        </div>
      </div>

      <section className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <span className="text-3xl">🚚</span>
                Delivery Options
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <h3 className="font-bold text-lg mb-2">🟢 Free Delivery</h3>
                <p className="text-gray-600 mb-1">Orders over 3,000₽ within city center</p>
                <p className="text-sm text-gray-500">Delivery time: 2-4 hours</p>
              </div>
              <div>
                <h3 className="font-bold text-lg mb-2">🔵 Standard Delivery</h3>
                <p className="text-gray-600 mb-1">300₽ flat rate anywhere in the city</p>
                <p className="text-sm text-gray-500">Delivery time: 3-5 hours</p>
              </div>
              <div>
                <h3 className="font-bold text-lg mb-2">⚡ Express Delivery</h3>
                <p className="text-gray-600 mb-1">600₽ for delivery within 1-2 hours</p>
                <p className="text-sm text-gray-500">Available 9:00 - 21:00</p>
              </div>
              <div>
                <h3 className="font-bold text-lg mb-2">📅 Scheduled Delivery</h3>
                <p className="text-gray-600 mb-1">Choose your delivery time in advance</p>
                <p className="text-sm text-gray-500">Standard delivery rate applies</p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <span className="text-3xl">🏪</span>
                Pickup Options
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <h3 className="font-bold text-lg mb-2">Store Pickup</h3>
                <p className="text-gray-600 mb-2">Main Bakery Location:</p>
                <p className="text-sm">Tverskaya St., 15, Moscow</p>
                <p className="text-sm text-gray-500 mb-2">Mon-Sun: 9:00 - 21:00</p>
                <Link to="/contacts">
                  <Button variant="outline" size="sm">Get Directions</Button>
                </Link>
              </div>
              <div>
                <h3 className="font-bold text-lg mb-2">Pickup Points</h3>
                <p className="text-gray-600 mb-2">We have 5 pickup locations across the city</p>
                <Link to="/contacts">
                  <Button variant="outline" size="sm">View All Locations</Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        </div>

        <Card className="mb-12">
          <CardHeader>
            <CardTitle>Delivery Zones 🗺️</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <h3 className="font-bold mb-2">Zone 1 (City Center)</h3>
                <p className="text-sm text-gray-600 mb-2">Free delivery over 3,000₽</p>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• Tverskoy District</li>
                  <li>• Arbat District</li>
                  <li>• Presnensky District</li>
                </ul>
              </div>
              <div>
                <h3 className="font-bold mb-2">Zone 2 (Inner Ring)</h3>
                <p className="text-sm text-gray-600 mb-2">300₽ delivery fee</p>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• Khamovniki</li>
                  <li>• Yakimanka</li>
                  <li>• Meshchansky</li>
                </ul>
              </div>
              <div>
                <h3 className="font-bold mb-2">Zone 3 (Outer Areas)</h3>
                <p className="text-sm text-gray-600 mb-2">500₽ delivery fee</p>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• Moscow Oblast</li>
                  <li>• Suburban areas</li>
                  <li>• Contact for quote</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="mb-12">
          <CardHeader>
            <CardTitle>Delivery Guidelines 📋</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex gap-3">
                <span className="text-2xl">📦</span>
                <div>
                  <h3 className="font-bold mb-1">Packaging</h3>
                  <p className="text-gray-600">All cakes are delivered in protective boxes with cooling elements</p>
                </div>
              </div>
              <div className="flex gap-3">
                <span className="text-2xl">❄️</span>
                <div>
                  <h3 className="font-bold mb-1">Temperature Control</h3>
                  <p className="text-gray-600">Refrigerated delivery for all cream-based cakes</p>
                </div>
              </div>
              <div className="flex gap-3">
                <span className="text-2xl">👤</span>
                <div>
                  <h3 className="font-bold mb-1">Contact Information</h3>
                  <p className="text-gray-600">Please provide accurate phone number for delivery coordination</p>
                </div>
              </div>
              <div className="flex gap-3">
                <span className="text-2xl">💳</span>
                <div>
                  <h3 className="font-bold mb-1">Payment Options</h3>
                  <p className="text-gray-600">Cash, card on delivery, or prepayment online</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-r from-blue-100 to-purple-100">
          <CardContent className="py-12 text-center">
            <h2 className="text-3xl font-bold mb-4">Ready to Order? 🎂</h2>
            <p className="text-lg text-gray-700 mb-6">Choose your delivery option at checkout</p>
            <div className="flex gap-4 justify-center flex-wrap">
              <Link to="/cakes">
                <Button size="lg" className="bg-pink-500 hover:bg-pink-600">
                  Start Shopping
                </Button>
              </Link>
              <Link to="/contacts">
                <Button size="lg" variant="outline">
                  Contact Us
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </section>
    </PageLayout>
  );
};

export default DeliveryPage;
