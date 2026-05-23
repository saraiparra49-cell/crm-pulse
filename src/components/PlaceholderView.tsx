interface PlaceholderViewProps {
  title: string;
  description: string;
}

export function PlaceholderView({ title, description }: PlaceholderViewProps) {
  return (
    <div className="flex h-full items-center justify-center p-6">
      <div className="animate-fade-in max-w-md text-center">
        <h1 className="text-2xl font-semibold">{title}</h1>
        <p className="mt-2 text-text-muted">{description}</p>
        <p className="mt-6 rounded-lg border border-dashed border-border px-4 py-3 text-sm text-text-subtle">
          Próximamente disponible
        </p>
      </div>
    </div>
  );
}
