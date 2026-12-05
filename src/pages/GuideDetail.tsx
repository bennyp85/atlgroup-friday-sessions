import { Link, Navigate, useParams } from 'react-router'
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  Lightbulb,
  Printer,
} from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Separator } from '@/components/ui/separator'
import CategoryIcon from '@/components/CategoryIcon'
import { guides, taskCategories } from '@/data/guides'

export default function GuideDetail() {
  const { slug } = useParams()
  const guide = guides.find((g) => g.slug === slug)

  if (!guide) return <Navigate to="/guides" replace />

  const category = taskCategories.find((c) => c.id === guide.category)
  const relatedGuides = guides
    .filter((g) => g.category === guide.category && g.slug !== guide.slug)
    .slice(0, 2)

  return (
    <article className="space-y-8">
      {/* Print-only masthead */}
      <div className="print-only hidden border-b-2 border-black pb-3">
        <p className="text-sm font-bold uppercase tracking-wide">
          ATLGroup Take-Home Tip Sheet · Mount Street Neighbourhood House
        </p>
        {category && (
          <p className="text-sm">Topic: {category.label}</p>
        )}
      </div>

      {/* Top action bar */}
      <div className="no-print flex flex-wrap items-center justify-between gap-3">
        <Button asChild variant="outline" size="lg">
          <Link to="/guides" className="no-underline">
            <ArrowLeft className="h-5 w-5 shrink-0" aria-hidden />
            <span>All how-to guides</span>
          </Link>
        </Button>

        <Button
          type="button"
          size="lg"
          onClick={() => window.print()}
        >
          <Printer className="h-5 w-5 shrink-0" aria-hidden />
          <span>Print this tip sheet</span>
        </Button>
      </div>

      {/* Title & plain summary */}
      <header className="space-y-3">
        {category && (
          <div className="no-print flex flex-wrap items-center gap-2">
            <Badge variant="secondary" className="gap-1.5">
              <CategoryIcon category={category.id} className="h-4 w-4 shrink-0" />
              <span>{category.label}</span>
            </Badge>
            <Badge variant="outline">{guide.steps.length} steps</Badge>
          </div>
        )}
        <h1 className="text-4xl font-bold">{guide.title}</h1>
        <p className="max-w-[65ch] text-xl leading-relaxed">{guide.summary}</p>
      </header>

      {/* Before you start */}
      <section aria-labelledby="before-heading">
        <Card className="print-card bg-secondary/50">
          <CardContent className="p-6">
            <h2
              id="before-heading"
              className="mb-2 flex items-center gap-2 text-2xl font-bold"
            >
              <CheckCircle2 className="h-6 w-6 shrink-0 text-primary" aria-hidden />
              <span>Before you start</span>
            </h2>
            <p className="max-w-[65ch] text-lg">{guide.beforeYouStart}</p>
          </CardContent>
        </Card>
      </section>

      {/* Step-by-step instructions */}
      <section aria-labelledby="steps-heading" className="space-y-4">
        <h2 id="steps-heading" className="text-3xl font-bold">
          Step-by-step instructions
        </h2>
        <ol className="space-y-4">
          {guide.steps.map((step, index) => (
            <li key={step.title}>
              <Card className="print-step">
                <CardContent className="flex items-start gap-4 p-6">
                  <span
                    aria-hidden
                    className="print-number flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-primary text-xl font-bold text-primary-foreground"
                  >
                    {index + 1}
                  </span>
                  <div className="space-y-1">
                    <h3 className="text-2xl font-bold">{step.title}</h3>
                    <p className="max-w-[65ch] text-lg leading-relaxed">
                      {step.detail}
                    </p>
                  </div>
                </CardContent>
              </Card>
            </li>
          ))}
        </ol>
      </section>

      {/* Warning (if any) */}
      {guide.warning && (
        <section aria-labelledby="warning-heading">
          <Card className="print-card border-2 border-destructive bg-accent/60">
            <CardContent className="flex items-start gap-3 p-6">
              <AlertTriangle
                className="mt-1 h-7 w-7 shrink-0 text-destructive"
                aria-hidden
              />
              <div className="space-y-1">
                <h2 id="warning-heading" className="text-2xl font-bold">
                  Important check
                </h2>
                <p className="max-w-[65ch] text-lg font-medium">
                  {guide.warning}
                </p>
              </div>
            </CardContent>
          </Card>
        </section>
      )}

      {/* Helpful tip (if any) */}
      {guide.tip && (
        <section aria-labelledby="tip-heading">
          <Card className="print-card bg-secondary/60">
            <CardContent className="flex items-start gap-3 p-6">
              <Lightbulb
                className="mt-1 h-7 w-7 shrink-0 text-primary"
                aria-hidden
              />
              <div className="space-y-1">
                <h2 id="tip-heading" className="text-2xl font-bold">
                  Good to know
                </h2>
                <p className="max-w-[65ch] text-lg">{guide.tip}</p>
              </div>
            </CardContent>
          </Card>
        </section>
      )}

      {/* Print-only footer reminder */}
      <div className="print-only hidden border-t border-black pt-3 text-sm">
        Still stuck? Bring your phone or tablet to ATLGroup on Friday (9:30 –
        11:00 am at Mount Street Neighbourhood House) and we will go through it
        together.
      </div>

      {/* Bottom links & related guides */}
      <div className="no-print space-y-6 pt-2">
        <Separator />

        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="space-y-1">
            <p className="text-base font-semibold text-muted-foreground">
              Source: {guide.sourceLabel}
            </p>
            <div className="flex flex-wrap gap-3">
              {guide.sessionId && (
                <Button asChild variant="outline" size="lg">
                  <Link to={`/sessions/${guide.sessionId}`} className="no-underline">
                    See the Friday session recap
                    <ArrowRight className="h-5 w-5 shrink-0" aria-hidden />
                  </Link>
                </Button>
              )}
              {guide.sourceUrl && (
                <Button asChild variant="outline" size="lg">
                  <a
                    href={guide.sourceUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="no-underline"
                  >
                    <ExternalLink className="h-5 w-5 shrink-0" aria-hidden />
                    <span>Open original Drive handout</span>
                  </a>
                </Button>
              )}
              {guide.legacyRoute && (
                <Button asChild variant="outline" size="lg">
                  <Link to={guide.legacyRoute} className="no-underline">
                    Open full Link to Windows page
                    <ArrowRight className="h-5 w-5 shrink-0" aria-hidden />
                  </Link>
                </Button>
              )}
            </div>
          </div>

          <Button
            type="button"
            size="lg"
            variant="secondary"
            onClick={() => window.print()}
          >
            <Printer className="h-5 w-5 shrink-0" aria-hidden />
            <span>Print this tip sheet</span>
          </Button>
        </div>

        {relatedGuides.length > 0 && category && (
          <section aria-labelledby="related-heading" className="space-y-4 pt-2">
            <h2 id="related-heading" className="text-2xl font-bold">
              More in {category.label}
            </h2>
            <div className="grid gap-4 md:grid-cols-2">
              {relatedGuides.map((rel) => (
                <Link
                  key={rel.slug}
                  to={`/guides/${rel.slug}`}
                  className="block h-full no-underline"
                >
                  <Card className="h-full transition-shadow hover:border-primary hover:shadow-md">
                    <CardContent className="flex h-full flex-col gap-2 p-6">
                      <h3 className="text-xl font-bold">{rel.title}</h3>
                      <p className="flex-1 text-lg">{rel.summary}</p>
                      <p className="flex items-center gap-2 text-lg font-bold text-primary">
                        <span>Open guide</span>
                        <ArrowRight className="h-5 w-5 shrink-0" aria-hidden />
                      </p>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>
    </article>
  )
}
