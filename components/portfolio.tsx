"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

const portfolioItems = [
  {
    id: 1,
    title: 'Современная квартира в ЖК "Алматы Тауэрс"',
    category: "Квартиры",
    image: "/modern-apartment-interior-with-stylish-furniture.jpg",
    description: "Полный ремонт 3-комнатной квартиры с современным дизайном",
    area: "120 м²",
    duration: "45 дней",
    tags: ["Дизайн-проект", "Мебель на заказ", "Умный дом"],
  },
  {
    id: 2,
    title: "Элитная ванная комната",
    category: "Ванные",
    image: "/luxury-bathroom-with-marble-tiles-and-modern-fixtu.jpg",
    description: "Премиальная отделка с использованием натурального мрамора",
    area: "15 м²",
    duration: "20 дней",
    tags: ["Мрамор", "Премиум сантехника", "Теплый пол"],
  },
  {
    id: 3,
    title: "Офис IT-компании",
    category: "Офисы",
    image: "/modern-office-space-with-open-plan-and-glass-parti.jpg",
    description: "Современное офисное пространство с зонированием",
    area: "200 м²",
    duration: "30 дней",
    tags: ["Open Space", "Звукоизоляция", "LED освещение"],
  },
  {
    id: 4,
    title: "Загородный дом",
    category: "Дома",
    image: "/beautiful-country-house-exterior-with-modern-archi.jpg",
    description: "Строительство дома с нуля по индивидуальному проекту",
    area: "250 м²",
    duration: "120 дней",
    tags: ["Индивидуальный проект", "Энергоэффективность", "Ландшафт"],
  },
  {
    id: 5,
    title: 'Ресторан "Астана"',
    category: "Коммерческие",
    image: "/elegant-restaurant-interior.png",
    description: "Полная реконструкция ресторана с новым интерьером",
    area: "180 м²",
    duration: "60 дней",
    tags: ["Ресторанный дизайн", "Профессиональная кухня", "Акустика"],
  },
  {
    id: 6,
    title: "Детская комната",
    category: "Квартиры",
    image: "/colorful-children-bedroom-with-play-area-and-stora.jpg",
    description: "Яркая и функциональная детская с игровой зоной",
    area: "20 м²",
    duration: "15 дней",
    tags: ["Безопасные материалы", "Игровая зона", "Много хранения"],
  },
]

const categories = ["Все", "Квартиры", "Ванные", "Офисы", "Дома", "Коммерческие"]

export function Portfolio() {
  const [activeCategory, setActiveCategory] = useState("Все")

  const filteredItems =
    activeCategory === "Все" ? portfolioItems : portfolioItems.filter((item) => item.category === activeCategory)

  return (
    <section id="portfolio" className="py-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-primary mb-4">Наше портфолио</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-balance">
            Посмотрите на наши завершенные проекты и убедитесь в качестве нашей работы
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category) => (
            <Button
              key={category}
              variant={activeCategory === category ? "default" : "outline"}
              onClick={() => setActiveCategory(category)}
              className={`rounded-full ${
                activeCategory === category
                  ? "bg-primary text-primary-foreground hover:bg-primary/90"
                  : "border-border text-foreground hover:bg-muted hover:text-foreground"
              }`}
            >
              {category}
            </Button>
          ))}
        </div>

        {/* Portfolio Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredItems.map((item) => (
            <Card key={item.id} className="group overflow-hidden hover:shadow-xl transition-all duration-300">
              <div className="relative overflow-hidden">
                <img
                  src={item.image || "/placeholder.svg"}
                  alt={item.title}
                  className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300" />
              </div>
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-3">
                  <Badge variant="secondary" className="text-xs">
                    {item.category}
                  </Badge>
                  <div className="flex gap-2 text-xs text-muted-foreground">
                    <span>{item.area}</span>
                    <span>•</span>
                    <span>{item.duration}</span>
                  </div>
                </div>
                <h3 className="text-lg font-semibold mb-2 text-balance text-foreground">{item.title}</h3>
                <p className="text-muted-foreground text-sm mb-4 text-balance">{item.description}</p>
                <div className="flex flex-wrap gap-2">
                  {item.tags.map((tag, index) => (
                    <Badge key={index} variant="outline" className="text-xs">
                      {tag}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
