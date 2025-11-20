import { motion } from 'framer-motion';
import { ShoppingBag } from 'lucide-react';
import { Button } from './ui/button';

const ProductTag = ({ product, onShopNow }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 20 }}
      className="bg-card/95 backdrop-blur-md rounded-2xl p-4 shadow-xl border border-border"
    >
      <div className="flex items-center gap-4">
        {/* Product image */}
        <div className="w-16 h-16 rounded-xl overflow-hidden flex-shrink-0 bg-muted">
          <img
            src={product.imageUrl}
            alt={product.name}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Product info */}
        <div className="flex-1 min-w-0">
          <h4 className="font-semibold text-sm text-card-foreground truncate">
            {product.name}
          </h4>
          <p className="text-lg font-bold text-primary">
            ${product.price.toFixed(2)}
          </p>
        </div>

        {/* Shop button */}
        <Button
          onClick={onShopNow}
          size="sm"
          className="flex-shrink-0 gap-2 bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg hover:shadow-xl transition-all"
        >
          <ShoppingBag className="w-4 h-4" />
          Shop
        </Button>
      </div>
    </motion.div>
  );
};

export default ProductTag;
