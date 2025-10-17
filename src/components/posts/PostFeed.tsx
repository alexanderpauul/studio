import PostCard from './PostCard';
import { users } from '@/lib/data';
import type { Post } from '@/lib/data';

interface PostFeedProps {
  posts: Post[];
}

export default function PostFeed({ posts }: PostFeedProps) {
  return (
    <div className="space-y-4">
      {posts.map((post) => {
        const user = users.find((u) => u.id === post.userId);
        if (!user) return null;
        return <PostCard key={post.id} post={post} user={user} />;
      })}
    </div>
  );
}
