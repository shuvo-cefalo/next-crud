import getAllPosts from "@/lib/getAllPosts";
import Link from "next/link";
export default async function Posts() {
  const posts = await getAllPosts();
  return (
    <main>
      <div>All Posts</div>
      <hr></hr>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 mt-4">
        {posts.map((post) => {
          return (
            <div
              key={post.id}
              className="bg-white border border-gray-200 rounded-lg shadow-sm hover:bg-gray-100 dark:bg-gray-800 dark:border-gray-700 dark:hover:bg-gray-700 p-4"
            >
              <Link href={`/posts/${post.id}`}>
                <h6 className="mb-2 text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
                  {post.title}
                </h6>
              </Link>
            </div>
          );
        })}
      </div>
    </main>
  );
}
