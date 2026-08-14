import { useEffect, useState, type FC } from 'react';
import { ditherToDataUrl } from './ditherImage';

interface DitheredAvatarProps {
    src: string;
    alt: string;
    className?: string | undefined;
}

// Processing the same photo twice would be wasted canvas work — one dither
// pass per source image is enough for the whole session.
const cache = new Map<string, string>();

const DitheredAvatar: FC<DitheredAvatarProps> = ({ src, alt, className }) => {
    const [dataUrl, setDataUrl] = useState<string | null>(cache.get(src) ?? null);

    useEffect(() => {
        const cached = cache.get(src);
        if (cached) {
            setDataUrl(cached);
            return;
        }

        setDataUrl(null);
        const img = new Image();
        img.onload = () => {
            const result = ditherToDataUrl(img);
            cache.set(src, result);
            setDataUrl(result);
        };
        img.src = src;
    }, [src]);

    return (
        <img
            className={className}
            src={dataUrl ?? src}
            alt={alt}
            style={dataUrl ? { imageRendering: 'pixelated' } : undefined}
        />
    );
};

export default DitheredAvatar;
