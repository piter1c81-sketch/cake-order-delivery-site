import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import Icon from '@/components/ui/icon';

const AboutSection = () => {
  const achievements = [
    { number: '10+', label: 'Лет опыта' },
    { number: '500+', label: 'Счастливых клиентов' },
    { number: '1000+', label: 'Созданных тортов' },
    { number: '15', label: 'Наград и призов' }
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-muted/30 to-white">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="relative animate-fade-in">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="aspect-square bg-gradient-to-br from-pink/20 to-pink/5 rounded-2xl flex items-center justify-center text-7xl">
                  👨‍🍳
                </div>
                <div className="aspect-square bg-gradient-to-br from-purple/20 to-purple/5 rounded-2xl flex items-center justify-center text-7xl">
                  🏆
                </div>
              </div>
              <div className="space-y-4 mt-8">
                <div className="aspect-square bg-gradient-to-br from-yellow/20 to-yellow/5 rounded-2xl flex items-center justify-center text-7xl">
                  🎂
                </div>
                <div className="aspect-square bg-gradient-to-br from-blue/20 to-blue/5 rounded-2xl flex items-center justify-center text-7xl">
                  ❤️
                </div>
              </div>
            </div>
          </div>

          <div className="animate-fade-in">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              О нашей кондитерской
            </h2>
            <p className="text-lg text-muted-foreground mb-6">
              СладкоМир - это семейная кондитерская с 10-летней историей. Мы начинали с маленькой домашней пекарни, 
              а сегодня создаём торты для сотен довольных клиентов по всей Москве.
            </p>
            <p className="text-lg text-muted-foreground mb-8">
              Наша команда состоит из профессиональных кондитеров, которые являются призёрами кулинарных конкурсов. 
              Мы используем только натуральные ингредиенты и создаём каждый торт с любовью и вниманием к деталям.
            </p>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8">
              {achievements.map((item, index) => (
                <div key={index} className="text-center">
                  <div className="text-3xl font-bold bg-gradient-to-r from-pink via-purple to-yellow bg-clip-text text-transparent">
                    {item.number}
                  </div>
                  <div className="text-sm text-muted-foreground">{item.label}</div>
                </div>
              ))}
            </div>

            <Button asChild size="lg" className="bg-gradient-to-r from-pink to-purple hover:opacity-90">
              <Link to="/about">
                <Icon name="Info" size={20} className="mr-2" />
                Узнать больше о нас
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
