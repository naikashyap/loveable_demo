// StoryGrid.jsx

// Update import to use relative path if not using a JS path alias config
import StoryThumbnail from './StoryThumbnail'; 

// The StoryGridProps interface is removed for a pure JSX/JS file,
// relying on prop destructuring.

const StoryGrid = ({ stories, onStoryClick }) => {
  return (
    // Uses responsive Tailwind CSS grid classes
    <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 gap-4 p-4">
      {stories.map((story, index) => (
        <StoryThumbnail
          key={story.id}
          story={story}
          onClick={() => onStoryClick(index)}
          index={index}
        />
      ))}
    </div>
  );
};

export default StoryGrid;