import { LucideIcon } from 'lucide-react';
import { Button } from '.';

type Props = {
    title: string;
    subtitle?: string;
    buttonOnClick?: () => void;
    buttonIcon?: LucideIcon;
    buttonLabel?: string;
};

export function Header({ title, subtitle, buttonOnClick, buttonLabel, buttonIcon: ButtonIcon }: Props) {
  return (
    <div className="flex items-center justify-between">
        <div>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">{ title }</h2>
            {subtitle && (
                <p className="text-gray-600 dark:text-gray-400">{ subtitle }</p>
            )}
        </div>
        {buttonOnClick && buttonLabel && (
            <Button onClick={buttonOnClick}>
                { ButtonIcon && <ButtonIcon size={20} className="mr-2" /> }
                { buttonLabel }
            </Button>
        )}
    </div>
  );
}
