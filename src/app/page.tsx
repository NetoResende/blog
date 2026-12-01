import Container from "@/components/Container";
import PostsList from "@/components/PostsList";
import SpinLoader from "@/components/SpinLoader";
import { Suspense } from "react";

export default async function Home() {
  return (
    <Container>
      <header className="text-6xl font-bold text-center py-8">
        <h1>Aqui é a HEADER</h1>
      </header>

      <Suspense fallback={<SpinLoader className="min-h-screen" />}>
        <PostsList />
      </Suspense>

      <footer className="text-6xl font-bold text-center">
        <p>Footer</p>
      </footer>
    </Container>
  );
}
