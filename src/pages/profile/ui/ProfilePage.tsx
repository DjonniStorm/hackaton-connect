"use client";

import * as React from "react";
import Link from "next/link";
import Image from "next/image";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/shared/components/ui/card";
import { Label } from "@/shared/components/ui/label";
import { ScrollArea } from "@/shared/components/ui/scroll-area";
import { Input } from "@/shared/components/ui/input";
import { Button } from "@/shared/components/ui/button";
import {
  Tabs,
  TabsList,
  TabsTrigger,
  TabsContent,
} from "@/shared/components/ui/tabs";
import DottedGlowBackground from "@/shared/components/ui/dotted-glow-background";

import type { GameResponseDto } from "@/entities/game";
import { useUser, type User } from "@/entities/user";
import { toast } from "sonner";
import { Spinner } from "@/shared/components/ui/spinner";

const ProfileTab = ({ user }: { user: User }) => {
  const [firstName, setFirstName] = React.useState("Иван");
  const [lastName, setLastName] = React.useState("Иванов");

  const handleSave = () => {
    toast.success("Сохранено");
    console.log("Saved", { firstName, lastName });
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Профиль</CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col gap-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <Label>Имя</Label>
            <Input
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
              placeholder="Имя"
            />
          </div>
          <div>
            <Label>Фамилия</Label>
            <Input
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
              placeholder="Фамилия"
            />
          </div>
        </div>

        <div>
          <Label>Encrypted Key</Label>
          <div className="mt-1 text-sm text-gray-600 break-all">
            {user.encryptedKey}
          </div>
        </div>

        <div className="flex gap-2">
          <Button onClick={handleSave}>Сохранить</Button>
        </div>
      </CardContent>
    </Card>
  );
};

const GameItem = ({ game }: { game: GameResponseDto }) => {
  const lastMetric = game.metrics[game.metrics.length - 1];
  const subtitle = `${game.genre} • ${
    lastMetric ? lastMetric.dailyVisits + " visits" : ""
  }`;

  const href = `/dashboard?selectedId=${encodeURIComponent(
    String(game.id)
  )}&name=${encodeURIComponent(game.title)}`;

  return (
    <Link href={href} className="block z-20 ">
      <div className="">
        <div className="z-20 flex items-center gap-4 p-4">
          <div className="w-20 h-20 rounded-lg overflow-hidden bg-gray-100 flex-shrink-0">
            <Image
              src="/images/super-girl.png"
              alt={game.title}
              width={80}
              height={80}
              className="object-cover"
            />
          </div>
          <div className="flex-1">
            <div className="text-lg font-semibold">{game.title}</div>
            <div className="text-sm text-gray-500">{subtitle}</div>
            <div className="text-sm text-gray-600 mt-2">
              {lastMetric
                ? `Downloads: ${lastMetric.downloadsCount}`
                : "No metrics"}
            </div>
          </div>
          <div className="text-sm text-gray-400">→</div>
        </div>

        <div className="absolute inset-0 z-30 rounded-lg border border-transparent" />
      </div>
    </Link>
  );
};

const MyGamesTab = ({ games }: { games: GameResponseDto[] }) => {
  return (
    <Card className="relative">
      <CardHeader>
        <CardTitle>Мои игры</CardTitle>
      </CardHeader>
      <CardContent className="p-0">
        <ScrollArea className="h-[60vh] relative">
          <div className="space-y-4 p-4">
            {games.map((g) => (
              <div
                key={g.id}
                className="rounded-2xl overflow-hidden border bg-white dark:bg-slate-900"
              >
                <GameItem game={g} />
              </div>
            ))}
          </div>
        </ScrollArea>
        {/* Dotted glow background positioned absolutely */}
        <div className="absolute inset-0 z-0 pointer-events-none">
          <DottedGlowBackground
            className="w-full h-full"
            opacity={0.9}
            gap={12}
            radius={1.2}
            colorLightVar="--color-neutral-200"
            glowColorLightVar="--color-sky-300"
            colorDarkVar="--color-neutral-600"
            glowColorDarkVar="--color-sky-800"
            backgroundOpacity={0}
            speedMin={0.4}
            speedMax={1.2}
            speedScale={1}
          />
        </div>
      </CardContent>
    </Card>
  );
};

const ProfilePage = () => {
  const { data: user, isLoading } = useUser();

  if (isLoading) {
    return (
      <div className="flex flex-col justify-center items-center">
        <Spinner />
      </div>
    );
  }

  if (!user) {
    return (
      <div className="flex flex-col justify-center items-center">
        <Image
          src="/images/super-girl.png"
          alt="альтушка.png"
          width={600}
          height={600}
        />
        <h1 className="text-9xl">Ошибка загрузки пользователя</h1>
      </div>
    );
  }

  return (
    <div className="w-full max-w-5xl mx-auto p-6 min-h-[800px]">
      <Tabs defaultValue="profile">
        <div className="flex items-center justify-between mb-4">
          <TabsList>
            <TabsTrigger value="profile">Профиль</TabsTrigger>
            <TabsTrigger value="games">Мои игры</TabsTrigger>
          </TabsList>
        </div>

        <TabsContent value="profile">
          <ProfileTab user={user} />
        </TabsContent>

        <TabsContent value="games">
          <MyGamesTab games={user.games} />
        </TabsContent>
      </Tabs>
    </div>
  );
};

ProfilePage.displayName = "ProfilePage";

export { ProfilePage };
