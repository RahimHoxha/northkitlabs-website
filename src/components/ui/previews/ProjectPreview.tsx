import type { JSX } from "react";
import type { PreviewKind } from "@/data/previews";
import { DashboardPreview } from "./DashboardPreview";
import { StorefrontPreview } from "./StorefrontPreview";
import { WebFramePreview } from "./WebFramePreview";
import { WindowConfiguratorPreview } from "./WindowConfiguratorPreview";
import { WorkflowPreview } from "./WorkflowPreview";
import { ZeitroxPreview } from "./ZeitroxPreview";
import type { PreviewProps } from "./types";

const previews: Record<PreviewKind, (props: PreviewProps) => JSX.Element> = {
  dashboard: DashboardPreview,
  workflow: WorkflowPreview,
  webframe: WebFramePreview,
  configurator: WindowConfiguratorPreview,
  zeitrox: ZeitroxPreview,
  storefront: StorefrontPreview,
};

type ProjectPreviewProps = {
  readonly kind: PreviewKind;
  readonly autoplay?: boolean;
};

export function ProjectPreview({ kind, autoplay = true }: ProjectPreviewProps) {
  const Preview = previews[kind];
  return <Preview autoplay={autoplay} />;
}
