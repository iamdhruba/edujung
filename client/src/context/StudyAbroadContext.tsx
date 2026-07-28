import { createContext, ReactNode, useContext, useEffect, useState } from 'react';
import { getPages } from '../api';
import { isStudyAbroadPage } from '../constants/navigation';

export interface StudyCountry {
  slug: string;
  to: string;
  label: string;
  countryName: string;
  aliases: string[];
  image: string;
  description: string;
  highlights: string[];
}

interface StudyAbroadContextValue {
  countries: StudyCountry[];
  loading: boolean;
  error: boolean;
  refresh: () => Promise<void>;
}

const StudyAbroadContext = createContext<StudyAbroadContextValue>({
  countries: [],
  loading: true,
  error: false,
  refresh: async () => {},
});

export function StudyAbroadProvider({ children }: { children: ReactNode }) {
  const [countries, setCountries] = useState<StudyCountry[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const refresh = async () => {
    setLoading(true);
    setError(false);
    try {
      const pages = await getPages();
      const managedCountries = pages
        .filter((page) => isStudyAbroadPage(page) && page.isVisible)
        .map((page) => {
          const countryName =
            page.countryName ||
            page.title.replace(/^Study in\s+/i, '') ||
            page.title;
          const heroSection = page.sections.find(
            (section) => section.type === 'pageHero'
          );
          const richTextSection = page.sections.find(
            (section) => section.type === 'richText'
          );
          const featuresSection = page.sections.find(
            (section) => section.type === 'features'
          );
          const richText = String(richTextSection?.data?.content || '')
            .replace(/<[^>]*>/g, ' ')
            .replace(/\s+/g, ' ')
            .trim();
          const description =
            page.metaDescription?.trim() ||
            richText ||
            `Explore study opportunities and universities in ${countryName}.`;
          return {
            slug: page.slug,
            to: `/${page.slug}`,
            label: `Study in ${countryName}`,
            countryName,
            aliases: page.countryAliases?.length
              ? page.countryAliases
              : [countryName],
            image: String(heroSection?.data?.backgroundImage || ''),
            description:
              description.length > 180
                ? `${description.slice(0, 177).trim()}...`
                : description,
            highlights: Array.isArray(featuresSection?.data?.items)
              ? featuresSection.data.items
                  .map((item: Record<string, any>) =>
                    String(item.title || '').trim()
                  )
                  .filter(Boolean)
                  .slice(0, 3)
              : [],
          };
        });

      setCountries(managedCountries);
    } catch {
      setCountries([]);
      setError(true);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    refresh();
  }, []);

  return (
    <StudyAbroadContext.Provider
      value={{ countries, loading, error, refresh }}
    >
      {children}
    </StudyAbroadContext.Provider>
  );
}

export function useStudyAbroad() {
  return useContext(StudyAbroadContext);
}
