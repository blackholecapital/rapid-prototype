declare module 'react' {
  export type ReactNode = unknown
  export type ChangeEvent<T = Element> = { target: T }
  export type PointerEventHandler<T = Element> = (event: {
    clientX: number
    clientY: number
    currentTarget: T & {
      getBoundingClientRect: () => DOMRect
      setPointerCapture: (pointerId: number) => void
      hasPointerCapture: (pointerId: number) => boolean
      parentElement: (HTMLElement & { getBoundingClientRect: () => DOMRect }) | null
    }
    pointerId: number
  }) => void
  export type Dispatch<A> = (value: A | ((prev: A) => A)) => void
  export function useState<S>(initialState: S): [S, Dispatch<S>]
  export function useMemo<T>(factory: () => T, deps: unknown[]): T
  export function useRef<T>(initialValue: T): { current: T }
  const React: { StrictMode: unknown }
  export default React
}

declare module 'react-dom/client' {
  export function createRoot(container: Element | DocumentFragment): {
    render(node: unknown): void
  }
}

declare namespace JSX {
  interface IntrinsicElements {
    [elemName: string]: any
  }
}

declare namespace JSX {
  interface IntrinsicAttributes {
    key?: string | number
  }
}
