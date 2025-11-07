import { notFound } from "next/navigation";

export default async function Blog({ params }) {
  const { id } = await params;
  if (id > 4) {
    notFound();
  }
  return <div className="mt-4">Blog id is: {id}</div>;
}
