"use client"

import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import type { RoomConfig } from "@/app/plan-search/page"

interface MaterialSelectorProps {
  roomConfig: RoomConfig
  setRoomConfig: (config: RoomConfig) => void
}

const wallMaterials = [
  {
    id: "paint",
    name: "Краска",
    description: "Водоэмульсионная краска",
    price: 800,
    priceUnit: "м²",
    image: "/paint-wall-texture.jpg",
    durability: "5-7 лет",
    maintenance: "Легкий",
  },
  {
    id: "wallpaper",
    name: "Обои",
    description: "Виниловые обои",
    price: 1200,
    priceUnit: "м²",
    image: "/wallpaper-texture.jpg",
    durability: "7-10 лет",
    maintenance: "Средний",
  },
  {
    id: "decorative-plaster",
    name: "Декоративная штукатурка",
    description: "Венецианская штукатурка",
    price: 2500,
    priceUnit: "м²",
    image: "/decorative-plaster-texture.jpg",
    durability: "15-20 лет",
    maintenance: "Легкий",
  },
  {
    id: "wood-panels",
    name: "Деревянные панели",
    description: "Натуральное дерево",
    price: 3500,
    priceUnit: "м²",
    image: "/wood-panels-texture.jpg",
    durability: "20+ лет",
    maintenance: "Средний",
  },
]

const floorMaterials = [
  {
    id: "laminate",
    name: "Ламинат",
    description: "Влагостойкий ламинат 33 класс",
    price: 2200,
    priceUnit: "м²",
    image: "/laminate-flooring-texture.jpg",
    durability: "10-15 лет",
    maintenance: "Легкий",
  },
  {
    id: "parquet",
    name: "Паркет",
    description: "Натуральный дубовый паркет",
    price: 4500,
    priceUnit: "м²",
    image: "/parquet-flooring-texture.jpg",
    durability: "25+ лет",
    maintenance: "Сложный",
  },
  {
    id: "tile",
    name: "Плитка",
    description: "Керамогранит 60x60",
    price: 1800,
    priceUnit: "м²",
    image: "/ceramic-tile-texture.jpg",
    durability: "20+ лет",
    maintenance: "Легкий",
  },
  {
    id: "vinyl",
    name: "Виниловое покрытие",
    description: "LVT плитка",
    price: 1500,
    priceUnit: "м²",
    image: "/vinyl-flooring-texture.jpg",
    durability: "15-20 лет",
    maintenance: "Легкий",
  },
]

const ceilingMaterials = [
  {
    id: "paint",
    name: "Покраска",
    description: "Водоэмульсионная краска",
    price: 600,
    priceUnit: "м²",
    image: "/painted-ceiling-texture.jpg",
    durability: "5-7 лет",
    maintenance: "Легкий",
  },
  {
    id: "suspended",
    name: "Подвесной потолок",
    description: "Гипсокартонный потолок",
    price: 1800,
    priceUnit: "м²",
    image: "/suspended-ceiling-texture.jpg",
    durability: "15+ лет",
    maintenance: "Легкий",
  },
  {
    id: "stretch",
    name: "Натяжной потолок",
    description: "Матовое полотно",
    price: 2200,
    priceUnit: "м²",
    image: "/stretch-ceiling-texture.jpg",
    durability: "10-15 лет",
    maintenance: "Легкий",
  },
  {
    id: "coffered",
    name: "Кессонный потолок",
    description: "Деревянные кессоны",
    price: 4500,
    priceUnit: "м²",
    image: "/coffered-ceiling-texture.jpg",
    durability: "20+ лет",
    maintenance: "Средний",
  },
]

export function MaterialSelector({ roomConfig, setRoomConfig }: MaterialSelectorProps) {
  const updateMaterial = (type: keyof typeof roomConfig.materials, materialId: string) => {
    setRoomConfig({
      ...roomConfig,
      materials: {
        ...roomConfig.materials,
        [type]: materialId,
      },
    })
  }

  const calculateMaterialCost = () => {
    const area = roomConfig.dimensions.width * roomConfig.dimensions.length
    const wallArea = 2 * (roomConfig.dimensions.width + roomConfig.dimensions.length) * roomConfig.dimensions.height

    const wallMaterial = wallMaterials.find((m) => m.id === roomConfig.materials.walls)
    const floorMaterial = floorMaterials.find((m) => m.id === roomConfig.materials.floor)
    const ceilingMaterial = ceilingMaterials.find((m) => m.id === roomConfig.materials.ceiling)

    const wallCost = wallMaterial ? wallMaterial.price * wallArea : 0
    const floorCost = floorMaterial ? floorMaterial.price * area : 0
    const ceilingCost = ceilingMaterial ? ceilingMaterial.price * area : 0

    return {
      walls: wallCost,
      floor: floorCost,
      ceiling: ceilingCost,
      total: wallCost + floorCost + ceilingCost,
    }
  }

  const costs = calculateMaterialCost()

  const MaterialCard = ({ material, isSelected, onClick }: any) => (
    <Card
      className={`p-4 cursor-pointer transition-all hover:shadow-md ${
        isSelected ? "ring-2 ring-primary bg-primary/5" : "hover:bg-muted/50"
      }`}
      onClick={onClick}
    >
      <div className="space-y-3">
        <img
          src={material.image || "/placeholder.svg"}
          alt={material.name}
          className="w-full h-20 object-cover rounded-lg"
        />
        <div>
          <h4 className="font-semibold">{material.name}</h4>
          <p className="text-sm text-muted-foreground">{material.description}</p>
        </div>
        <div className="flex justify-between items-center">
          <Badge variant="secondary">
            {material.price.toLocaleString()} ₸/{material.priceUnit}
          </Badge>
          <div className="text-xs text-muted-foreground">
            <div>Срок: {material.durability}</div>
            <div>Уход: {material.maintenance}</div>
          </div>
        </div>
      </div>
    </Card>
  )

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold mb-2">Выбор материалов</h2>
        <p className="text-muted-foreground">Выберите материалы для стен, пола и потолка</p>
      </div>

      <Tabs defaultValue="walls" className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="walls">Стены</TabsTrigger>
          <TabsTrigger value="floor">Пол</TabsTrigger>
          <TabsTrigger value="ceiling">Потолок</TabsTrigger>
        </TabsList>

        <TabsContent value="walls" className="space-y-4">
          <Card className="p-6">
            <h3 className="text-lg font-semibold mb-4">Материалы для стен</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {wallMaterials.map((material) => (
                <MaterialCard
                  key={material.id}
                  material={material}
                  isSelected={roomConfig.materials.walls === material.id}
                  onClick={() => updateMaterial("walls", material.id)}
                />
              ))}
            </div>
          </Card>
        </TabsContent>

        <TabsContent value="floor" className="space-y-4">
          <Card className="p-6">
            <h3 className="text-lg font-semibold mb-4">Напольные покрытия</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {floorMaterials.map((material) => (
                <MaterialCard
                  key={material.id}
                  material={material}
                  isSelected={roomConfig.materials.floor === material.id}
                  onClick={() => updateMaterial("floor", material.id)}
                />
              ))}
            </div>
          </Card>
        </TabsContent>

        <TabsContent value="ceiling" className="space-y-4">
          <Card className="p-6">
            <h3 className="text-lg font-semibold mb-4">Потолочные покрытия</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {ceilingMaterials.map((material) => (
                <MaterialCard
                  key={material.id}
                  material={material}
                  isSelected={roomConfig.materials.ceiling === material.id}
                  onClick={() => updateMaterial("ceiling", material.id)}
                />
              ))}
            </div>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Material Cost Summary */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold mb-4">Стоимость материалов</h3>
        <div className="space-y-3">
          <div className="flex justify-between items-center py-2 border-b border-border/50">
            <div>
              <span className="font-medium">Стены</span>
              <span className="text-sm text-muted-foreground ml-2">
                (
                {(
                  2 *
                  (roomConfig.dimensions.width + roomConfig.dimensions.length) *
                  roomConfig.dimensions.height
                ).toFixed(1)}{" "}
                м²)
              </span>
            </div>
            <Badge variant="outline">{costs.walls.toLocaleString()} ₸</Badge>
          </div>
          <div className="flex justify-between items-center py-2 border-b border-border/50">
            <div>
              <span className="font-medium">Пол</span>
              <span className="text-sm text-muted-foreground ml-2">
                ({(roomConfig.dimensions.width * roomConfig.dimensions.length).toFixed(1)} м²)
              </span>
            </div>
            <Badge variant="outline">{costs.floor.toLocaleString()} ₸</Badge>
          </div>
          <div className="flex justify-between items-center py-2 border-b border-border/50">
            <div>
              <span className="font-medium">Потолок</span>
              <span className="text-sm text-muted-foreground ml-2">
                ({(roomConfig.dimensions.width * roomConfig.dimensions.length).toFixed(1)} м²)
              </span>
            </div>
            <Badge variant="outline">{costs.ceiling.toLocaleString()} ₸</Badge>
          </div>
          <div className="flex justify-between items-center pt-3 font-semibold text-lg">
            <span>Итого материалы:</span>
            <Badge className="bg-accent text-accent-foreground text-base px-4 py-2">
              {costs.total.toLocaleString()} ₸
            </Badge>
          </div>
        </div>
      </Card>

      {/* Material Recommendations */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold mb-4">Рекомендации по материалам</h3>
        <div className="space-y-3 text-sm">
          {roomConfig.roomType === "bathroom" && (
            <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg">
              <p className="text-blue-800">
                <strong>Для ванной комнаты</strong> рекомендуется использовать влагостойкие материалы: плитку для пола и
                стен, натяжной или подвесной потолок.
              </p>
            </div>
          )}
          {roomConfig.roomType === "kitchen" && (
            <div className="p-3 bg-green-50 border border-green-200 rounded-lg">
              <p className="text-green-800">
                <strong>Для кухни</strong> выбирайте легко моющиеся материалы: плитку или виниловое покрытие для пола,
                моющиеся обои или краску для стен.
              </p>
            </div>
          )}
          {roomConfig.roomType === "living-room" && (
            <div className="p-3 bg-amber-50 border border-amber-200 rounded-lg">
              <p className="text-amber-800">
                <strong>Для гостиной</strong> подойдут любые материалы в зависимости от стиля: паркет или ламинат для
                пола, декоративная штукатурка или обои для стен.
              </p>
            </div>
          )}
        </div>
      </Card>
    </div>
  )
}
