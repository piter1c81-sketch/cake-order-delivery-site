import { Link } from 'react-router-dom';
import PageLayout from '@/components/PageLayout';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';

const FAQPage = () => {
  const faqs = {
    ordering: [
      { q: 'How far in advance should I order?', a: 'For standard cakes, we recommend 2-3 days in advance. Wedding and large custom orders should be placed 2-4 weeks ahead. Express orders (24h) are available with additional fee.' },
      { q: 'Can I customize any cake design?', a: 'Absolutely! All our cakes can be customized. Share your ideas, photos, or themes, and our design team will create something unique for you.' },
      { q: 'Do you offer tasting sessions?', a: 'Yes! Free tastings are available for wedding cake orders. For other custom orders over 10,000₽, tastings can be arranged with advance booking.' },
      { q: 'What is your cancellation policy?', a: 'Full refund for cancellations 48+ hours before delivery. 50% refund for 24-48 hours. No refund for less than 24 hours notice.' },
    ],
    delivery: [
      { q: 'What areas do you deliver to?', a: 'We deliver throughout Moscow and Moscow Oblast. Delivery fees vary by zone: City Center (free over 3,000₽), Inner Ring (300₽), Outer areas (500₽+).' },
      { q: 'Can I choose a specific delivery time?', a: 'Yes! You can select a 2-hour delivery window at checkout. Express delivery (1-2 hours) is also available for 600₽.' },
      { q: 'How are cakes packaged for delivery?', a: 'All cakes are secured in protective boxes with cooling elements. Cream-based cakes are transported in refrigerated vehicles.' },
      { q: 'Do you offer contactless delivery?', a: 'Yes, contactless delivery is available. Instructions can be provided at checkout.' },
    ],
    cakes: [
      { q: 'Do you have vegan options?', a: 'Yes! We offer delicious vegan cakes made with plant-based ingredients. Check our catalog or ask about custom vegan designs.' },
      { q: 'What about gluten-free cakes?', a: 'We have a dedicated gluten-free line. All gluten-free cakes are prepared in a separate area to prevent cross-contamination.' },
      { q: 'How should I store my cake?', a: 'Cream-based cakes should be refrigerated and consumed within 2-3 days. Fondant cakes can be stored at room temperature for up to 5 days.' },
      { q: 'Can you add photo prints to cakes?', a: 'Yes! We use edible ink printing for photo cakes. Upload your photo when ordering, or email it to us.' },
    ],
    payment: [
      { q: 'What payment methods do you accept?', a: 'We accept cash, all major credit/debit cards, digital wallets (Apple Pay, Google Pay, SBP), and bank transfers for corporate orders.' },
      { q: 'Do I need to pay in advance?', a: 'Standard orders can be paid on delivery. Custom orders over 10,000₽ require 50% deposit.' },
      { q: 'Do you offer payment plans?', a: 'Yes, interest-free installments (3-6 months) available for orders over 10,000₽.' },
      { q: 'Can I use multiple promo codes?', a: 'Only one promo code can be used per order, but it can be combined with our loyalty program discounts.' },
    ],
  };

  return (
    <PageLayout>
      <section className="bg-gradient-to-r from-blue-100 via-purple-100 to-pink-100 py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold mb-6 animate-fade-in">
            Frequently Asked Questions ❓
          </h1>
          <p className="text-xl text-gray-700 max-w-2xl mx-auto">
            Find answers to common questions about our cakes and services
          </p>
        </div>
      </section>

      <div className="container mx-auto px-4 py-4">
        <div className="flex gap-2 text-sm text-gray-600">
          <Link to="/" className="hover:text-pink-500">Home</Link>
          <span>/</span>
          <span className="text-gray-900 font-medium">FAQ</span>
        </div>
      </div>

      <section className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto space-y-8">
          <Card>
            <CardContent className="pt-6">
              <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                <span className="text-3xl">🛒</span>
                Ordering & Customization
              </h2>
              <Accordion type="single" collapsible className="w-full">
                {faqs.ordering.map((faq, idx) => (
                  <AccordionItem key={idx} value={`ordering-${idx}`}>
                    <AccordionTrigger className="text-left">
                      {faq.q}
                    </AccordionTrigger>
                    <AccordionContent className="text-gray-700">
                      {faq.a}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                <span className="text-3xl">🚚</span>
                Delivery & Pickup
              </h2>
              <Accordion type="single" collapsible className="w-full">
                {faqs.delivery.map((faq, idx) => (
                  <AccordionItem key={idx} value={`delivery-${idx}`}>
                    <AccordionTrigger className="text-left">
                      {faq.q}
                    </AccordionTrigger>
                    <AccordionContent className="text-gray-700">
                      {faq.a}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                <span className="text-3xl">🎂</span>
                Cakes & Ingredients
              </h2>
              <Accordion type="single" collapsible className="w-full">
                {faqs.cakes.map((faq, idx) => (
                  <AccordionItem key={idx} value={`cakes-${idx}`}>
                    <AccordionTrigger className="text-left">
                      {faq.q}
                    </AccordionTrigger>
                    <AccordionContent className="text-gray-700">
                      {faq.a}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                <span className="text-3xl">💳</span>
                Payment & Pricing
              </h2>
              <Accordion type="single" collapsible className="w-full">
                {faqs.payment.map((faq, idx) => (
                  <AccordionItem key={idx} value={`payment-${idx}`}>
                    <AccordionTrigger className="text-left">
                      {faq.q}
                    </AccordionTrigger>
                    <AccordionContent className="text-gray-700">
                      {faq.a}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </CardContent>
          </Card>
        </div>

        <Card className="mt-12 bg-gradient-to-r from-pink-100 to-purple-100">
          <CardContent className="py-12 text-center">
            <h2 className="text-3xl font-bold mb-4">Still Have Questions? 💬</h2>
            <p className="text-lg text-gray-700 mb-6">
              Our customer service team is ready to help you
            </p>
            <div className="flex gap-4 justify-center flex-wrap">
              <Link to="/contacts">
                <Button size="lg" className="bg-pink-500 hover:bg-pink-600">
                  Contact Us 📧
                </Button>
              </Link>
              <a href="tel:+79991234567">
                <Button size="lg" variant="outline">
                  Call: +7 (999) 123-45-67 📞
                </Button>
              </a>
            </div>
          </CardContent>
        </Card>
      </section>
    </PageLayout>
  );
};

export default FAQPage;
