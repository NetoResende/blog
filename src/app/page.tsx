import Container from "@/components/Container";
import Header from "@/components/Header";
import PostHeading from "@/components/PostHeading";
import PostsList from "@/components/PostsList";
import SpinLoader from "@/components/SpinLoader";
import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";

export default async function Home() {
  return (
    <Container>
      <Header />

      <section className="grid grid-cols-1 gap-8 mb-16 group sm:grid-cols-2">
        <Link
          className="
            w-full h-full overflow-hidden rounded-xl"
          href="#"
        >
          <Image
            className="
                w-full h-full object-cover object-center
                group-hover:scale-105 transition
              "
            src="/images/banner.png"
            alt="Minha capa do github"
            width={1200}
            height={720}
            priority
          />
        </Link>
        <div className="flex flex-col gap-4 sm:justify-center">
          <time
            className="text-slate-600 block text-sm/tight"
            dateTime="2025-04-20"
          >
            20/04/2025 10:00
          </time>

          <PostHeading as="h1" url="#">
            pariatur! Quidem, deleniti quis?
          </PostHeading>

          <p>
            Lorem, ipsum dolor sit amet consectetur adipisicing elit. Expedita
            hic veritatis, impedit consequatur cumque corrupti tenetur quis
            dignissimos incidunt sapiente ad a, saepe magnam nulla
            necessitatibus pariatur! Quidem, deleniti quis?
          </p>
        </div>
      </section>

      <Suspense fallback={<SpinLoader className="min-h-screen" />}>
        <PostsList />
      </Suspense>

      <footer className="text-6xl font-bold text-center">
        <p>Footer</p>
      </footer>
    </Container>
  );
}
