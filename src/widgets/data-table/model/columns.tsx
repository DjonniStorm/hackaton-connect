import type { ColumnDef } from "@tanstack/react-table";
import { Checkbox } from "@/shared/components/ui/checkbox";
import { Button } from "@/shared/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/shared/components/ui/dropdown-menu";
import { ArrowUpDown, MoreHorizontal } from "lucide-react";
import type { GameResponseDto } from "@/entities/game";
import { QUERY_PARAMS } from "@/shared/config";

export const columns: ColumnDef<GameResponseDto>[] = [
  {
    id: "select",
    header: ({ table }) => (
      <Checkbox
        checked={
          table.getIsAllPageRowsSelected() ||
          (table.getIsSomePageRowsSelected() && "indeterminate")
        }
        onCheckedChange={(value) => table.toggleAllPageRowsSelected(!!value)}
        aria-label="Выбрать все"
      />
    ),
    cell: ({ row }) => (
      <Checkbox
        checked={row.getIsSelected()}
        onCheckedChange={(value) => row.toggleSelected(!!value)}
        aria-label="Выбрать строку"
      />
    ),
    enableSorting: false,
    enableHiding: false,
  },
  {
    accessorKey: "title",
    header: ({ column }) => (
      <Button
        variant="ghost"
        onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
      >
        Название
        <ArrowUpDown className="ml-2 h-4 w-4" />
      </Button>
    ),
  },
  {
    accessorKey: "genre",
    header: "Жанр",
  },
  {
    id: "downloadsCount",
    header: ({ column }) => (
      <Button
        variant="ghost"
        onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
      >
        Загрузки
        <ArrowUpDown className="ml-2 h-4 w-4" />
      </Button>
    ),
    cell: ({ row }) => {
      const metrics = row.original.metrics.at(-1);
      return (
        <div>{metrics ? metrics.downloadsCount.toLocaleString() : "-"}</div>
      );
    },
  },
  {
    id: "averageRating",
    header: "Средний рейтинг",
    cell: ({ row }) => {
      const metrics = row.original.metrics.at(-1);
      return <div>{metrics ? metrics.averageRating.toFixed(2) : "-"}</div>;
    },
  },
  {
    id: "dailyVisits",
    header: "Посещения в день",
    cell: ({ row }) => {
      const metrics = row.original.metrics.at(-1);
      return <div>{metrics ? metrics.dailyVisits.toLocaleString() : "-"}</div>;
    },
  },
  {
    id: "retentionTimeMinutes",
    header: "Время удержания (мин)",
    cell: ({ row }) => {
      const metrics = row.original.metrics.at(-1);
      return <div>{metrics ? metrics.retentionTimeMinutes : "-"}</div>;
    },
  },
  {
    id: "actions",
    enableHiding: false,
    cell: ({ row }) => {
      const game = row.original;

      return (
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="h-8 w-8 p-0">
              <span className="sr-only">Меню действий</span>
              <MoreHorizontal className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuLabel>Действия</DropdownMenuLabel>
            <DropdownMenuItem
              onClick={() => {
                const url = new URL(window.location.href);
                url.searchParams.set(
                  QUERY_PARAMS.selected.id,
                  game.id.toString()
                );
                url.searchParams.set(QUERY_PARAMS.selected.name, game.title);
                window.history.replaceState({}, "", url);
              }}
            >
              Выбрать
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem>Просмотреть детали игры</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      );
    },
  },
];
