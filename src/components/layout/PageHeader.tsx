interface PageHeaderProps {
  title: string;
  description?: string;
  actions?: React.ReactNode;
}

export function PageHeader({ title, description, actions }: PageHeaderProps) {
  return (
    <div className="flex items-center justify-between py-5 px-6 border-b border-[--color-border]">
      <div>
        <h1 className="text-xl font-semibold text-[--color-text-primary]">{title}</h1>
        {description && (
          <p className="mt-0.5 text-sm text-[--color-text-muted]">{description}</p>
        )}
      </div>
      {actions && <div className="flex items-center gap-2">{actions}</div>}
    </div>
  );
}
