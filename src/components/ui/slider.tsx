"use client"

import * as React from "react"
import * as SliderPrimitive from "@radix-ui/react-slider"

import { cn } from "@/lib/utils"

const Slider = React.forwardRef<
  React.ElementRef<typeof SliderPrimitive.Root>,
  React.ComponentPropsWithoutRef<typeof SliderPrimitive.Root>
>(({ className, ...props }, ref) => (
  <SliderPrimitive.Root
    ref={ref}
    className={cn(
      "relative flex w-full touch-none select-none items-center cursor-pointer",
      className
    )}
    {...props}
  >
    <SliderPrimitive.Track className="relative h-1.5 w-full grow overflow-hidden rounded-full bg-black/10 cursor-pointer">
      <SliderPrimitive.Range className="absolute h-full cursor-pointer" style={{ background: 'var(--break-bg)' }} />
    </SliderPrimitive.Track>
    <SliderPrimitive.Thumb 
      className="block h-[18px] w-[18px] rounded-full border-2 border-white shadow transition-colors focus-visible:outline-none cursor-pointer" 
      style={{ background: 'var(--break-bg)' }}
    />
  </SliderPrimitive.Root>
))
Slider.displayName = SliderPrimitive.Root.displayName

export { Slider }
