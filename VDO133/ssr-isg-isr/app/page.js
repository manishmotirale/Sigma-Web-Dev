import { revalidatePath } from "next/cache";
import Image from "next/image";

export default async function Home() {
  let data = await fetch('https://jsonplaceholder.typicode.com/posts', { next: { revalidate: 3600 } });
  // { cache: 'no-store' } for SSR when you want to fetch fresh data on every request
  // { next: { revalidate: 3600 }} for ISR when you want to revalidate the data every 60 minutes
  // { next: { tags: ['posts'] }} for ISG when you want to revalidate the data on demand using revalidateTag('posts')
  //
  let posts = await data.json();
  return (
    <ul>
      {posts.map((post) => (
        <li key={post.id}>
          {post.title}
        </li>
      ))}
    </ul>
  );
}

export const dynamic = 'force-dynamic'; // for SSR