import Container from "@/components/Container";
import Header from "@/components/Header";
import PostFeatured from "@/components/PostFeatured";
import PostsList from "@/components/PostsList";
import SpinLoader from "@/components/SpinLoader";
import { Suspense } from "react";

export default async function Home() {
  return (
    <Container>
      <Header />

      <Suspense fallback={<SpinLoader className="min-h-screen" />}>
        <PostFeatured />
      </Suspense>

      <Suspense fallback={<SpinLoader className="min-h-screen" />}>
        <PostsList />
      </Suspense>
      <footer className="text-6xl font-bold text-center">
        <p>Footer</p>
      </footer>
    </Container>
  );
}
