export type SoftwareFrontmatter = {
  id: string;
  slug: string;
  name: string;
  icon: string;
  cover?: string;
  category: string[];
  tags: string[];
  version: string;
  platform: string[];
  language?: string[];
  license?: string;
  developer?: string;
  officialWebsite?: string;
  downloadUrl?: string;
  mirrorDownload?: string;
  size?: string;
  publishDate?: string;
  updateDate: string;
  featured: boolean;
  description: string;
  screenshots?: string[];
  installGuide?: string;
  myNote?: string;
};

export type Software = SoftwareFrontmatter & {
  content: string;
};

export type SoftwareSearchItem = Pick<
  Software,
  "slug" | "name" | "icon" | "description" | "category" | "tags" | "platform" | "version"
>;

export type CategoryInfo = {
  name: string;
  slug: string;
  count: number;
};
