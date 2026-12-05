import { Link, useParams, Navigate } from 'react-router'
import {
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  ListChecks,
  MessagesSquare,
  Lightbulb,
  HelpCircle,
  ExternalLink,
  CheckCircle2,
  Printer,
} from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Separator } from '@/components/ui/separator'
import { sessions } from '@/data/sessions'
import { guides } from '@/data/guides'

function findMatchingGuideSlug(sessionId: string, walkthroughTitle: string) {
  const lower = walkthroughTitle.toLowerCase()
  const sessionGuides = guides.filter((g) => g.sessionId === sessionId)
  const exact = sessionGuides.find((g) => {
    const gTitle = g.title.toLowerCase()
    return (
      gTitle.includes(lower) ||
      lower.includes(gTitle) ||
      (lower.includes('storage') && gTitle.includes('storage')) ||
      (lower.includes('ai search') && gTitle.includes('ai search')) ||
      (lower.includes('message bank') && gTitle.includes('voicemail')) ||
      (lower.includes('quick settings') && gTitle.includes('quick settings')) ||
      (lower.includes('hotspot') && gTitle.includes('hotspot')) ||
      (lower.includes('email') && gTitle.includes('email')) ||
      (lower.includes('drive folder') && gTitle.includes('whatsapp pdf straight')) ||
      (lower.includes('laptop') && gTitle.includes('laptop')) ||
      (lower.includes('workout') && gTitle.includes('workout')) ||
      (lower.includes('passwords') && gTitle.includes('passwords')) ||
      (lower.includes('2-step') && gTitle.includes('2-step')) ||
      (lower.includes('bom') && gTitle.includes('bom')) ||
      (lower.includes('scam') && gTitle.includes('scam')) ||
      (lower.includes('pop-up') && gTitle.includes('pop-up')) ||
      (lower.includes('screenshot') && gTitle.includes('screenshot'))
    )
  })
  return exact?.slug
}

export default function SessionDetail() {
  const { id } = useParams()
  const session = sessions.find((s) => s.id === id)

  if (!session) return <Navigate to="/sessions" replace />

  const index = sessions.findIndex((s) => s.id === id)
  const newer = index > 0 ? sessions[index - 1] : undefined
  const earlier = sessions[index + 1]

  return (
    <article className="space-y-8">
      {/* Print-only masthead */}
      <div className="print-only hidden border-b-2 border-black pb-3">
        <p className="text-sm font-bold uppercase tracking-wide">
          ATLGroup Session Recap · Mount Street Neighbourhood House
        </p>
        <p className="text-sm">
          {session.term} · Week {session.week} · {session.dateLabel}
        </p>
      </div>

      <div>
        <div className="no-print mb-4 flex flex-wrap items-center justify-between gap-3">
          <Button asChild variant="outline" size="lg">
            <Link to="/sessions" className="no-underline">
              <ArrowLeft className="h-5 w-5 shrink-0" aria-hidden />
              <span>All sessions</span>
            </Link>
          </Button>
          <Button
            type="button"
            size="lg"
            variant="secondary"
            onClick={() => window.print()}
          >
            <Printer className="h-5 w-5 shrink-0" aria-hidden />
            <span>Print this recap</span>
          </Button>
        </div>

        <div className="mb-3 flex flex-wrap items-center gap-2">
          <Badge variant="secondary">{session.term}</Badge>
          <Badge variant="outline">Week {session.week}</Badge>
          {session.status === 'planned' && (
            <Badge className="bg-accent text-accent-foreground hover:bg-accent">
              This week’s session
            </Badge>
          )}
          {session.status === 'awaiting-recap' && (
            <Badge variant="secondary">Recap coming soon</Badge>
          )}
        </div>
        <h1 className="mb-2 text-4xl font-bold">{session.title}</h1>
        <p className="flex items-center gap-2 text-lg font-semibold text-muted-foreground">
          <CalendarDays className="h-5 w-5 shrink-0" aria-hidden />
          <span>{session.dateLabel}</span>
        </p>
        <p className="mt-3 max-w-[65ch] text-xl leading-relaxed">
          {session.tagline}
        </p>
      </div>

      {session.topics.length > 0 && (
        <section aria-labelledby="topics">
          <h2 id="topics" className="mb-3 text-2xl font-bold">
            What we covered
          </h2>
          <Card className="print-card">
            <CardContent className="p-6">
              <ul className="grid gap-x-8 gap-y-3 text-lg sm:grid-cols-2">
                {session.topics.map((topic) => (
                  <li key={topic} className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="mt-1 h-5 w-5 shrink-0 text-primary"
                      aria-hidden
                    />
                    <span>{topic}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </section>
      )}

      {session.walkthroughs.map((wt) => {
        const matchingSlug = findMatchingGuideSlug(session.id, wt.title)
        return (
          <section key={wt.title} aria-labelledby={`wt-${wt.title}`}>
            <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
              <h2
                id={`wt-${wt.title}`}
                className="flex items-center gap-2 text-2xl font-bold"
              >
                <ListChecks className="h-7 w-7 shrink-0 text-primary" aria-hidden />
                <span>Walkthrough: {wt.title}</span>
              </h2>
              {matchingSlug && (
                <Button asChild variant="outline" size="lg" className="no-print">
                  <Link to={`/guides/${matchingSlug}`} className="no-underline">
                    <Printer className="h-5 w-5 shrink-0" aria-hidden />
                    <span>Open printable tip sheet</span>
                  </Link>
                </Button>
              )}
            </div>
            {wt.intro && (
              <p className="mb-4 max-w-[65ch] text-lg">{wt.intro}</p>
            )}
            <ol className="space-y-3">
              {wt.steps.map((step, i) => (
                <li key={step.title}>
                  <Card className="print-step">
                    <CardContent className="flex items-start gap-4 p-5">
                      <span
                        aria-hidden
                        className="print-number flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-primary text-xl font-bold text-primary-foreground"
                      >
                        {i + 1}
                      </span>
                      <div>
                        <h3 className="text-xl font-bold">{step.title}</h3>
                        <p className="max-w-[65ch] text-lg">{step.detail}</p>
                      </div>
                    </CardContent>
                  </Card>
                </li>
              ))}
            </ol>
          </section>
        )
      })}

      {session.discussion && session.discussion.length > 0 && (
        <section aria-labelledby="discussion">
          <h2 id="discussion" className="mb-3 flex items-center gap-2 text-2xl font-bold">
            <MessagesSquare className="h-7 w-7 shrink-0 text-primary" aria-hidden />
            <span>Things we talked about</span>
          </h2>
          <Card className="print-card bg-secondary/50">
            <CardContent className="p-6">
              <ul className="space-y-2.5 text-lg">
                {session.discussion.map((q) => (
                  <li key={q} className="flex items-start gap-2.5">
                    <span aria-hidden className="mt-1 font-bold text-primary">
                      •
                    </span>
                    <span>{q}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </section>
      )}

      {session.faq && session.faq.length > 0 && (
        <section aria-labelledby="faq">
          <h2 id="faq" className="mb-3 flex items-center gap-2 text-2xl font-bold">
            <HelpCircle className="h-7 w-7 shrink-0 text-primary" aria-hidden />
            <span>Common questions from this session</span>
          </h2>
          <div className="space-y-3">
            {session.faq.map((item) => (
              <Card key={item.q} className="print-step bg-secondary/50">
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold">Q: {item.q}</h3>
                  <p className="mt-1 max-w-[65ch] text-lg">{item.a}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>
      )}

      {session.lessons.length > 0 && (
        <section aria-labelledby="lessons">
          <h2 id="lessons" className="mb-3 flex items-center gap-2 text-2xl font-bold">
            <Lightbulb className="h-7 w-7 shrink-0 text-primary" aria-hidden />
            <span>Lessons learned</span>
          </h2>
          <div className="grid gap-4 md:grid-cols-2">
            {session.lessons.map((lesson) => (
              <Card key={lesson.title} className="print-step h-full">
                <CardContent className="flex h-full flex-col gap-2 p-6">
                  <h3 className="text-xl font-bold text-primary">
                    {lesson.title}
                  </h3>
                  <p className="text-lg">{lesson.text}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>
      )}

      {session.resources.length > 0 && (
        <section aria-labelledby="resources" className="no-print">
          <h2 id="resources" className="mb-3 text-2xl font-bold">
            Session materials
          </h2>
          <ul className="space-y-3">
            {session.resources.map((res) => (
              <li key={res.url}>
                <a
                  href={res.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-12 items-center gap-2.5 rounded-lg border-2 border-input bg-card px-5 py-3 text-lg font-semibold text-primary no-underline hover:bg-secondary"
                >
                  <ExternalLink className="h-5 w-5 shrink-0" aria-hidden />
                  <span>{res.label}</span>
                </a>
              </li>
            ))}
          </ul>
        </section>
      )}

      {(earlier || newer) && (
        <div className="no-print space-y-4">
          <Separator />
          <div className="flex flex-wrap items-center justify-between gap-3">
            {earlier ? (
              <Button asChild variant="outline" size="lg">
                <Link to={`/sessions/${earlier.id}`} className="no-underline">
                  <ArrowLeft className="h-5 w-5 shrink-0" aria-hidden />
                  <span>
                    Earlier: Week {earlier.week} — {earlier.title}
                  </span>
                </Link>
              </Button>
            ) : (
              <span />
            )}
            {newer && (
              <Button asChild variant="outline" size="lg">
                <Link to={`/sessions/${newer.id}`} className="no-underline">
                  <span>
                    Newer: Week {newer.week} — {newer.title}
                  </span>
                  <ArrowRight className="h-5 w-5 shrink-0" aria-hidden />
                </Link>
              </Button>
            )}
          </div>
        </div>
      )}
    </article>
  )
}
