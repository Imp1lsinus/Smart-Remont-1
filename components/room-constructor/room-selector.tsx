"use client"

import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import type { RoomConfig } from "@/app/plan-search/page"

interface RoomSelectorProps {
  roomConfig: RoomConfig
  setRoomConfig: (config: RoomConfig) => void
}

const roomTypes = [
  {
    id: "living-room",
    name: "Гостиная",
    description: "Основная комната для отдыха и встреч",
    icon: "🛋️",
    features: ["Зона отдыха", "ТВ-зона", "Освещение"],
  },
  {
    id: "bedroom",
    name: "Спальня",
    description: "Комната для сна и отдыха",
    icon: "🛏️",
    features: ["Спальная зона", "Гардероб", "Рабочее место"],
  },
  {
    id: "kitchen",
    name: "Кухня",
    description: "Зона приготовления пищи",
    icon: "🍳",
    features: ["Рабочая зона", "Обеденная зона", "Хранение"],
  },
  {
    id: "bathroom",
    name: "Ванная комната",
    description: "Санитарно-гигиеническая зона",
    icon: "🚿",
    features: ["Душевая зона", "Умывальник", "Хранение"],
  },
]

export function RoomSelector({ roomConfig, setRoomConfig }: RoomSelectorProps) {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold mb-2">Выберите тип комнаты</h2>
        <p className="text-muted-foreground">Выберите тип помещения для создания оптимальной планировки</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {roomTypes.map((room) => (
          <Card
            key={room.id}
            className={`p-6 cursor-pointer transition-all hover:shadow-md ${
              roomConfig.roomType === room.id ? "ring-2 ring-primary bg-primary/5" : "hover:bg-muted/50"
            }`}
            onClick={() =>
              setRoomConfig({
                ...roomConfig,
                roomType: room.id,
              })
            }
          >
            <div className="flex items-start gap-4">
              <div className="text-3xl">{room.icon}</div>
              <div className="flex-1">
                <h3 className="text-lg font-semibold mb-1">{room.name}</h3>
                <p className="text-sm text-muted-foreground mb-3">{room.description}</p>
                <div className="flex flex-wrap gap-1">
                  {room.features.map((feature) => (
                    <Badge key={feature} variant="secondary" className="text-xs">
                      {feature}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Popular Layouts Preview */}
      <div className="mt-8">
        <h3 className="text-lg font-semibold mb-4">Популярные планировки</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {["Стандартная", "Открытая планировка", "Студия"].map((layout, index) => (
            <Card key={layout} className="p-4 text-center">
              <div className="w-full h-24 bg-muted rounded-lg mb-3 flex items-center justify-center">
                <div className="text-muted-foreground text-sm">Планировка {index + 1}</div>
              </div>
              <h4 className="font-medium text-sm">{layout}</h4>
            </Card>
          ))}
        </div>
      </div>
    </div>
  )
}
