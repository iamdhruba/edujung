export const countryLinks = [
  {
    slug: 'america',
    to: '/america',
    label: 'Study in USA',
    countryName: 'USA',
    aliases: ['USA', 'United States', 'United States of America', 'United State Of America'],
  },
  {
    slug: 'uk',
    to: '/uk',
    label: 'Study in UK',
    countryName: 'UK',
    aliases: ['UK', 'United Kingdom', 'Great Britain'],
  },
  {
    slug: 'canada',
    to: '/canada',
    label: 'Study in Canada',
    countryName: 'Canada',
    aliases: ['Canada'],
  },
  {
    slug: 'australia',
    to: '/australia',
    label: 'Study in Australia',
    countryName: 'Australia',
    aliases: ['Australia'],
  },
  {
    slug: 'japan',
    to: '/japan',
    label: 'Study in Japan',
    countryName: 'Japan',
    aliases: ['Japan'],
  },
  {
    slug: 'south-korea',
    to: '/south-korea',
    label: 'Study in South Korea',
    countryName: 'South Korea',
    aliases: ['South Korea', 'Korea', 'Republic of Korea'],
  },
];

const defaultCountrySlugs = new Set(
  countryLinks.map((country) => country.slug)
);

export function isStudyAbroadPage(page: {
  slug: string;
  title: string;
  category?: string;
}) {
  return (
    page.category === 'study-abroad' ||
    defaultCountrySlugs.has(page.slug) ||
    /^Study in\s+/i.test(page.title)
  );
}
