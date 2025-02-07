import Link from "next/link";

export default function Navbar() {
  return (
    <nav>
      <h4 className="logo">LOGO</h4>
      <ul>
        <li>
          <Link href="/">Home</Link>
        </li>
        <li>
          <Link href="/About">About</Link>
        </li>
        <li>
          <Link href="/Contact">Contact</Link>
        </li>
      </ul>
    </nav>
  );
}
