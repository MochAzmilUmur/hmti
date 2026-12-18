import Link from 'next/link';

const WorkCard = ({ work }) => {
  return (
    <Link href={`/galeri/${work.id}`} className="group relative block overflow-hidden rounded-xl bg-paper shadow-card transition-shadow duration-300 hover:shadow-lift">
      <div className="relative overflow-hidden">
        <img 
          src={work.image} 
          alt={work.title}
          className="w-full h-64 object-cover"
        />
        <div className="absolute inset-0 bg-overlay opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
      </div>
      
      <div className="p-6">
        <h3 className="text-xl font-semibold text-ink mb-2 group-hover:text-brand transition-colors duration-300">
          {work.title}
        </h3>
        <p className="text-ink-2 text-sm mb-3 line-clamp-3">{work.description}</p>
        <div className="flex items-center justify-between">
          <span className="text-xs text-muted bg-paper-2 px-3 py-1 rounded-full">
            {work.category}
          </span>
          <span className="text-xs text-muted">{work.year}</span>
        </div>
      </div>
      
      {/* Hover overlay */}
      <div className="absolute inset-0 bg-brand-glass opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
    </Link>
  );
};

export default WorkCard;