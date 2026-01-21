import { useParams, Link } from 'react-router-dom';
import PageLayout from '@/components/PageLayout';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

const BlogPostPage = () => {
  const { id } = useParams();

  const post = {
    id,
    title: 'Top 10 Wedding Cake Trends for 2026',
    category: 'Weddings',
    date: 'January 15, 2026',
    author: 'Maria Petrova',
    image: 'https://images.unsplash.com/photo-1535254973040-607b474cb50d?w=1200',
    content: `Wedding cakes have evolved significantly over the years, and 2026 brings exciting new trends that combine elegance with creativity.

## 1. Minimalist Naked Cakes
The naked cake trend continues to dominate, featuring exposed layers with minimal frosting and natural decorations.

## 2. Geometric Designs
Sharp lines, hexagons, and modern geometric patterns are making a bold statement in wedding cake design.

## 3. Floral Cascades
Fresh flowers arranged in cascading patterns create a romantic and Instagram-worthy look.

## 4. Metallic Accents
Gold, silver, and rose gold accents add luxury and sophistication to traditional white cakes.

## 5. Watercolor Effects
Soft, painted watercolor designs in pastel hues create an artistic, dreamy appearance.

## 6. Multiple Tiers of Different Sizes
Breaking away from traditional proportions, asymmetrical tier sizes add visual interest.

## 7. Textured Buttercream
Ruffles, rosettes, and textured frosting techniques create depth and dimension.

## 8. Seasonal Flavors
Couples are opting for unique flavors that reflect the season of their wedding.

## 9. Sustainable Choices
Eco-friendly decorations and locally sourced ingredients are becoming increasingly popular.

## 10. Interactive Elements
Dessert tables with multiple small cakes or a cake and cupcake combination offer variety for guests.

Ready to create your dream wedding cake? Contact us today for a consultation!`,
  };

  return (
    <PageLayout>
      <div className="container mx-auto px-4 py-8">
        <div className="flex gap-2 text-sm text-gray-600 mb-8">
          <Link to="/" className="hover:text-pink-500">Home</Link>
          <span>/</span>
          <Link to="/blog" className="hover:text-pink-500">Blog</Link>
          <span>/</span>
          <span className="text-gray-900 font-medium">{post.title}</span>
        </div>

        <article className="max-w-4xl mx-auto">
          <img 
            src={post.image} 
            alt={post.title}
            className="w-full h-96 object-cover rounded-lg shadow-lg mb-8"
          />

          <div className="flex gap-3 items-center mb-6">
            <Badge>{post.category}</Badge>
            <span className="text-gray-600">{post.date}</span>
            <span className="text-gray-600">By {post.author}</span>
          </div>

          <h1 className="text-4xl font-bold mb-8">{post.title}</h1>

          <div className="prose max-w-none text-gray-700 leading-relaxed whitespace-pre-line mb-12">
            {post.content}
          </div>

          <Card className="bg-gradient-to-r from-pink-100 to-purple-100 mb-12">
            <CardContent className="py-8 text-center">
              <h3 className="text-2xl font-bold mb-4">Ready to Order Your Perfect Cake? 🎂</h3>
              <p className="text-gray-700 mb-6">Let our expert team help you create something amazing</p>
              <Link to="/custom-order">
                <Button size="lg" className="bg-pink-500 hover:bg-pink-600">
                  Start Custom Order
                </Button>
              </Link>
            </CardContent>
          </Card>

          <div>
            <h3 className="text-2xl font-bold mb-6">Related Posts</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[1, 2, 3].map((n) => (
                <Card key={n} className="hover:shadow-lg transition">
                  <img src={`https://images.unsplash.com/photo-${1535254973040 + n * 1000}?w=400`} alt={`Post ${n}`} className="w-full h-40 object-cover rounded-t-lg" />
                  <CardContent className="pt-4">
                    <h4 className="font-bold mb-2">Related Article {n}</h4>
                    <Link to="/blog"><Button variant="outline" size="sm" className="w-full">Read More</Button></Link>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </article>
      </div>
    </PageLayout>
  );
};

export default BlogPostPage;
