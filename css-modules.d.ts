declare module '*.css' {
  const content: { readonly [className: string]: string } | undefined;
  export default content;
}

// Allow side-effect CSS imports (e.g., `import './globals.css'`).
declare module '*/globals.css';
