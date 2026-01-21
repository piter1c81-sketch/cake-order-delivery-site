import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import Icon from '@/components/ui/icon';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';

const ReviewsSection = () => {
  const reviews = [
    {
      name: 'Анна Петрова',
      rating: 5,
      text: 'Заказывала свадебный торт - это было нечто! Гости до сих пор вспоминают, какой он был вкусный и красивый. Спасибо огромное!',
      date: '2 дня назад'
    },
    {
      name: 'Михаил Соколов',
      rating: 5,
      text: 'Отличная кондитерская! Заказываем торты на все праздники. Всегда свежие, красивые и очень вкусные.',
      date: 'Неделю назад'
    },
    {
      name: 'Елена Иванова',
      rating: 5,
      text: 'Делала заказ через конструктор - очень удобно! Торт получился именно таким, как я хотела. Доставили вовремя.',
      date: '2 недели назад'
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-purple/5 via-pink/5 to-yellow/5">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Отзывы наших клиентов
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Более 500 довольных клиентов рекомендуют нас
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-8">
          {reviews.map((review, index) => (
            <Card key={index} className="p-6 animate-fade-in hover:shadow-xl transition-shadow" style={{ animationDelay: `${index * 100}ms` }}>
              <div className="flex items-center gap-3 mb-4">
                <Avatar>
                  <AvatarFallback className="bg-gradient-to-br from-pink to-purple text-white">
                    {review.name.split(' ').map(n => n[0]).join('')}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <div className="font-bold">{review.name}</div>
                  <div className="text-xs text-muted-foreground">{review.date}</div>
                </div>
              </div>
              <div className="flex gap-1 mb-3">
                {Array.from({ length: review.rating }).map((_, i) => (
                  <Icon key={i} name="Star" size={16} className="fill-yellow text-yellow" />
                ))}
              </div>
              <p className="text-muted-foreground">{review.text}</p>
            </Card>
          ))}
        </div>

        <div className="text-center">
          <Button asChild size="lg" variant="outline">
            <Link to="/reviews">
              <Icon name="MessageSquare" size={20} className="mr-2" />
              Все отзывы
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default ReviewsSection;
