import { useState } from 'react';
import { Link } from 'react-router-dom';
import PageLayout from '@/components/PageLayout';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';

const ContactsPage = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', message: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({ title: "Message Sent! 📧", description: "We'll respond within 24 hours." });
    setFormData({ name: '', email: '', phone: '', message: '' });
  };

  return (
    <PageLayout>
      <section className="bg-gradient-to-r from-pink-100 via-purple-100 to-blue-100 py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold mb-6 animate-fade-in">Contact Us 📞</h1>
          <p className="text-xl text-gray-700 max-w-2xl mx-auto">
            We'd love to hear from you! Get in touch with our team
          </p>
        </div>
      </section>

      <div className="container mx-auto px-4 py-4">
        <div className="flex gap-2 text-sm text-gray-600">
          <Link to="/" className="hover:text-pink-500">Home</Link>
          <span>/</span>
          <span className="text-gray-900 font-medium">Contacts</span>
        </div>
      </div>

      <section className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
          <Card>
            <CardContent className="pt-8 text-center">
              <div className="text-5xl mb-4">📍</div>
              <h3 className="font-bold text-lg mb-2">Visit Us</h3>
              <p className="text-gray-600">Tverskaya St., 15</p>
              <p className="text-gray-600">Moscow, 125009</p>
              <p className="text-gray-600 mt-2">Mon-Sun: 9:00 - 21:00</p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-8 text-center">
              <div className="text-5xl mb-4">📞</div>
              <h3 className="font-bold text-lg mb-2">Call Us</h3>
              <p className="text-xl font-bold text-pink-600">+7 (999) 123-45-67</p>
              <p className="text-gray-600 mt-2">Free consultation</p>
              <p className="text-gray-600">Mon-Sun: 9:00 - 21:00</p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-8 text-center">
              <div className="text-5xl mb-4">✉️</div>
              <h3 className="font-bold text-lg mb-2">Email Us</h3>
              <p className="text-pink-600">info@sweetdreams.ru</p>
              <p className="text-gray-600 mt-2">orders@sweetdreams.ru</p>
              <p className="text-gray-600">Response within 24h</p>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <Card>
            <CardHeader>
              <CardTitle>Send Us a Message 💌</CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <Label htmlFor="name">Name *</Label>
                  <Input 
                    id="name" 
                    required 
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                  />
                </div>
                <div>
                  <Label htmlFor="email">Email *</Label>
                  <Input 
                    id="email" 
                    type="email" 
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                  />
                </div>
                <div>
                  <Label htmlFor="phone">Phone</Label>
                  <Input 
                    id="phone" 
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({...formData, phone: e.target.value})}
                  />
                </div>
                <div>
                  <Label htmlFor="message">Message *</Label>
                  <Textarea 
                    id="message" 
                    rows={5} 
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({...formData, message: e.target.value})}
                  />
                </div>
                <Button type="submit" className="w-full bg-pink-500 hover:bg-pink-600">
                  Send Message 📤
                </Button>
              </form>
            </CardContent>
          </Card>

          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Follow Us on Social Media 📱</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-4">
                  <Button variant="outline" className="justify-start">
                    <span className="text-xl mr-2">📘</span> Facebook
                  </Button>
                  <Button variant="outline" className="justify-start">
                    <span className="text-xl mr-2">📷</span> Instagram
                  </Button>
                  <Button variant="outline" className="justify-start">
                    <span className="text-xl mr-2">📺</span> YouTube
                  </Button>
                  <Button variant="outline" className="justify-start">
                    <span className="text-xl mr-2">💬</span> Telegram
                  </Button>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Working Hours ⏰</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span>Monday - Friday</span>
                    <span className="font-bold">9:00 - 21:00</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Saturday</span>
                    <span className="font-bold">10:00 - 20:00</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Sunday</span>
                    <span className="font-bold">10:00 - 19:00</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-r from-pink-100 to-purple-100">
              <CardContent className="pt-6 text-center">
                <h3 className="font-bold text-lg mb-2">Need Immediate Help?</h3>
                <p className="text-gray-700 mb-4">Call us now for urgent orders</p>
                <Button size="lg" className="bg-pink-500 hover:bg-pink-600">
                  📞 Call Now
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </PageLayout>
  );
};

export default ContactsPage;
