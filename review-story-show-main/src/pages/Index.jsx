// Index.jsx

import { useState } from 'react';
import { Link } from 'react-router-dom';        // ✅ NEW
import StoryWidget from '../components/StoryWidget';
import { mockStories } from '../data/mockStories';
import { Button } from '../components/ui/button';
import { Grid3x3, Rows3 } from 'lucide-react';

const Index = () => {
  const [layout, setLayout] = useState('slider');

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-40">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                Shoppable Stories
              </h1>
              <p className="text-sm sm:text-base text-muted-foreground mt-1">
                Customer reviews you can shop
              </p>
            </div>

            {/* Layout toggle */}
            <div className="flex gap-2 bg-muted p-1 rounded-lg">
              <Button
                variant={layout === 'slider' ? 'default' : 'ghost'}
                size="sm"
                onClick={() => setLayout('slider')}
                className="gap-2"
              >
                <Rows3 className="w-4 h-4" />
                <span className="hidden sm:inline">Slider</span>
              </Button>
              <Button
                variant={layout === 'grid' ? 'default' : 'ghost'}
                size="sm"
                onClick={() => setLayout('grid')}
                className="gap-2"
              >
                <Grid3x3 className="w-4 h-4" />
                <span className="hidden sm:inline">Grid</span>
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Hero section */}
      <section className="py-12 px-4">
        <div className="container mx-auto text-center max-w-3xl">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
            Real Customers,{' '}
            <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              Real Stories
            </span>
          </h2>
          <p className="text-lg text-muted-foreground mb-6">
            Discover authentic reviews from customers just like you. Tap any story to
            see products in action and shop instantly.
          </p>

          {/* ✅ Use Link instead of <a> */}
          <Link to="/product">
            <Button size="lg" className="gap-2">
              View Product Page Demo
            </Button>
          </Link>
        </div>
      </section>

      {/* Story widget */}
      <section className="pb-16">
        <div className="container mx-auto">
          <StoryWidget stories={mockStories} layout={layout} />
        </div>
      </section>

      {/* Features section */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <div className="text-center">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-secondary mx-auto mb-4 flex items-center justify-center">
                <span className="text-2xl">👥</span>
              </div>
              <h3 className="font-semibold mb-2">Authentic Reviews</h3>
              <p className="text-sm text-muted-foreground">
                Real photos and videos from verified customers
              </p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-secondary mx-auto mb-4 flex items-center justify-center">
                <span className="text-2xl">🛍️</span>
              </div>
              <h3 className="font-semibold mb-2">Shop Instantly</h3>
              <p className="text-sm text-muted-foreground">
                Tap products in stories to view or add to cart
              </p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-secondary mx-auto mb-4 flex items-center justify-center">
                <span className="text-2xl">📱</span>
              </div>
              <h3 className="font-semibold mb-2">Mobile-First</h3>
              <p className="text-sm text-muted-foreground">
                Seamless experience on any device, just like social media
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 border-t border-border">
        <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
          <p>Shoppable Stories Widget • Built with React & Framer Motion</p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
