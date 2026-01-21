import { Link } from 'react-router-dom';
import PageLayout from '@/components/PageLayout';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

const AboutPage = () => {
  return (
    <PageLayout>
      <section className="bg-gradient-to-r from-pink-100 via-purple-100 to-yellow-100 py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold mb-6 animate-fade-in">About Sweet Dreams 🎂</h1>
          <p className="text-xl text-gray-700 max-w-2xl mx-auto">
            Crafting delicious memories since 2015
          </p>
        </div>
      </section>

      <div className="container mx-auto px-4 py-4">
        <div className="flex gap-2 text-sm text-gray-600">
          <Link to="/" className="hover:text-pink-500">Home</Link>
          <span>/</span>
          <span className="text-gray-900 font-medium">About</span>
        </div>
      </div>

      <section className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
          <div>
            <h2 className="text-4xl font-bold mb-6">Our Story 📖</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              Sweet Dreams began in 2015 with a simple mission: to create cakes that not only taste amazing but also bring joy to every celebration. What started as a small home bakery has grown into one of the city's most beloved cake shops.
            </p>
            <p className="text-gray-700 leading-relaxed mb-4">
              Our founder, Maria Petrova, grew up watching her grandmother bake traditional Russian cakes. Inspired by those childhood memories and armed with professional training from Le Cordon Bleu, she decided to combine traditional techniques with modern flavors.
            </p>
            <p className="text-gray-700 leading-relaxed">
              Today, we're a team of 15 passionate bakers and decorators, creating over 500 cakes per month for birthdays, weddings, corporate events, and everything in between.
            </p>
          </div>
          <div>
            <img 
              src="https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=600" 
              alt="Our bakery"
              className="rounded-lg shadow-xl"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          <Card>
            <CardContent className="pt-8 text-center">
              <div className="text-5xl mb-4">🏆</div>
              <h3 className="text-3xl font-bold mb-2">50,000+</h3>
              <p className="text-gray-600">Happy Customers</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-8 text-center">
              <div className="text-5xl mb-4">⭐</div>
              <h3 className="text-3xl font-bold mb-2">4.9/5</h3>
              <p className="text-gray-600">Average Rating</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-8 text-center">
              <div className="text-5xl mb-4">🎂</div>
              <h3 className="text-3xl font-bold mb-2">500+</h3>
              <p className="text-gray-600">Cakes Per Month</p>
            </CardContent>
          </Card>
        </div>

        <div className="mb-16">
          <h2 className="text-3xl font-bold mb-8 text-center">Our Values 💝</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: '🌟', title: 'Quality First', desc: 'Only premium ingredients' },
              { icon: '🎨', title: 'Creative Design', desc: 'Unique, custom creations' },
              { icon: '❤️', title: 'Made with Love', desc: 'Every cake tells a story' },
              { icon: '🚀', title: 'Innovation', desc: 'Always exploring new flavors' },
            ].map((value, idx) => (
              <Card key={idx}>
                <CardContent className="pt-6 text-center">
                  <div className="text-4xl mb-3">{value.icon}</div>
                  <h3 className="font-bold mb-2">{value.title}</h3>
                  <p className="text-sm text-gray-600">{value.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-pink-100 to-purple-100 rounded-lg p-12 text-center">
          <h2 className="text-3xl font-bold mb-4">Visit Our Bakery! 🏪</h2>
          <p className="text-lg text-gray-700 mb-6">
            Come see where the magic happens. Free tasting available daily!
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <Link to="/contacts">
              <Button size="lg" className="bg-pink-500 hover:bg-pink-600">
                Get Directions 📍
              </Button>
            </Link>
            <Link to="/gallery">
              <Button size="lg" variant="outline">
                View Gallery 📸
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </PageLayout>
  );
};

export default AboutPage;
