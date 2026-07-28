import bcrypt from 'bcryptjs';
import { connectDB } from './db';
import { config } from './config';
import Page from './models/Page';
import AdminUser from './models/AdminUser';
import Settings from './models/Settings';

async function seed() {
  await connectDB();

  const existing = await AdminUser.findOne({ email: config.adminEmail });
  if (!existing) {
    if (config.isProduction && config.adminPassword.length < 12) {
      throw new Error(
        'No admin account exists yet. Set ADMIN_PASSWORD in Render to a secure password of at least 12 characters for the first deployment.'
      );
    }
    const hash = await bcrypt.hash(config.adminPassword, 12);
    await AdminUser.create({
      name: 'EduJung Administrator',
      email: config.adminEmail,
      passwordHash: hash,
      role: 'superadmin',
    });
    console.log('Admin user created:', config.adminEmail);
  } else {
    let changed = false;
    if (!existing.name) {
      existing.name = 'EduJung Administrator';
      changed = true;
    }
    if (existing.role !== 'superadmin') {
      existing.role = 'superadmin';
      changed = true;
    }
    if (changed) {
      await existing.save();
      console.log('Configured admin account upgraded to superadmin');
    }
  }

  const settingsExist = await Settings.findOne();
  if (!settingsExist) {
    await Settings.create({
      siteName: 'EduJung Co. Ltd.',
      logo: '/logo.png',
      phone: '+977-XXXXXXXXXX',
      email: 'info@edujung.com',
      address: 'Kathmandu, Nepal',
      hours: 'Sunday - Friday: 9:00 AM - 6:00 PM',
      socialLinks: [
        { platform: 'facebook', url: 'https://facebook.com/edujung' },
        { platform: 'instagram', url: 'https://instagram.com/edujung' },
      ],
      footerColumns: [
        {
          title: 'STUDENT SERVICES',
          items: [
            { label: 'Overseas University Enrollment' },
            { label: 'Visa Application Assistance' },
            { label: 'English Proficiency Test Preparation' },
            { label: 'Financial Guidance' },
            { label: 'University Admissions Guidance' },
            { label: 'Accommodation Support' },
            { label: 'Career Counseling' },
          ],
        },
        {
          title: 'ABOUT',
          items: [
            { label: 'About Us', url: '/about' },
            { label: 'Message from Director' },
          ],
        },
        {
          title: 'QUICK LINKS',
          items: [
            { label: 'Events' },
            { label: 'Blog' },
            { label: 'Contact us', url: '/contact' },
          ],
        },
      ],
    });
    console.log('Site settings seeded');
  }

  const home = await Page.findOne({ slug: 'home' });
  if (!home) {
    await Page.create({
      slug: 'home',
      title: 'EduJung Co. Ltd.',
      metaDescription: 'We are one of the leading consultancies in the region, dedicated to guiding students toward their academic and career aspirations.',
      order: 0,
      isVisible: true,
      sections: [
        {
          type: 'hero',
          data: {
            headline: 'Study beyond borders,',
            subheadline: 'succeed without limits',
            tagline: 'Expert Guidance, Tangible Results',
            ctaText: 'Schedule a Call to Learn More',
            ctaLink: '/contact',
            backgroundImage: 'https://i.pinimg.com/736x/18/06/43/1806438b343308b261f3765342deaa74.jpg',
          },
        },
        {
          type: 'introCards',
          data: {
            title: 'Commence with your goals',
            description: 'We provide end-to-end support for students planning to study abroad.',
            cards: [
              { title: 'Visa consultation', description: 'We provide professional visa consulting experts to assist you with all details and requirements specific to your goals.' },
              { title: 'Admissions advice', description: 'We’ll guide you from the very beginning till you gain admission in a college or university suitable to you.' },
              { title: 'Travel and stay', description: 'Need the best accommodation while studying abroad? We’ve got you covered.' },
            ],
          },
        },
        {
          type: 'about',
          data: {
            title: 'About Us',
            subtitle: 'Turning Dreams Into Destinations',
            image: 'https://i.pinimg.com/736x/18/06/43/1806438b343308b261f3765342deaa74.jpg',
            paragraphs: [
              'At EduJung Co. Ltd., we are passionate about helping students unlock their full potential by connecting them with world-class educational opportunities across the globe. Our mission is to simplify the complex process of studying abroad and provide students with personalized guidance to ensure a smooth and successful journey.',
              'Founded by a team of education enthusiasts and industry experts, we understand that every student’s path is unique. That’s why we offer tailored counseling services, taking into account individual interests, academic backgrounds, and long-term career goals. Whether it’s finding the right program, securing scholarships, or navigating visa procedures, we are here to support you every step of the way.',
            ],
            ctaText: 'Learn More ...',
            ctaLink: '/about',
          },
        },
        {
          type: 'universities',
          data: {
            title: 'Discover Top Universities',
            subtitle: 'Universities All Around The World',
            ctaText: 'More Universities ...',
            ctaLink: '/universities',
            items: [
              { name: 'University Of Sunderland', country: 'United Kingdom', flagCode: 'GB', image: 'https://images.shiksha.com/mediadata/images/1537432048phphoR0m5.jpeg' },
              { name: 'Pyeongtaek University', country: 'South Korea', flagCode: 'KR', image: 'https://upload.wikimedia.org/wikipedia/commons/6/67/%ED%8F%89%ED%83%9D%EB%8C%80%ED%95%99%EA%B5%90%28%E5%B9%B3%E6%BE%A4%E5%A4%A7%E5%AD%B8%E6%A0%A1%2C_Pyeongtaek_University%29.jpg' },
              { name: 'Webster University', country: 'United State Of America', flagCode: 'US', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRAIKifGa-2xx1pgNgvRuYNfmjgkhBmPV26FA&s' },
              { name: 'Dong-eui University', country: 'South Korea', flagCode: 'KR', image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/77/Dong-Eui_Univ_19.JPG/1280px-Dong-Eui_Univ_19.JPG' },
              { name: 'Cardiff University', country: 'United Kingdom', flagCode: 'GB', image: 'https://images.shiksha.com/mediadata/images/1534412382phpYPav1d.jpeg' },
              { name: 'La Trobe University', country: 'Australia', flagCode: 'AU', image: 'https://blueskyconsultancy.com/wp-content/uploads/2023/03/latrobe-university.webp' },
              { name: 'Coventry University', country: 'United Kingdom', flagCode: 'GB', image: 'https://images.shiksha.com/mediadata/images/1535015055phpMMRSDL_g.jpg' },
              { name: 'Namseoul University', country: 'South Korea', flagCode: 'KR', image: 'https://thumbs.dreamstime.com/b/seoul-national-university-hospital-building-jongno-gu-city-south-korea-july-122611795.jpg' },
              { name: 'Washington University of Science and Technology (WUST)', country: 'United State Of America', flagCode: 'US', image: 'https://lh3.googleusercontent.com/p/AF1QipNezjtwYG8eJ4LeRHDzIE46comO8X7Wnw-VWk8b=s680-w680-h510' },
            ],
          },
        },
        {
          type: 'stats',
          data: {
            title: 'Our Impact',
            items: [
              { value: '1,000+', label: 'International Students Assisted' },
              { value: '600+', label: 'Scholarships Approved' },
              { value: '400+', label: 'Enrolled in IELTS/PTE Preparation Classes' },
            ],
          },
        },
        {
          type: 'testimonials',
          data: {
            title: 'Testimonials',
            subtitle: 'What They Are Saying About Us',
            items: [
              { name: 'Udaya Thapa', role: 'Student', rating: 5, message: 'US is a land of opportunity with fine education. So, each and every new commerce should emphasize their visa processing from the right place, and I personally suggest EduJung to be the best place out there in Nepal.', image: 'https://i.pinimg.com/736x/aa/14/43/aa1443353e76e2e687e30c9851e76fbf.jpg' },
              { name: 'Rakshya Katuwal', role: 'Applicant', rating: 4, message: 'Their mentorship has been invaluable. EduJung has a way of bringing out the best in everyone they work with.', image: 'https://i.pinimg.com/736x/43/b5/15/43b5155bf16f95a48700056bddfb48a4.jpg' },
              { name: 'Archana Chettri', role: 'Student', rating: 5, message: 'The guidance and support I received were top-notch. EduJung truly cares about helping others achieve their dreams.', image: 'https://i.pinimg.com/736x/22/5c/fe/225cfea0030b121651fb8a788467273e.jpg' },
              { name: 'Sapan Adhikari', role: 'Student', rating: 5, message: 'The professionalism and expertise were beyond my expectations. I highly recommend their services to anyone seeking reliable and efficient solutions!', image: 'https://i.pinimg.com/736x/a9/2f/bc/a92fbc909931ac8485d4c23a8efac6a7.jpg' },
            ],
          },
        },
        {
          type: 'contact',
          data: {
            title: 'Get in Touch',
            address: 'Kathmandu, Nepal',
            phone: '+977-XXXXXXXXXX',
            email: 'info@edujung.com',
            hours: 'Sunday - Friday: 9:00 AM - 6:00 PM',
          },
        },
      ],
    });
    console.log('Home page seeded');
  }

  const createPage = async (slug: string, title: string, sections: any[]) => {
    const existingPage = await Page.findOne({ slug });
    if (!existingPage) {
      await Page.create({ slug, title, order: 1, isVisible: true, sections });
      console.log(`${slug} page seeded`);
    }
  };

  await createPage('about', 'About Us', [
    { type: 'pageHero', data: { title: 'About Us', subtitle: 'Who We Are', backgroundImage: 'https://i.pinimg.com/736x/18/06/43/1806438b343308b261f3765342deaa74.jpg' } },
    { type: 'richText', data: { content: '<p>At EduJung Co. Ltd., we are passionate about helping students unlock their full potential by connecting them with world-class educational opportunities across the globe. Our mission is to simplify the complex process of studying abroad and provide students with personalized guidance to ensure a smooth and successful journey.</p>' } },
    { type: 'features', data: { title: 'Why Choose EduJung?', items: [{ title: 'Expert Counselors', description: 'Our team consists of highly skilled and knowledgeable counselors who are well-versed in the intricacies of studying abroad.' }, { title: 'Personalized Guidance', description: 'We provide tailored counseling services, taking into account individual interests, academic backgrounds, and long-term career goals.' }, { title: 'End-to-End Support', description: 'From university selection to visa processing and accommodation, we support you every step of the way.' }] } },
  ]);

  await createPage('services', 'Our Services', [
    { type: 'pageHero', data: { title: 'Our Services', subtitle: 'What We Offer', backgroundImage: 'https://i.pinimg.com/736x/18/06/43/1806438b343308b261f3765342deaa74.jpg' } },
    { type: 'features', data: { title: 'Student Services', items: [{ title: 'Overseas University Enrollment', description: 'We help you enroll in top universities around the world.' }, { title: 'Visa Application Assistance', description: 'Professional visa consulting experts to assist you with all details and requirements.' }, { title: 'English Proficiency Test Preparation', description: 'IELTS, PTE, TOEFL, and other test preparation classes.' }, { title: 'Financial Guidance', description: 'Guidance on scholarships, financial aid, and funding options.' }, { title: 'Accommodation Support', description: 'Assistance with finding the best accommodation while studying abroad.' }, { title: 'Career Counseling', description: 'Personalized career counseling to help you choose the right path.' }] } },
  ]);

  await createPage('universities', 'Universities', [
    { type: 'pageHero', data: { title: 'Universities', subtitle: 'Partner Institutions Around The World', backgroundImage: 'https://i.pinimg.com/736x/18/06/43/1806438b343308b261f3765342deaa74.jpg' } },
    { type: 'universityList', data: { title: 'Top Universities', items: [{ name: 'University Of Sunderland', country: 'United Kingdom', image: 'https://images.shiksha.com/mediadata/images/1537432048phphoR0m5.jpeg' }, { name: 'Pyeongtaek University', country: 'South Korea', image: 'https://upload.wikimedia.org/wikipedia/commons/6/67/%ED%8F%89%ED%83%9D%EB%8C%80%ED%95%99%EA%B5%90%28%E5%B9%B3%E6%BE%A4%E5%A4%A7%E5%AD%B8%E6%A0%A1%2C_Pyeongtaek_University%29.jpg' }, { name: 'Webster University', country: 'United States', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRAIKifGa-2xx1pgNgvRuYNfmjgkhBmPV26FA&s' }, { name: 'Dong-eui University', country: 'South Korea', image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/77/Dong-Eui_Univ_19.JPG/1280px-Dong-Eui_Univ_19.JPG' }, { name: 'Cardiff University', country: 'United Kingdom', image: 'https://images.shiksha.com/mediadata/images/1534412382phpYPav1d.jpeg' }, { name: 'La Trobe University', country: 'Australia', image: 'https://blueskyconsultancy.com/wp-content/uploads/2023/03/latrobe-university.webp' }] } },
  ]);

  await createPage('team', 'Our Team', [
    { type: 'pageHero', data: { title: 'Our Team', subtitle: 'Meet the Experts', backgroundImage: 'https://i.pinimg.com/736x/18/06/43/1806438b343308b261f3765342deaa74.jpg' } },
    { type: 'features', data: { title: 'Leadership', items: [{ title: 'Director', description: 'Guiding the vision of EduJung with years of experience in education consultancy.', image: '' }, { title: 'Senior Counselors', description: 'Expert counselors dedicated to helping students achieve their academic dreams.', image: '' }, { title: 'Visa Experts', description: 'Professional visa consultants with a high success rate.', image: '' }] } },
  ]);

  await createPage('contact', 'Contact Us', [
    { type: 'pageHero', data: { title: 'Contact Us', subtitle: 'We Would Love To Hear From You', backgroundImage: 'https://i.pinimg.com/736x/18/06/43/1806438b343308b261f3765342deaa74.jpg' } },
    { type: 'contact', data: { title: 'Get in Touch', address: 'Kathmandu, Nepal', phone: '+977-XXXXXXXXXX', email: 'info@edujung.com', hours: 'Sunday - Friday: 9:00 AM - 6:00 PM' } },
  ]);

  const countryPages = [
    {
      slug: 'america',
      title: 'Study in USA',
      content: '<p>The United States is home to some of the world\'s top-ranked universities, offering high-quality education, diverse research opportunities, and excellent career prospects.</p>',
      items: [{ title: 'World-Renowned Universities', description: 'Harvard, Stanford, MIT, and many more globally recognized institutions.' }, { title: 'Scholarship Opportunities', description: 'Numerous scholarships and financial aid options for international students.' }, { title: 'Research and Innovation', description: 'The USA leads in research and technological advancements.' }, { title: 'Job and Internship Prospects', description: 'Students can find internship and work placements with top global companies.' }],
    },
    {
      slug: 'uk',
      title: 'Study in UK',
      content: '<p>The United Kingdom is globally recognized for its prestigious universities, rich history, and cultural diversity. With a long-standing reputation for academic excellence, the UK is a top destination for international students.</p>',
      items: [{ title: 'World-Class Universities', description: 'Oxford, Cambridge, Imperial, and more.' }, { title: 'Scholarships', description: 'Chevening, Commonwealth, and university-specific grants.' }, { title: 'Shorter Degrees', description: 'Most undergraduate degrees take only three years.' }],
    },
    {
      slug: 'canada',
      title: 'Study in Canada',
      content: '<p>Canada is renowned for its world-class education system, diverse culture, and high quality of life. With globally recognized universities and post-study work opportunities, Canada is a top choice for international students.</p>',
      items: [{ title: 'Top Universities', description: 'University of Toronto, UBC, McGill, and more.' }, { title: 'Work Opportunities', description: 'Post-graduation work permits and immigration pathways.' }, { title: 'Welcoming Culture', description: 'A safe and inclusive environment for international students.' }],
    },
    {
      slug: 'australia',
      title: 'Study in Australia',
      content: '<p>Australia is renowned for its world-class education system, diverse culture, and high quality of life. With globally recognized universities and post-study work opportunities, Australia is a top choice for international students.</p>',
      items: [{ title: 'Globally Recognized Universities', description: 'University of Melbourne, ANU, University of Sydney, and more.' }, { title: 'Scholarships', description: 'Australia Awards and university-specific grants.' }, { title: 'Post-Study Work', description: 'Opportunities to work after graduation.' }],
    },
    {
      slug: 'japan',
      title: 'Study in Japan',
      content: '<p>Japan is known for its high-quality education, cutting-edge technology, and cultural richness. With world-class universities and various scholarship opportunities, Japan is an excellent destination for international students.</p>',
      items: [{ title: 'Top-Ranked Universities', description: 'University of Tokyo, Kyoto University, Osaka University, and more.' }, { title: 'Scholarships', description: 'Many government and university scholarships are available.' }, { title: 'Research and Technology', description: 'Japan is a leader in technological advancements.' }],
    },
    {
      slug: 'south-korea',
      title: 'Study in South Korea',
      content: '<p>South Korea has become one of the top destinations for international students due to its high-quality education, advanced technology, and vibrant culture.</p>',
      items: [{ title: 'World-Class Education', description: 'Globally recognized universities with affordable tuition.' }, { title: 'Scholarships', description: 'Numerous government and university scholarships.' }, { title: 'Career Opportunities', description: 'Internships and job placements in top South Korean companies.' }],
    },
  ];

  const seedSettings = await Settings.findOne();
  if (seedSettings && !seedSettings.countriesInitialized) {
    for (const cp of countryPages) {
      await createPage(cp.slug, cp.title, [
        { type: 'pageHero', data: { title: cp.title, subtitle: 'Explore Your Options', backgroundImage: 'https://i.pinimg.com/736x/18/06/43/1806438b343308b261f3765342deaa74.jpg' } },
        { type: 'richText', data: { content: cp.content } },
        { type: 'features', data: { title: `Why ${cp.title.replace('Study in ', '')}?`, items: cp.items } },
      ]);
    }
    seedSettings.countriesInitialized = true;
    await seedSettings.save();
  }

  const countryMetadata = [
    { slug: 'america', countryName: 'USA', aliases: ['USA', 'United States', 'United States of America', 'United State Of America'] },
    { slug: 'uk', countryName: 'UK', aliases: ['UK', 'United Kingdom', 'Great Britain'] },
    { slug: 'canada', countryName: 'Canada', aliases: ['Canada'] },
    { slug: 'australia', countryName: 'Australia', aliases: ['Australia'] },
    { slug: 'japan', countryName: 'Japan', aliases: ['Japan'] },
    { slug: 'south-korea', countryName: 'South Korea', aliases: ['South Korea', 'Korea', 'Republic of Korea'] },
  ];

  for (const country of countryMetadata) {
    await Page.updateOne(
      { slug: country.slug },
      {
        $set: {
          category: 'study-abroad',
          countryName: country.countryName,
          countryAliases: country.aliases,
        },
      }
    );
  }

  const universitiesPage = await Page.findOne({ slug: 'universities' });
  const universitySection = universitiesPage?.sections.find(
    (section) => section.type === 'universityList'
  );
  const starterUniversities = [
    { name: 'University of Toronto', country: 'Canada', image: '' },
    { name: 'University of British Columbia', country: 'Canada', image: '' },
    { name: 'McGill University', country: 'Canada', image: '' },
    { name: 'University of Tokyo', country: 'Japan', image: '' },
    { name: 'Kyoto University', country: 'Japan', image: '' },
    { name: 'Osaka University', country: 'Japan', image: '' },
  ];

  if (
    seedSettings &&
    !seedSettings.universitiesInitialized &&
    universitiesPage &&
    universitySection
  ) {
    const items = Array.isArray(universitySection.data?.items)
      ? universitySection.data.items
      : [];
    const existingNames = new Set(
      items.map((item: { name?: string }) => String(item.name || '').trim().toLowerCase())
    );
    const missingUniversities = starterUniversities.filter(
      (university) => !existingNames.has(university.name.toLowerCase())
    );

    if (missingUniversities.length > 0) {
      universitySection.data.items = [...items, ...missingUniversities];
      universitiesPage.markModified('sections');
      await universitiesPage.save();
      console.log('Missing country universities added');
    }
    seedSettings.universitiesInitialized = true;
    await seedSettings.save();
  }

  console.log('Seeding complete');
  process.exit(0);
}

seed().catch((err) => {
  console.error(err);
  process.exit(1);
});
