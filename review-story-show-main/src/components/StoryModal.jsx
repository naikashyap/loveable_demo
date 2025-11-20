// StoryModal.jsx

import { useEffect, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useSwipeable } from 'react-swipeable';
import { X, ChevronLeft, ChevronRight, Star, Trash2, Eye } from 'lucide-react';

import ProductTag from './ProductTag';
import { Button } from './ui/button';
import { useToast } from '../hooks/use-toast'; 
import { AspectRatio } from './ui/aspect-ratio';

const STORY_DURATION = 5000; // 5 seconds per story

// Removed interface StoryModalProps
const StoryModal = ({
  stories,
  initialIndex,
  onClose,
  onStoryChange,
  onStoryDeleted,
}) => {
  const [currentIndex, setCurrentIndex] = useState(initialIndex);
  const [progress, setProgress] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [showProducts, setShowProducts] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [canDelete, setCanDelete] = useState(false);
  const { toast } = useToast();

  // FIX: Moved currentStory definition here so it is available to all hooks below.
  const currentStory = stories[currentIndex]; 

  // MOCK: Check if current user can delete this story (Always true for local mock)
  useEffect(() => {
    // In local mode, assume the user can always delete the story for testing purposes
    setCanDelete(true);
    
    // Original TSX code was here and tried to use currentStory before it was defined.
  }, [currentStory.id]);

  // Prevent body scroll when modal is open
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    document.body.style.touchAction = 'none';
    
    return () => {
      document.body.style.overflow = '';
      document.body.style.touchAction = '';
    };
  }, []);

  const goToNext = useCallback(() => {
    if (currentIndex < stories.length - 1) {
      setCurrentIndex(currentIndex + 1);
      setProgress(0);
      setShowProducts(false);
      onStoryChange?.(currentIndex + 1);
    } else {
      onClose();
    }
  }, [currentIndex, stories.length, onClose, onStoryChange]);

  const goToPrevious = useCallback(() => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
      setProgress(0);
      setShowProducts(false);
      onStoryChange?.(currentIndex - 1);
    }
  }, [currentIndex, onStoryChange]);

  // Auto-progress
  useEffect(() => {
    if (isPaused) return;

    // Reset progress when current story changes
    setProgress(0);
    
    const interval = setInterval(() => {
      setProgress((prev) => {
        const newProgress = prev + (100 / STORY_DURATION) * 100;
        if (newProgress >= 100) {
          goToNext();
          return 0;
        }
        return newProgress;
      });
    }, 100);

    return () => clearInterval(interval);
  }, [isPaused, goToNext, currentIndex]); // Added currentIndex to dependency array to reset timer

  // Keyboard navigation - vertical
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'ArrowDown') goToNext();
      if (e.key === 'ArrowUp') goToPrevious();
      if (e.key === 'Escape') onClose();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [goToNext, goToPrevious, onClose]);

  // Swipe handlers - vertical
  const swipeHandlers = useSwipeable({
    onSwipedUp: goToNext,
    onSwipedDown: goToPrevious,
    preventScrollOnSwipe: true,
    trackMouse: true,
    trackTouch: true,
  });

  const handleShopNow = (productUrl) => {
    console.log('Navigate to:', productUrl);
    window.location.href = productUrl;
  };

  // MOCK: Replace Supabase deletion logic
  const handleDelete = async () => {
    if (!canDelete || isDeleting) return;

    setIsDeleting(true);
    try {
      // SIMULATE DELETION
      await new Promise(resolve => setTimeout(resolve, 500)); 

      console.log(`--- LOCAL DELETE SIMULATION ---: Story ID ${currentStory.id}`);

      toast({
        title: "Story deleted",
        description: "Story removed locally (no backend deletion).",
      });

      // Trigger refresh and close modal
      onStoryDeleted?.(); 
      onClose();
    } catch (error) {
      console.error('Delete error:', error);
      toast({
        title: "Error",
        description: error.message || "Failed to delete story. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      {/* Top buttons */}
      <div className="absolute top-4 right-4 z-50 flex gap-2">
        {canDelete && (
          <Button
            variant="ghost"
            size="icon"
            onClick={handleDelete}
            disabled={isDeleting}
            className="text-white hover:bg-red-500/20 hover:text-red-400"
          >
            <Trash2 className="w-6 h-6" />
          </Button>
        )}
        <Button
          variant="ghost"
          size="icon"
          onClick={onClose}
          className="text-white hover:bg-white/20"
        >
          <X className="w-6 h-6" />
        </Button>
      </div>

      {/* Navigation arrows (desktop) - vertical */}
      <div className="hidden md:flex md:flex-col md:items-center md:justify-center md:gap-4 absolute right-8 top-1/2 -translate-y-1/2 z-50">
        {currentIndex > 0 && (
          <Button
            variant="ghost"
            size="icon"
            onClick={goToPrevious}
            className="text-white hover:bg-white/20 rotate-90"
          >
            <ChevronLeft className="w-8 h-8" />
          </Button>
        )}
        {currentIndex < stories.length - 1 && (
          <Button
            variant="ghost"
            size="icon"
            onClick={goToNext}
            className="text-white hover:bg-white/20 rotate-90"
          >
            <ChevronRight className="w-8 h-8" />
          </Button>
        )}
      </div>

      {/* Story container */}
      <div
        {...swipeHandlers}
        className="relative h-full w-full flex items-center justify-center p-4"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        {/* Progress bars */}
        <div className="absolute top-8 left-1/2 -translate-x-1/2 w-full max-w-[min(100vw-2rem,calc(90vh*9/16))] px-4 flex gap-1 z-40">
          {stories.map((_, index) => (
            <div
              key={index}
              className="flex-1 h-0.5 bg-white/30 rounded-full overflow-hidden"
            >
              <motion.div
                className="h-full bg-white rounded-full origin-left"
                initial={{ scaleX: 0 }}
                animate={{
                  scaleX:
                    index < currentIndex
                      ? 1
                      : index === currentIndex
                      ? progress / 100
                      : 0,
                }}
                transition={{ duration: 0.1 }}
              />
            </div>
          ))}
        </div>

        {/* Story content - vertical animation */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0, y: 100 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -100 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="relative w-full max-w-[min(100vw-2rem,calc(90vh*9/16))] aspect-[9/16] rounded-3xl overflow-hidden shadow-2xl bg-black"
            style={{ maxHeight: '90vh' }}
          >
            {/* Story image/video - fills the 9:16 container */}
            <div className="absolute inset-0 w-full h-full flex items-center justify-center">
              {currentStory.mediaType === 'video' ? (
                <video
                  src={currentStory.mediaUrl}
                  autoPlay
                  loop
                  muted
                  playsInline
                  className="w-full h-full object-cover"
                />
              ) : (
                <img
                  src={currentStory.mediaUrl}
                  alt={currentStory.customerName}
                  className="w-full h-full object-cover"
                />
              )}
            </div>

            {/* Gradient overlay - stronger for better text visibility */}
            <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-transparent via-40% to-black/70 pointer-events-none" />

            {/* Tap zones for navigation (mobile) - vertical */}
            <div className="absolute inset-0 flex flex-col md:hidden">
              <div
                className="flex-1"
                onClick={goToPrevious}
                style={{ touchAction: 'none' }}
              />
              <div
                className="flex-1"
                onClick={goToNext}
                style={{ touchAction: 'none' }}
              />
            </div>

            {/* Customer info with views - fixed positioning at top */}
            <div className="absolute top-16 left-4 right-4 z-30">
              <div className="flex items-center gap-3 bg-black/60 backdrop-blur-sm px-3 py-2 rounded-xl">
                <img
                  src={currentStory.customerAvatar}
                  alt={currentStory.customerName}
                  className="w-10 h-10 rounded-full border-2 border-white flex-shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <p className="font-semibold text-white text-sm truncate">
                      {currentStory.customerName}
                    </p>
                    <div className="flex items-center gap-0.5 flex-shrink-0">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`w-3 h-3 ${
                            i < Math.floor(currentStory.rating)
                              ? 'fill-yellow-400 text-yellow-400'
                              : i < currentStory.rating
                              ? 'fill-yellow-400/50 text-yellow-400'
                              : 'text-white/40'
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                  <p className="text-white/80 text-xs">{currentStory.timestamp}</p>
                </div>
              </div>
              
              {/* Views counter */}
              <div className="mt-2 flex items-center gap-1.5 bg-black/60 backdrop-blur-sm px-3 py-1.5 rounded-full w-fit">
                <Eye className="w-4 h-4 text-white" />
                <span className="text-white text-xs font-medium">
                  {Math.floor(Math.random() * 10000 + 1000).toLocaleString()} views
                </span>
              </div>
            </div>

            {/* Caption with black background - positioned above products */}
            {currentStory.caption && (
              <div className="absolute bottom-16 left-4 right-4 z-30">
                <div className="bg-black/80 backdrop-blur-md px-4 py-3 rounded-2xl border border-white/10">
                  <p className="text-white text-sm font-medium leading-relaxed line-clamp-3">
                    {currentStory.caption}
                  </p>
                </div>
              </div>
            )}

            {/* Product tags */}
            <div className="absolute bottom-4 left-4 right-4 z-30 space-y-3">
              <AnimatePresence>
                {/* Check if products array exists and has length > 0 before rendering */}
                {showProducts && currentStory.products?.length > 0 ? ( 
                  currentStory.products.map((product) => (
                    <ProductTag
                      key={product.id}
                      product={product}
                      onShopNow={() => handleShopNow(product.productUrl)}
                    />
                  ))
                ) : (currentStory.products?.length > 0 &&
                  <motion.button
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 20 }}
                    onClick={() => setShowProducts(true)}
                    className="w-full bg-white/95 backdrop-blur-md text-foreground font-semibold py-3 px-6 rounded-full shadow-xl hover:bg-white transition-all hover:scale-[1.02]"
                  >
                    View Product Details ({currentStory.products?.length || 0})
                  </motion.button>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </motion.div>
  );
};

export default StoryModal;