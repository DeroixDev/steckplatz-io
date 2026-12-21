import { Fragment } from "react"

import { BrandMark } from "@/components/Brand"

import { getBreadcrumbTrail } from "@/lib/utils/breadcrumbs"

import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbProps,
  BreadcrumbSeparator,
} from "../ui/breadcrumb"

export type BreadcrumbsProps = BreadcrumbProps & {
  /** Pfad der Seite, die Namen kommen aus der Themenstruktur */
  path: string
  /** Text für die aktuelle Seite, wenn sie nicht in der Struktur steht */
  label?: string
}

const Separator = () => (
  <BreadcrumbSeparator className="mx-2.5 text-gray-400">/</BreadcrumbSeparator>
)

const Breadcrumbs = ({ path, label, ...props }: BreadcrumbsProps) => {
  const trail = getBreadcrumbTrail(path, label)

  return (
    <Breadcrumb {...props}>
      <BreadcrumbList>
        <BreadcrumbItem>
          <BreadcrumbLink href="/" className="inline-block" prefetch={false}>
            <BrandMark className="size-5" />
            <span className="sr-only">Startseite</span>
          </BreadcrumbLink>
        </BreadcrumbItem>
        {trail.map(({ href, label }, idx) => (
          <Fragment key={href}>
            <Separator />
            <BreadcrumbItem>
              {idx === trail.length - 1 ? (
                <BreadcrumbPage>{label}</BreadcrumbPage>
              ) : (
                <BreadcrumbLink href={href}>{label}</BreadcrumbLink>
              )}
            </BreadcrumbItem>
          </Fragment>
        ))}
      </BreadcrumbList>
    </Breadcrumb>
  )
}

export default Breadcrumbs
