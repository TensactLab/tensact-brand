import Link from "next/link";

export default function NotFound() {
  return (
    <main className="not-found">
      <h1 className="h1">Not found. <span className="accent">No page here.</span></h1>
      <p><Link href="/brand">Return to the guidelines</Link></p>
    </main>
  );
}
