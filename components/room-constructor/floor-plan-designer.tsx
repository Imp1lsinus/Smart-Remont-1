"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Slider } from "@/components/ui/slider"
import { Badge } from "@/components/ui/badge"
import type { RoomConfig } from "@/app/plan-search/page"

interface FloorPlanDesignerProps {
  roomConfig: RoomConfig
  setRoomConfig: (config: RoomConfig) => void
}

const layoutOptions = [
  {
    id: "standard",
    name: "Стандартная",
    description: "Классическая планировка с четким зонированием",
  },
  {
    id: "open",
    name: "Открытая",
    description: "Объединенное пространство без перегородок",
  },
  {
    id: "studio",
    name: "Студия",
    description: "Многофункциональное пространство",
  },
]

export function FloorPlanDesigner({ roomConfig, setRoomConfig }: FloorPlanDesignerProps) {
  const [selectedWall, setSelectedWall] = useState<string | null>(null)

  const updateDimensions = (key: keyof typeof roomConfig.dimensions, value: number) => {
    setRoomConfig({
      ...roomConfig,
      dimensions: {
        ...roomConfig.dimensions,
        [key]: value,
      },
    })
  }

  const area = roomConfig.dimensions.width * roomConfig.dimensions.length

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold mb-2">Планировка помещения</h2>
        <p className="text-muted-foreground">Настройте размеры и выберите тип планировки</p>
      </div>

      {/* Room Dimensions */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold mb-4">Размеры комнаты</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div>
            <label className="text-sm font-medium mb-2 block">Ширина: {roomConfig.dimensions.width}м</label>
            <Slider
              value={[roomConfig.dimensions.width]}
              onValueChange={([value]) => updateDimensions("width", value)}
              min={2}
              max={10}
              step={0.5}
              className="w-full"
            />
          </div>
          <div>
            <label className="text-sm font-medium mb-2 block">Длина: {roomConfig.dimensions.length}м</label>
            <Slider
              value={[roomConfig.dimensions.length]}
              onValueChange={([value]) => updateDimensions("length", value)}
              min={2}
              max={12}
              step={0.5}
              className="w-full"
            />
          </div>
          <div>
            <label className="text-sm font-medium mb-2 block">Высота: {roomConfig.dimensions.height}м</label>
            <Slider
              value={[roomConfig.dimensions.height]}
              onValueChange={([value]) => updateDimensions("height", value)}
              min={2.2}
              max={4}
              step={0.1}
              className="w-full"
            />
          </div>
        </div>
        <div className="mt-4 p-4 bg-muted rounded-lg">
          <div className="flex justify-between items-center">
            <span className="text-sm text-muted-foreground">Площадь помещения:</span>
            <Badge variant="secondary" className="text-sm font-semibold">
              {area.toFixed(1)} м²
            </Badge>
          </div>
        </div>
      </Card>

      {/* Interactive Floor Plan */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold mb-4">Интерактивный план</h3>
        <div className="relative bg-muted/30 rounded-lg p-8 min-h-[300px] flex items-center justify-center">
          <div
            className="relative bg-white border-2 border-primary rounded-lg shadow-lg transition-all duration-300"
            style={{
              width: `${Math.min(300, roomConfig.dimensions.width * 40)}px`,
              height: `${Math.min(200, roomConfig.dimensions.length * 40)}px`,
            }}
          >
            {/* Room outline */}
            <div className="absolute inset-0 border border-dashed border-muted-foreground/30 rounded-lg" />

            {/* Dimensions labels */}
            <div className="absolute -top-6 left-1/2 transform -translate-x-1/2 text-xs text-muted-foreground">
              {roomConfig.dimensions.width}м
            </div>
            <div className="absolute -left-8 top-1/2 transform -translate-y-1/2 -rotate-90 text-xs text-muted-foreground">
              {roomConfig.dimensions.length}м
            </div>

            {/* Room features based on type */}
            {roomConfig.roomType === "living-room" && (
              <>
                <div className="absolute top-2 left-2 w-8 h-4 bg-accent/30 rounded text-xs flex items-center justify-center">
                  TV
                </div>
                <div className="absolute bottom-2 right-2 w-6 h-6 bg-secondary/30 rounded-full" />
              </>
            )}

            {roomConfig.roomType === "bedroom" && (
              <>
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-12 h-8 bg-accent/30 rounded" />
                <div className="absolute top-2 right-2 w-4 h-6 bg-secondary/30 rounded" />
              </>
            )}

            {roomConfig.roomType === "kitchen" && (
              <>
                <div className="absolute top-2 left-2 right-2 h-3 bg-accent/30 rounded" />
                <div className="absolute bottom-2 left-2 w-6 h-6 bg-secondary/30 rounded" />
              </>
            )}

            {roomConfig.roomType === "bathroom" && (
              <>
                <div className="absolute top-2 left-2 w-6 h-4 bg-accent/30 rounded" />
                <div className="absolute bottom-2 right-2 w-4 h-4 bg-secondary/30 rounded-full" />
              </>
            )}
          </div>
        </div>
      </Card>

      {/* Layout Options */}
      <div>
        <h3 className="text-lg font-semibold mb-4">Тип планировки</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {layoutOptions.map((layout) => (
            <Card
              key={layout.id}
              className={`p-4 cursor-pointer transition-all hover:shadow-md ${
                roomConfig.layout === layout.id ? "ring-2 ring-primary bg-primary/5" : "hover:bg-muted/50"
              }`}
              onClick={() =>
                setRoomConfig({
                  ...roomConfig,
                  layout: layout.id,
                })
              }
            >
              <h4 className="font-semibold mb-2">{layout.name}</h4>
              <p className="text-sm text-muted-foreground">{layout.description}</p>
            </Card>
          ))}
        </div>
      </div>
    </div>
  )
}
