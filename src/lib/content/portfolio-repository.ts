import "server-only";

import { cache } from "react";

import {
  projects as fallbackProjects,
  type Locale,
} from "@/content/portfolio-v2";
import { hasSupabaseEnv } from "@/config/env";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export type PortfolioProject = {
  slug: string;
  title: string;
  summary: string;
  tag: string;
  coverUrl: string | null;
};

function getFallbackProjects(locale: Locale): PortfolioProject[] {
  return fallbackProjects[locale].map((project, index) => ({
    slug: `project-${index + 1}`,
    title: project.title,
    summary: project.text,
    tag: project.tag,
    coverUrl: null,
  }));
}

export const getProjects = cache(
  async (locale: Locale): Promise<PortfolioProject[]> => {
    if (!hasSupabaseEnv()) {
      return getFallbackProjects(locale);
    }

    try {
      const supabase = await createSupabaseServerClient();

      const { data: projectRows, error: projectsError } = await supabase
        .from("projects")
        .select("id, slug, cover_url, sort_order")
        .eq("status", "published")
        .order("sort_order");

      if (projectsError || !projectRows?.length) {
        return getFallbackProjects(locale);
      }

      const projectIds = projectRows.map((project) => project.id);

      const { data: translationRows, error: translationsError } =
        await supabase
          .from("project_translations")
          .select("project_id, title, summary")
          .eq("locale", locale)
          .in("project_id", projectIds);

      if (translationsError || !translationRows?.length) {
        return getFallbackProjects(locale);
      }

      const translations = new Map(
        translationRows.map((translation) => [
          translation.project_id,
          translation,
        ]),
      );

      const localizedProjects = projectRows.flatMap((project) => {
        const translation = translations.get(project.id);

        if (!translation) {
          return [];
        }

        return [
          {
            slug: project.slug,
            title: translation.title,
            summary: translation.summary,
            tag: "Case Study",
            coverUrl: project.cover_url,
          },
        ];
      });

      return localizedProjects.length
        ? localizedProjects
        : getFallbackProjects(locale);
    } catch {
      return getFallbackProjects(locale);
    }
  },
);
