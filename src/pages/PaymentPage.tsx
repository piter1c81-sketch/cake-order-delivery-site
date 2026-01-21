import { Link } from 'react-router-dom';
import PageLayout from '@/components/PageLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

const PaymentPage = () => {
  return (
    <PageLayout>
      <section className="bg-gradient-to-r from-green-100 via-blue-100 to-purple-100 py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold mb-6 animate-fade-in">Payment Methods 💳</h1>
          <p className="text-xl text-gray-700 max-w-2xl mx-auto">
            Secure and convenient payment options for your orders
          </p>
        </div>
      </section>

      <div className="container mx-auto px-4 py-4">
        <div className="flex gap-2 text-sm text-gray-600">
          <Link to="/" className="hover:text-pink-500">Home</Link>
          <span>/</span>
          <span className="text-gray-900 font-medium">Payment</span>
        </div>
      </div>

      <section className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          <Card>
            <CardHeader>
              <div className="text-5xl mb-2 text-center">💳</div>
              <CardTitle className="text-center">Bank Cards</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-gray-600">
                <li className="flex items-center gap-2">
                  <span className="text-green-500">✓</span>
                  <span>Visa</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-green-500">✓</span>
                  <span>Mastercard</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-green-500">✓</span>
                  <span>МИР</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-green-500">✓</span>
                  <span>Maestro</span>
                </li>
              </ul>
              <p className="text-sm text-gray-500 mt-4">Online payment or on delivery</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <div className="text-5xl mb-2 text-center">💵</div>
              <CardTitle className="text-center">Cash</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600 mb-4">Pay with cash on delivery or at pickup</p>
              <ul className="space-y-2 text-sm text-gray-600">
                <li>• Available for all orders</li>
                <li>• Payment upon receipt</li>
                <li>• Change provided</li>
                <li>• Receipt included</li>
              </ul>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <div className="text-5xl mb-2 text-center">📱</div>
              <CardTitle className="text-center">Digital Wallets</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-gray-600">
                <li className="flex items-center gap-2">
                  <span className="text-green-500">✓</span>
                  <span>Apple Pay</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-green-500">✓</span>
                  <span>Google Pay</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-green-500">✓</span>
                  <span>Samsung Pay</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-green-500">✓</span>
                  <span>SBP (Fast Payment System)</span>
                </li>
              </ul>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <div className="text-5xl mb-2 text-center">🏢</div>
              <CardTitle className="text-center">Bank Transfer</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600 mb-4">For corporate and large orders</p>
              <ul className="space-y-2 text-sm text-gray-600">
                <li>• Invoice provided</li>
                <li>• VAT included</li>
                <li>• All documents</li>
                <li>• Net 7-14 days</li>
              </ul>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <div className="text-5xl mb-2 text-center">💰</div>
              <CardTitle className="text-center">Installments</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600 mb-4">Interest-free installment plans available</p>
              <ul className="space-y-2 text-sm text-gray-600">
                <li>• Orders over 10,000₽</li>
                <li>• 3-6 month terms</li>
                <li>• Quick approval</li>
                <li>• No hidden fees</li>
              </ul>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <div className="text-5xl mb-2 text-center">🎁</div>
              <CardTitle className="text-center">Gift Cards</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600 mb-4">Pay with our gift cards</p>
              <ul className="space-y-2 text-sm text-gray-600">
                <li>• Full or partial payment</li>
                <li>• No expiration date</li>
                <li>• Transferable</li>
                <li>• Check balance online</li>
              </ul>
            </CardContent>
          </Card>
        </div>

        <Card className="mb-12">
          <CardHeader>
            <CardTitle>Payment Security 🔒</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h3 className="font-bold mb-3">Secure Transactions</h3>
                <ul className="space-y-2 text-gray-600">
                  <li className="flex items-center gap-2">
                    <span className="text-green-500">✓</span>
                    <span>SSL Encryption</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-green-500">✓</span>
                    <span>PCI DSS Certified</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-green-500">✓</span>
                    <span>3D Secure verification</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-green-500">✓</span>
                    <span>Secure payment gateway</span>
                  </li>
                </ul>
              </div>
              <div>
                <h3 className="font-bold mb-3">Your Protection</h3>
                <ul className="space-y-2 text-gray-600">
                  <li className="flex items-center gap-2">
                    <span className="text-green-500">✓</span>
                    <span>No card data stored</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-green-500">✓</span>
                    <span>Fraud protection</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-green-500">✓</span>
                    <span>Money-back guarantee</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-green-500">✓</span>
                    <span>Instant confirmation</span>
                  </li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="mb-12">
          <CardHeader>
            <CardTitle>Refund Policy 💸</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <p className="text-gray-700">
                We want you to be completely satisfied with your purchase. Here's our refund policy:
              </p>
              <div className="space-y-3">
                <div className="flex gap-3">
                  <span className="font-bold">✓</span>
                  <p className="text-gray-600">Full refund if canceled 48+ hours before delivery</p>
                </div>
                <div className="flex gap-3">
                  <span className="font-bold">✓</span>
                  <p className="text-gray-600">50% refund if canceled 24-48 hours before delivery</p>
                </div>
                <div className="flex gap-3">
                  <span className="font-bold">✓</span>
                  <p className="text-gray-600">Full refund if cake doesn't match order specifications</p>
                </div>
                <div className="flex gap-3">
                  <span className="font-bold">✓</span>
                  <p className="text-gray-600">Refunds processed within 5-7 business days</p>
                </div>
              </div>
            </CardContent>
          </Card>

        <Card className="bg-gradient-to-r from-green-100 to-blue-100">
          <CardContent className="py-12 text-center">
            <h2 className="text-3xl font-bold mb-4">Have Questions About Payment? 💬</h2>
            <p className="text-lg text-gray-700 mb-6">Our support team is here to help</p>
            <div className="flex gap-4 justify-center flex-wrap">
              <Link to="/contacts">
                <Button size="lg" className="bg-green-600 hover:bg-green-700">
                  Contact Support
                </Button>
              </Link>
              <Link to="/faq">
                <Button size="lg" variant="outline">
                  View FAQ
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </section>
    </PageLayout>
  );
};

export default PaymentPage;
