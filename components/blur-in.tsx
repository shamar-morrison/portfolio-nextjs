"use client"

import { motion, useAnimationControls, useReducedMotion } from "framer-motion"
import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useRef,
  type ComponentType,
  type ElementType,
  type ReactNode,
  type RefObject,
} from "react"
import { getHashTarget } from "./hash-scroll"

/*
 * Page-load entrance, modelled on brittanychiang.com: each item fades in from a
 * slight blur and offset, one after another in document order within its
 * StaggerGroup. Items hidden at the current breakpoint (display: none) are
 * skipped so they don't delay the visible ones. Items that mount later, such
 * as a newly selected tab's content, stagger among their siblings instead.
 * A group with animate={false} renders its items in place with no entrance.
 */

const STAGGER = 0.05
const ITEM_SELECTOR = "[data-blur-in]"

const hidden = { opacity: 0, filter: "blur(4px)", y: 10 }
const shown = { opacity: 1, filter: "none", y: 0 }

const motionTags = {
  div: motion.div,
  li: motion.li,
  p: motion.p,
  h1: motion.h1,
  h2: motion.h2,
} as const

type ItemTag = keyof typeof motionTags
type GroupTag = "div" | "header" | "main" | "section"

type BaseProps = {
  className?: string
  id?: string
  children?: ReactNode
  [key: `aria-${string}`]: string | undefined
}

type Group = {
  ref: RefObject<HTMLElement | null>
  loading: RefObject<boolean>
  animate: boolean
}

const GroupContext = createContext<Group | null>(null)

const isRendered = (el: HTMLElement) => el.getClientRects().length > 0

export function StaggerGroup({
  as = "div",
  animate = true,
  children,
  ...rest
}: BaseProps & { as?: GroupTag; animate?: boolean }) {
  const ref = useRef<HTMLElement>(null)
  const loading = useRef(true)
  const group = useMemo<Group>(() => ({ ref, loading, animate }), [animate])

  // Child effects run before this one, so every item present on first load
  // sees loading === true. Reset on cleanup so StrictMode's re-run behaves.
  useEffect(() => {
    loading.current = false
    return () => {
      loading.current = true
    }
  }, [])

  const Tag = as as ElementType
  return (
    <GroupContext.Provider value={group}>
      <Tag ref={ref} {...rest}>
        {children}
      </Tag>
    </GroupContext.Provider>
  )
}

export function BlurIn({ as = "div", children, ...rest }: BaseProps & { as?: ItemTag }) {
  const group = useContext(GroupContext)
  const ref = useRef<HTMLElement>(null)
  const controls = useAnimationControls()
  const reduceMotion = useReducedMotion()
  const enabled = group?.animate ?? true

  useEffect(() => {
    const el = ref.current
    if (!el || !enabled) return

    const skipInitialEntrance = Boolean(
      group?.loading.current && getHashTarget(window.location.hash),
    )

    if (reduceMotion || skipInitialEntrance || !isRendered(el)) {
      controls.set(shown)
      return
    }

    const scope = group?.loading.current ? group.ref.current : el.parentElement
    const items = scope
      ? Array.from(scope.querySelectorAll<HTMLElement>(ITEM_SELECTOR)).filter(isRendered)
      : [el]
    const index = Math.max(0, items.indexOf(el))

    controls.start({
      ...shown,
      filter: "blur(0px)",
      transition: { duration: 0.4, ease: "easeOut", delay: index * STAGGER },
      transitionEnd: { filter: "none" },
    })

    return () => controls.stop()
    // Runs once per mount: the entrance should not replay on re-render.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const Component = motionTags[as] as unknown as ComponentType<Record<string, unknown>>
  return (
    <Component
      {...rest}
      ref={ref}
      data-blur-in=""
      initial={enabled ? hidden : false}
      animate={enabled ? controls : undefined}
    >
      {children}
    </Component>
  )
}
