import Icon from '@/components/ui/icon';
import { Card } from '@/components/ui/card';

const FeaturesSection = () => {
  const features = [
    {
      icon: 'Sparkles',
      title: 'Уникальный дизайн',
      description: 'Создаём торты по вашим эскизам и пожеланиям',
      color: 'from-pink to-pink/70'
    },
    {
      icon: 'Leaf',
      title: 'Натуральные продукты',
      description: 'Используем только качественные ингредиенты',
      color: 'from-green-400 to-green-600'
    },
    {
      icon: 'Truck',
      title: 'Доставка в срок',
      description: 'Привезём торт точно к назначенному времени',
      color: 'from-blue to-blue/70'
    },
    {
      icon: 'Shield',
      title: 'Гарантия качества',
      description: 'Вернём деньги, если вам не понравится',
      color: 'from-purple to-purple/70'
    },
    {
      icon: 'Star',
      title: 'Опыт 10+ лет',
      description: 'Наши кондитеры - призёры кулинарных конкурсов',
      color: 'from-yellow to-yellow/70'
    },
    {
      icon: 'Heart',
      title: 'С любовью',
      description: 'Каждый торт создаётся с душой и заботой',
      color: 'from-red-400 to-pink'
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Почему выбирают нас
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Мы создаём не просто торты, а произведения кулинарного искусства
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <Card 
              key={index}
              className="p-6 hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border-2 animate-fade-in"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-4 text-white`}>
                <Icon name={feature.icon as any} size={28} />
              </div>
              <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
              <p className="text-muted-foreground">{feature.description}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
