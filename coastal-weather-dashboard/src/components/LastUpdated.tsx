interface LastUpdatedProps {
  timestamp: string | undefined;
}

export function LastUpdated({ timestamp }: LastUpdatedProps) {
  if (!timestamp) return null;

  const date = new Date(timestamp);
  const formatted = date.toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  });

  return (
    <span className="text-xs text-slate-400">
      Updated {formatted}
    </span>
  );
}
