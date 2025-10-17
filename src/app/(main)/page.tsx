import PostFeed from '@/components/posts/PostFeed';
import { posts } from '@/lib/data';

export default function HomePage() {
  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold">Home Feed</h2>
      <PostFeed posts={posts} />
    </div>
  );
}
