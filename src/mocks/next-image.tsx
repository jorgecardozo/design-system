import type { ComponentProps } from "react";

// Storybook-only shim for `next/image`, same reasoning as the other
// next/* mocks in this folder: a plain <img>, no optimization/lazy-load,
// just enough to render. `src` accepts either Next's own StaticImageData
// shape ({ src, width, height }, what a real .svg import gives you under
// Next's asset loader) or a plain string (what Vite's own default .svg
// import gives you here instead) -- so the real component's own
// `<Image src={CruditaLogo} .../>` call can be copied in unmodified
// either way.
type StaticImageLike = { src: string; width?: number; height?: number };

export default function Image({
  src,
  alt,
  ...props
}: Omit<ComponentProps<"img">, "src"> & { src: string | StaticImageLike }) {
  const resolvedSrc = typeof src === "string" ? src : src.src;
  return <img src={resolvedSrc} alt={alt} {...props} />;
}
