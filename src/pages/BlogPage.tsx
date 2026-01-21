import { Link } from 'react-router-dom';
import PageLayout from '@/components/PageLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

const BlogPage = () => {
  const posts = [
    { id: 1, title: 'Top 10 Wedding Cake Trends for 2026', category: 'Weddings', date: 'Jan 15, 2026', image: 'https://images.unsplash.com/photo-1535254973040-607b474cb50d?w=600', excerpt: 'Discover the hottest wedding cake designs and flavors that will make your special day unforgettable...' },
    { id: 2, title: 'How to Choose the Perfect Birthday Cake', category: 'Birthdays', date: 'Jan 10, 2026', image: 'https://images.unsplash.com/photo-1558636508-e0db3814bd1d?w=600', excerpt: 'A complete guide to selecting the ideal cake for any birthday celebration...' },
    { id: 3, title: 'The Art of Cake Decoration: Behind the Scenes', category: 'Tutorials', date: 'Jan 5, 2026', image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=600', excerpt: 'Take a peek into our bakery and learn about the intricate art of cake decoration...' },
    { id: 4, title: 'Seasonal Flavors: Spring Collection 2026', category: 'Recipes', date: 'Dec 28, 2025', image: 'https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=600', excerpt: 'Fresh, light, and delicious - discover our new spring-inspired cake flavors...' },
    { id: 5, title: 'Corporate Events: Making an Impression', category: 'Corporate', date: 'Dec 20, 2025', image: 'https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?w=600', excerpt: 'How the right cake can elevate your corporate event and impress clients...' },
    { id: 6, title: 'Vegan and Gluten-Free Options', category: 'Health', date: 'Dec 15, 2025', image: 'https://images.unsplash.com/photo-1588195538326-c5b1e5b027ab?w=600', excerpt: 'Delicious cakes for everyone - explore our dietary-friendly options...' },
  ];

  const categories = ['All', 'Weddings', 'Birthdays', 'Tutorials', 'Recipes', 'Corporate', 'Health'];

  return (
    <PageLayout>
      <section className="bg-gradient-to-r from-purple-100 via-pink-100 to-yellow-100 py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold mb-6 animate-fade-in">Our Blog 📝</h1>
          <p className="text-xl text-gray-700 max-w-2xl mx-auto">
            Tips, trends, and sweet inspiration from our expert bakers
          </p>
        </div>
      </section>

      <div className="container mx-auto px-4 py-4">
        <div className="flex gap-2 text-sm text-gray-600">
          <Link to="/" className="hover:text-pink-500">Home</Link>
          <span>/</span>
          <span className="text-gray-900 font-medium">Blog</span>
        </div>
      </div>

      <section className="container mx-auto px-4 py-12">
        <div className="flex gap-2 mb-8 flex-wrap">
          {categories.map((cat) => (
            <Button key={cat} variant="outline" size="sm">
              {cat}
            </Button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {posts.map((post) => (
            <Card key={post.id} className="hover:shadow-xl transition-shadow animate-fade-in">
              <CardHeader className="p-0">
                <img src={post.image} alt={post.title} className="w-full h-48 object-cover rounded-t-lg" />
              </CardHeader>
              <CardContent className="pt-6">
                <div className="flex gap-2 mb-3">
                  <Badge>{post.category}</Badge>
                  <span className="text-sm text-gray-500">{post.date}</span>
                </div>
                <CardTitle className="text-xl mb-3">{post.title}</CardTitle>
                <p className="text-gray-600 mb-4 line-clamp-2">{post.excerpt}</p>
                <Link to={`/blog/${post.id}`}>
                  <Button variant="outline" className="w-full">
                    Read More 👉
                  </Button>
                </Link>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>
    </PageLayout>
  );
};

export default BlogPage;
