"use client"

import { useState } from "react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { RoomSelector } from "@/components/room-constructor/room-selector"
import { FloorPlanDesigner } from "@/components/room-constructor/floor-plan-designer"
import { ConfigurationPanel } from "@/components/room-constructor/configuration-panel"
import { MaterialSelector } from "@/components/room-constructor/material-selector"
import { CostCalculator } from "@/components/room-constructor/cost-calculator"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"

export interface RoomConfig {
  roomType: string
  dimensions: { width: number; height: number; length: number }
  layout: string
  materials: {
    walls: string
    floor: string
    ceiling: string
  }
  features: string[]
}

export default function PlanSearchPage() {
  const [currentStep, setCurrentStep] = useState(0)
  const [roomConfig, setRoomConfig] = useState<RoomConfig>({
    roomType: "living-room",
    dimensions: { width: 4, height: 3, length: 5 },
    layout: "standard",
    materials: {
      walls: "paint",
      floor: "laminate",
      ceiling: "paint",
    },
    features: [],
  })

  const steps = [
    { id: "room", title: "Выбор комнаты", component: RoomSelector },
    { id: "plan", title: "Планировка", component: FloorPlanDesigner },
    { id: "config", title: "Конфигурация", component: ConfigurationPanel },
    { id: "materials", title: "Материалы", component: MaterialSelector },
    { id: "cost", title: "Расчет", component: CostCalculator },
  ]

  const CurrentStepComponent = steps[currentStep].component

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">Конструктор комнат и планировок</h1>
          <p className="text-muted-foreground">Создайте идеальную планировку и рассчитайте стоимость ремонта</p>
        </div>

        {/* Progress Steps */}
        <Card className="mb-8 p-6">
          <div className="flex items-center justify-between mb-4">
            {steps.map((step, index) => (
              <div key={step.id} className={`flex items-center ${index < steps.length - 1 ? "flex-1" : ""}`}>
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                    index <= currentStep ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"
                  }`}
                >
                  {index + 1}
                </div>
                <span
                  className={`ml-2 text-sm ${
                    index <= currentStep ? "text-foreground font-medium" : "text-muted-foreground"
                  }`}
                >
                  {step.title}
                </span>
                {index < steps.length - 1 && (
                  <div className={`flex-1 h-0.5 mx-4 ${index < currentStep ? "bg-primary" : "bg-muted"}`} />
                )}
              </div>
            ))}
          </div>
        </Card>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <Card className="p-6">
              <CurrentStepComponent roomConfig={roomConfig} setRoomConfig={setRoomConfig} />
            </Card>
          </div>

          <div className="space-y-6">
            {/* Quick Summary */}
            <Card className="p-6">
              <h3 className="text-lg font-semibold mb-4">Текущая конфигурация</h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Тип комнаты:</span>
                  <span className="font-medium">
                    {roomConfig.roomType === "living-room" && "Гостиная"}
                    {roomConfig.roomType === "bedroom" && "Спальня"}
                    {roomConfig.roomType === "kitchen" && "Кухня"}
                    {roomConfig.roomType === "bathroom" && "Ванная"}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Размеры:</span>
                  <span className="font-medium">
                    {roomConfig.dimensions.width}×{roomConfig.dimensions.length}×{roomConfig.dimensions.height}м
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Планировка:</span>
                  <span className="font-medium">
                    {roomConfig.layout === "standard" && "Стандартная"}
                    {roomConfig.layout === "open" && "Открытая"}
                    {roomConfig.layout === "studio" && "Студия"}
                  </span>
                </div>
              </div>
            </Card>

            {/* Navigation */}
            <Card className="p-6">
              <div className="flex flex-col gap-3">
                <Button
                  onClick={() => setCurrentStep(Math.max(0, currentStep - 1))}
                  disabled={currentStep === 0}
                  variant="outline"
                  className="w-full"
                >
                  Назад
                </Button>
                <Button
                  onClick={() => setCurrentStep(Math.min(steps.length - 1, currentStep + 1))}
                  disabled={currentStep === steps.length - 1}
                  className="w-full"
                >
                  Далее
                </Button>
                {currentStep === steps.length - 1 && (
                  <Button className="w-full bg-accent hover:bg-accent/90">Создать заявку</Button>
                )}
              </div>
            </Card>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
