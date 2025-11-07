import getSinglePost from "@/lib/getSinglePost";
export default async function Post({ params }) {
  const { id } = await params;
  const post = await getSinglePost(id);
  return (
    <div className="block max-w-sm bg-white border border-gray-200 rounded-lg shadow-sm hover:bg-gray-100 dark:bg-gray-800 dark:border-gray-700 dark:hover:bg-gray-700 p-4">
      <h6 className="mb-2 text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
        {post.title}
      </h6>
      <p className="text-gray-700 dark:text-gray-400">{post.body}</p>
    </div>
  );
}
