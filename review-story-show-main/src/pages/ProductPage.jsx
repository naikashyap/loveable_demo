// ProductPage.jsx

import { useState, useEffect } from 'react';
import { Star, ShoppingCart, Heart, Share2, ChevronLeft, ChevronRight, Plus, LogOut } from 'lucide-react';
import { Button } from '../components/ui/button'; // Adjusted path
import { Badge } from '../components/ui/badge'; // Adjusted path
import StoryWidget from '../components/StoryWidget'; // Adjusted path
import UploadStoryModal from '../components/UploadStoryModal'; // Adjusted path
import { mockStories } from '../data/mockStories'; // Adjusted path
// REMOVED: import { supabase } from '@/integrations/supabase/client';
import { useNavigate } from 'react-router-dom';
import { useToast } from '../hooks/use-toast'; // Adjusted path

const ProductPage = () => {
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);
  const [refreshStories, setRefreshStories] = useState(0);
  // Mock isAuthenticated state for local development
  const [isAuthenticated, setIsAuthenticated] = useState(true); 
  const navigate = useNavigate();
  const { toast } = useToast();

  // MOCK: Replace Supabase useEffect with simple mock
  useEffect(() => {
    // In a local environment, we can set isAuthenticated to true by default 
    // to allow testing the upload modal, or set it via local storage/context.
    // For now, we keep it true to test the "Share Your Story" button.
    console.log("MOCK: Supabase auth listener removed. Assuming user is logged in for testing.");
  }, []);

  const handleLogout = async () => {
    // MOCK: Replace supabase.auth.signOut()
    console.log("MOCK: User logged out locally.");
    toast({
      title: 'Logged out',
      description: 'You have been logged out successfully (MOCK).',
    });
    setIsAuthenticated(false);
    navigate('/auth');
  };

  const handleUploadClick = () => {
    if (!isAuthenticated) {
      toast({
        title: 'Login required',
        description: 'Please log in to share your story',
        variant: 'destructive',
      });
      navigate('/auth');
      return;
    }
    setIsUploadModalOpen(true);
  };

  const handleStoryUploaded = () => {
    // Incrementing refreshStories simulates data being re-fetched/updated.
    setRefreshStories(prev => prev + 1);
    toast({
      title: 'Story Shared',
      description: 'Your story has been uploaded and will be displayed (MOCK).',
    });
  };

  const productImages = [
    'https://images.unsplash.com/photo-1541643600914-78b084683601?w=800&h=800&fit=crop',
    'https://images.unsplash.com/photo-1523293182086-7651a899d37f?w=800&h=800&fit=crop',
    'https://images.unsplash.com/photo-1563170351-be82bc888aa4?w=800&h=800&fit=crop',
    'https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?w=800&h=800&fit=crop',
  ];

  const product = {
    name: 'Premium Luxury Perfume',
    subtitle: 'Eau De Parfum',
    notes: 'Ambergris | Lemon | Musk',
    rating: 4.8,
    reviewCount: 1105,
    originalPrice: 899,
    salePrice: 449,
    discount: 51,
  };

  const features = [
    { title: 'Long-Lasting', description: '8-10 hours of fragrance' },
    { title: 'Premium Quality', description: 'Crafted with finest ingredients' },
    { title: 'Versatile', description: 'Perfect for any occasion' },
    { title: 'Gift Ready', description: 'Elegant packaging included' },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-16 items-center justify-between">
          <a href="/" className="font-bold text-xl text-foreground hover:text-primary transition-colors">
            LuxeFragrance
          </a>
          <nav className="flex items-center gap-6">
            <a href="/" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
              Shop
            </a>
            <a href="/" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
              Collections
            </a>
            <a href="/" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
              About
            </a>
            {isAuthenticated ? (
              <Button variant="ghost" size="sm" onClick={handleLogout}>
                <LogOut className="w-4 h-4 mr-2" />
                Logout
              </Button>
            ) : (
              <Button variant="default" size="sm" onClick={() => navigate('/auth')}>
                Login
              </Button>
            )}
          </nav>
        </div>
      </header>

      {/* Product Section */}
      <main className="container py-8 md:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 mb-16">
          {/* Product Images */}
          <div className="space-y-4">
            <div className="relative aspect-square rounded-2xl overflow-hidden bg-muted group">
              <Badge className="absolute top-4 left-4 z-10 bg-primary text-primary-foreground">
                Bestseller
              </Badge>
              <Badge className="absolute top-4 right-4 z-10 bg-destructive text-destructive-foreground">
                {product.discount}% OFF
              </Badge>
              <img
                src={productImages[selectedImage]}
                alt={product.name}
                className="w-full h-full object-cover"
              />
              <Button
                variant="ghost"
                size="icon"
                className="absolute left-2 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity bg-background/80 backdrop-blur"
                onClick={() => setSelectedImage((selectedImage - 1 + productImages.length) % productImages.length)}
              >
                <ChevronLeft className="h-6 w-6" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className="absolute right-2 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity bg-background/80 backdrop-blur"
                onClick={() => setSelectedImage((selectedImage + 1) % productImages.length)}
              >
                <ChevronRight className="h-6 w-6" />
              </Button>
            </div>
            <div className="grid grid-cols-4 gap-4">
              {productImages.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedImage(idx)}
                  className={`aspect-square rounded-lg overflow-hidden border-2 transition-all ${
                    selectedImage === idx ? 'border-primary' : 'border-transparent hover:border-border'
                  }`}
                >
                  <img src={img} alt={`Product ${idx + 1}`} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>

          {/* Product Details */}
          <div className="space-y-6">
            <div>
              <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2">{product.name}</h1>
              <p className="text-muted-foreground text-lg mb-2">{product.subtitle}</p>
              <p className="text-sm text-muted-foreground">{product.notes}</p>
            </div>

            {/* Rating */}
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`w-5 h-5 ${
                      i < Math.floor(product.rating) ? 'fill-primary text-primary' : 'text-muted'
                    }`}
                  />
                ))}
              </div>
              <span className="font-semibold text-foreground">{product.rating}</span>
              <span className="text-muted-foreground">| ({product.reviewCount} Reviews)</span>
            </div>

            {/* Price */}
            <div className="flex items-baseline gap-3">
              <span className="text-4xl font-bold text-foreground">₹{product.salePrice}</span>
              <span className="text-xl text-muted-foreground line-through">₹{product.originalPrice}</span>
              <Badge variant="secondary" className="text-base">Save {product.discount}%</Badge>
            </div>

            {/* Quantity Selector */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">Quantity</label>
              <div className="flex items-center gap-3">
                <Button
                  variant="outline"
                  size="icon"
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                >
                  -
                </Button>
                <span className="w-12 text-center font-medium">{quantity}</span>
                <Button
                  variant="outline"
                  size="icon"
                  onClick={() => setQuantity(quantity + 1)}
                >
                  +
                </Button>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-3">
              <Button size="lg" className="flex-1 gap-2">
                <ShoppingCart className="w-5 h-5" />
                Add to Cart
              </Button>
              <Button size="lg" variant="outline">
                <Heart className="w-5 h-5" />
              </Button>
              <Button size="lg" variant="outline">
                <Share2 className="w-5 h-5" />
              </Button>
            </div>

            {/* Features */}
            <div className="grid grid-cols-2 gap-4 pt-6 border-t border-border">
              {features.map((feature, idx) => (
                <div key={idx} className="space-y-1">
                  <h3 className="font-semibold text-foreground">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Product Description */}
        <section className="mb-16">
          <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-6">About This Fragrance</h2>
          <div className="prose prose-neutral dark:prose-invert max-w-none">
            <p className="text-muted-foreground leading-relaxed">
              Experience the epitome of luxury with our Premium Luxury Perfume. Crafted for those who appreciate 
              the finer things in life, this exquisite fragrance combines top notes of fresh lemon with a heart of 
              sophisticated ambergris, all grounded by warm, sensual musk. Perfect for the modern professional, 
              this eau de parfum makes a bold statement while maintaining an air of refined elegance.
            </p>
            <p className="text-muted-foreground leading-relaxed mt-4">
              Each bottle is meticulously crafted using the finest ingredients sourced from around the world. 
              The long-lasting formula ensures you smell exceptional from morning meetings to evening events, 
              with a scent that evolves beautifully throughout the day.
            </p>
          </div>
        </section>

        {/* Customer Reviews with Reels */}
        <section className="mb-16">
          <div className="mb-8">
            <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-2">Customer Reviews</h2>
            <div className="flex items-center gap-6 mb-6">
              <div className="text-center">
                <div className="text-5xl font-bold text-foreground mb-1">{product.rating}</div>
                <div className="flex items-center gap-1 justify-center mb-1">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-4 h-4 ${
                        i < Math.floor(product.rating) ? 'fill-primary text-primary' : 'text-muted'
                      }`}
                    />
                  ))}
                </div>
                <p className="text-sm text-muted-foreground">Based on {product.reviewCount} reviews</p>
              </div>
              <div className="flex-1">
                <Button variant="outline" size="lg" className="w-full md:w-auto">
                  Write a Review
                </Button>
              </div>
            </div>
          </div>

          {/* Reels Section */}
          <div className="mb-12">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-semibold text-foreground">Customer Stories</h3>
              <Button
                onClick={handleUploadClick}
                size="lg"
                className="gap-2"
              >
                <Plus className="w-5 h-5" />
                Share Your Story
              </Button>
            </div>
            <p className="text-muted-foreground mb-6">
              See what our customers have to say about this fragrance in their own words
            </p>
            <StoryWidget 
              stories={mockStories} 
              layout="grid" 
              maxStories={8}
              refreshTrigger={refreshStories}
            />
          </div>

          {/* Sample Reviews */}
          <div className="space-y-6">
            <h3 className="text-xl font-semibold text-foreground">Recent Reviews</h3>
            {[
              { name: 'Aditya', title: 'Long-Lasting Aroma', review: 'Stays noticeable for hours without fading.' },
              { name: 'Rajat K.', title: 'Everyday Signature', review: 'This has become my go-to for daily office wear.' },
              { name: 'Vikrant J.', title: 'Strong Yet Subtle', review: 'Perfect balance of strength and smoothness in the fragrance.' },
            ].map((review, idx) => (
              <div key={idx} className="border border-border rounded-lg p-6">
                <div className="flex items-center gap-1 mb-2">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-primary text-primary" />
                  ))}
                </div>
                <h4 className="font-semibold text-foreground mb-1">{review.title}</h4>
                <p className="text-muted-foreground mb-2">{review.review}</p>
                <p className="text-sm text-muted-foreground">- {review.name}</p>
              </div>
            ))}
          </div>
        </section>
      </main>

      <UploadStoryModal 
        isOpen={isUploadModalOpen} 
        onClose={() => setIsUploadModalOpen(false)}
        onStoryUploaded={handleStoryUploaded}
      />

      {/* Footer */}
      <footer className="border-t border-border bg-muted/50">
        <div className="container py-8">
          <p className="text-center text-sm text-muted-foreground">
            © 2024 LuxeFragrance. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default ProductPage;