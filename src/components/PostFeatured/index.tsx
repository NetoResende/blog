import PostCoverImage from "../PostCoverImage";
import PostSummary from "../PostSummary";


export default function PostFeatured() {
  const slug = "qualquer-coisa";
  const postLink = `/post/${slug}`;

  return (
    <section className="grid grid-cols-1 gap-8 mb-16 group sm:grid-cols-2">
      <PostCoverImage
        linkProps={{ href: postLink }}
        imageProps={{
          width: 1200,
          height: 720,
          src: "/images/banner.png",
          alt: "alte da imagem",
          priority: true,
        }}
      />
      <PostSummary
        postLink={postLink}
        postHeading="h1"
        createdAt="2025-04-08T00:24:38.616Z"
        title="Rotina matinal de pessoas altamente eficazes"
        except="O Next.js também é uma boa escolha para quem quer se preocupar com performace e SEO."
      />
    </section>
  );
}
