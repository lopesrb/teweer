/**
 * Template metadata — used for marketplace listing and config-driven customization.
 */
export interface TemplateConfig {
  id: string;
  name: string;
  description: string;
  category: "business" | "portfolio" | "saas" | "ecommerce" | "blog";
  tags: string[];
  previewPath: string;
  /** Content that clients can customize without touching code */
  content: Record<string, unknown>;
}
