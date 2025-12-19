import Link from 'next/link';

export default function HomePage() {
  return (
    <div>
      <h5>Welcome to Mini Notes App</h5>
      <p>Create, view, and delete your notes easily.</p>
      <Link href="/notes">
        <button className='btn btn-primary'>View Notes 🔍</button>
      </Link>
    </div>
  );
}

