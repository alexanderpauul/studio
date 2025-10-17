import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import PostFeed from '@/components/posts/PostFeed';
import { posts } from '@/lib/data';
import type { Post } from '@/lib/data';

const categories: Post['category'][] = [
  'Dominican',
  'Indian',
  'Nigerian',
  'Mexican',
];

export default function CommunityPage() {
  const allPosts = posts;
  const categorizedPosts = categories.map(category => ({
    category,
    posts: posts.filter(p => p.category === category)
  }));

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold">Community</h2>
      <Tabs defaultValue="all" className="w-full">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="all">All</TabsTrigger>
          {categories.map((category) => (
            <TabsTrigger key={category} value={category!}>
              {category}
            </TabsTrigger>
          ))}
        </TabsList>
        <TabsContent value="all" className="mt-6">
          <PostFeed posts={allPosts} />
        </TabsContent>
        {categorizedPosts.map(({ category, posts }) => (
          <TabsContent key={category} value={category!} className="mt-6">
            <PostFeed posts={posts} />
             {posts.length === 0 && (
                <div className="text-center text-muted-foreground py-10">
                  <p>No posts in this category yet.</p>
                </div>
            )}
          </TabsContent>
        ))}
      </Tabs>
    </div>
  );
}
