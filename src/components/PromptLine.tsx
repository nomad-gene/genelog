type PromptLineProps = {
  /** Shown after the prompt, e.g. `ls series/` */
  command: string;
};

/**
 * Terminal prompt eyebrow
 * Server Component
 * @returns "~/genelog $ <command>" line above a page title
 */
export function PromptLine({ command }: PromptLineProps) {
  return (
    <p className="font-mono text-xs text-muted">
      ~/genelog $ <span className="text-accent">{command}</span>
    </p>
  );
}
