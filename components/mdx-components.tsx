import { AnchorHTMLAttributes, DetailedHTMLProps } from "react";
import Link from "next/link";
import { ArrowRightIcon } from "lucide-react";

export const MDXComponents = {
  h1: (props: React.ComponentProps<"h1">) => <h1 className="text-4xl font-extrabold mb-6" {...props} />,
  h2: (props: React.ComponentProps<"h2">) => <h2 className="text-2xl font-bold mt-12 mb-4 border-b border-gray-200 dark:border-white/10 pb-2" {...props} />,
  h3: (props: React.ComponentProps<"h3">) => <h3 className="text-xl font-semibold mt-8 mb-4 border-b border-gray-200 dark:border-white/10 pb-2" {...props} />,
  p: (props: React.ComponentProps<"p">) => <p className="leading-relaxed text-gray-700 dark:text-gray-300 mb-6" {...props} />,
  ul: (props: React.ComponentProps<"ul">) => <ul className="list-disc pl-6 mb-6 space-y-2 text-gray-700 dark:text-gray-300" {...props} />,
  ol: (props: React.ComponentProps<"ol">) => <ol className="list-decimal pl-6 mb-6 space-y-2 text-gray-700 dark:text-gray-300" {...props} />,
  li: (props: React.ComponentProps<"li">) => <li className="mb-2" {...props} />,
  a: ({ href, children, ...props }: DetailedHTMLProps<AnchorHTMLAttributes<HTMLAnchorElement>, HTMLAnchorElement>) => {
    const isInternal = href && (href.startsWith("/") || href.startsWith("#"));
    if (isInternal) {
      return (
        <Link href={href} className="text-violet-600 dark:text-violet-400 hover:underline font-medium" {...props}>
          {children}
        </Link>
      );
    }
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className="text-violet-600 dark:text-violet-400 hover:underline font-medium" {...props}>
        {children}
      </a>
    );
  },
  code: (props: React.ComponentProps<"code">) => {
    // Basic inline code styling. For block code, use pre/code renderer
    return <code className="bg-gray-100 dark:bg-zinc-800 text-violet-600 dark:text-violet-400 px-1.5 py-0.5 rounded text-sm font-mono border border-gray-200 dark:border-zinc-700" {...props} />;
  },
  pre: (props: React.ComponentProps<"pre">) => (
    <pre className="bg-gray-900 text-gray-100 p-4 rounded-xl overflow-x-auto mb-6 text-sm font-mono border border-gray-800" {...props} />
  ),
  hr: () => <hr className="my-8 border-gray-200 dark:border-white/10" />,
  blockquote: (props: React.ComponentProps<"blockquote">) => (
    <blockquote className="border-l-4 border-violet-500 pl-4 italic text-gray-600 dark:text-gray-400 mb-6 bg-violet-50 dark:bg-violet-900/10 py-2 pr-4 rounded-r" {...props} />
  ),
  
  // Custom Mintlify Components Mapped to Tailwind
  Card: ({ title, icon, href, children }: React.PropsWithChildren<{ href?: string; title: string; icon?: string }>) => {
    const Wrapper = href ? Link : 'div';
    return (
      <Wrapper href={href || "#"} className={`block p-6 bg-white dark:bg-zinc-900/50 border border-gray-200 dark:border-white/10 rounded-xl mb-4 ${href ? 'hover:border-violet-500 hover:shadow-md transition-all cursor-pointer group' : ''}`}>
        <div className="flex items-center gap-3 mb-3">
          {icon && <div className="text-violet-500 bg-violet-50 dark:bg-violet-500/10 p-2 rounded-lg">{/* Map Mintlify string icon to a generic UI or render string - skipping full dynamic icon mapping for simplicity */}<ArrowRightIcon size={16}/></div>}
          <h3 className="font-semibold text-lg">{title}</h3>
        </div>
        <div className="text-gray-600 dark:text-gray-400 text-sm">{children}</div>
      </Wrapper>
    );
  },
  CardGroup: ({ cols = 2, children }: React.PropsWithChildren<{ cols?: number }>) => {
    return (
      <div className={`grid grid-cols-1 md:grid-cols-${cols} gap-4 mb-8`}>
        {children}
      </div>
    );
  },
  Steps: ({ children }: React.PropsWithChildren) => (
    <div className="border-l border-gray-200 dark:border-white/10 ml-3 pl-6 space-y-8 mb-8 mt-4">
      {children}
    </div>
  ),
  Step: ({ title, children }: React.PropsWithChildren<{ title: string }>) => (
    <div className="relative">
      <div className="absolute -left-[33px] -top-1 w-6 h-6 bg-white dark:bg-black rounded-full border-2 border-violet-500 flex items-center justify-center">
        <div className="w-2 h-2 bg-violet-500 rounded-full" />
      </div>
      <h3 className="font-semibold text-lg text-gray-900 dark:text-white mb-2 -mt-1">{title}</h3>
      <div className="text-gray-600 dark:text-gray-400 leading-relaxed text-sm">{children}</div>
    </div>
  ),
  Note: ({ children }: React.PropsWithChildren) => (
    <div className="bg-blue-50 dark:bg-blue-900/20 border-l-4 border-blue-500 p-4 rounded-r-lg mb-6 text-sm text-blue-800 dark:text-blue-200">
      <div className="font-bold flex items-center gap-2 mb-1">
        <span>ℹ️</span> Note
      </div>
      <div className="*:mb-0">{children}</div>
    </div>
  ),
  Warning: ({ children }: React.PropsWithChildren) => (
    <div className="bg-orange-50 dark:bg-orange-900/20 border-l-4 border-orange-500 p-4 rounded-r-lg mb-6 text-sm text-orange-800 dark:text-orange-200">
      <div className="font-bold flex items-center gap-2 mb-1">
        <span>⚠️</span> Warning
      </div>
      <div className="*:mb-0">{children}</div>
    </div>
  ),
  Tip: ({ children }: React.PropsWithChildren) => (
    <div className="bg-green-50 dark:bg-green-900/20 border-l-4 border-green-500 p-4 rounded-r-lg mb-6 text-sm text-green-800 dark:text-green-200">
      <div className="font-bold flex items-center gap-2 mb-1">
        <span>💡</span> Tip
      </div>
      <div className="*:mb-0">{children}</div>
    </div>
  ),
};
