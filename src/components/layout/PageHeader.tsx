interface PageHeaderProps {
  label?: string;
  title: string;
  description?: string;
  dark?: boolean;
}

export function PageHeader({ label, title, description, dark = false }: PageHeaderProps) {
  if (dark) {
    return (
      <div className="bg-[#00461a] pt-32 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {label && (
            <span className="inline-block text-xs font-semibold uppercase tracking-widest text-[#00b48f] mb-3">
              {label}
            </span>
          )}
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white">{title}</h1>
          {description && (
            <p className="mt-4 text-lg text-white/70 max-w-2xl">{description}</p>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#f7faf7] border-b border-gray-100 pt-28 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {label && (
          <span className="inline-block text-xs font-semibold uppercase tracking-widest text-[#00b48f] mb-3">
            {label}
          </span>
        )}
        <h1 className="text-3xl sm:text-4xl font-bold text-[#00461a]">{title}</h1>
        {description && (
          <p className="mt-3 text-gray-500 max-w-2xl">{description}</p>
        )}
      </div>
    </div>
  );
}
