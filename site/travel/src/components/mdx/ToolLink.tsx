import { Button } from '@chirag127/oriz-shell/ui/button';
import { ArrowRight, Calculator } from 'lucide-react';
import { orizUrl } from '../../lib/site.ts';

export interface ToolLinkProps {
  /** oriz.in app folder, for example `money` or `cards`. */
  readonly app: string;
  /** Tool slug inside the app, for example `emi` or `compare`. */
  readonly tool: string;
  readonly label: string;
}

/** A link card to a free tool on oriz.in. Tool URLs follow oriz.in/<app>/<tool>/. */
export function ToolLink({ app, tool, label }: ToolLinkProps) {
  return (
    <Button
      asChild
      variant="outline"
      size="lg"
      className="tool-link h-auto min-w-0 w-full justify-start gap-3 px-4 py-3 text-left whitespace-normal"
    >
      <a href={orizUrl(`/${app}/${tool}/`)}>
        <Calculator className="size-5 shrink-0 text-muted-foreground" aria-hidden="true" />
        <span className="min-w-0 flex-1 [overflow-wrap:anywhere]">{label}</span>
        <ArrowRight className="size-4 shrink-0" aria-hidden="true" />
      </a>
    </Button>
  );
}
