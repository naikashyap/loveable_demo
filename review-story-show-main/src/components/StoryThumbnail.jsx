import { useState, useEffect } from 'react';
import { AnimatePresence } from 'framer-motion';

import StorySlider from './StorySlider';
import StoryGrid from './StoryGrid';
import StoryModal from './StoryModal';
import { supabase } from '../integrations/supabase/client'; // Adjust path as necessary

// Yeh component ab hamesha safely arrays handle karega
const StoryWidget = ({
  stories: propStories = [], // default empty array
  layout = 'slider',
  maxStories = 10,
  refreshTrigger = 0,
}) => {
  const [selectedStoryIndex, setSelectedStoryIndex] = useState(null);
  const [viewedStories, setViewedStories] = useState(new Set());
  const [dbStories, setDbStories] = useState([]);

  const formatTimestamp = (timestamp) => {
    const now = new Date();
    const created = new Date(timestamp);
    const diffMs = now.getTime() - created.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMins / 60);
    const diffDays = Math.floor(diffHours / 24);

    if (diffMins < 60) return `${diffMins}m ago`;
    if (diffHours < 24) return `${diffHours}h ago`;
    return `${diffDays}d ago`;
  };

  useEffect(() => {
    const fetchStories = async () => {
      const { data, error } = await supabase
        .from('stories')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) {
        console.error('Supabase fetch error:', error);
        return;
      }

      const safeData = Array.isArray(data) ? data : [];

      const formattedStories = safeData.map((story) => ({
        id: story.id,
        mediaUrl: story.media_url,
        mediaType: story.media_type,
        customerName: story.customer_name,
        customerAvatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${story.customer_name}`,
        caption: story.caption || '',
        products: [],
        timestamp: formatTimestamp(story.created_at),
        rating: story.rating,
      }));

      setDbStories(formattedStories);
    };

    fetchStories();
  }, [refreshTrigger]);

  // ✅ props se aane wale stories ko bhi safe bana diya
  const safePropStories = Array.isArray(propStories) ? propStories : [];

  const allStories = [...dbStories, ...safePropStories];

  const storiesToDisplay = Array.isArray(allStories) ? allStories : [];

  const displayStories = storiesToDisplay.slice(0, maxStories).map((story) => ({
    ...story,
    isViewed: viewedStories.has(story.id),
  }));

  const handleStoryClick = (index) => {
    setSelectedStoryIndex(index);
    setViewedStories(new Set(viewedStories).add(displayStories[index].id));
  };

  const handleStoryChange = (index) => {
    setViewedStories(new Set(viewedStories).add(displayStories[index].id));
  };

  const StoriesComponent = layout === 'slider' ? StorySlider : StoryGrid;

  return (
    <div className="w-full">
      <StoriesComponent stories={displayStories} onStoryClick={handleStoryClick} />

      <AnimatePresence>
        {selectedStoryIndex !== null && (
          <StoryModal
            stories={displayStories}
            initialIndex={selectedStoryIndex}
            onClose={() => setSelectedStoryIndex(null)}
            onStoryChange={handleStoryChange}
            onStoryDeleted={() => {
              // Aap chahe toh yahan bhi sirf local state update kar sakte ho
              window.location.reload();
            }}
          />
        )}
      </AnimatePresence>
    </div>
  );
};

export default StoryWidget;
