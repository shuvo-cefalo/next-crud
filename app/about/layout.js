import Link from "next/link";
export default function AboutLayout({ children }) {
  return (
    <main>
      <hr></hr>
      <nav className="mb-6">
        <ul className="flex gap-4">
          <li>
            <Link href="/about/mission">Mission</Link>
          </li>
          <li>
            <Link href="/about/vission">Vission</Link>
          </li>
        </ul>
      </nav>
      {children}
    </main>
  );
}
