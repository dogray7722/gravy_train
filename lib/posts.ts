import type { Post, CategoryFilter, ArchiveYear } from "./types";

export const POSTS: Post[] = [
  {
    id: 1,
    slug: "bear-creek-trail",
    category: "cycling",
    title: "Traversing the Bear Creek Trail",
    date: "2026-02-10",
    readTime: "4 min read",
    excerpt: "A way too early trek on a path in the Denver suburbs",
    type: "video",
    videoId: "Y50pwVVMbLk"
  },
  {
    id: 2,
    slug: "bear-creek-part-two",
    category: "cycling",
    title: "Bear Creek Trail — Part 2",
    date: "2026-02-11",
    readTime: "4 min read",
    excerpt: "A continuation of my February ride down the Bear Creek Trail",
    type: "video",
    videoId: "UtjHy7FkXRU"
  },
  {
    id: 3,
    slug: "lee-gulch-ride",
    category: "cycling",
    title: "Riding Lee Gulch",
    date: "2026-03-29",
    readTime: "4 min read",
    excerpt: "A spring ride on the South Suburban trail system",
    type: "video",
    videoId: "B3KZwqWr8Ks"
  },
  {
    id: 4,
    slug: "belize-and-points-west",
    category: "travel",
    title: "Belize And Points West",
    date: "2026-04-20",
    readTime: "6 min read",
    excerpt:
      "The Cayo, Tikal, and out to the coast.  Six days in Central America.",
    imageSrc: "/images/san_pedro_hotel.jpg"
  },
  {
    id: 5,
    slug: "tikal",
    category: "travel",
    title: "Tikal",
    date: "2026-04-21",
    readTime: "9 min read",
    excerpt:
      "A journey into the Guatemalan countryside and a mysterious Maya megalopolis",
    imageSrc: "/images/temple_of_the_jaguar.jpg"
  },
  {
    id: 6,
    slug: "san_pedro",
    category: "travel",
    title: "San Pedro",
    date: "2026-04-22",
    readTime: "10 min read",
    excerpt: "Spending time in the waters of Ambergris Caye",
    imageSrc: "/images/san_pedro.jpg"
  },
  {
    id: 7,
    slug: "guanajuato",
    category: "travel",
    title: "Guanajuato, México",
    date: "2025-11-30",
    readTime: "10 min read",
    excerpt: "Walking the winding alleys of Guanjuato and its surrounds",
    imageSrc: "/images/teatro_juarez.jpg"
  },
  {
    id: 8,
    slug: "guanajuato_continued",
    category: "travel",
    title: "Guanajuato Part 2",
    date: "2025-12-01",
    readTime: "9 min read",
    excerpt: "Exploring the area around Guanjuato",
    imageSrc: "/images/san_miguel_cathedral.jpg"
  },
  {
    id: 9,
    slug: "east-west-trail",
    category: "cycling",
    title: "East West Regional Trail",
    date: "2026-05-10",
    readTime: "2 min read",
    excerpt:
      "Wilderness ride on the East / West Regional Trail in Douglas County, Colorado",
    type: "video",
    videoId: "oTxgMteDtxk"
  },
  {
    id: 10,
    slug: "boston",
    category: "travel",
    title: "Boston",
    date: "2025-07-07",
    readTime: "8 min read",
    excerpt: "Spending time in Boston on and around the 4th of July",
    imageSrc: "/images/paul_revere_old_south_main.jpg"
  },
  {
    id: 11,
    slug: "oregon",
    category: "travel",
    title: "Oregon",
    date: "2026-07-08",
    readTime: "10 min read",
    excerpt: "Portland and down the Oregon coast on the 101",
    featured: true,
    imageSrc: "/images/yaquina_lighthouse.jpg"
  },
  {
    id: 12,
    slug: "oregon_continued",
    category: "travel",
    title: "Oregon Part 2",
    date: "2026-07-08",
    readTime: "8 min read",
    excerpt: "Ashland, Crater Lake, Bend, and the Columbia River Gorge",
    imageSrc: "/images/crater_lake_1.jpg"
  },
  {
    id: 13,
    slug: "chatfield-to-waterton",
    category: "cycling",
    title: "Chatfield to Waterton Canyon",
    date: "2026-10-18",
    readTime: "2 min read",
    excerpt: "Riding the High Line Canal ",
    type: "video",
    videoId: "1nKOiHqOZps"
  },
  {
    id: 14,
    slug: "san-luis-valley",
    category: "travel",
    title: "San Luis Valley",
    date: "2026-12-01",
    readTime: "8 min read",
    excerpt: "Thanksgiving Trip in South Central Colorado",
    imageSrc: "/images/dune_cover.jpg"
  }
];

export function getAllPosts(): Post[] {
  return [...POSTS].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );
}

export function getPostBySlug(slug: string): Post | undefined {
  return POSTS.find((p) => p.slug === slug);
}

export function getPostsByCategory(category: CategoryFilter): Post[] {
  const all = getAllPosts();
  return category === "all" ? all : all.filter((p) => p.category === category);
}

export function getFeaturedPost(): Post | undefined {
  return getAllPosts().find((p) => p.featured === true);
}

export function getAllSlugs(): string[] {
  return POSTS.map((p) => p.slug);
}

export function computeArchive(posts: Post[]): ArchiveYear[] {
  const map = new Map<number, Map<number, number>>();
  for (const p of posts) {
    const d = new Date(p.date);
    const year = d.getFullYear();
    const month = d.getMonth() + 1;
    if (!map.has(year)) map.set(year, new Map());
    const ym = map.get(year)!;
    ym.set(month, (ym.get(month) ?? 0) + 1);
  }
  return [...map.entries()]
    .sort(([a], [b]) => b - a)
    .map(([year, ym]) => ({
      year,
      count: [...ym.values()].reduce((a, b) => a + b, 0),
      months: [...ym.entries()]
        .sort(([a], [b]) => b - a)
        .map(([month, count]) => ({
          month,
          label: new Date(year, month - 1).toLocaleString("default", {
            month: "long"
          }),
          count
        }))
    }));
}

export function formatDate(isoDate: string): string {
  return new Date(isoDate).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric"
  });
}
