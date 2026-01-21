import { useState } from 'react';
import { Link } from 'react-router-dom';
import PageLayout from '@/components/PageLayout';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Checkbox } from '@/components/ui/checkbox';
import { useToast } from '@/hooks/use-toast';

const CakeConstructorPage = () => {
  const { toast } = useToast();
  const [config, setConfig] = useState({
    size: '2kg',
    shape: 'round',
    layers: 2,
    sponge: 'vanilla',
    filling: 'cream',
    frosting: 'buttercream',
    color: 'white',
    decorations: [] as string[],
    message: '',
  });

  const prices = {
    size: { '1kg': 3000, '2kg': 5500, '3kg': 8000, '4kg': 10000 },
    shape: { round: 0, square: 200, heart: 500, custom: 800 },
    layers: { 1: 0, 2: 500, 3: 1000, 4: 1500 },
    sponge: { vanilla: 0, chocolate: 200, red_velvet: 400, lemon: 300 },
    filling: { cream: 0, fruit: 300, caramel: 400, chocolate: 400 },
    frosting: { buttercream: 0, fondant: 600, ganache: 500, whipped: 200 },
    decorations: { flowers: 800, berries: 500, chocolate: 400, gold: 1200, macarons: 600 },
  };

  const calculateTotal = () => {
    let total = prices.size[config.size as keyof typeof prices.size];
    total += prices.shape[config.shape as keyof typeof prices.shape];
    total += prices.layers[config.layers as keyof typeof prices.layers];
    total += prices.sponge[config.sponge as keyof typeof prices.sponge];
    total += prices.filling[config.filling as keyof typeof prices.filling];
    total += prices.frosting[config.frosting as keyof typeof prices.frosting];
    config.decorations.forEach(dec => {
      total += prices.decorations[dec as keyof typeof prices.decorations];
    });
    return total;
  };

  const toggleDecoration = (dec: string) => {
    if (config.decorations.includes(dec)) {
      setConfig({...config, decorations: config.decorations.filter(d => d !== dec)});
    } else {
      setConfig({...config, decorations: [...config.decorations, dec]});
    }
  };

  const handleAddToCart = () => {
    toast({
      title: "Added to Cart! 🎉",
      description: `Your custom cake (${calculateTotal().toLocaleString()}₽) has been added`,
    });
  };

  return (
    <PageLayout>
      <section className="bg-gradient-to-r from-pink-100 via-purple-100 to-yellow-100 py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold mb-6 animate-fade-in">
            Cake Constructor 🏗️
          </h1>
          <p className="text-xl text-gray-700 mb-8 max-w-2xl mx-auto">
            Design your perfect cake step by step
          </p>
        </div>
      </section>

      <div className="container mx-auto px-4 py-4">
        <div className="flex gap-2 text-sm text-gray-600">
          <Link to="/" className="hover:text-pink-500">Home</Link>
          <span>/</span>
          <span className="text-gray-900 font-medium">Cake Constructor</span>
        </div>
      </div>

      <section className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>1. Choose Size 📏</CardTitle>
              </CardHeader>
              <CardContent>
                <RadioGroup value={config.size} onValueChange={(v) => setConfig({...config, size: v})}>
                  <div className="grid grid-cols-2 gap-4">
                    {Object.entries(prices.size).map(([size, price]) => (
                      <div key={size} className="flex items-center space-x-2 p-4 border rounded hover:bg-gray-50">
                        <RadioGroupItem value={size} id={`size-${size}`} />
                        <Label htmlFor={`size-${size}`} className="flex-1 cursor-pointer">
                          <div className="font-bold">{size}</div>
                          <div className="text-sm text-gray-600">
                            {size === '1kg' && '6-8 people'}
                            {size === '2kg' && '12-15 people'}
                            {size === '3kg' && '18-20 people'}
                            {size === '4kg' && '24-30 people'}
                          </div>
                        </Label>
                        <span className="font-bold">{price}₽</span>
                      </div>
                    ))}
                  </div>
                </RadioGroup>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>2. Choose Shape 🔷</CardTitle>
              </CardHeader>
              <CardContent>
                <RadioGroup value={config.shape} onValueChange={(v) => setConfig({...config, shape: v})}>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="flex items-center space-x-2 p-4 border rounded hover:bg-gray-50">
                      <RadioGroupItem value="round" id="shape-round" />
                      <Label htmlFor="shape-round" className="flex-1 cursor-pointer">
                        <div className="font-bold">⭕ Round</div>
                        <div className="text-sm text-gray-600">Classic shape</div>
                      </Label>
                      <span>Free</span>
                    </div>
                    <div className="flex items-center space-x-2 p-4 border rounded hover:bg-gray-50">
                      <RadioGroupItem value="square" id="shape-square" />
                      <Label htmlFor="shape-square" className="flex-1 cursor-pointer">
                        <div className="font-bold">◼️ Square</div>
                        <div className="text-sm text-gray-600">Modern look</div>
                      </Label>
                      <span>+200₽</span>
                    </div>
                    <div className="flex items-center space-x-2 p-4 border rounded hover:bg-gray-50">
                      <RadioGroupItem value="heart" id="shape-heart" />
                      <Label htmlFor="shape-heart" className="flex-1 cursor-pointer">
                        <div className="font-bold">❤️ Heart</div>
                        <div className="text-sm text-gray-600">Perfect for love</div>
                      </Label>
                      <span>+500₽</span>
                    </div>
                    <div className="flex items-center space-x-2 p-4 border rounded hover:bg-gray-50">
                      <RadioGroupItem value="custom" id="shape-custom" />
                      <Label htmlFor="shape-custom" className="flex-1 cursor-pointer">
                        <div className="font-bold">✨ Custom</div>
                        <div className="text-sm text-gray-600">Any shape you want</div>
                      </Label>
                      <span>+800₽</span>
                    </div>
                  </div>
                </RadioGroup>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>3. Number of Layers 🍰</CardTitle>
              </CardHeader>
              <CardContent>
                <RadioGroup value={config.layers.toString()} onValueChange={(v) => setConfig({...config, layers: parseInt(v)})}>
                  <div className="grid grid-cols-4 gap-4">
                    {[1, 2, 3, 4].map((num) => (
                      <div key={num} className="flex items-center space-x-2 p-4 border rounded hover:bg-gray-50 flex-col">
                        <RadioGroupItem value={num.toString()} id={`layers-${num}`} />
                        <Label htmlFor={`layers-${num}`} className="cursor-pointer text-center">
                          <div className="font-bold text-2xl mb-1">{num}</div>
                          <div className="text-xs">
                            {num === 1 ? 'Free' : `+${prices.layers[num as keyof typeof prices.layers]}₽`}
                          </div>
                        </Label>
                      </div>
                    ))}
                  </div>
                </RadioGroup>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>4. Sponge Flavor 🎂</CardTitle>
              </CardHeader>
              <CardContent>
                <RadioGroup value={config.sponge} onValueChange={(v) => setConfig({...config, sponge: v})}>
                  <div className="space-y-2">
                    <div className="flex items-center space-x-2 p-3 border rounded hover:bg-gray-50">
                      <RadioGroupItem value="vanilla" id="sponge-vanilla" />
                      <Label htmlFor="sponge-vanilla" className="flex-1 cursor-pointer">Vanilla</Label>
                      <span>Free</span>
                    </div>
                    <div className="flex items-center space-x-2 p-3 border rounded hover:bg-gray-50">
                      <RadioGroupItem value="chocolate" id="sponge-chocolate" />
                      <Label htmlFor="sponge-chocolate" className="flex-1 cursor-pointer">Chocolate</Label>
                      <span>+200₽</span>
                    </div>
                    <div className="flex items-center space-x-2 p-3 border rounded hover:bg-gray-50">
                      <RadioGroupItem value="red_velvet" id="sponge-red" />
                      <Label htmlFor="sponge-red" className="flex-1 cursor-pointer">Red Velvet</Label>
                      <span>+400₽</span>
                    </div>
                    <div className="flex items-center space-x-2 p-3 border rounded hover:bg-gray-50">
                      <RadioGroupItem value="lemon" id="sponge-lemon" />
                      <Label htmlFor="sponge-lemon" className="flex-1 cursor-pointer">Lemon</Label>
                      <span>+300₽</span>
                    </div>
                  </div>
                </RadioGroup>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>5. Filling 🍓</CardTitle>
              </CardHeader>
              <CardContent>
                <RadioGroup value={config.filling} onValueChange={(v) => setConfig({...config, filling: v})}>
                  <div className="space-y-2">
                    <div className="flex items-center space-x-2 p-3 border rounded hover:bg-gray-50">
                      <RadioGroupItem value="cream" id="filling-cream" />
                      <Label htmlFor="filling-cream" className="flex-1 cursor-pointer">Cream</Label>
                      <span>Free</span>
                    </div>
                    <div className="flex items-center space-x-2 p-3 border rounded hover:bg-gray-50">
                      <RadioGroupItem value="fruit" id="filling-fruit" />
                      <Label htmlFor="filling-fruit" className="flex-1 cursor-pointer">Fresh Fruit</Label>
                      <span>+300₽</span>
                    </div>
                    <div className="flex items-center space-x-2 p-3 border rounded hover:bg-gray-50">
                      <RadioGroupItem value="caramel" id="filling-caramel" />
                      <Label htmlFor="filling-caramel" className="flex-1 cursor-pointer">Salted Caramel</Label>
                      <span>+400₽</span>
                    </div>
                    <div className="flex items-center space-x-2 p-3 border rounded hover:bg-gray-50">
                      <RadioGroupItem value="chocolate" id="filling-chocolate" />
                      <Label htmlFor="filling-chocolate" className="flex-1 cursor-pointer">Chocolate Ganache</Label>
                      <span>+400₽</span>
                    </div>
                  </div>
                </RadioGroup>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>6. Frosting Type 🎨</CardTitle>
              </CardHeader>
              <CardContent>
                <RadioGroup value={config.frosting} onValueChange={(v) => setConfig({...config, frosting: v})}>
                  <div className="space-y-2">
                    <div className="flex items-center space-x-2 p-3 border rounded hover:bg-gray-50">
                      <RadioGroupItem value="buttercream" id="frost-buttercream" />
                      <Label htmlFor="frost-buttercream" className="flex-1 cursor-pointer">Buttercream</Label>
                      <span>Free</span>
                    </div>
                    <div className="flex items-center space-x-2 p-3 border rounded hover:bg-gray-50">
                      <RadioGroupItem value="fondant" id="frost-fondant" />
                      <Label htmlFor="frost-fondant" className="flex-1 cursor-pointer">Fondant (smooth finish)</Label>
                      <span>+600₽</span>
                    </div>
                    <div className="flex items-center space-x-2 p-3 border rounded hover:bg-gray-50">
                      <RadioGroupItem value="ganache" id="frost-ganache" />
                      <Label htmlFor="frost-ganache" className="flex-1 cursor-pointer">Chocolate Ganache</Label>
                      <span>+500₽</span>
                    </div>
                    <div className="flex items-center space-x-2 p-3 border rounded hover:bg-gray-50">
                      <RadioGroupItem value="whipped" id="frost-whipped" />
                      <Label htmlFor="frost-whipped" className="flex-1 cursor-pointer">Whipped Cream</Label>
                      <span>+200₽</span>
                    </div>
                  </div>
                </RadioGroup>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>7. Decorations 💐</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {Object.entries(prices.decorations).map(([dec, price]) => (
                    <div key={dec} className="flex items-center space-x-2 p-3 border rounded hover:bg-gray-50">
                      <Checkbox 
                        id={`dec-${dec}`}
                        checked={config.decorations.includes(dec)}
                        onCheckedChange={() => toggleDecoration(dec)}
                      />
                      <Label htmlFor={`dec-${dec}`} className="flex-1 cursor-pointer capitalize">
                        {dec === 'flowers' && '🌸 Fresh Flowers'}
                        {dec === 'berries' && '🍓 Fresh Berries'}
                        {dec === 'chocolate' && '🍫 Chocolate Decorations'}
                        {dec === 'gold' && '✨ Gold Accents'}
                        {dec === 'macarons' && '🍪 Macarons'}
                      </Label>
                      <span>+{price}₽</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          <div>
            <Card className="sticky top-4">
              <CardHeader>
                <CardTitle>Your Cake Preview 🎂</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="bg-gradient-to-br from-pink-100 to-purple-100 p-8 rounded-lg text-center">
                  <div className="text-8xl mb-4">🎂</div>
                  <p className="text-sm text-gray-600">Your custom cake visualization</p>
                </div>

                <div className="space-y-2 text-sm">
                  <h3 className="font-bold mb-3">Configuration:</h3>
                  <div className="flex justify-between">
                    <span>Size:</span>
                    <span className="font-bold">{config.size}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Shape:</span>
                    <span className="font-bold capitalize">{config.shape}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Layers:</span>
                    <span className="font-bold">{config.layers}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Sponge:</span>
                    <span className="font-bold capitalize">{config.sponge.replace('_', ' ')}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Filling:</span>
                    <span className="font-bold capitalize">{config.filling}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Frosting:</span>
                    <span className="font-bold capitalize">{config.frosting}</span>
                  </div>
                  {config.decorations.length > 0 && (
                    <div>
                      <span>Decorations:</span>
                      <div className="mt-1 flex flex-wrap gap-1">
                        {config.decorations.map(dec => (
                          <span key={dec} className="text-xs bg-pink-100 px-2 py-1 rounded capitalize">
                            {dec}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                <div className="border-t pt-4">
                  <div className="flex justify-between text-2xl font-bold mb-4">
                    <span>Total:</span>
                    <span className="text-pink-600">{calculateTotal().toLocaleString()}₽</span>
                  </div>
                  <Button 
                    className="w-full mb-2 bg-pink-500 hover:bg-pink-600" 
                    size="lg"
                    onClick={handleAddToCart}
                  >
                    Add to Cart 🛒
                  </Button>
                  <Link to="/custom-order">
                    <Button variant="outline" className="w-full">
                      Need Help? Contact Us 💬
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </PageLayout>
  );
};

export default CakeConstructorPage;
