'use client'

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Link } from '@tanstack/react-router'
import type { LucideIcon } from 'lucide-react'
import { ArrowRight } from 'lucide-react'
import { useState } from 'react'

interface ModuleCardProps {
  title: string
  description: string
  icon: LucideIcon
  href: string
}

export function ModuleCard({
  title,
  description,
  icon: Icon,
  href,
}: ModuleCardProps) {
  const [isHovered, setIsHovered] = useState(false)

  return (
    <Link to={href} className="group block">
      <Card
        className="h-full transition-all duration-300 hover:shadow-lg hover:border-accent cursor-pointer"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <CardHeader className="space-y-4">
          <div className="flex items-start justify-between">
            <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-primary/10 text-primary transition-all duration-300 group-hover:bg-primary group-hover:text-primary-foreground">
              <Icon className="h-7 w-7" />
            </div>
            <ArrowRight
              className={`h-5 w-5 text-muted-foreground transition-all duration-300 ${
                isHovered ? 'translate-x-1 text-accent' : ''
              }`}
            />
          </div>
          <CardTitle className="text-2xl font-semibold text-foreground group-hover:opacity-50 transition-colors">
            {title}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <CardDescription className="text-base leading-relaxed">
            {description}
          </CardDescription>
        </CardContent>
      </Card>
    </Link>
  )
}
