// src/components/StoryWidget.jsx

import { useState, useEffect } from 'react';
import { AnimatePresence } from 'framer-motion';

import { mockStories } from '../data/mockStories.js';

import StorySlider from './StorySlider.jsx';
import StoryGrid from './StoryGrid.jsx';
import StoryModal from './StoryModal.jsx';

const StoryWidget = ({
  stories: propStories = [], // Default to [] if not provided
  layout = 'slider',
  maxStories = 10,
  refreshTrigger = 0,
}) => {
  const [selectedStoryIndex, setSelectedStoryIndex] = useState(null);
  const [viewedStories, setViewedStories] = useState(new Set());
  const [localStories, setLocalStories] = useState([]);

  useEffect(() => {
    const mockData = Array.isArray(mockStories) ? mockStories : [];
    const propsData = Array.isArray(propStories) ? propStories : [];

    const allFetchedStories = [...mockData, ...propsData];

    const formattedStories = allFetchedStories.map((story) => ({
      ...story,
      timestamp: story.timestamp || 'just now',
    }));

    setLocalStories(formattedStories);
  }, [propStories, refreshTrigger]);

  const storiesToDisplay = Array.isArray(localStories) ? localStories : [];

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
              console.log('MOCK: Story deletion simulated. Closing modal.');
              setSelectedStoryIndex(null);
            }}
          />
        )}
      </AnimatePresence>
    </div>
  );
};

export default StoryWidget;
