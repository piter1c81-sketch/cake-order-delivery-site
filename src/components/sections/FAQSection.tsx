import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import Icon from '@/components/ui/icon';

const FAQSection = () => {
  const faqs = [
    {
      question: 'За сколько дней нужно заказывать торт?',
      answer: 'Рекомендуем заказывать за 3-5 дней. Для сложных дизайнов - за неделю. Простые торты можем приготовить за 24 часа.'
    },
    {
      question: 'Можно ли посмотреть торт перед оплатой?',
      answer: 'Да, мы можем прислать фото готового торта перед доставкой. Также вы можете забрать торт самовывозом из кондитерской.'
    },
    {
      question: 'Какие способы оплаты вы принимаете?',
      answer: 'Принимаем оплату картой онлайн, наличными и картой курьеру, безналичный перевод для юридических лиц.'
    },
    {
      question: 'Есть ли торты без сахара?',
      answer: 'Да, мы готовим торты с сахарозаменителями и диетические варианты. Укажите это при заказе.'
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Частые вопросы
          </h2>
          <p className="text-xl text-muted-foreground">
            Ответы на популярные вопросы о заказе и доставке
          </p>
        </div>

        <Accordion type="single" collapsible className="mb-8">
          {faqs.map((faq, index) => (
            <AccordionItem key={index} value={`item-${index}`} className="animate-fade-in" style={{ animationDelay: `${index * 100}ms` }}>
              <AccordionTrigger className="text-left text-lg font-semibold hover:text-primary">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>

        <div className="text-center">
          <Button asChild size="lg" variant="outline">
            <Link to="/faq">
              <Icon name="HelpCircle" size={20} className="mr-2" />
              Все вопросы и ответы
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default FAQSection;
