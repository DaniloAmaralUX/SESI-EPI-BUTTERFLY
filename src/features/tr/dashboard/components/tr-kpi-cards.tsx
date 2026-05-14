import { cn } from '@/lib/utils'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'

type KPIItem = {
  label: string
  value: number
  description: string
}

type TRKpiCardsProps = {
  items: KPIItem[]
}

export function TRKpiCards({ items }: TRKpiCardsProps) {
  return (
    <section className='grid gap-4 md:grid-cols-2 xl:grid-cols-4'>
      {items.map((item, index) => {
        const isHero = index === 0
        return (
          <Card
            key={item.label}
            className={cn(
              'surface-card rounded-[24px] border-black/5 dark:border-white/10',
              isHero &&
                'bg-primary text-primary-foreground md:col-span-2 xl:col-span-1'
            )}
          >
            <CardHeader className='pb-2'>
              <CardDescription
                className={cn(
                  isHero &&
                    'text-primary-foreground/80 uppercase tracking-wider text-xs font-semibold'
                )}
              >
                {item.label}
              </CardDescription>
              <CardTitle
                className={cn(
                  'font-semibold tabular-nums',
                  isHero ? 'text-5xl font-bold' : 'text-3xl'
                )}
              >
                {item.value}
              </CardTitle>
            </CardHeader>
            <CardContent
              className={cn(
                'text-sm leading-6 text-pretty',
                isHero ? 'text-primary-foreground/80' : 'text-muted-foreground'
              )}
            >
              {item.description}
            </CardContent>
          </Card>
        )
      })}
    </section>
  )
}
