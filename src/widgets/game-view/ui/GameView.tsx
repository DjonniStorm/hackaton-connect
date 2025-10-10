"use client";
import { useState, useEffect } from "react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/shared/components/ui/card";
import { Label } from "@/shared/components/ui/label";
import { ScrollArea } from "@/shared/components/ui/scroll-area";
import { Calendar } from "@/shared/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/shared/components/ui/popover";
import { Button } from "@/shared/components/ui/button";
import { CalendarIcon } from "lucide-react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";
import { useGame } from "@/widgets/data-table/model/fake-data";
import Image from "next/image";
import { toast } from "sonner";
import {
  GameMetricsResponseDto,
  GameRequestDto,
  GameResponseDto,
} from "@/entities/game";

type Props = {
  selectedId: string;
  name: string;
};

const formatDate = (date: Date) => date.toISOString().split("T")[0];

// Компонент календаря для диапазона дат
const DateRangeCalendars = ({
  startDate,
  endDate,
  onStartDateChange,
  onEndDateChange,
}: {
  startDate: Date | undefined;
  endDate: Date | undefined;
  onStartDateChange: (date: Date | undefined) => void;
  onEndDateChange: (date: Date | undefined) => void;
}) => {
  return (
    <div className="flex gap-2">
      <Popover>
        <PopoverTrigger asChild>
          <Button
            variant="outline"
            className="w-[160px] justify-start text-left font-normal"
          >
            <CalendarIcon className="mr-2 h-4 w-4" />
            {startDate ? formatDate(startDate) : "От"}
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-auto p-0" align="end">
          <Calendar
            mode="single"
            selected={startDate}
            onSelect={onStartDateChange}
            autoFocus
          />
        </PopoverContent>
      </Popover>

      <Popover>
        <PopoverTrigger asChild>
          <Button
            variant="outline"
            className="w-[160px] justify-start text-left font-normal"
          >
            <CalendarIcon className="mr-2 h-4 w-4" />
            {endDate ? formatDate(endDate) : "До"}
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-auto p-0" align="end">
          <Calendar
            mode="single"
            selected={endDate}
            onSelect={onEndDateChange}
            autoFocus
          />
        </PopoverContent>
      </Popover>
    </div>
  );
};

const GameInfoSection = ({ game }: { game: GameResponseDto }) => {
  const totalDownloads = game.metrics.reduce(
    (sum: number, m: GameMetricsResponseDto) => sum + m.downloadsCount,
    0
  );
  const totalVisits = game.metrics.reduce(
    (sum: number, m: GameMetricsResponseDto) => sum + m.dailyVisits,
    0
  );
  const avgRating =
    game.metrics.length > 0
      ? (
          game.metrics.reduce(
            (sum: number, m: GameMetricsResponseDto) => sum + m.averageRating,
            0
          ) / game.metrics.length
        ).toFixed(2)
      : 0;

  const builds = game.metrics.map((m: GameMetricsResponseDto) => ({
    buildDate: formatDate(new Date(m.buildDate)),
    lastUpdate: formatDate(new Date(m.lastUpdate)),
    downloads: m.downloadsCount,
    rating: m.averageRating,
    visits: m.dailyVisits,
    retentionTime: m.retentionTimeMinutes,
    id: m.id,
  }));

  return (
    <Card className="shadow-lg">
      <CardHeader>
        <CardTitle>{game.title}</CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col gap-4">
        <div>
          <Label>Жанр:</Label> {game.genre}
        </div>

        <div className="border-t pt-4">
          <div className="mb-2">
            <Label className="text-lg">Общая статистика:</Label>
          </div>

          {/* Новая версия: три круга с цифрами */}
          <div className="flex gap-6 justify-center mt-2">
            <div className="flex flex-col items-center justify-center w-28 h-28 rounded-full border-4 border-blue-500 text-center p-4">
              <span className="text-gray-500 text-sm">Загрузки</span>
              <span className="text-2xl font-bold">{totalDownloads}</span>
            </div>
            <div className="flex flex-col items-center justify-center w-28 h-28 rounded-full border-4 border-green-500 text-center p-4">
              <span className="text-gray-500 text-sm">Посещения</span>
              <span className="text-2xl font-bold">{totalVisits}</span>
            </div>
            <div className="flex flex-col items-center justify-center w-28 h-28 rounded-full border-4 border-yellow-500 text-center p-4">
              <span className="text-gray-500 text-sm">Рейтинг</span>
              <span className="text-2xl font-bold">{avgRating}</span>
            </div>
          </div>
        </div>

        {builds.length > 0 && (
          <div className="border-t pt-4">
            <div className="mb-2">
              <Label className="text-lg">Билды ({builds.length}):</Label>
            </div>
            <ScrollArea className="h-[300px]">
              <div className="space-y-3 pr-4">
                {builds.map((build) => (
                  <div
                    key={build.id}
                    className="bg-gray-50 p-4 rounded-lg border"
                  >
                    <div className="font-semibold text-lg mb-2">
                      Билд от {build.buildDate}
                    </div>
                    <div className="grid grid-cols-2 gap-2 text-sm">
                      <div>
                        <Label>Последнее обновление:</Label> {build.lastUpdate}
                      </div>

                      <div className="flex gap-6 justify-center mt-2">
                        <div className="flex flex-col items-center justify-center w-28 h-28 rounded-full border-4 border-blue-500 text-center p-4">
                          <span className="text-gray-500 text-sm">
                            Загрузки
                          </span>
                          <span className="text-2xl font-bold">
                            {build.downloads}
                          </span>
                        </div>
                        <div className="flex flex-col items-center justify-center w-28 h-28 rounded-full border-4 border-green-500 text-center p-4">
                          <span className="text-gray-500 text-sm">
                            Посещения
                          </span>
                          <span className="text-2xl font-bold">
                            {build.visits}
                          </span>
                        </div>
                        <div className="flex flex-col items-center justify-center w-28 h-28 rounded-full border-4 border-yellow-500 text-center p-4">
                          <span className="text-gray-500 text-sm">Рейтинг</span>
                          <span className="text-2xl font-bold">
                            {build.rating}
                          </span>
                        </div>
                      </div>
                      <div className="col-span-2">
                        <Label>Время удержания:</Label>{" "}
                        <span className="font-semibold">
                          {build.retentionTime} мин
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </ScrollArea>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

// Секция с графиком метрик
const MetricsChartSection = ({ game }: { game: GameResponseDto }) => {
  const [startDate, setStartDate] = useState<Date | undefined>(undefined);
  const [endDate, setEndDate] = useState<Date | undefined>(undefined);
  const [hasError, setHasError] = useState(false);
  const onStartDateChange = (date: Date | undefined) => {
    setStartDate(date);
  };
  const onEndDateChange = (date: Date | undefined) => {
    setEndDate(date);
  };

  // Определяем даты для фильтрации
  const now = new Date();
  const minDate =
    game.metrics.length > 0 ? new Date(game.metrics[0].buildDate) : new Date();

  // Логика определения диапазона:
  // 1. Если обе даты не выбраны - показываем за весь период
  // 2. Если выбрана только startDate - от нее до now
  // 3. Если выбрана только endDate - от минимальной до endDate
  // 4. Если выбраны обе - проверяем что startDate < endDate

  let effectiveStartDate: Date;
  let effectiveEndDate: Date;
  let showAllPeriod = false;

  if (!startDate && !endDate) {
    // Случай 1: обе даты пустые
    effectiveStartDate = minDate;
    effectiveEndDate = now;
    showAllPeriod = true;
  } else if (startDate && !endDate) {
    // Случай 2: выбрана только дата "от"
    effectiveStartDate = startDate;
    effectiveEndDate = now;
  } else if (!startDate && endDate) {
    // Случай 3: выбрана только дата "до"
    effectiveStartDate = minDate;
    effectiveEndDate = endDate;
  } else {
    // Случай 4: выбраны обе даты
    effectiveStartDate = startDate!;
    effectiveEndDate = endDate!;
  }

  // Проверка на ошибку с useEffect чтобы не спамить тостами
  useEffect(() => {
    const isInvalidRange = startDate && endDate && startDate > endDate;
    if (isInvalidRange) {
      if (!hasError) {
        toast.error("Дата начала не может быть позже даты конца!");
        setHasError(true);
      }
    } else {
      setHasError(false);
    }
  }, [startDate, endDate, hasError]);

  // Если ошибка - показываем картинку
  if (startDate && endDate && startDate > endDate) {
    return (
      <Card className="shadow-lg">
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>Метрики за период</CardTitle>
          <DateRangeCalendars
            startDate={startDate}
            endDate={endDate}
            onStartDateChange={onStartDateChange}
            onEndDateChange={onEndDateChange}
          />
        </CardHeader>
        <CardContent className="flex flex-col items-center justify-center p-8">
          <p className="text-red-500 mb-4 text-lg font-semibold">
            Неверный диапазон дат!
          </p>
          <div className="w-64 h-64 bg-red-50 flex items-center justify-center rounded-full border-4 border-red-200">
            <Image
              src="/images/super-girl.png"
              alt="error"
              width={200}
              height={200}
            />
          </div>
        </CardContent>
      </Card>
    );
  }

  // Фильтруем данные по диапазону дат
  const filteredMetrics = game.metrics.filter((m: GameMetricsResponseDto) => {
    const metricDate = new Date(m.buildDate);
    return metricDate >= effectiveStartDate && metricDate <= effectiveEndDate;
  });

  const chartData = filteredMetrics.map((m: GameMetricsResponseDto) => ({
    date: formatDate(new Date(m.buildDate)),
    downloads: m.downloadsCount,
    visits: m.dailyVisits,
    rating: m.averageRating,
  }));

  if (chartData?.length === 0) {
    return (
      <Card className="shadow-lg select-none">
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>Метрики за период</CardTitle>
          <DateRangeCalendars
            startDate={startDate}
            endDate={endDate}
            onStartDateChange={onStartDateChange}
            onEndDateChange={onEndDateChange}
          />
        </CardHeader>
        <CardContent className="flex flex-col items-center justify-center p-8">
          <p className="text-blue-500 mb-4 text-lg font-semibold">Пусто...</p>
          <div className="w-64 h-64 bg-red-50 flex items-center justify-center rounded-full border-4 border-red-200">
            <Image
              src="/images/cover6.png"
              alt="error"
              width={200}
              height={200}
            />
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="shadow-lg">
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle>Метрики за период</CardTitle>
        <DateRangeCalendars
          startDate={startDate}
          endDate={endDate}
          onStartDateChange={onStartDateChange}
          onEndDateChange={onEndDateChange}
        />
      </CardHeader>
      <CardContent style={{ height: 300 }}>
        {showAllPeriod && (
          <div className="text-center text-sm text-gray-500 mb-2">
            Показаны метрики за весь период
          </div>
        )}
        <ResponsiveContainer width="100%" height="100%">
          <LineChart
            data={chartData}
            margin={{ top: 5, right: 20, bottom: 5, left: 0 }}
          >
            <CartesianGrid stroke="#f5f5f5" />
            <XAxis dataKey="date" />
            <YAxis />
            <Tooltip />
            <Line type="monotone" dataKey="downloads" stroke="#8884d8" />
            <Line type="monotone" dataKey="visits" stroke="#82ca9d" />
            <Line type="monotone" dataKey="rating" stroke="#ffc658" />
          </LineChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
};

const GameView = ({ selectedId }: Props) => {
  const { data: game, isLoading } = useGame(selectedId);

  if (isLoading) {
    return <div>Загрузка...</div>;
  }

  if (!game) {
    return (
      <Card className="w-full flex flex-col items-center justify-center p-8 shadow-lg">
        <CardTitle className="text-2xl mb-4">Игра не найдена</CardTitle>
        <div className="w-64 h-64 flex items-center justify-center rounded-lg">
          <Image src="/images/cover9.png" alt="pic" width={300} height={250} />
        </div>
      </Card>
    );
  }

  return (
    <div className="w-full flex flex-col gap-6 p-10">
      <GameInfoSection game={game} />

      <MetricsChartSection game={game} />
    </div>
  );
};

GameView.displayName = "GameView";

export { GameView };
