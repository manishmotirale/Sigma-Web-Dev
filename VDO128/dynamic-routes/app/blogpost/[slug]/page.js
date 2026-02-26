import { notFound } from 'next/navigation';

throw new Error("error hai");
export default async function Page({ params }) {
    const lang = ["python", "javascript", "java", "cpp", "cs", "ruby", "go", "rust", "swift", "kotlin"];

    if (lang.includes(params.slug)) {
        return <div>Programming Language: {params.slug}</div>;
    } else {
        notFound();
    }
}
