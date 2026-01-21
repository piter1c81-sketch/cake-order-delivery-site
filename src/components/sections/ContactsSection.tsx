import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import Icon from '@/components/ui/icon';

const ContactsSection = () => {
  const contacts = [
    {
      icon: 'Phone',
      title: 'Телефон',
      value: '+7 (999) 123-45-67',
      link: 'tel:+79991234567'
    },
    {
      icon: 'Mail',
      title: 'Email',
      value: 'info@sladkomir.ru',
      link: 'mailto:info@sladkomir.ru'
    },
    {
      icon: 'MapPin',
      title: 'Адрес',
      value: 'г. Москва, ул. Сладкая, д. 1',
      link: '#'
    },
    {
      icon: 'Clock',
      title: 'Режим работы',
      value: 'Ежедневно: 9:00 - 21:00',
      link: '#'
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-muted/30 to-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Свяжитесь с нами
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Ответим на все вопросы и поможем оформить заказ
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 max-w-5xl mx-auto">
          <div>
            <div className="grid sm:grid-cols-2 gap-4 mb-8">
              {contacts.map((contact, index) => (
                <Card key={index} className="p-6 animate-fade-in hover:shadow-lg transition-shadow" style={{ animationDelay: `${index * 100}ms` }}>
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-pink to-purple flex items-center justify-center text-white mb-3">
                    <Icon name={contact.icon as any} size={20} />
                  </div>
                  <div className="text-sm text-muted-foreground mb-1">{contact.title}</div>
                  <a href={contact.link} className="font-semibold hover:text-primary transition-colors">
                    {contact.value}
                  </a>
                </Card>
              ))}
            </div>

            <Card className="p-6 bg-gradient-to-br from-pink/5 to-purple/5">
              <h3 className="font-bold text-xl mb-4">Социальные сети</h3>
              <div className="flex gap-3">
                <a href="#" className="w-12 h-12 rounded-xl bg-white shadow hover:shadow-lg transition-all hover:-translate-y-1 flex items-center justify-center">
                  <Icon name="Instagram" size={24} className="text-pink" />
                </a>
                <a href="#" className="w-12 h-12 rounded-xl bg-white shadow hover:shadow-lg transition-all hover:-translate-y-1 flex items-center justify-center">
                  <Icon name="Facebook" size={24} className="text-blue" />
                </a>
                <a href="#" className="w-12 h-12 rounded-xl bg-white shadow hover:shadow-lg transition-all hover:-translate-y-1 flex items-center justify-center">
                  <Icon name="Send" size={24} className="text-purple" />
                </a>
              </div>
            </Card>
          </div>

          <Card className="p-8">
            <h3 className="font-bold text-2xl mb-6">Быстрая связь</h3>
            <form className="space-y-4">
              <div>
                <Input placeholder="Ваше имя" />
              </div>
              <div>
                <Input type="tel" placeholder="Телефон" />
              </div>
              <div>
                <Textarea placeholder="Ваше сообщение" rows={4} />
              </div>
              <Button className="w-full bg-gradient-to-r from-pink to-purple hover:opacity-90">
                <Icon name="Send" size={20} className="mr-2" />
                Отправить сообщение
              </Button>
            </form>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default ContactsSection;
