"use client";

import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import React, { useEffect, useMemo, useRef, useState } from "react";


export interface TerminalProps {
  children: React.ReactNode;
  className?: string;
  sequence?: boolean;
  startOnView?: boolean;
}

const getTextContent = (node: React.ReactNode): string => {
  if (typeof node === "string" || typeof node === "number") {
    return String(node);
  }

  if (Array.isArray(node)) {
    return node.map(getTextContent).join("");
  }

  if (React.isValidElement(node)) {
    const element = node as React.ReactElement<{ children?: React.ReactNode }>;
    return getTextContent(element.props.children);
  }

  return "";
};

export const AnimatedSpan = ({
  children,
  className,
  delay = 0,
  _inView = true,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  _inView?: boolean;
}) => {
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (!_inView) return;
    const t = setTimeout(() => setShow(true), delay);
    return () => clearTimeout(t);
  }, [delay, _inView]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 5 }}
      animate={show ? { opacity: 1, y: 0 } : { opacity: 0, y: 5 }}
      transition={{ duration: 0.2 }}
      className={cn("flex items-start gap-2", className)}
    >
      {children}
    </motion.div>
  );
};

export const TypingAnimation = ({
  children,
  className,
  duration = 50,
  delay = 0,
  as: Component = "div",
  _inView = true,
}: {
  children: React.ReactNode;
  className?: string;
  duration?: number;
  delay?: number;
  as?: React.ElementType;
  _inView?: boolean;
}) => {
  const text = useMemo(() => getTextContent(children), [children]);
  return (
    <Component className={className}>
      {_inView && <TypedText key={text} text={text} delay={delay} duration={duration} />}
    </Component>
  );
};

function TypedText({ text, delay, duration }: { text: string; delay: number; duration: number }) {
  const [length, setLength] = useState(-1);
  useEffect(() => {
    let interval: ReturnType<typeof setInterval>;
    const timer = setTimeout(() => {
      setLength(0);
      let index = 0;
      interval = setInterval(() => {
        index++;
        setLength(index);
        if (index >= text.length) clearInterval(interval);
      }, duration);
    }, delay);
    return () => {
      clearTimeout(timer);
      clearInterval(interval);
    };
  }, [delay, duration, text]);

  return (
    <>
      {text.slice(0, Math.max(0, length))}
      {length >= 0 && length < text.length && (
        <span className="animate-pulse ml-0.5 inline-block w-2 h-4 bg-green-500 align-middle" />
      )}
    </>
  );
}

function sequenceChildren(children: React.ReactNode, sequence: boolean, inView: boolean) {
  let currentDelay = 0;

  // This perfectly mimics the Magic UI "automatic sequencing"
  return React.Children.map(children, (child) => {
    // 1. Safety Check: If it's not a valid element (like just a string), return it as is
    if (!React.isValidElement(child)) return child;

    // 2. Cast to ReactElement to access props safely
    const element = child as React.ReactElement<{ children?: React.ReactNode; delay?: number; duration?: number; _inView?: boolean }>;

    const childDelay = element.props.delay || 0;
    const injectedDelay = sequence ? currentDelay + childDelay : childDelay;

    if (element.type === TypingAnimation) {
      const textLength = getTextContent(element.props.children).length;
      const duration = element.props.duration || 60;
      if (sequence) currentDelay += (textLength * duration) + childDelay + 150; 
    } else if (element.type === AnimatedSpan) {
      if (sequence) currentDelay += 200 + childDelay; 
    }

    return React.cloneElement(element, {
      delay: injectedDelay,
      _inView: inView, 
    });
  });

}

export const Terminal = ({
  children,
  className,
  sequence = true,
  startOnView = true,
}: TerminalProps) => {
  const [inView, setInView] = useState(!startOnView);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!startOnView) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [startOnView]);

  const sequencedChildren = sequenceChildren(children, sequence, inView);

  return (
    <div
      ref={ref}
      className={cn(
        "w-full max-w-4xl mx-auto rounded-xl border border-green-900/50 bg-[#050505] p-5 text-green-500 font-mono text-sm md:text-base shadow-[0_0_30px_rgba(34,197,94,0.1)]",
        className
      )}
    >
      {/* Fake Mac OS Top Bar */}
      <div className="flex items-center gap-2 pb-4 mb-4 border-b border-green-900/30">
        <div className="w-3 h-3 rounded-full bg-red-500/80" />
        <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
        <div className="w-3 h-3 rounded-full bg-green-500/80" />
        <div className="ml-2 text-green-700 text-xs">root@folyo:~</div>
      </div>
      <div className="flex flex-col gap-2">
        {sequencedChildren}
      </div>
    </div>
  );
};
