import { Link } from 'react-router'
import {
  CalendarDays,
  MapPin,
  ShieldCheck,
  Lightbulb,
  ArrowRight,
  ListChecks,
  HelpCircle,
  Smartphone,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { sessions, sharedLessons, programInfo } from '@/data/sessions'
import { taskCategories, allFaqs } from '@/data/guides'
import CategoryIcon from '@/components/CategoryIcon'
import SessionCard from '@/components/SessionCard'

export default function Home() {
  const thisWeek = sessions.find((s) => s.highlight)
  const latestRecaps = sessions
    .filter((s) => s.status === 'recap')
    .slice(0, 3)
  const sampleFaqs = allFaqs.slice(0, 4)

  return (
    <div className="space-y-12">
      {/* Hero */}
      <section className="rounded-2xl bg-primary px-6 py-8 text-primary-foreground sm:px-10">
        <p className="mb-1 text-lg font-semibold">
          Mount Street Neighbourhood House
        </p>
        <h1 className="mb-3 text-4xl font-bold sm:text-5xl">
          ATLGroup Friday Sessions
        </h1>
        <p className="max-w-[60ch] text-xl leading-relaxed">
          Plain-English how-to guides, common questions, and recaps from our
          Friday Android group — ready whenever you need a hand between
          sessions.
        </p>
        <div className="mt-5 flex flex-wrap gap-3 text-base font-semibold">
          <span className="inline-flex items-center gap-2 rounded-lg bg-white/15 px-4 py-2">
            <CalendarDays className="h-5 w-5 shrink-0" aria-hidden />
            {programInfo.regular.day}
          </span>
          <span className="inline-flex items-center gap-2 rounded-lg bg-white/15 px-4 py-2">
            <MapPin className="h-5 w-5 shrink-0" aria-hidden />
            Mount Street Neighbourhood House
          </span>
        </div>
        <div className="mt-6 flex flex-wrap gap-3">
          <Button
            asChild
            size="lg"
            variant="secondary"
            className="text-lg font-bold"
          >
            <Link to="/guides" className="no-underline">
              <ListChecks className="h-5 w-5 shrink-0" aria-hidden />
              <span>Browse how-to guides</span>
            </Link>
          </Button>
          <Button
            asChild
            size="lg"
            variant="outline"
            className="border-2 border-primary-foreground bg-transparent text-lg font-bold text-primary-foreground hover:bg-white/15 hover:text-primary-foreground"
          >
            <Link to="/sessions" className="no-underline">
              <span>See weekly recaps</span>
              <ArrowRight className="h-5 w-5 shrink-0" aria-hidden />
            </Link>
          </Button>
        </div>
      </section>

      {/* Find by everyday task */}
      <section aria-labelledby="by-task">
        <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 id="by-task" className="text-3xl font-bold">
              What would you like to do today?
            </h2>
            <p className="mt-1 max-w-[65ch] text-lg text-muted-foreground">
              Pick an everyday task below for step-by-step instructions you can
              also print on paper.
            </p>
          </div>
          <Button asChild variant="outline" size="lg">
            <Link to="/guides" className="no-underline">
              <span>All how-to guides</span>
              <ArrowRight className="h-5 w-5 shrink-0" aria-hidden />
            </Link>
          </Button>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {taskCategories.map((cat) => (
            <Link
              key={cat.id}
              to={`/guides?task=${cat.id}`}
              className="block h-full no-underline"
            >
              <Card className="h-full transition-shadow hover:border-primary hover:shadow-md">
                <CardContent className="flex h-full flex-col gap-2.5 p-6">
                  <span className="text-primary">
                    <CategoryIcon category={cat.id} className="h-8 w-8" />
                  </span>
                  <h3 className="text-2xl font-bold">{cat.label}</h3>
                  <p className="flex-1 text-lg text-foreground">
                    {cat.description}
                  </p>
                  <p className="flex items-center gap-1.5 pt-1 text-lg font-bold text-primary">
                    <span>Open guides</span>
                    <ArrowRight className="h-5 w-5 shrink-0" aria-hidden />
                  </p>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </section>

      {/* This week / latest highlighted session */}
      {thisWeek && (
        <section aria-labelledby="this-week">
          <h2 id="this-week" className="mb-4 text-3xl font-bold">
            Latest session recap
          </h2>
          <SessionCard session={thisWeek} />
        </section>
      )}

      {/* Common questions preview */}
      <section aria-labelledby="faq-preview">
        <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2
              id="faq-preview"
              className="flex items-center gap-2.5 text-3xl font-bold"
            >
              <HelpCircle className="h-8 w-8 shrink-0 text-primary" aria-hidden />
              <span>Common questions</span>
            </h2>
            <p className="mt-1 max-w-[65ch] text-lg text-muted-foreground">
              Quick answers from our Friday discussions.
            </p>
          </div>
          <Button asChild variant="outline" size="lg">
            <Link to="/faq" className="no-underline">
              <span>All common questions</span>
              <ArrowRight className="h-5 w-5 shrink-0" aria-hidden />
            </Link>
          </Button>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {sampleFaqs.map((item) => (
            <Card key={item.question} className="h-full bg-secondary/40">
              <CardContent className="flex h-full flex-col gap-2 p-6">
                <h3 className="text-xl font-bold text-primary">
                  {item.question}
                </h3>
                <p className="text-lg">{item.answer}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Quick links */}
      <section aria-labelledby="quick-links">
        <h2 id="quick-links" className="mb-4 text-3xl font-bold">
          More group resources
        </h2>
        <div className="grid gap-4 sm:grid-cols-3">
          {[
            {
              to: '/phone-guide',
              icon: <Smartphone className="h-8 w-8" aria-hidden />,
              title: 'Phone buying guide',
              text: 'Three price tiers and what matters more than brand names.',
            },
            {
              to: '/program',
              icon: <CalendarDays className="h-8 w-8" aria-hidden />,
              title: 'Term 4 program',
              text: 'Dates, times, special events and term goals.',
            },
            {
              to: '/about',
              icon: <ShieldCheck className="h-8 w-8" aria-hidden />,
              title: 'About our group',
              text: 'Ground rules, devices in our group and privacy note.',
            },
          ].map((item) => (
            <Link key={item.to} to={item.to} className="block h-full no-underline">
              <Card className="h-full transition-shadow hover:border-primary hover:shadow-md">
                <CardContent className="flex h-full flex-col gap-2 p-6">
                  <span className="text-primary">{item.icon}</span>
                  <h3 className="text-xl font-bold">{item.title}</h3>
                  <p className="text-lg text-muted-foreground">{item.text}</p>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </section>

      {/* Latest recaps */}
      <section aria-labelledby="latest">
        <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
          <h2 id="latest" className="text-3xl font-bold">
            Recent Friday recaps
          </h2>
          <Button asChild variant="outline" size="lg">
            <Link to="/sessions" className="no-underline">
              <span>All sessions</span>
              <ArrowRight className="h-5 w-5 shrink-0" aria-hidden />
            </Link>
          </Button>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {latestRecaps.map((s) => (
            <SessionCard key={s.id} session={s} />
          ))}
        </div>
      </section>

      {/* Lessons learned */}
      <section aria-labelledby="lessons">
        <div className="mb-4">
          <h2 id="lessons" className="mb-1 text-3xl font-bold">
            Lessons we have learned together
          </h2>
          <p className="flex items-center gap-2 text-lg font-medium text-muted-foreground">
            <ShieldCheck className="h-5 w-5 shrink-0 text-primary" aria-hidden />
            <span>The stories behind these lessons stay in the room.</span>
          </p>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {sharedLessons.map((lesson) => (
            <Card key={lesson.title} className="h-full">
              <CardContent className="flex h-full flex-col gap-2 p-6">
                <h3 className="flex items-start gap-2 text-xl font-bold text-primary">
                  <Lightbulb className="mt-1 h-6 w-6 shrink-0" aria-hidden />
                  <span>{lesson.title}</span>
                </h3>
                <p className="text-lg">{lesson.text}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>
    </div>
  )
}
