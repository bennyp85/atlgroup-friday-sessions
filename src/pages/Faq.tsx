import { useState } from 'react'
import { Link } from 'react-router'
import { ArrowRight, HelpCircle, Printer } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { allFaqs, faqGroups, type FaqGroupId } from '@/data/guides'

export default function Faq() {
  const [selected, setSelected] = useState<'all' | FaqGroupId>('all')

  const visibleGroups =
    selected === 'all'
      ? faqGroups
      : faqGroups.filter((g) => g.id === selected)

  return (
    <div className="space-y-8">
      <div className="no-print flex flex-wrap items-start justify-between gap-4">
        <div className="space-y-2">
          <h1 className="flex items-center gap-3 text-4xl font-bold">
            <HelpCircle className="h-9 w-9 shrink-0 text-primary" aria-hidden />
            <span>Common questions</span>
          </h1>
          <p className="max-w-[65ch] text-xl leading-relaxed">
            Questions our members often ask — gathered from our Friday
            sessions and guides so you can check an answer any time.
          </p>
        </div>

        <Button
          type="button"
          size="lg"
          variant="outline"
          onClick={() => window.print()}
        >
          <Printer className="h-5 w-5 shrink-0" aria-hidden />
          <span>Print questions</span>
        </Button>
      </div>

      {/* Print masthead */}
      <div className="print-only hidden border-b-2 border-black pb-3">
        <p className="text-sm font-bold uppercase tracking-wide">
          ATLGroup Common Questions · Mount Street Neighbourhood House
        </p>
        <h1 className="mt-1 text-3xl font-bold">Common questions</h1>
      </div>

      {/* Topic filter buttons */}
      <section aria-labelledby="faq-filter" className="no-print space-y-3">
        <h2 id="faq-filter" className="text-2xl font-bold">
          Filter by topic
        </h2>
        <div className="flex flex-wrap gap-2.5">
          <Button
            type="button"
            size="lg"
            variant={selected === 'all' ? 'default' : 'outline'}
            aria-pressed={selected === 'all'}
            onClick={() => setSelected('all')}
          >
            All questions ({allFaqs.length})
          </Button>
          {faqGroups.map((group) => {
            const count = allFaqs.filter((f) => f.group === group.id).length
            const active = selected === group.id
            return (
              <Button
                key={group.id}
                type="button"
                size="lg"
                variant={active ? 'default' : 'outline'}
                aria-pressed={active}
                onClick={() => setSelected(group.id)}
              >
                {group.label} ({count})
              </Button>
            )
          })}
        </div>
      </section>

      {/* Grouped Q&As */}
      <div className="space-y-10">
        {visibleGroups.map((group) => {
          const items = allFaqs.filter((f) => f.group === group.id)
          if (items.length === 0) return null
          return (
            <section
              key={group.id}
              aria-labelledby={`faq-group-${group.id}`}
              className="space-y-4"
            >
              <h2
                id={`faq-group-${group.id}`}
                className="border-b pb-2 text-3xl font-bold"
              >
                {group.label}
              </h2>

              <div className="space-y-4">
                {items.map((item) => (
                  <Card key={item.question} className="print-step bg-card">
                    <CardContent className="space-y-3 p-6">
                      <div className="no-print flex flex-wrap items-center gap-2">
                        <Badge variant="secondary">{item.sourceLabel}</Badge>
                      </div>
                      <h3 className="text-2xl font-bold text-primary">
                        Q: {item.question}
                      </h3>
                      <p className="max-w-[65ch] text-lg leading-relaxed">
                        {item.answer}
                      </p>
                      {item.sessionId && (
                        <p className="no-print pt-1">
                          <Link
                            to={`/sessions/${item.sessionId}`}
                            className="inline-flex min-h-11 items-center gap-1.5 text-lg font-semibold text-primary hover:underline"
                          >
                            <span>Read the {item.sourceLabel} recap</span>
                            <ArrowRight className="h-5 w-5 shrink-0" aria-hidden />
                          </Link>
                        </p>
                      )}
                    </CardContent>
                  </Card>
                ))}
              </div>
            </section>
          )
        })}
      </div>

      {/* Bottom invite */}
      <Card className="no-print bg-secondary/50">
        <CardContent className="flex flex-wrap items-center justify-between gap-4 p-6">
          <div className="space-y-1">
            <h2 className="text-2xl font-bold">Looking for step-by-step instructions?</h2>
            <p className="text-lg">
              Try our How-to guides for clear, one-job-at-a-time walkthroughs.
            </p>
          </div>
          <Button asChild size="lg">
            <Link to="/guides" className="no-underline">
              <span>Browse how-to guides</span>
              <ArrowRight className="h-5 w-5 shrink-0" aria-hidden />
            </Link>
          </Button>
        </CardContent>
      </Card>
    </div>
  )
}
