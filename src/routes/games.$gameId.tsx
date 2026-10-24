import { createFileRoute, notFound } from "@tanstack/react-router";
import { GAMES } from "@/data/games";
import PackBag from "@/games/PackBag";
import FloodEscape from "@/games/FloodEscape";
import FindExit from "@/games/FindExit";
import SignalRescue from "@/games/SignalRescue";
import NeighborNeeds from "@/games/NeighborNeeds";
import type { GameId } from "@/store/game";

const COMPONENTS: Record<GameId, () => React.JSX.Element> = {
  "pack-bag": PackBag,
  "flood-escape": FloodEscape,
  "find-exit": FindExit,
  "signal-rescue": SignalRescue,
  "neighbor-needs": NeighborNeeds,
};

export const Route = createFileRoute("/games/$gameId")({
  loader: ({ params }) => {
    const game = GAMES.find((g) => g.id === params.gameId);
    if (!game) throw notFound();
    return { game };
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? [
          { title: `${loaderData.game.title} — Ready, Set, Rescue!` },
          { name: "description", content: loaderData.game.blurb },
          { property: "og:title", content: loaderData.game.title },
          { property: "og:description", content: loaderData.game.blurb },
        ]
      : [{ title: "Game not found" }, { name: "robots", content: "noindex" }],
  }),
  component: GamePage,
});

function GamePage() {
  const { game } = Route.useLoaderData();
  const C = COMPONENTS[game.id];
  return <C key={game.id} />;
}
