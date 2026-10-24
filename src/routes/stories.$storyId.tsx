import { createFileRoute, notFound } from "@tanstack/react-router";
import { STORIES } from "@/data/stories";
import { StoryPlayer } from "@/components/dialogue/StoryPlayer";

export const Route = createFileRoute("/stories/$storyId")({
  loader: ({ params }) => {
    const story = STORIES.find((s) => s.id === params.storyId);
    if (!story) throw notFound();
    return { id: story.id, title: story.title, blurb: story.blurb };
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? [
          { title: `${loaderData.title} — Ready, Set, Rescue!` },
          { name: "description", content: loaderData.blurb },
          { property: "og:title", content: loaderData.title },
          { property: "og:description", content: loaderData.blurb },
        ]
      : [{ title: "Story not found" }, { name: "robots", content: "noindex" }],
  }),
  component: StoryPage,
});

function StoryPage() {
  const { id } = Route.useLoaderData();
  const story = STORIES.find((s) => s.id === id)!;
  return <StoryPlayer key={id} story={story} />;
}
