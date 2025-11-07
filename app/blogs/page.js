import Link from "next/link";
export default function Blogs() {
  const blogs = [
    { id: 1, title: "Blog 1", content: "Blog 1 content" },
    { id: 2, title: "Blog 2", content: "Blog 2 content" },
    { id: 3, title: "Blog 3", content: "Blog 3 content" },
    { id: 4, title: "Blog 4", content: "Blog 4 content" },
  ];
  return (
    <main>
      <div>Blogs</div>
      <hr></hr>
      <ul>
        {blogs.map((blog) => (
          <li key={blog.id}>
            <Link href={`/blogs/${blog.id}`}>{blog.title}</Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
