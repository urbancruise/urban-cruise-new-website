import ManagedBlogDetailPage from "@/app/components/blog/ManagedBlogDetailPage";
import { getWebsiteBlogs } from "@/lib/cms";
import { getBlogSlug } from "@/app/lib/blogSlug";

interface BlogDetailPageProps {
  params: Promise<{ id: string }>;
}

export async function generateStaticParams() {
  const { blogs } = await getWebsiteBlogs();
  return blogs.flatMap((blog) => {
    const identifiers = new Set([
      getBlogSlug(blog),
      `blog-${blog.id}`,
      String(blog.id),
    ]);
    return [...identifiers]
      .filter((id) => /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(id))
      .map((id) => ({ id }));
  });
}

export default async function BlogDetailPage({ params }: BlogDetailPageProps) {
  const [{ id }, blogData] = await Promise.all([params, getWebsiteBlogs()]);
  return (
    <ManagedBlogDetailPage
      blogIdentifier={id}
      initialBlogs={blogData.blogs}
    />
  );
}
