import { Header } from "@/components/header"
import { Hero } from "@/components/hero"
import { Services } from "@/components/services"
import { Portfolio } from "@/components/portfolio"
import { RequestForm } from "@/components/request-form"
import { Contractors } from "@/components/contractors"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <Hero />
        <section className="py-16 bg-muted/30">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold mb-4">Конструктор комнат и планировок</h2>
            <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
              Создайте идеальную планировку вашего помещения и рассчитайте точную стоимость ремонта с помощью нашего
              интерактивного конструктора
            </p>
            <Link href="/plan-search">
              <Button size="lg" className="bg-accent hover:bg-accent/90">
                Запустить конструктор
              </Button>
            </Link>
          </div>
        </section>
        <Services />
        <Portfolio />
        <RequestForm />
        <Contractors />
      </main>
      <Footer />
    </div>
  )
}
