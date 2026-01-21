import { useState } from 'react';
import { Link } from 'react-router-dom';
import PageLayout from '@/components/PageLayout';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Checkbox } from '@/components/ui/checkbox';
import { useToast } from '@/hooks/use-toast';

const CustomOrderPage = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    cakeType: '',
    size: '',
    flavor: '',
    filling: '',
    design: '',
    date: '',
    budget: '',
    additionalInfo: '',
    photoUpload: false,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Order Submitted! 🎉",
      description: "We'll contact you within 24 hours to discuss details.",
    });
  };

  return (
    <PageLayout>
      <section className="bg-gradient-to-r from-pink-100 via-purple-100 to-blue-100 py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold mb-6 animate-fade-in">
            Custom Order 🎨
          </h1>
          <p className="text-xl text-gray-700 mb-8 max-w-2xl mx-auto">
            Create the cake of your dreams - we'll bring your vision to life
          </p>
        </div>
      </section>

      <div className="container mx-auto px-4 py-4">
        <div className="flex gap-2 text-sm text-gray-600">
          <Link to="/" className="hover:text-pink-500">Home</Link>
          <span>/</span>
          <span className="text-gray-900 font-medium">Custom Order</span>
        </div>
      </div>

      <section className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Order Form */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle>Order Details</CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Contact Information */}
                  <div className="space-y-4">
                    <h3 className="font-bold text-lg">Contact Information</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="name">Full Name *</Label>
                        <Input id="name" required value={formData.name} 
                          onChange={(e) => setFormData({...formData, name: e.target.value})} />
                      </div>
                      <div>
                        <Label htmlFor="phone">Phone *</Label>
                        <Input id="phone" type="tel" required value={formData.phone}
                          onChange={(e) => setFormData({...formData, phone: e.target.value})} />
                      </div>
                      <div className="md:col-span-2">
                        <Label htmlFor="email">Email</Label>
                        <Input id="email" type="email" value={formData.email}
                          onChange={(e) => setFormData({...formData, email: e.target.value})} />
                      </div>
                    </div>
                  </div>

                  {/* Cake Details */}
                  <div className="space-y-4">
                    <h3 className="font-bold text-lg">Cake Details</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="type">Cake Type *</Label>
                        <Select value={formData.cakeType} onValueChange={(v) => setFormData({...formData, cakeType: v})}>
                          <SelectTrigger id="type">
                            <SelectValue placeholder="Select type" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="wedding">Wedding Cake</SelectItem>
                            <SelectItem value="birthday">Birthday Cake</SelectItem>
                            <SelectItem value="corporate">Corporate Cake</SelectItem>
                            <SelectItem value="other">Other</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div>
                        <Label htmlFor="size">Size/Weight *</Label>
                        <Select value={formData.size} onValueChange={(v) => setFormData({...formData, size: v})}>
                          <SelectTrigger id="size">
                            <SelectValue placeholder="Select size" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="1kg">1 kg (6-8 people)</SelectItem>
                            <SelectItem value="2kg">2 kg (12-15 people)</SelectItem>
                            <SelectItem value="3kg">3 kg (18-20 people)</SelectItem>
                            <SelectItem value="4kg+">4+ kg</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div>
                        <Label htmlFor="flavor">Cake Flavor</Label>
                        <Select value={formData.flavor} onValueChange={(v) => setFormData({...formData, flavor: v})}>
                          <SelectTrigger id="flavor">
                            <SelectValue placeholder="Select flavor" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="vanilla">Vanilla</SelectItem>
                            <SelectItem value="chocolate">Chocolate</SelectItem>
                            <SelectItem value="red-velvet">Red Velvet</SelectItem>
                            <SelectItem value="lemon">Lemon</SelectItem>
                            <SelectItem value="other">Other</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div>
                        <Label htmlFor="filling">Filling</Label>
                        <Select value={formData.filling} onValueChange={(v) => setFormData({...formData, filling: v})}>
                          <SelectTrigger id="filling">
                            <SelectValue placeholder="Select filling" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="cream">Cream</SelectItem>
                            <SelectItem value="fruit">Fruit</SelectItem>
                            <SelectItem value="caramel">Caramel</SelectItem>
                            <SelectItem value="chocolate">Chocolate Ganache</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                  </div>

                  {/* Design & Decoration */}
                  <div className="space-y-4">
                    <h3 className="font-bold text-lg">Design & Decoration</h3>
                    <div>
                      <Label htmlFor="design">Describe Your Vision</Label>
                      <Textarea 
                        id="design" 
                        rows={4} 
                        placeholder="Tell us about colors, themes, decorations you'd like..."
                        value={formData.design}
                        onChange={(e) => setFormData({...formData, design: e.target.value})}
                      />
                    </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox 
                        id="photo" 
                        checked={formData.photoUpload}
                        onCheckedChange={(checked) => setFormData({...formData, photoUpload: checked as boolean})}
                      />
                      <Label htmlFor="photo">I have reference photos to share</Label>
                    </div>
                  </div>

                  {/* Date & Budget */}
                  <div className="space-y-4">
                    <h3 className="font-bold text-lg">Delivery & Budget</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="date">Delivery Date *</Label>
                        <Input 
                          id="date" 
                          type="date" 
                          required
                          value={formData.date}
                          onChange={(e) => setFormData({...formData, date: e.target.value})}
                        />
                      </div>
                      <div>
                        <Label>Budget Range</Label>
                        <RadioGroup value={formData.budget} onValueChange={(v) => setFormData({...formData, budget: v})}>
                          <div className="flex items-center space-x-2">
                            <RadioGroupItem value="5000" id="b1" />
                            <Label htmlFor="b1">Up to 5,000₽</Label>
                          </div>
                          <div className="flex items-center space-x-2">
                            <RadioGroupItem value="10000" id="b2" />
                            <Label htmlFor="b2">5,000₽ - 10,000₽</Label>
                          </div>
                          <div className="flex items-center space-x-2">
                            <RadioGroupItem value="15000" id="b3" />
                            <Label htmlFor="b3">10,000₽ - 15,000₽</Label>
                          </div>
                          <div className="flex items-center space-x-2">
                            <RadioGroupItem value="15000+" id="b4" />
                            <Label htmlFor="b4">15,000₽+</Label>
                          </div>
                        </RadioGroup>
                      </div>
                    </div>
                  </div>

                  {/* Additional Info */}
                  <div>
                    <Label htmlFor="additional">Additional Information</Label>
                    <Textarea 
                      id="additional" 
                      rows={3}
                      placeholder="Allergies, dietary restrictions, special requests..."
                      value={formData.additionalInfo}
                      onChange={(e) => setFormData({...formData, additionalInfo: e.target.value})}
                    />
                  </div>

                  <Button type="submit" size="lg" className="w-full bg-pink-500 hover:bg-pink-600">
                    Submit Order Request 🎉
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>How It Works</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex gap-3">
                  <div className="text-2xl">1️⃣</div>
                  <div>
                    <h4 className="font-bold mb-1">Fill the Form</h4>
                    <p className="text-sm text-gray-600">Tell us about your dream cake</p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <div className="text-2xl">2️⃣</div>
                  <div>
                    <h4 className="font-bold mb-1">We Contact You</h4>
                    <p className="text-sm text-gray-600">Within 24 hours to discuss details</p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <div className="text-2xl">3️⃣</div>
                  <div>
                    <h4 className="font-bold mb-1">Design & Quote</h4>
                    <p className="text-sm text-gray-600">We create a design and provide pricing</p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <div className="text-2xl">4️⃣</div>
                  <div>
                    <h4 className="font-bold mb-1">We Bake & Deliver</h4>
                    <p className="text-sm text-gray-600">Your perfect cake arrives on time</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-pink-50 to-purple-50">
              <CardContent className="pt-6">
                <div className="text-center mb-4">
                  <div className="text-4xl mb-2">📞</div>
                  <h3 className="font-bold mb-2">Prefer to Call?</h3>
                  <p className="text-2xl font-bold text-pink-600 mb-1">+7 (999) 123-45-67</p>
                  <p className="text-sm text-gray-600">Mon-Sun: 9:00 - 21:00</p>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Need Inspiration?</CardTitle>
              </CardHeader>
              <CardContent>
                <Link to="/gallery">
                  <Button variant="outline" className="w-full mb-2">
                    View Gallery 📸
                  </Button>
                </Link>
                <Link to="/cakes">
                  <Button variant="outline" className="w-full">
                    Browse Catalog 🎂
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </PageLayout>
  );
};

export default CustomOrderPage;
