import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import CakesPage from "./pages/CakesPage";
import WeddingCakesPage from "./pages/WeddingCakesPage";
import BirthdayCakesPage from "./pages/BirthdayCakesPage";
import CorporateCakesPage from "./pages/CorporateCakesPage";
import CupcakesPage from "./pages/CupcakesPage";
import DessertsPage from "./pages/DessertsPage";
import CustomOrderPage from "./pages/CustomOrderPage";
import CakeDetailsPage from "./pages/CakeDetailsPage";
import AboutPage from "./pages/AboutPage";
import GalleryPage from "./pages/GalleryPage";
import DeliveryPage from "./pages/DeliveryPage";
import PaymentPage from "./pages/PaymentPage";
import ContactsPage from "./pages/ContactsPage";
import ReviewsPage from "./pages/ReviewsPage";
import BlogPage from "./pages/BlogPage";
import BlogPostPage from "./pages/BlogPostPage";
import PromotionsPage from "./pages/PromotionsPage";
import FAQPage from "./pages/FAQPage";
import CartPage from "./pages/CartPage";
import OrderPage from "./pages/OrderPage";
import CakeConstructorPage from "./pages/CakeConstructorPage";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/cakes" element={<CakesPage />} />
          <Route path="/cakes/wedding" element={<WeddingCakesPage />} />
          <Route path="/cakes/birthday" element={<BirthdayCakesPage />} />
          <Route path="/cakes/corporate" element={<CorporateCakesPage />} />
          <Route path="/cupcakes" element={<CupcakesPage />} />
          <Route path="/desserts" element={<DessertsPage />} />
          <Route path="/custom-order" element={<CustomOrderPage />} />
          <Route path="/cake/:id" element={<CakeDetailsPage />} />
          <Route path="/constructor" element={<CakeConstructorPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/gallery" element={<GalleryPage />} />
          <Route path="/delivery" element={<DeliveryPage />} />
          <Route path="/payment" element={<PaymentPage />} />
          <Route path="/contacts" element={<ContactsPage />} />
          <Route path="/reviews" element={<ReviewsPage />} />
          <Route path="/blog" element={<BlogPage />} />
          <Route path="/blog/:id" element={<BlogPostPage />} />
          <Route path="/promotions" element={<PromotionsPage />} />
          <Route path="/faq" element={<FAQPage />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="/order" element={<OrderPage />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
