import FeedItem from './FeedItem';

export default function FeedList({ items, onStartExercise }) {
  return (
    <div>
      {items.map((item) => (
        <FeedItem key={item.id} item={item} onStart={onStartExercise} />
      ))}
    </div>
  );
}
