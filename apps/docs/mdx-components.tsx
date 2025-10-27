import type { MDXComponents } from "mdx/types";
import { Mermaid } from "@/components/mermaid";
import defaultMdxComponents from "fumadocs-ui/mdx";

// use this function to get MDX components, you will need it for rendering MDX
export function getMDXComponents(components?: MDXComponents): MDXComponents {
  return {
    ...defaultMdxComponents,
    Mermaid,
    ...components,
  };
}
