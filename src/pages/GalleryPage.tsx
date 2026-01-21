import { useState } from 'react';
import { Link } from 'react-router-dom';
import PageLayout from '@/components/PageLayout';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

const GalleryPage = () => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const images = {
    wedding: [
      'https://images.unsplash.com/photo-1535254973040-607b474cb50d?w=600',
      'https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=600',
      'https://images.unsplash.com/photo-1515001836-5693c68d6253?w=600',
      'https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?w=600',
      'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=600',
      'https://images.unsplash.com/photo-1588195538326-c5b1e5b027ab?w=600',
    ],
    birthday: [
      'https://images.unsplash.com/photo-1558636508-e0db3814bd1d?w=600',
      'https://images.unsplash.com/photo-1586985289688-ca3cf47d3e6e?w=600',
      'https://images.unsplash.com/photo-1535141192574-5d4897c12636?w=600',
      'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=600',
      'https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=600',
      'https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?w=600',
    ],
    desserts: [
      'https://images.unsplash.com/photo-1569864358642-9d1684040f43?w=600',
      'https://images.unsplash.com/photo-1533134242443-d4bda714fb97?w=600',
      'https://images.unsplash.com/photo-1541599468348-e96984315921?w=600',
      'https://images.unsplash.com/photo-1519869325930-281384150729?w=600',
      'https://images.unsplash.com/photo-1587668178277-295251f900ce?w=600',
      'https://images.unsplash.com/photo-1614707267537-b85aaf00c4b7?w=600',
    ],
  };

  return (
    <PageLayout>
      <section className="bg-gradient-to-r from-purple-100 via-pink-100 to-yellow-100 py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold mb-6 animate-fade-in">
            Gallery 📸
          </h1>
          <p className="text-xl text-gray-700 mb-8 max-w-2xl mx-auto">
            Explore our portfolio of beautiful creations
          </p>
        </div>
      </section>

      <div className="container mx-auto px-4 py-4">
        <div className="flex gap-2 text-sm text-gray-600">
          <Link to="/" className="hover:text-pink-500">Home</Link>
          <span>/</span>
          <span className="text-gray-900 font-medium">Gallery</span>
        </div>
      </div>

      <section className="container mx-auto px-4 py-12">
        <Tabs defaultValue="wedding" className="w-full">
          <TabsList className="grid w-full max-w-md mx-auto grid-cols-3 mb-12">
            <TabsTrigger value="wedding">Wedding 💒</TabsTrigger>
            <TabsTrigger value="birthday">Birthday 🎂</TabsTrigger>
            <TabsTrigger value="desserts">Desserts 🍰</TabsTrigger>
          </TabsList>

          {Object.entries(images).map(([category, imgs]) => (
            <TabsContent key={category} value={category}>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {imgs.map((img, idx) => (
                  <Card 
                    key={idx}
                    className="overflow-hidden cursor-pointer hover:shadow-xl transition-shadow animate-fade-in"
                    onClick={() => setSelectedImage(img)}
                  >
                    <img 
                      src={img} 
                      alt={`${category} cake ${idx + 1}`}
                      className="w-full h-64 object-cover hover:scale-105 transition-transform"
                    />
                  </Card>
                ))}
              </div>
            </TabsContent>
          ))}
        </Tabs>

        {selectedImage && (
          <div 
            className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4"
            onClick={() => setSelectedImage(null)}
          >
            <img 
              src={selectedImage} 
              alt="Full size"
              className="max-w-full max-h-full rounded-lg"
            />
          </div>
        )}
      </section>

      <section className="container mx-auto px-4 py-16">
        <Card className="bg-gradient-to-r from-pink-100 to-purple-100">
          <div className="py-12 text-center px-4">
            <h2 className="text-3xl font-bold mb-4">
              Ready to Order Your Dream Cake? 🎨
            </h2>
            <p className="text-lg text-gray-700 mb-6 max-w-2xl mx-auto">
              Let us create something beautiful for your special occasion
            </p>
            <div className="flex gap-4 justify-center flex-wrap">
              <Link to="/custom-order">
                <Button size="lg" className="bg-pink-500 hover:bg-pink-600">
                  Start Custom Order 🎂
                </Button>
              </Link>
              <Link to="/cakes">
                <Button size="lg" variant="outline">
                  Browse Catalog 📋
                </Button>
              </Link>
            </div>
          </div>
        </Card>
      </section>
    </PageLayout>
  );
};

export default GalleryPage;
