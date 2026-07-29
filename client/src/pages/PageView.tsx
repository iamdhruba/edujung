import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { getPage, peekPage } from '../api';
import SectionRenderer from '../components/SectionRenderer';
import UniversityListSection from '../components/sections/UniversityListSection';
import PublicErrorState from '../components/PublicErrorState';
import { useStudyAbroad } from '../context/StudyAbroadContext';
import type { Page } from '../types';

function getUniversityItems(page?: Page) {
  if (!page) return [];
  return page.sections
    .filter(
      (section) =>
        section.type === 'universityList' ||
        section.type === 'universities'
    )
    .flatMap((section) =>
      Array.isArray(section.data?.items) ? section.data.items : []
    );
}

export default function PageView({ slug: propSlug }: { slug?: string }) {
  const { slug: paramSlug } = useParams<{ slug: string }>();
  const slug = propSlug || paramSlug;
  const [page, setPage] = useState<Page | null>(() =>
    slug ? peekPage(slug) || null : null
  );
  const cachedUniversitiesPage = peekPage('universities');
  const [universities, setUniversities] = useState<Record<string, any>[]>(() =>
    getUniversityItems(cachedUniversitiesPage)
  );
  const [universitiesLoaded, setUniversitiesLoaded] = useState(
    Boolean(cachedUniversitiesPage)
  );
  const [universitiesError, setUniversitiesError] = useState(false);
  const [error, setError] = useState('');
  const {
    countries: countryLinks,
    loading: countriesLoading,
    error: countriesError,
  } = useStudyAbroad();
  const selectedCountry = countryLinks.find((country) => country.slug === slug);
  const currentPage =
    page?.slug === slug ? page : slug ? peekPage(slug) || null : null;

  useEffect(() => {
    if (!slug) return;
    let active = true;
    setError('');
    getPage(slug)
      .then((p) => {
        if (active) setPage(p);
      })
      .catch(() => {
        if (active && !peekPage(slug)) {
          setError('This page could not be loaded. Please try again later.');
        }
      });
    return () => {
      active = false;
    };
  }, [slug]);

  useEffect(() => {
    if (!selectedCountry) {
      setUniversitiesError(false);
      return;
    }

    let active = true;
    const cachedPage = peekPage('universities');
    if (cachedPage) {
      setUniversities(getUniversityItems(cachedPage));
      setUniversitiesLoaded(true);
    } else {
      setUniversitiesLoaded(false);
    }
    setUniversitiesError(false);
    getPage('universities')
      .then((universitiesPage) => {
        if (active) setUniversities(getUniversityItems(universitiesPage));
      })
      .catch(() => {
        if (active && !cachedPage) {
          setUniversities([]);
          setUniversitiesError(true);
        }
      })
      .finally(() => {
        if (active) setUniversitiesLoaded(true);
      });
    return () => {
      active = false;
    };
  }, [selectedCountry?.slug]);

  if (error) return <PublicErrorState message={error} />;
  if (!currentPage) return <div className="py-20 text-center">Loading...</div>;

  const isCountryPage =
    currentPage.category === 'study-abroad' || Boolean(selectedCountry);
  if (isCountryPage && countriesLoading) {
    return <div className="py-20 text-center">Loading...</div>;
  }
  if (isCountryPage && countriesError) {
    return (
      <PublicErrorState message="Study destination information could not be loaded. Please try again later." />
    );
  }

  if (!selectedCountry) {
    return <SectionRenderer sections={currentPage.sections} />;
  }

  const heroSections = currentPage.sections.filter((section) => section.type === 'pageHero');
  const contentSections = currentPage.sections.filter((section) => section.type !== 'pageHero');
  const countryIntroduction = contentSections.find(
    (section) => section.type === 'richText'
  );
  let introductionPlaced = false;
  const countryDetailSections = contentSections
    .filter((section) => section !== countryIntroduction)
    .map((section) => {
      if (
        !introductionPlaced &&
        countryIntroduction &&
        section.type === 'features'
      ) {
        introductionPlaced = true;
        return {
          ...section,
          data: {
            ...section.data,
            descriptionHtml: countryIntroduction.data?.content || '',
          },
        };
      }
      return section;
    });
  if (countryIntroduction && !introductionPlaced) {
    countryDetailSections.unshift(countryIntroduction);
  }
  const normalizedAliases = selectedCountry.aliases.map((alias) => alias.toLowerCase());
  const countryUniversities = universities.filter((university) =>
    normalizedAliases.includes(String(university.country || '').trim().toLowerCase())
  );

  return (
    <>
      <SectionRenderer sections={heroSections} />
      {universitiesError ? (
        <PublicErrorState message="University information could not be loaded. Please try again later." />
      ) : universitiesLoaded ? (
        <UniversityListSection
          data={{
            title: `Universities in ${selectedCountry.countryName}`,
            items: countryUniversities,
          }}
        />
      ) : (
        <div className="bg-white py-16 text-center text-gray-600">Loading universities...</div>
      )}
      <SectionRenderer sections={countryDetailSections} />
    </>
  );
}
