import Link from "next/link";

export default function NotFound() {
  return (
    <div className="page narrow">
      <h1>This plate is empty.</h1>
      <p><Link className="btn" href="/menu">Open the menu</Link></p>
    </div>
  );
}
