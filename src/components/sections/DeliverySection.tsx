import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import Icon from '@/components/ui/icon';

const DeliverySection = () => {
  const features = [
    {
      icon: 'Truck',
      title: 'Быстрая доставка',
      description: 'Доставляем по Москве в течение 2-4 часов'
    },
    {
      icon: 'Package',
      title: 'Специальная упаковка',
      description: 'Торт надёжно защищён во время транспортировки'
    },
    {
      icon: 'Clock',
      title: 'Точно в срок',
      description: 'Привезём к нужному времени с точностью до минуты'
    },
    {
      icon: 'Gift',
      title: 'Бесплатно от 3000₽',
      description: 'При заказе от 3000₽ доставка бесплатная'
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-blue/5 to-purple/5">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Доставка
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Доставим ваш торт в целости и сохранности
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {features.map((feature, index) => (
            <Card key={index} className="p-6 text-center animate-fade-in hover:shadow-xl transition-shadow" style={{ animationDelay: `${index * 100}ms` }}>
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-pink to-purple flex items-center justify-center text-white mx-auto mb-4">
                <Icon name={feature.icon as any} size={28} />
              </div>
              <h3 className="font-bold text-lg mb-2">{feature.title}</h3>
              <p className="text-muted-foreground text-sm">{feature.description}</p>
            </Card>
          ))}
        </div>

        <div className="text-center">
          <Button asChild size="lg" className="bg-gradient-to-r from-pink to-purple hover:opacity-90">
            <Link to="/delivery">
              <Icon name="MapPin" size={20} className="mr-2" />
              Зоны и условия доставки
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default DeliverySection;
