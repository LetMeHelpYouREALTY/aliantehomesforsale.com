'use client';

import { type SiteImage, siteImages } from '../../lib/content/site-images';
import AgentPhoto from './AgentPhoto';
import CardPhoto from './CardPhoto';
import HeadingPhoto from './HeadingPhoto';

type StatCardProps = {
  number: string;
  label: string;
  image: SiteImage;
};

function StatCard({ number, label, image }: StatCardProps) {
  return (
    <div className="bg-white rounded-xl p-8 shadow-lg text-center transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl">
      <CardPhoto image={image} heightClass="h-24" />
      <h3 className="text-4xl sm:text-5xl font-bold mb-2" style={{ color: '#2c5aa0' }}>
        {number}
      </h3>
      <p className="text-gray-600 text-lg">{label}</p>
    </div>
  );
}

export default function AboutStats() {
  const stats: StatCardProps[] = [
    {
      number: 'Since 2008',
      label: 'In real estate',
      image: siteImages.specialistStreet,
    },
    {
      number: '89084',
      label: 'Hyperlocal ZIP focus',
      image: siteImages.specialistStreet,
    },
  ];

  return (
    <section className="py-16 px-4 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <AgentPhoto size={160} className="mx-auto mb-6 shadow-lg" />
          <h2 className="text-3xl sm:text-4xl font-bold mb-4" style={{ color: '#1a365d' }}>
            Who We Are
          </h2>
          <p className="text-lg sm:text-xl text-gray-700 max-w-4xl mx-auto leading-relaxed mb-8">
            Dr. Jan Duffy, a Las Vegas REALTOR®, has been licensed since 2008, with 35 years in Las
            Vegas, and specializes in Aliante and North Las Vegas 89084. For verified client
            feedback, use Google Business Profile reviews — I will not publish an unverified star
            rating here.
          </p>
          <HeadingPhoto
            image={siteImages.licenseCredential}
            caption="2590 Nature Park Drive, Suite 275, North Las Vegas, NV 89084"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat) => (
            <StatCard key={stat.label} {...stat} />
          ))}
        </div>
      </div>
    </section>
  );
}
