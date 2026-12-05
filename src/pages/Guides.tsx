import { useState } from 'react'
import { Link, useSearchParams } from 'react-router'
import { ArrowRight, ListChecks, Printer, Smartphone } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import CategoryIcon from '@/components/CategoryIcon'
import {
  guides,
  taskCategories,
  type TaskCategoryId,
} from '@/data/guides'

function isTaskCategory(value: string | null): value is TaskCategoryId {
  return taskCategories.some((c) => c.id === value)
}

export default function Guides() {
  const [searchParams, setSearchParams] = useSearchParams()
  const initialParam = searchParams.get('task')
  const [selected, setSelected] = useState<'all' | TaskCategoryId>(
    isTaskCategory(initialParam) ? initialParam : 'all',
  )

  function handleSelect(next: 'all' | TaskCategoryId) {
    setSelected(next)
    if (next === 'all') {
      setSearchParams({}, { replace: true })
    } else {
      setSearchParams({ task: next }, { replace: true })
    }
  }

  const visibleCategories =
    selected === 'all'
      ? taskCategories
      : taskCategories.filter((c) => c.id === selected)

  return (
    <div className="space-y-8">
      <div className="space-y-3">
        <h1 className="flex items-center gap-3 text-4xl font-bold">
          <ListChecks className="h-9 w-9 shrink-0 text-primary" aria-hidden />
          <span>How-to guides</span>
        </h1>
        <p className="max-w-[65ch] text-xl leading-relaxed">
          Pick one everyday job below. Every guide starts at the very beginning,
          names each button to tap, and includes a{' '}
          <strong>Print tip sheet</strong> button so you can take it home on
          paper.
        </p>
      </div>

      {/* Category filter buttons */}
      <section aria-labelledby="filter-heading" className="space-y-3">
        <h2 id="filter-heading" className="text-2xl font-bold">
          Find by everyday task
        </h2>
        <div className="flex flex-wrap gap-2.5">
          <Button
            type="button"
            size="lg"
            variant={selected === 'all' ? 'default' : 'outline'}
            aria-pressed={selected === 'all'}
            onClick={() => handleSelect('all')}
          >
            All guides ({guides.length})
          </Button>
          {taskCategories.map((cat) => {
            const count = guides.filter((g) => g.category === cat.id).length
            const active = selected === cat.id
            return (
              <Button
                key={cat.id}
                type="button"
                size="lg"
                variant={active ? 'default' : 'outline'}
                aria-pressed={active}
                onClick={() => handleSelect(cat.id)}
              >
                <CategoryIcon category={cat.id} className="h-5 w-5 shrink-0" />
                <span>
                  {cat.shortLabel} ({count})
                </span>
              </Button>
            )
          })}
        </div>
      </section>

      {/* Guides grouped by everyday task */}
      <div className="space-y-10">
        {visibleCategories.map((cat) => {
          const catGuides = guides.filter((g) => g.category === cat.id)
          return (
            <section
              key={cat.id}
              aria-labelledby={`cat-${cat.id}`}
              className="space-y-4"
            >
              <div className="border-b pb-3">
                <h2
                  id={`cat-${cat.id}`}
                  className="flex items-center gap-2.5 text-3xl font-bold"
                >
                  <CategoryIcon
                    category={cat.id}
                    className="h-7 w-7 shrink-0 text-primary"
                  />
                  <span>{cat.label}</span>
                </h2>
                <p className="mt-1 max-w-[65ch] text-lg text-muted-foreground">
                  {cat.description}
                </p>
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                {catGuides.map((guide) => (
                  <Link
                    key={guide.slug}
                    to={`/guides/${guide.slug}`}
                    className="block h-full no-underline"
                  >
                    <Card className="h-full transition-shadow hover:border-primary hover:shadow-md">
                      <CardContent className="flex h-full flex-col gap-3 p-6">
                        <div className="flex flex-wrap items-center gap-2">
                          <Badge variant="secondary">{cat.shortLabel}</Badge>
                          <Badge variant="outline">
                            {guide.steps.length} steps
                          </Badge>
                        </div>
                        <h3 className="text-2xl font-bold text-foreground">
                          {guide.title}
                        </h3>
                        <p className="flex-1 text-lg text-foreground">
                          {guide.summary}
                        </p>
                        <p className="flex items-center gap-2 pt-1 text-lg font-bold text-primary">
                          <span>Open guide</span>
                          <ArrowRight className="h-5 w-5 shrink-0" aria-hidden />
                        </p>
                      </CardContent>
                    </Card>
                  </Link>
                ))}
              </div>
            </section>
          )
        })}
      </div>

      {/* Extra tip & Phone buying guide link */}
      <section aria-labelledby="more-help" className="grid gap-4 md:grid-cols-2">
        <Card className="bg-secondary/50">
          <CardContent className="flex h-full flex-col justify-between gap-4 p-6">
            <div className="space-y-2">
              <h2 id="more-help" className="flex items-center gap-2 text-2xl font-bold">
                <Printer className="h-6 w-6 shrink-0 text-primary" aria-hidden />
                <span>Need a paper copy?</span>
              </h2>
              <p className="text-lg">
                Open any guide above and tap <strong>Print this tip sheet</strong>{' '}
                at the top. Menus and buttons hide automatically so it prints
                cleanly on paper.
              </p>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-secondary/50">
          <CardContent className="flex h-full flex-col justify-between gap-4 p-6">
            <div className="space-y-2">
              <h2 className="flex items-center gap-2 text-2xl font-bold">
                <Smartphone className="h-6 w-6 shrink-0 text-primary" aria-hidden />
                <span>Buying a new phone?</span>
              </h2>
              <p className="text-lg">
                Read our group’s plain-English guide to Samsung and Oppo phones
                and what to check before spending a cent.
              </p>
            </div>
            <div>
              <Button asChild size="lg" variant="outline">
                <Link to="/phone-guide" className="no-underline">
                  Open phone buying guide
                  <ArrowRight className="h-5 w-5 shrink-0" aria-hidden />
                </Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      </section>
    </div>
  )
}
