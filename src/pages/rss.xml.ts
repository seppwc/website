import rss from "@astrojs/rss";
import { getPublishedPosts, postUrl } from "../blog/posts";
import { site } from "../site";

export async function GET(): Promise<Response> {
  const posts = await getPublishedPosts();
  return rss({
    title: site.name,
    description: site.description,
    site: new URL(site.base, site.url),
    items: posts.map((post) => ({
      title: post.data.title,
      description: post.data.description,
      pubDate: post.data.date,
      link: postUrl(post),
    })),
  });
}
