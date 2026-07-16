import type { SoftwareSearchItem } from "@/types/software";

export function searchSoftware(items: SoftwareSearchItem[], rawQuery: string) {
  const query = rawQuery.trim().toLocaleLowerCase("zh-CN");
  if (!query) return items;

  return items
    .map((item) => {
      const fields = [item.name, item.description, ...item.category, ...item.tags];
      const score = fields.reduce((total, field, index) => {
        const normalized = field.toLocaleLowerCase("zh-CN");
        if (normalized === query) return total + (index === 0 ? 12 : 7);
        if (normalized.startsWith(query)) return total + (index === 0 ? 8 : 4);
        if (normalized.includes(query)) return total + (index === 0 ? 5 : 2);
        return total;
      }, 0);
      return { item, score };
    })
    .filter((result) => result.score > 0)
    .sort((a, b) => b.score - a.score)
    .map((result) => result.item);
}
