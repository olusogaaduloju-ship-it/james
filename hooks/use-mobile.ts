import * as React from "react"

const MOBILE_BREAKPOINT = 768

export function useIsMobile() {
  const [isMobile, setIsMobile] = React.useState<boolean | undefined>(undefined)

  React.useEffect(() => {
    const mql = window.matchMedia(`(max-width: ${MOBILE_BREAKPOINT - 1}px)`)
    const onChange = () => {
      setIsMobile(window.innerWidth < MOBILE_BREAKPOINT)
    }
    mql.addEventListener("change", onChange)
    
    // Set initial value without triggering synchronous state update in effect
    const isMobileInitial = window.innerWidth < MOBILE_BREAKPOINT;
    if (isMobile !== isMobileInitial) {
      setTimeout(() => setIsMobile(isMobileInitial), 0);
    }
    
    return () => mql.removeEventListener("change", onChange)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return !!isMobile
}
