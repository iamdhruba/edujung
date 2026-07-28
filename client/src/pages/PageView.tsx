import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { getPage } from '../api';
import SectionRenderer from '../components/SectionRenderer';
import UniversityListSection from '../components/sections/UniversityListSection';
import PublicErrorState from '../components/PublicErrorState';
import { useStudyAbroad } from '../context/StudyAbroadContext';
import type { Page } from '../types';

export default function PageView({ slug: propSlug }: { slug?: string }) {
  const { slug: paramSlug } = useParams<{ slug: string }>();
  const slug = propSlug || paramSlug;
  const [page, setPage] = useState<Page | null>(null);
  const [universities, setUniversities] = useState<Record<string, any>[]>([]);
  const [universitiesLoaded, setUniversitiesLoaded] = useState(false);
  const [universitiesError, setUniversitiesError] = useState(false);
  const [error, setError] = useState('');
  const {
    countries: countryLinks,
    loading: countriesLoading,
    error: countriesError,
  } = useStudyAbroad();
  const selectedCountry = countryLinks.find((country) => country.slug === slug);

  useEffect(() => {
    if (!slug) return;
    setError('');
    setPage(null);
    getPage(slug)
      .then((p) => setPage(p))
      .catch(() =>
        setError('This page could not be loaded. Please try again later.')
      );
  }, [slug]);

  useEffect(() => {
    if (!selectedCountry) {
      setUniversities([]);
      setUniversitiesLoaded(false);
      setUniversitiesError(false);
      return;
    }

    setUniversitiesLoaded(false);
    setUniversitiesError(false);
    getPage('universities')
      .then((universitiesPage) => {
        const items = universitiesPage.sections
          .filter((section) => section.type === 'universityList' || section.type === 'universities')
          .flatMap((section) => Array.isArray(section.data?.items) ? section.data.items : []);
        setUniversities(items);
      })
      .catch(() => {
        setUniversities([]);
        setUniversitiesError(true);
      })
      .finally(() => setUniversitiesLoaded(true));
  }, [selectedCountry?.slug]);

  if (error) return <PublicErrorState message={error} />;
  if (!page) return <div className="py-20 text-center">Loading...</div>;

  const isCountryPage =
    page.category === 'study-abroad' || Boolean(selectedCountry);
  if (isCountryPage && countriesLoading) {
    return <div className="py-20 text-center">Loading...</div>;
  }
  if (isCountryPage && countriesError) {
    return (
      <PublicErrorState message="Study destination information could not be loaded. Please try again later." />
    );
  }

  if (!selectedCountry) {
    return <SectionRenderer sections={page.sections} />;
  }

  const heroSections = page.sections.filter((section) => section.type === 'pageHero');
  const contentSections = page.sections.filter((section) => section.type !== 'pageHero');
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
