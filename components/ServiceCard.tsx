import Image from 'next/image';
import Link from 'next/link';
import type { ServicePage } from '@/lib/content';

interface ServiceCardProps {
  service: ServicePage;
}

export function ServiceCard({ service }: ServiceCardProps) {
  return (
    <article className="overflow-hidden rounded-[14px] border border-line bg-white shadow-card">
      {service.coverImage ? (
        <div className="relative aspect-[16/9]">
          <Image src={service.coverImage} alt={service.title} fill className="object-cover" sizes="(max-width: 1024px) 100vw, 33vw" />
        </div>
      ) : null}
      <div className="space-y-3 p-6">
        <h3 className="text-2xl font-semibold text-ink">{service.title}</h3>
        <p className="text-sm leading-7 text-body">{service.excerpt || service.description}</p>
        <Link href={`/services/${service.slug}`} className="text-sm font-semibold text-primary hover:text-primaryDark">
          Explore service
        </Link>
      </div>
    </article>
  );
}
