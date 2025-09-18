"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import type { RoomConfig } from "@/app/plan-search/page"

interface CostCalculatorProps {
  roomConfig: RoomConfig
  setRoomConfig: (config: RoomConfig) => void
}

// Material prices from material-selector
const materialPrices = {
  walls: {
    paint: 800,
    wallpaper: 1200,
    "decorative-plaster": 2500,
    "wood-panels": 3500,
  },
  floor: {
    laminate: 2200,
    parquet: 4500,
    tile: 1800,
    vinyl: 1500,
  },
  ceiling: {
    paint: 600,
    suspended: 1800,
    stretch: 2200,
    coffered: 4500,
  },
}

// Feature prices from configuration-panel
const featurePrices = {
  // Living room features
  "tv-wall": 15000,
  fireplace: 45000,
  "bar-counter": 25000,
  "built-in-storage": 35000,
  "ceiling-lighting": 20000,
  "floor-heating": 30000,
  // Bedroom features
  wardrobe: 40000,
  "work-area": 18000,
  "dressing-table": 12000,
  "balcony-access": 8000,
  "blackout-curtains": 6000,
  "air-conditioning": 25000,
  // Kitchen features
  "kitchen-island": 50000,
  "built-in-appliances": 80000,
  "wine-fridge": 35000,
  "breakfast-bar": 22000,
  pantry: 15000,
  "smart-lighting": 18000,
  // Bathroom features
  "shower-cabin": 28000,
  bathtub: 35000,
  "double-sink": 20000,
  "heated-towel-rail": 8000,
  "smart-mirror": 15000,
  // Electrical
  "outlets-standard": 5000,
  "outlets-premium": 12000,
  "smart-switches": 15000,
  "led-strips": 8000,
  // Plumbing
  "standard-plumbing": 20000,
  "premium-plumbing": 45000,
  "smart-plumbing": 35000,
}

const laborRates = {
  basic: 1500, // per m²
  standard: 2500, // per m²
  premium: 4000, // per m²
}

export function CostCalculator({ roomConfig }: CostCalculatorProps) {
  const [selectedLaborLevel, setSelectedLaborLevel] = useState<keyof typeof laborRates>("standard")
  const [showDetailed, setShowDetailed] = useState(false)

  const calculateCosts = () => {
    const area = roomConfig.dimensions.width * roomConfig.dimensions.length
    const wallArea = 2 * (roomConfig.dimensions.width + roomConfig.dimensions.length) * roomConfig.dimensions.height

    // Material costs
    const wallMaterialPrice = materialPrices.walls[roomConfig.materials.walls as keyof typeof materialPrices.walls] || 0
    const floorMaterialPrice =
      materialPrices.floor[roomConfig.materials.floor as keyof typeof materialPrices.floor] || 0
    const ceilingMaterialPrice =
      materialPrices.ceiling[roomConfig.materials.ceiling as keyof typeof materialPrices.ceiling] || 0

    const materialCosts = {
      walls: wallMaterialPrice * wallArea,
      floor: floorMaterialPrice * area,
      ceiling: ceilingMaterialPrice * area,
    }

    // Feature costs
    const featureCosts = roomConfig.features.reduce((total, featureId) => {
      return total + (featurePrices[featureId as keyof typeof featurePrices] || 0)
    }, 0)

    // Labor costs
    const laborCost = laborRates[selectedLaborLevel] * area

    // Additional costs
    const designCost = area * 500 // Design services
    const deliveryCost = 15000 // Material delivery
    const managementCost = (materialCosts.walls + materialCosts.floor + materialCosts.ceiling + featureCosts) * 0.1 // 10% management fee

    const totalMaterialCost = materialCosts.walls + materialCosts.floor + materialCosts.ceiling
    const totalCost = totalMaterialCost + featureCosts + laborCost + designCost + deliveryCost + managementCost

    return {
      materials: materialCosts,
      totalMaterialCost,
      features: featureCosts,
      labor: laborCost,
      design: designCost,
      delivery: deliveryCost,
      management: managementCost,
      total: totalCost,
      area,
      wallArea,
      pricePerSqm: totalCost / area,
    }
  }

  const costs = calculateCosts()

  const CostBreakdownCard = () => (
    <Card className="p-6">
      <h3 className="text-lg font-semibold mb-4">Детальная смета</h3>
      <div className="space-y-4">
        {/* Materials */}
        <div>
          <h4 className="font-medium mb-2 text-primary">Материалы</h4>
          <div className="space-y-2 ml-4">
            <div className="flex justify-between text-sm">
              <span>Стены ({costs.wallArea.toFixed(1)} м²)</span>
              <span>{costs.materials.walls.toLocaleString()} ₸</span>
            </div>
            <div className="flex justify-between text-sm">
              <span>Пол ({costs.area.toFixed(1)} м²)</span>
              <span>{costs.materials.floor.toLocaleString()} ₸</span>
            </div>
            <div className="flex justify-between text-sm">
              <span>Потолок ({costs.area.toFixed(1)} м²)</span>
              <span>{costs.materials.ceiling.toLocaleString()} ₸</span>
            </div>
            <Separator />
            <div className="flex justify-between font-medium">
              <span>Итого материалы:</span>
              <span>{costs.totalMaterialCost.toLocaleString()} ₸</span>
            </div>
          </div>
        </div>

        {/* Features */}
        {costs.features > 0 && (
          <div>
            <h4 className="font-medium mb-2 text-primary">Дополнительные опции</h4>
            <div className="ml-4">
              <div className="flex justify-between font-medium">
                <span>Выбранные опции:</span>
                <span>{costs.features.toLocaleString()} ₸</span>
              </div>
            </div>
          </div>
        )}

        {/* Labor */}
        <div>
          <h4 className="font-medium mb-2 text-primary">Работы</h4>
          <div className="ml-4">
            <div className="flex justify-between font-medium">
              <span>
                Работы (
                {selectedLaborLevel === "basic"
                  ? "Базовые"
                  : selectedLaborLevel === "standard"
                    ? "Стандартные"
                    : "Премиум"}
                , {costs.area.toFixed(1)} м²):
              </span>
              <span>{costs.labor.toLocaleString()} ₸</span>
            </div>
          </div>
        </div>

        {/* Additional services */}
        <div>
          <h4 className="font-medium mb-2 text-primary">Дополнительные услуги</h4>
          <div className="space-y-2 ml-4">
            <div className="flex justify-between text-sm">
              <span>Дизайн-проект</span>
              <span>{costs.design.toLocaleString()} ₸</span>
            </div>
            <div className="flex justify-between text-sm">
              <span>Доставка материалов</span>
              <span>{costs.delivery.toLocaleString()} ₸</span>
            </div>
            <div className="flex justify-between text-sm">
              <span>Управление проектом (10%)</span>
              <span>{costs.management.toLocaleString()} ₸</span>
            </div>
          </div>
        </div>

        <Separator className="my-4" />

        {/* Total */}
        <div className="flex justify-between items-center text-xl font-bold">
          <span>Общая стоимость:</span>
          <Badge className="bg-accent text-accent-foreground text-lg px-4 py-2">{costs.total.toLocaleString()} ₸</Badge>
        </div>

        <div className="text-center text-sm text-muted-foreground">{costs.pricePerSqm.toLocaleString()} ₸ за м²</div>
      </div>
    </Card>
  )

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold mb-2">Расчет стоимости</h2>
        <p className="text-muted-foreground">Итоговая смета на ремонт вашего помещения</p>
      </div>

      {/* Quick Summary */}
      <Card className="p-6 bg-gradient-to-r from-primary/5 to-accent/5">
        <div className="text-center space-y-4">
          <div>
            <div className="text-3xl font-bold text-primary">{costs.total.toLocaleString()} ₸</div>
            <div className="text-muted-foreground">Общая стоимость ремонта</div>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
            <div>
              <div className="text-lg font-semibold">{costs.area.toFixed(1)} м²</div>
              <div className="text-xs text-muted-foreground">Площадь</div>
            </div>
            <div>
              <div className="text-lg font-semibold">{costs.pricePerSqm.toLocaleString()} ₸</div>
              <div className="text-xs text-muted-foreground">За м²</div>
            </div>
            <div>
              <div className="text-lg font-semibold">{roomConfig.features.length}</div>
              <div className="text-xs text-muted-foreground">Опций</div>
            </div>
            <div>
              <div className="text-lg font-semibold">30-45</div>
              <div className="text-xs text-muted-foreground">Дней</div>
            </div>
          </div>
        </div>
      </Card>

      {/* Labor Level Selection */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold mb-4">Уровень работ</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {Object.entries(laborRates).map(([level, rate]) => (
            <Card
              key={level}
              className={`p-4 cursor-pointer transition-all hover:shadow-md ${
                selectedLaborLevel === level ? "ring-2 ring-primary bg-primary/5" : "hover:bg-muted/50"
              }`}
              onClick={() => setSelectedLaborLevel(level as keyof typeof laborRates)}
            >
              <div className="text-center space-y-2">
                <h4 className="font-semibold capitalize">
                  {level === "basic" ? "Базовый" : level === "standard" ? "Стандартный" : "Премиум"}
                </h4>
                <div className="text-2xl font-bold text-primary">{rate.toLocaleString()} ₸</div>
                <div className="text-sm text-muted-foreground">за м²</div>
                <div className="text-xs text-muted-foreground">
                  {level === "basic" && "Основные работы, стандартные материалы"}
                  {level === "standard" && "Качественные работы, хорошие материалы"}
                  {level === "premium" && "Премиум работы, лучшие материалы"}
                </div>
              </div>
            </Card>
          ))}
        </div>
      </Card>

      <Tabs defaultValue="summary" className="w-full">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="summary">Сводка</TabsTrigger>
          <TabsTrigger value="detailed">Детально</TabsTrigger>
        </TabsList>

        <TabsContent value="summary" className="space-y-4">
          <Card className="p-6">
            <h3 className="text-lg font-semibold mb-4">Сводка по категориям</h3>
            <div className="space-y-4">
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <span>Материалы</span>
                  <span className="font-medium">{costs.totalMaterialCost.toLocaleString()} ₸</span>
                </div>
                <Progress value={(costs.totalMaterialCost / costs.total) * 100} className="h-2" />
              </div>

              {costs.features > 0 && (
                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span>Дополнительные опции</span>
                    <span className="font-medium">{costs.features.toLocaleString()} ₸</span>
                  </div>
                  <Progress value={(costs.features / costs.total) * 100} className="h-2" />
                </div>
              )}

              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <span>Работы</span>
                  <span className="font-medium">{costs.labor.toLocaleString()} ₸</span>
                </div>
                <Progress value={(costs.labor / costs.total) * 100} className="h-2" />
              </div>

              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <span>Услуги и управление</span>
                  <span className="font-medium">
                    {(costs.design + costs.delivery + costs.management).toLocaleString()} ₸
                  </span>
                </div>
                <Progress
                  value={((costs.design + costs.delivery + costs.management) / costs.total) * 100}
                  className="h-2"
                />
              </div>
            </div>
          </Card>
        </TabsContent>

        <TabsContent value="detailed" className="space-y-4">
          <CostBreakdownCard />
        </TabsContent>
      </Tabs>

      {/* Action Buttons */}
      <Card className="p-6">
        <div className="flex flex-col sm:flex-row gap-4">
          <Button className="flex-1" size="lg">
            Создать заявку на ремонт
          </Button>
          <Button variant="outline" className="flex-1 bg-transparent" size="lg">
            Скачать смету PDF
          </Button>
          <Button variant="outline" className="flex-1 bg-transparent" size="lg">
            Поделиться проектом
          </Button>
        </div>
      </Card>

      {/* Timeline */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold mb-4">Примерные сроки выполнения</h3>
        <div className="space-y-3">
          <div className="flex items-center gap-3">
            <div className="w-3 h-3 bg-primary rounded-full"></div>
            <div className="flex-1">
              <div className="font-medium">Подготовительные работы</div>
              <div className="text-sm text-muted-foreground">Демонтаж, подготовка поверхностей</div>
            </div>
            <Badge variant="outline">3-5 дней</Badge>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-3 h-3 bg-primary rounded-full"></div>
            <div className="flex-1">
              <div className="font-medium">Основные работы</div>
              <div className="text-sm text-muted-foreground">Электрика, сантехника, отделка</div>
            </div>
            <Badge variant="outline">20-30 дней</Badge>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-3 h-3 bg-primary rounded-full"></div>
            <div className="flex-1">
              <div className="font-medium">Финишные работы</div>
              <div className="text-sm text-muted-foreground">Установка мебели, декор</div>
            </div>
            <Badge variant="outline">5-10 дней</Badge>
          </div>
        </div>
      </Card>
    </div>
  )
}
