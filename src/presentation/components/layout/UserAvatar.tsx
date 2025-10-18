type Props = {
  name?: string;
}

export function UserAvatar({ name }: Props) {
  const initial = name?.charAt(0).toUpperCase() || '?';
  return (
    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-orange-400 to-orange-600 flex items-center justify-center text-white font-semibold">
      {initial}
    </div>
  );
}
