import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Home, Paintbrush, Wrench, Building, Lightbulb, Hammer } from "lucide-react"

const services = [
  {
    icon: Home,
    title: "Ремонт квартир",
    description: "Полный и частичный ремонт квартир любой сложности",
    features: ["Дизайн-проект", "Качественные материалы", "Гарантия 2 года"],
  },
  {
    icon: Paintbrush,
    title: "Отделочные работы",
    description: "Покраска, поклейка обоев, декоративная отделка",
    features: ["Подготовка поверхностей", "Современные материалы", "Идеальное качество"],
  },
  {
    icon: Wrench,
    title: "Сантехнические работы",
    description: "Установка и замена сантехники, водопровода",
    features: ["Современное оборудование", "Быстрый монтаж", "Гарантия качества"],
  },
  {
    icon: Building,
    title: "Строительство",
    description: "Строительство домов и коммерческих объектов",
    features: ["Проектирование", "Качественные материалы", "Соблюдение сроков"],
  },
  {
    icon: Lightbulb,
    title: "Электромонтаж",
    description: "Монтаж электропроводки и освещения",
    features: ["Безопасность", "Современные технологии", "Сертифицированные мастера"],
  },
  {
    icon: Hammer,
    title: "Мелкий ремонт",
    description: "Быстрое решение бытовых проблем",
    features: ["Оперативность", "Доступные цены", "Качественный результат"],
  },
]

export function Services() {
  return (
    <section id="services" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-primary mb-4">Наши услуги</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-balance">
            Предоставляем полный спектр услуг по ремонту и строительству с гарантией качества
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <Card key={index} className="hover:shadow-lg transition-shadow duration-300">
              <CardHeader>
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                  <service.icon className="w-6 h-6 text-primary" />
                </div>
                <CardTitle className="text-xl">{service.title}</CardTitle>
                <CardDescription className="text-base">{service.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {service.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center text-sm text-muted-foreground">
                      <div className="w-1.5 h-1.5 bg-secondary rounded-full mr-3" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
