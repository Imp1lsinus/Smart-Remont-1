"use client"
import { Card } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import type { RoomConfig } from "@/app/plan-search/page"

interface ConfigurationPanelProps {
  roomConfig: RoomConfig
  setRoomConfig: (config: RoomConfig) => void
}

const roomFeatures = {
  "living-room": [
    { id: "tv-wall", name: "ТВ-стена", description: "Специальная стена для телевизора", price: 15000 },
    { id: "fireplace", name: "Камин", description: "Декоративный или функциональный камин", price: 45000 },
    { id: "bar-counter", name: "Барная стойка", description: "Стойка для напитков", price: 25000 },
    { id: "built-in-storage", name: "Встроенные шкафы", description: "Шкафы-купе по размеру", price: 35000 },
    { id: "ceiling-lighting", name: "Потолочное освещение", description: "Многоуровневое освещение", price: 20000 },
    { id: "floor-heating", name: "Теплый пол", description: "Система подогрева пола", price: 30000 },
  ],
  bedroom: [
    { id: "wardrobe", name: "Гардеробная", description: "Встроенная гардеробная система", price: 40000 },
    { id: "work-area", name: "Рабочая зона", description: "Стол и полки для работы", price: 18000 },
    { id: "dressing-table", name: "Туалетный столик", description: "Столик с зеркалом", price: 12000 },
    { id: "balcony-access", name: "Выход на балкон", description: "Балконная дверь", price: 8000 },
    { id: "blackout-curtains", name: "Блэкаут шторы", description: "Затемняющие шторы", price: 6000 },
    { id: "air-conditioning", name: "Кондиционер", description: "Система климат-контроля", price: 25000 },
  ],
  kitchen: [
    { id: "kitchen-island", name: "Кухонный остров", description: "Центральный рабочий остров", price: 50000 },
    { id: "built-in-appliances", name: "Встроенная техника", description: "Полный комплект техники", price: 80000 },
    { id: "wine-fridge", name: "Винный холодильник", description: "Специальный холодильник для вина", price: 35000 },
    { id: "breakfast-bar", name: "Барная стойка", description: "Стойка для завтраков", price: 22000 },
    { id: "pantry", name: "Кладовая", description: "Дополнительное место для хранения", price: 15000 },
    { id: "smart-lighting", name: "Умное освещение", description: "Автоматическое освещение", price: 18000 },
  ],
  bathroom: [
    { id: "shower-cabin", name: "Душевая кабина", description: "Стеклянная душевая кабина", price: 28000 },
    { id: "bathtub", name: "Ванна", description: "Акриловая или чугунная ванна", price: 35000 },
    { id: "double-sink", name: "Двойная раковина", description: "Две раковины с общей столешницей", price: 20000 },
    { id: "heated-towel-rail", name: "Полотенцесушитель", description: "Электрический полотенцесушитель", price: 8000 },
    { id: "smart-mirror", name: "Умное зеркало", description: "Зеркало с подсветкой и функциями", price: 15000 },
    { id: "floor-heating", name: "Теплый пол", description: "Подогрев пола в ванной", price: 25000 },
  ],
}

const electricalOptions = [
  { id: "outlets-standard", name: "Стандартные розетки", description: "Базовый набор розеток", price: 5000 },
  { id: "outlets-premium", name: "Премиум розетки", description: "Розетки с USB и защитой", price: 12000 },
  { id: "smart-switches", name: "Умные выключатели", description: "Выключатели с диммером", price: 15000 },
  { id: "led-strips", name: "LED подсветка", description: "Декоративная подсветка", price: 8000 },
]

const plumbingOptions = [
  { id: "standard-plumbing", name: "Стандартная сантехника", description: "Базовый комплект", price: 20000 },
  { id: "premium-plumbing", name: "Премиум сантехника", description: "Высококачественная сантехника", price: 45000 },
  { id: "smart-plumbing", name: "Умная сантехника", description: "Автоматические смесители", price: 35000 },
]

export function ConfigurationPanel({ roomConfig, setRoomConfig }: ConfigurationPanelProps) {
  const currentFeatures = roomFeatures[roomConfig.roomType as keyof typeof roomFeatures] || []

  const toggleFeature = (featureId: string) => {
    const newFeatures = roomConfig.features.includes(featureId)
      ? roomConfig.features.filter((f) => f !== featureId)
      : [...roomConfig.features, featureId]

    setRoomConfig({
      ...roomConfig,
      features: newFeatures,
    })
  }

  const getTotalPrice = () => {
    const featurePrice = currentFeatures
      .filter((f) => roomConfig.features.includes(f.id))
      .reduce((sum, f) => sum + f.price, 0)

    const electricalPrice = electricalOptions
      .filter((e) => roomConfig.features.includes(e.id))
      .reduce((sum, e) => sum + e.price, 0)

    const plumbingPrice = plumbingOptions
      .filter((p) => roomConfig.features.includes(p.id))
      .reduce((sum, p) => sum + p.price, 0)

    return featurePrice + electricalPrice + plumbingPrice
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold mb-2">Конфигурация помещения</h2>
        <p className="text-muted-foreground">Выберите дополнительные элементы и системы</p>
      </div>

      <Tabs defaultValue="features" className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="features">Особенности</TabsTrigger>
          <TabsTrigger value="electrical">Электрика</TabsTrigger>
          <TabsTrigger value="plumbing">Сантехника</TabsTrigger>
        </TabsList>

        <TabsContent value="features" className="space-y-4">
          <Card className="p-6">
            <h3 className="text-lg font-semibold mb-4">Особенности комнаты</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {currentFeatures.map((feature) => (
                <div
                  key={feature.id}
                  className={`p-4 border rounded-lg cursor-pointer transition-all hover:shadow-sm ${
                    roomConfig.features.includes(feature.id) ? "border-primary bg-primary/5" : "border-border"
                  }`}
                  onClick={() => toggleFeature(feature.id)}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex items-start gap-3">
                      <Checkbox
                        checked={roomConfig.features.includes(feature.id)}
                        onChange={() => toggleFeature(feature.id)}
                      />
                      <div>
                        <h4 className="font-medium">{feature.name}</h4>
                        <p className="text-sm text-muted-foreground mt-1">{feature.description}</p>
                      </div>
                    </div>
                    <Badge variant="secondary" className="ml-2">
                      {feature.price.toLocaleString()} ₸
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </TabsContent>

        <TabsContent value="electrical" className="space-y-4">
          <Card className="p-6">
            <h3 className="text-lg font-semibold mb-4">Электрические системы</h3>
            <div className="space-y-4">
              {electricalOptions.map((option) => (
                <div
                  key={option.id}
                  className={`p-4 border rounded-lg cursor-pointer transition-all hover:shadow-sm ${
                    roomConfig.features.includes(option.id) ? "border-primary bg-primary/5" : "border-border"
                  }`}
                  onClick={() => toggleFeature(option.id)}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex items-start gap-3">
                      <Checkbox
                        checked={roomConfig.features.includes(option.id)}
                        onChange={() => toggleFeature(option.id)}
                      />
                      <div>
                        <h4 className="font-medium">{option.name}</h4>
                        <p className="text-sm text-muted-foreground mt-1">{option.description}</p>
                      </div>
                    </div>
                    <Badge variant="secondary" className="ml-2">
                      {option.price.toLocaleString()} ₸
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </TabsContent>

        <TabsContent value="plumbing" className="space-y-4">
          <Card className="p-6">
            <h3 className="text-lg font-semibold mb-4">Сантехнические системы</h3>
            <div className="space-y-4">
              {plumbingOptions.map((option) => (
                <div
                  key={option.id}
                  className={`p-4 border rounded-lg cursor-pointer transition-all hover:shadow-sm ${
                    roomConfig.features.includes(option.id) ? "border-primary bg-primary/5" : "border-border"
                  }`}
                  onClick={() => toggleFeature(option.id)}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex items-start gap-3">
                      <Checkbox
                        checked={roomConfig.features.includes(option.id)}
                        onChange={() => toggleFeature(option.id)}
                      />
                      <div>
                        <h4 className="font-medium">{option.name}</h4>
                        <p className="text-sm text-muted-foreground mt-1">{option.description}</p>
                      </div>
                    </div>
                    <Badge variant="secondary" className="ml-2">
                      {option.price.toLocaleString()} ₸
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Selected Features Summary */}
      {roomConfig.features.length > 0 && (
        <Card className="p-6">
          <h3 className="text-lg font-semibold mb-4">Выбранные опции</h3>
          <div className="space-y-2">
            {roomConfig.features.map((featureId) => {
              const feature = [...currentFeatures, ...electricalOptions, ...plumbingOptions].find(
                (f) => f.id === featureId,
              )
              return (
                feature && (
                  <div key={featureId} className="flex justify-between items-center py-2 border-b border-border/50">
                    <span className="text-sm">{feature.name}</span>
                    <Badge variant="outline">{feature.price.toLocaleString()} ₸</Badge>
                  </div>
                )
              )
            })}
            <div className="flex justify-between items-center pt-2 font-semibold">
              <span>Итого дополнительных опций:</span>
              <Badge className="bg-accent text-accent-foreground">{getTotalPrice().toLocaleString()} ₸</Badge>
            </div>
          </div>
        </Card>
      )}
    </div>
  )
}
