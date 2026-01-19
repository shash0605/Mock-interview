import Link from "next/link";

export default function Home() {
  return (
    <main className="p-4">
      <h1>Welcome to College Buddy 💼🎓</h1>
      <p>Your one-stop platform for resumes, interviews, and more!</p>
      <Link href="/mock-interview" className="text-blue-500 underline">
        Go to Mock Interview Page
      </Link>
    </main>
  );
}