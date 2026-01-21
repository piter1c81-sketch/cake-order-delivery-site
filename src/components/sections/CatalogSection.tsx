import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import Icon from '@/components/ui/icon';

const CatalogSection = () => {
  const categories = [
    {
      title: 'Свадебные торты',
      description: 'Роскошные многоярусные торты для самого важного дня',
      emoji: '💒',
      path: '/cakes/wedding',
      color: 'from-pink/20 to-pink/5'
    },
    {
      title: 'Торты на день рождения',
      description: 'Яркие и креативные торты для любого возраста',
      emoji: '🎂',
      path: '/cakes/birthday',
      color: 'from-purple/20 to-purple/5'
    },
    {
      title: 'Корпоративные торты',
      description: 'Торты с логотипом компании для деловых мероприятий',
      emoji: '🏢',
      path: '/cakes/corporate',
      color: 'from-blue/20 to-blue/5'
    },
    {
      title: 'Капкейки',
      description: 'Изящные капкейки для фуршетов и подарков',
      emoji: '🧁',
      path: '/cupcakes',
      color: 'from-yellow/20 to-yellow/5'
    },
    {
      title: 'Десерты',
      description: 'Пирожные, эклеры и другие сладости',
      emoji: '🍰',
      path: '/desserts',
      color: 'from-green-200/30 to-green-200/10'
    },
    {
      title: 'Индивидуальный заказ',
      description: 'Создадим торт по вашему уникальному дизайну',
      emoji: '✨',
      path: '/custom-order',
      color: 'from-indigo-200/30 to-indigo-200/10'
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-white to-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Наш каталог
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Выберите категорию или создайте уникальный торт в конструкторе
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {categories.map((category, index) => (
            <Link to={category.path} key={index}>
              <Card 
                className={`p-6 h-full hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border-2 bg-gradient-to-br ${category.color} group animate-fade-in cursor-pointer`}
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="text-6xl mb-4 group-hover:scale-110 transition-transform duration-300">
                  {category.emoji}
                </div>
                <h3 className="text-2xl font-bold mb-2">{category.title}</h3>
                <p className="text-muted-foreground mb-4">{category.description}</p>
                <div className="flex items-center text-primary font-medium group-hover:gap-2 transition-all">
                  Смотреть <Icon name="ArrowRight" size={18} className="ml-1 group-hover:translate-x-1 transition-transform" />
                </div>
              </Card>
            </Link>
          ))}
        </div>

        <div className="text-center">
          <Button asChild size="lg" className="bg-gradient-to-r from-pink to-purple hover:opacity-90">
            <Link to="/cakes">
              Посмотреть все торты
              <Icon name="ArrowRight" size={20} className="ml-2" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default CatalogSection;
