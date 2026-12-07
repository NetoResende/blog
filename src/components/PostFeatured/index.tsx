import PostCoverImage from "../PostCoverImage";
import PostHeading from "../PostHeading";

export default function PostFeatured(){
  const slug = 'qualquer-coisa'
  const postLink = `/post/${slug}`;


  return(
    <section className="grid grid-cols-1 gap-8 mb-16 group sm:grid-cols-2">
        <PostCoverImage
          linkProps={{href: postLink}}
          imageProps={{
            width:1200,
            height: 720,
            src:'/images/banner.png',
            alt: 'alte da imagem',
            priority: true
          }}
        />

        <div className="flex flex-col gap-4 sm:justify-center">
          <time
            className="text-slate-600 block text-sm/tight"
            dateTime="2025-04-20"
          >
            20/04/2025 10:00
          </time>
          <PostHeading as="h1" url={postLink}>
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
  )
}
