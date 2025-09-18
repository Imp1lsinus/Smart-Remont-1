import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Star, MapPin, Phone, Award } from "lucide-react"

const contractors = [
  {
    id: 1,
    name: "Алексей Петров",
    specialty: "Мастер по ремонту квартир",
    rating: 4.9,
    reviews: 127,
    experience: "8 лет",
    location: "Алматы",
    avatar: "/professional-contractor-headshot.png",
    specialties: ["Плитка", "Электрика", "Сантехника"],
    description: "Специализируюсь на комплексном ремонте квартир. Гарантирую качество и соблюдение сроков.",
    completedProjects: 89,
    phone: "+7 (777) 111-11-11",
  },
  {
    id: 2,
    name: "Марина Козлова",
    specialty: "Дизайнер интерьеров",
    rating: 5.0,
    reviews: 94,
    experience: "6 лет",
    location: "Алматы",
    avatar: "/female-interior-designer-headshot.jpg",
    specialties: ["Дизайн", "Декор", "Планировка"],
    description: "Создаю уникальные интерьеры, которые отражают индивидуальность каждого клиента.",
    completedProjects: 156,
    phone: "+7 (777) 222-22-22",
  },
  {
    id: 3,
    name: "Дмитрий Сидоров",
    specialty: "Строитель",
    rating: 4.8,
    reviews: 203,
    experience: "12 лет",
    location: "Алматы",
    avatar: "/experienced-construction-worker-headshot.jpg",
    specialties: ["Фундамент", "Кровля", "Стены"],
    description: "Занимаюсь строительством домов и коммерческих объектов. Большой опыт в сложных проектах.",
    completedProjects: 67,
    phone: "+7 (777) 333-33-33",
  },
  {
    id: 4,
    name: "Анна Волкова",
    specialty: "Специалист по ванным комнатам",
    rating: 4.9,
    reviews: 156,
    experience: "5 лет",
    location: "Алматы",
    avatar: "/female-bathroom-renovation-specialist-headshot.jpg",
    specialties: ["Плитка", "Сантехника", "Гидроизоляция"],
    description: "Создаю красивые и функциональные ванные комнаты с использованием современных технологий.",
    completedProjects: 134,
    phone: "+7 (777) 444-44-44",
  },
  {
    id: 5,
    name: "Сергей Иванов",
    specialty: "Электрик",
    rating: 4.7,
    reviews: 89,
    experience: "10 лет",
    location: "Алматы",
    avatar: "/professional-electrician-headshot.jpg",
    specialties: ["Проводка", "Освещение", "Автоматика"],
    description: "Выполняю все виды электромонтажных работ. Безопасность и качество - мои приоритеты.",
    completedProjects: 245,
    phone: "+7 (777) 555-55-55",
  },
  {
    id: 6,
    name: "Елена Смирнова",
    specialty: "Отделочник",
    rating: 4.8,
    reviews: 112,
    experience: "7 лет",
    location: "Алматы",
    avatar: "/female-finishing-specialist-headshot.jpg",
    specialties: ["Покраска", "Обои", "Декор"],
    description: "Специализируюсь на финишной отделке. Внимание к деталям и аккуратность в работе.",
    completedProjects: 178,
    phone: "+7 (777) 666-66-66",
  },
]

export function Contractors() {
  return (
    <section id="contractors" className="py-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-primary mb-4">Наши мастера</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-balance">
            Команда проверенных специалистов с многолетним опытом и отличными отзывами
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {contractors.map((contractor) => (
            <Card key={contractor.id} className="hover:shadow-lg transition-shadow duration-300">
              <CardHeader className="text-center">
                <div className="relative mx-auto mb-4">
                  <img
                    src={contractor.avatar || "/placeholder.svg"}
                    alt={contractor.name}
                    className="w-20 h-20 rounded-full object-cover mx-auto"
                  />
                  <div className="absolute -bottom-2 -right-2 bg-secondary text-secondary-foreground rounded-full p-1">
                    <Award className="w-4 h-4" />
                  </div>
                </div>
                <CardTitle className="text-xl">{contractor.name}</CardTitle>
                <CardDescription className="text-base">{contractor.specialty}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* Rating and Reviews */}
                <div className="flex items-center justify-center space-x-4 text-sm">
                  <div className="flex items-center space-x-1">
                    <Star className="w-4 h-4 fill-secondary text-secondary" />
                    <span className="font-medium">{contractor.rating}</span>
                  </div>
                  <span className="text-muted-foreground">{contractor.reviews} отзывов</span>
                </div>

                {/* Experience and Location */}
                <div className="flex items-center justify-center space-x-4 text-sm text-muted-foreground">
                  <span>{contractor.experience} опыта</span>
                  <div className="flex items-center space-x-1">
                    <MapPin className="w-3 h-3" />
                    <span>{contractor.location}</span>
                  </div>
                </div>

                {/* Specialties */}
                <div className="flex flex-wrap gap-2 justify-center">
                  {contractor.specialties.map((specialty, index) => (
                    <Badge key={index} variant="outline" className="text-xs">
                      {specialty}
                    </Badge>
                  ))}
                </div>

                {/* Description */}
                <p className="text-sm text-muted-foreground text-center text-balance">{contractor.description}</p>

                {/* Stats */}
                <div className="text-center text-sm">
                  <span className="font-medium text-primary">{contractor.completedProjects}</span>
                  <span className="text-muted-foreground"> завершенных проектов</span>
                </div>

                {/* Contact Button */}
                <div className="flex gap-2">
                  <Button variant="outline" size="sm" className="flex-1 bg-transparent">
                    <Phone className="w-4 h-4 mr-2" />
                    Позвонить
                  </Button>
                  <Button size="sm" className="flex-1">
                    Написать
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button variant="outline" size="lg">
            Посмотреть всех мастеров
          </Button>
        </div>
      </div>
    </section>
  )
}
