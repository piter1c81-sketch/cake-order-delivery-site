import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import Icon from '@/components/ui/icon';

const GallerySection = () => {
  const cakes = [
    { emoji: '🎂', title: 'Свадебный торт' },
    { emoji: '🍰', title: 'Детский торт' },
    { emoji: '🧁', title: 'Капкейки' },
    { emoji: '🎨', title: 'Авторский дизайн' },
    { emoji: '💐', title: 'Цветочный декор' },
    { emoji: '🍓', title: 'Фруктовый торт' }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Галерея наших работ
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Вдохновляйтесь нашими созданиями
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-8">
          {cakes.map((cake, index) => (
            <div 
              key={index}
              className="aspect-square bg-gradient-to-br from-pink/10 via-purple/10 to-yellow/10 rounded-2xl flex flex-col items-center justify-center hover:shadow-xl transition-all duration-300 hover:-translate-y-2 cursor-pointer animate-fade-in group"
              style={{ animationDelay: `${index * 50}ms` }}
            >
              <div className="text-6xl mb-2 group-hover:scale-110 transition-transform">{cake.emoji}</div>
              <div className="text-sm font-medium text-center px-2">{cake.title}</div>
            </div>
          ))}
        </div>

        <div className="text-center">
          <Button asChild size="lg" className="bg-gradient-to-r from-pink to-purple hover:opacity-90">
            <Link to="/gallery">
              <Icon name="Images" size={20} className="mr-2" />
              Смотреть всю галерею
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default GallerySection;
