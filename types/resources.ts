import type { TemplateResource } from "@/types/templates";

/** A folder of the centre's resources. Folders can hold folders. */
export interface ResourceFolder {
  id: string;
  name: string;
  folders: ResourceFolder[];
  files: TemplateResource[];
}
