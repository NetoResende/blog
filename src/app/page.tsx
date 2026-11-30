import PostsList from "@/components/PostsList";
import SpinLoader from "@/components/SpinLoader";
import { Suspense } from "react";

export default async function Home() {
  return (
    <div className="text-slate-900 bg-slate-100 dark:text-slate-100 dark:bg-slate-900 min-h-screen">
      <header className="text-6xl font-bold text-center py-8">
        <h1>Aqui é a HEADER</h1>
      </header>

      <Suspense fallback={<SpinLoader className="min-h-screen"/>}>
        <PostsList/>
      </Suspense>

      <footer className="text-6xl font-bold text-center">
        <p>Footer</p>
      </footer>
    </div>
  );
}
