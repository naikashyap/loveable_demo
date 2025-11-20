// StorySlider.jsx

import StoryThumbnail from './StoryThumbnail'; 

const StorySlider = ({ stories, onStoryClick }) => {
  return (
    <div className="w-full overflow-x-auto scrollbar-hide">
      <div className="flex gap-4 p-4 min-w-max">
        {stories.map((story, index) => (
          <StoryThumbnail
            key={`${story.id}-${index}`}  // <-- FIXED UNIQUE KEY
            story={story}
            onClick={() => onStoryClick(index)}
            index={index}
          />
        ))}
      </div>
    </div>
  );
};

export default StorySlider;
