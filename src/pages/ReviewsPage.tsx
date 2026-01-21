import { useState } from 'react';
import { Link } from 'react-router-dom';
import PageLayout from '@/components/PageLayout';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

const ReviewsPage = () => {
  const [showForm, setShowForm] = useState(false);

  const reviews = [
    { id: 1, name: 'Maria Ivanova', rating: 5, date: '1 week ago', product: 'Wedding Cake', text: 'Absolutely stunning! Our wedding cake exceeded all expectations. The design was exactly what we wanted and it tasted heavenly. All our guests were impressed!', verified: true },
    { id: 2, name: 'Alexey Petrov', rating: 5, date: '2 weeks ago', product: 'Birthday Cake', text: 'Ordered a custom birthday cake for my daughter. The unicorn design was perfect and she was thrilled! Great quality and taste.', verified: true },
    { id: 3, name: 'Elena Volkova', rating: 4, date: '3 weeks ago', product: 'Chocolate Cake', text: 'Delicious chocolate cake! Very rich and moist. Only minor issue was delivery was 30 minutes late, but they called ahead to inform us.', verified: true },
    { id: 4, name: 'Dmitry Sokolov', rating: 5, date: '1 month ago', product: 'Corporate Cake', text: 'We ordered for our company anniversary. Professional service, beautiful presentation with our logo, and everyone loved the taste. Highly recommend!', verified: true },
    { id: 5, name: 'Olga Smirnova', rating: 5, date: '1 month ago', product: 'Cupcakes', text: 'The best cupcakes in Moscow! Ordered for a baby shower and they were a huge hit. Fresh, beautifully decorated, and so tasty.', verified: true },
    { id: 6, name: 'Igor Kuznetsov', rating: 5, date: '1 month ago', product: 'Red Velvet', text: 'Perfect Red Velvet cake! Not too sweet, great texture, and the cream cheese frosting was divine. Will definitely order again!', verified: true },
  ];

  const stats = {
    total: 847,
    average: 4.8,
    ratings: { 5: 725, 4: 98, 3: 18, 2: 4, 1: 2 }
  };

  return (
    <PageLayout>
      <section className="bg-gradient-to-r from-yellow-100 via-pink-100 to-purple-100 py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold mb-6 animate-fade-in">Customer Reviews ⭐</h1>
          <p className="text-xl text-gray-700 max-w-2xl mx-auto">
            See what our happy customers are saying about us
          </p>
        </div>
      </section>

      <div className="container mx-auto px-4 py-4">
        <div className="flex gap-2 text-sm text-gray-600">
          <Link to="/" className="hover:text-pink-500">Home</Link>
          <span>/</span>
          <span className="text-gray-900 font-medium">Reviews</span>
        </div>
      </div>

      <section className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          <div className="lg:col-span-1">
            <Card className="sticky top-4">
              <CardHeader>
                <CardTitle>Overall Rating</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-center mb-6">
                  <div className="text-5xl font-bold text-yellow-500 mb-2">{stats.average}</div>
                  <div className="flex justify-center gap-1 mb-2">
                    {[...Array(5)].map((_, i) => (
                      <span key={i} className="text-yellow-500 text-2xl">⭐</span>
                    ))}
                  </div>
                  <p className="text-gray-600">Based on {stats.total} reviews</p>
                </div>

                <div className="space-y-2">
                  {Object.entries(stats.ratings).reverse().map(([star, count]) => {
                    const percentage = (count / stats.total) * 100;
                    return (
                      <div key={star} className="flex items-center gap-2">
                        <span className="text-sm w-8">{star} ⭐</span>
                        <div className="flex-1 bg-gray-200 rounded-full h-2">
                          <div 
                            className="bg-yellow-500 h-2 rounded-full"
                            style={{ width: `${percentage}%` }}
                          />
                        </div>
                        <span className="text-sm text-gray-600 w-12">{count}</span>
                      </div>
                    );
                  })}
                </div>

                <Button 
                  className="w-full mt-6 bg-pink-500 hover:bg-pink-600"
                  onClick={() => setShowForm(!showForm)}
                >
                  Write a Review ✍️
                </Button>
              </CardContent>
            </Card>
          </div>

          <div className="lg:col-span-3">
            <Tabs defaultValue="all" className="w-full">
              <TabsList className="mb-6">
                <TabsTrigger value="all">All Reviews</TabsTrigger>
                <TabsTrigger value="5star">5 Stars</TabsTrigger>
                <TabsTrigger value="4star">4 Stars</TabsTrigger>
                <TabsTrigger value="verified">Verified Only</TabsTrigger>
              </TabsList>

              <TabsContent value="all" className="space-y-6">
                {reviews.map((review) => (
                  <Card key={review.id}>
                    <CardContent className="pt-6">
                      <div className="flex justify-between items-start mb-4">
                        <div>
                          <div className="flex items-center gap-2 mb-1">
                            <h3 className="font-bold">{review.name}</h3>
                            {review.verified && (
                              <Badge variant="secondary" className="text-xs">✓ Verified</Badge>
                            )}
                          </div>
                          <div className="flex gap-1 mb-1">
                            {[...Array(review.rating)].map((_, i) => (
                              <span key={i} className="text-yellow-500">⭐</span>
                            ))}
                          </div>
                          <p className="text-sm text-gray-500">Purchased: {review.product}</p>
                        </div>
                        <span className="text-sm text-gray-500">{review.date}</span>
                      </div>
                      <p className="text-gray-700">{review.text}</p>
                    </CardContent>
                  </Card>
                ))}
              </TabsContent>

              <TabsContent value="5star" className="space-y-6">
                {reviews.filter(r => r.rating === 5).map((review) => (
                  <Card key={review.id}>
                    <CardContent className="pt-6">
                      <div className="flex justify-between items-start mb-4">
                        <div>
                          <h3 className="font-bold mb-1">{review.name}</h3>
                          <div className="flex gap-1 mb-1">
                            {[...Array(review.rating)].map((_, i) => (
                              <span key={i} className="text-yellow-500">⭐</span>
                            ))}
                          </div>
                          <p className="text-sm text-gray-500">{review.product}</p>
                        </div>
                        <span className="text-sm text-gray-500">{review.date}</span>
                      </div>
                      <p className="text-gray-700">{review.text}</p>
                    </CardContent>
                  </Card>
                ))}
              </TabsContent>

              <TabsContent value="4star" className="space-y-6">
                {reviews.filter(r => r.rating === 4).map((review) => (
                  <Card key={review.id}>
                    <CardContent className="pt-6">
                      <div className="flex justify-between items-start mb-4">
                        <div>
                          <h3 className="font-bold mb-1">{review.name}</h3>
                          <div className="flex gap-1 mb-1">
                            {[...Array(review.rating)].map((_, i) => (
                              <span key={i} className="text-yellow-500">⭐</span>
                            ))}
                          </div>
                          <p className="text-sm text-gray-500">{review.product}</p>
                        </div>
                        <span className="text-sm text-gray-500">{review.date}</span>
                      </div>
                      <p className="text-gray-700">{review.text}</p>
                    </CardContent>
                  </Card>
                ))}
              </TabsContent>

              <TabsContent value="verified" className="space-y-6">
                {reviews.filter(r => r.verified).map((review) => (
                  <Card key={review.id}>
                    <CardContent className="pt-6">
                      <div className="flex justify-between items-start mb-4">
                        <div>
                          <div className="flex items-center gap-2 mb-1">
                            <h3 className="font-bold">{review.name}</h3>
                            <Badge variant="secondary" className="text-xs">✓ Verified</Badge>
                          </div>
                          <div className="flex gap-1 mb-1">
                            {[...Array(review.rating)].map((_, i) => (
                              <span key={i} className="text-yellow-500">⭐</span>
                            ))}
                          </div>
                          <p className="text-sm text-gray-500">{review.product}</p>
                        </div>
                        <span className="text-sm text-gray-500">{review.date}</span>
                      </div>
                      <p className="text-gray-700">{review.text}</p>
                    </CardContent>
                  </Card>
                ))}
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </section>

      <section className="container mx-auto px-4 py-16">
        <Card className="bg-gradient-to-r from-yellow-100 to-pink-100">
          <CardContent className="py-12 text-center">
            <h2 className="text-3xl font-bold mb-4">Love Our Cakes? 💕</h2>
            <p className="text-lg text-gray-700 mb-6">Share your experience and help others find their perfect cake!</p>
            <Button size="lg" className="bg-pink-500 hover:bg-pink-600">
              Write Your Review ⭐
            </Button>
          </CardContent>
        </Card>
      </section>
    </PageLayout>
  );
};

export default ReviewsPage;
