import Link from "next/link";

export default function Header() {
  return (
    <nav style={styles.nav}>
      <Link href="/">Home</Link>
      <Link href="/about">About</Link>
      <Link href="/blogs">Blogs</Link>
      <Link href="/product">Product</Link>
      <Link href="/contact">Contact</Link>
    </nav>
  );
}

const styles = {
  nav: {
    display: "flex",
    gap: "20px",
    padding: "15px",
    background: "#f5f5f5"
  }
};
