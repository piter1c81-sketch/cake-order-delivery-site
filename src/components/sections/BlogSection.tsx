import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import Icon from '@/components/ui/icon';
import { Badge } from '@/components/ui/badge';

const BlogSection = () => {
  const posts = [
    {
      title: 'Как выбрать идеальный торт на свадьбу',
      excerpt: 'Советы по выбору свадебного торта: размер, дизайн, вкус и традиции',
      category: 'Советы',
      date: '15 января',
      emoji: '💒'
    },
    {
      title: 'Топ-5 трендов в дизайне тортов 2024',
      excerpt: 'Актуальные тренды: минимализм, натуральные цвета и съедобные цветы',
      category: 'Тренды',
      date: '10 января',
      emoji: '🎨'
    },
    {
      title: 'Секреты хранения тортов',
      excerpt: 'Как правильно хранить торт, чтобы он оставался свежим и вкусным',
      category: 'Полезное',
      date: '5 января',
      emoji: '📦'
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Наш блог
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Полезные советы, тренды и истории о мире кондитерского искусства
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-8">
          {posts.map((post, index) => (
            <Link to={`/blog/${index + 1}`} key={index}>
              <Card className="overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-2 animate-fade-in h-full group cursor-pointer" style={{ animationDelay: `${index * 100}ms` }}>
                <div className="aspect-video bg-gradient-to-br from-pink/20 via-purple/20 to-yellow/20 flex items-center justify-center text-7xl group-hover:scale-105 transition-transform">
                  {post.emoji}
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-2 mb-3">
                    <Badge variant="secondary">{post.category}</Badge>
                    <span className="text-sm text-muted-foreground">{post.date}</span>
                  </div>
                  <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">{post.title}</h3>
                  <p className="text-muted-foreground mb-4">{post.excerpt}</p>
                  <div className="flex items-center text-primary font-medium">
                    Читать далее <Icon name="ArrowRight" size={16} className="ml-1 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </Card>
            </Link>
          ))}
        </div>

        <div className="text-center">
          <Button asChild size="lg" variant="outline">
            <Link to="/blog">
              <Icon name="BookOpen" size={20} className="mr-2" />
              Все статьи блога
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default BlogSection;
