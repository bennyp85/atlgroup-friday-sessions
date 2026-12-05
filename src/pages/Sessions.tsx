import { Link } from 'react-router'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Button } from '@/components/ui/button'
import { ArrowRight, ListChecks } from 'lucide-react'
import { sessions, TERMS } from '@/data/sessions'
import SessionCard from '@/components/SessionCard'

export default function Sessions() {
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="mb-2 text-4xl font-bold">Session recaps</h1>
          <p className="max-w-[65ch] text-xl text-muted-foreground">
            Pick a term to browse what we covered each Friday. Want one
            specific job (like Gmail or Bluetooth)? Try our{' '}
            <Link to="/guides" className="font-bold text-primary">
              How-to guides
            </Link>
            .
          </p>
        </div>
        <Button asChild variant="outline" size="lg">
          <Link to="/guides" className="no-underline">
            <ListChecks className="h-5 w-5 shrink-0" aria-hidden />
            <span>Browse by task</span>
            <ArrowRight className="h-5 w-5 shrink-0" aria-hidden />
          </Link>
        </Button>
      </div>

      <Tabs defaultValue={TERMS[0]}>
        <TabsList className="h-auto flex-wrap gap-1 p-1.5">
          {TERMS.map((term) => (
            <TabsTrigger
              key={term}
              value={term}
              className="min-h-12 px-6 py-3 text-lg font-bold data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
            >
              {term}
            </TabsTrigger>
          ))}
        </TabsList>
        {TERMS.map((term) => (
          <TabsContent key={term} value={term} className="mt-6">
            <div className="grid gap-4 md:grid-cols-2">
              {sessions
                .filter((s) => s.term === term)
                .map((s) => (
                  <SessionCard key={s.id} session={s} />
                ))}
            </div>
          </TabsContent>
        ))}
      </Tabs>
    </div>
  )
}
