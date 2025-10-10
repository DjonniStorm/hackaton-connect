"use client";

import { Breadcrumb } from "@/features/breadcrumb";
import { QUERY_PARAMS } from "@/shared/config";
import { DataTable } from "@/widgets/data-table";
import { GameView } from "@/widgets/game-view/ui/GameView";
import { parseAsString, useQueryStates } from "nuqs";

const DashboardPage = () => {
  const [gameInfo] = useQueryStates(
    {
      [QUERY_PARAMS.selected.id]: parseAsString.withDefault(""),
      [QUERY_PARAMS.selected.name]: parseAsString.withDefault(""),
    },
    {
      history: "push",
    }
  );
  const { selectedId, name } = gameInfo;
  return (
    <div className="w-full h-full p-10">
      <Breadcrumb />
      {selectedId && <GameView selectedId={selectedId} name={name} />}
      {!selectedId && <DataTable />}
    </div>
  );
};

DashboardPage.displayName = "DashboardPage";

export { DashboardPage };
