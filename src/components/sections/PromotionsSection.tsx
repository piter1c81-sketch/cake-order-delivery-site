import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import Icon from '@/components/ui/icon';
import { Badge } from '@/components/ui/badge';

const PromotionsSection = () => {
  const promotions = [
    {
      title: 'Скидка 20% на первый заказ',
      description: 'Попробуйте наши торты со скидкой 20% при первом заказе',
      discount: '-20%',
      color: 'from-pink to-pink/80',
      emoji: '🎉'
    },
    {
      title: 'Бесплатная доставка',
      description: 'При заказе от 3000₽ доставим торт абсолютно бесплатно',
      discount: '0₽',
      color: 'from-blue to-blue/80',
      emoji: '🚚'
    },
    {
      title: 'Капкейк в подарок',
      description: 'При заказе торта от 5000₽ получите капкейк в подарок',
      discount: 'Подарок',
      color: 'from-purple to-purple/80',
      emoji: '🧁'
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in">
          <Badge className="mb-4 bg-gradient-to-r from-pink to-purple text-white border-0">
            Специальные предложения
          </Badge>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Акции и скидки
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Заказывайте наши торты выгодно
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-8">
          {promotions.map((promo, index) => (
            <Card 
              key={index}
              className={`relative overflow-hidden group hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 animate-fade-in`}
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${promo.color} opacity-5 group-hover:opacity-10 transition-opacity`}></div>
              <div className="p-6 relative">
                <div className="flex items-start justify-between mb-4">
                  <div className="text-5xl">{promo.emoji}</div>
                  <div className={`px-4 py-2 rounded-full bg-gradient-to-r ${promo.color} text-white font-bold text-xl`}>
                    {promo.discount}
                  </div>
                </div>
                <h3 className="text-2xl font-bold mb-2">{promo.title}</h3>
                <p className="text-muted-foreground mb-4">{promo.description}</p>
                <Button variant="outline" className="w-full group-hover:bg-primary group-hover:text-white transition-colors">
                  Узнать подробнее
                </Button>
              </div>
            </Card>
          ))}
        </div>

        <div className="text-center">
          <Button asChild size="lg" variant="outline">
            <Link to="/promotions">
              <Icon name="Gift" size={20} className="mr-2" />
              Все акции и спецпредложения
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default PromotionsSection;
