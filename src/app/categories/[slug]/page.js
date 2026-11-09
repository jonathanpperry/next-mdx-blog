import { getAllBlogs } from "@/lib/blogs";
import BlogLayoutThree from "@/components/Blog/BlogLayoutThree";
import Categories from "@/components/Blog/Categories";
import { slug as slugify } from "github-slugger";
import { notFound } from "next/navigation";

function getCategories(blogs) {
  return [
    ...new Set([
      "all",
      ...blogs.flatMap((blog) =>
        (blog.tags ?? []).map((tag) => slugify(tag)),
      ),
    ]),
  ];
}

export async function generateStaticParams() {
  const publishedBlogs = getAllBlogs().filter((blog) => blog.isPublished);

  return getCategories(publishedBlogs).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;

  return {
    title: `${slug.replaceAll("-", " ")} Blogs`,
    description: `Learn more about ${slug === "all" ? "web development" : slug
      } through our collection of expert blogs and tutorials`,
  };
}

async function CategoryPage({ params }) {
  const { slug } = await params;
  const publishedBlogs = getAllBlogs().filter((blog) => blog.isPublished);
  const allCategories = getCategories(publishedBlogs);

  if (!allCategories.includes(slug)) {
    notFound();
  }

  const blogs =
    slug === "all"
      ? publishedBlogs
      : publishedBlogs.filter((blog) =>
        (blog.tags ?? []).some((tag) => slugify(tag) === slug),
      );

  return (
    <article className="mt-12 flex flex-col text-dark">
      <div className="px-32 flex flex-col">
        <h1 className="mt-6 font-semibold text-5xl">#{slug}</h1>
        <span className="mt-2 inline-block">
          Discover more categories and expand your knowledge!
        </span>
      </div>

      <Categories categories={allCategories} currentSlug={slug} />

      <div className="grid grid-cols-3 grid-rows-2 gap-16 mt-24 px-32">
        {blogs.map((blog) => (
          <article key={blog.slug} className="col-span-1 row-span-1 relative">
            <BlogLayoutThree blog={blog} />
          </article>
        ))}
      </div>
    </article>
  );
}

export default CategoryPage;