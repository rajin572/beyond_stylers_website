import React from 'react';
import Image, { StaticImageData } from 'next/image';
import { HiOutlineLocationMarker } from 'react-icons/hi';
import Container from '../ui/Container';
import Link from 'next/link';
import { MdClose } from 'react-icons/md';

// ─── Types ───────────────────────────────────────────────────────────────────

interface BaseGalleryItem {
    id: number | string;
    image: StaticImageData | string;
    alt?: string;
}

// Type 1: Card with overlay info
interface CardGalleryItem extends BaseGalleryItem {
    type: 'card';
    bottomContent?: React.ReactNode;
    href?: string;
    onClick?: () => void;
}

// Type 2: Preview image (click to preview)
interface PreviewGalleryItem extends BaseGalleryItem {
    type: 'preview';
}

type GalleryItem = CardGalleryItem | PreviewGalleryItem;

interface ReuseImageGalleryProps {
    items: GalleryItem[];
    columns?: 2 | 3 | 4;
    className?: string;
    withContainer?: boolean;
}

// ─── Default Bottom Content Helper ───────────────────────────────────────────

export const GalleryCardInfo = ({
    name,
    location,
    profile,
}: {
    name: string;
    location: string;
    profile: StaticImageData | string;
}) => (
    <div className="flex items-center gap-2">
        <Image
            src={profile}
            alt={name}
            width={1000}
            height={1000}
            fetchPriority='high'
            priority={true}
            className="object-cover w-8 h-8 rounded-full  border border-white shrink-0"
        />
        <div>
            <p className="text-white text-xs font-semibold leading-tight">{name}</p>
            <p className="text-white/70 text-[10px] flex items-center gap-0.5">
                <HiOutlineLocationMarker className="shrink-0" />
                {location}
            </p>
        </div>
    </div>
);

// ─── Preview Modal ────────────────────────────────────────────────────────────

const PreviewModal = ({
    src,
    alt,
    onClose,
}: {
    src: StaticImageData | string;
    alt: string;
    onClose: () => void;
}) => (
    <div
        className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4"
        onClick={onClose}
    >
        <div className="relative max-w-3xl w-full max-h-[90vh]" onClick={(e) => e.stopPropagation()}>
            <div onClick={onClose} className=" bg-primary-color rounded-2xl p-1 w-fit absolute top-0 right-0 text-2xl text-secondary-color cursor-pointer">
                <MdClose />
            </div>
            <Image
                src={src}
                alt={alt}
                width={1000}
                height={1000}
                fetchPriority='high'
                priority={true}
                className="w-full h-auto max-h-[85vh] object-contain rounded-xl"
            />
        </div>
    </div>
);

// ─── Card Item ────────────────────────────────────────────────────────────────

const CardItem = ({ item }: { item: CardGalleryItem }) => {
    const inner = (
        <div className="relative break-inside-avoid rounded-2xl overflow-hidden cursor-pointer group">
            <Image
                src={item.image}
                alt={item.alt || ''}
                width={1000}
                height={1000}
                fetchPriority='high'
                priority={true}
                className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-500"
            />
            {item.bottomContent && (
                <>
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
                    <div className="absolute bottom-3 left-3">
                        {item.bottomContent}
                    </div>
                </>
            )}
        </div>
    );

    if (item.href) {
        return <Link href={item.href}>{inner}</Link>;
    }

    if (item.onClick) {
        return <div onClick={item.onClick}>{inner}</div>;
    }

    return inner;
};

// ─── Preview Item ─────────────────────────────────────────────────────────────

const PreviewItem = ({
    item,
    onPreview,
}: {
    item: PreviewGalleryItem;
    onPreview: (item: PreviewGalleryItem) => void;
}) => (
    <div
        className="relative break-inside-avoid rounded-2xl overflow-hidden cursor-zoom-in group"
        onClick={() => onPreview(item)}
    >
        <Image
            src={item.image}
            alt={item.alt || ''}
            width={1000}
            height={1000}
            fetchPriority='high'
            priority={true}
            className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300 flex items-center justify-center">
            <span className="text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-sm font-medium bg-black/40 px-3 py-1 rounded-full">
                Preview
            </span>
        </div>
    </div>
);

// ─── Column Class Map ─────────────────────────────────────────────────────────

const columnClass: Record<number, string> = {
    2: 'columns-2',
    3: 'columns-2 md:columns-3',
    4: 'columns-2 md:columns-3 lg:columns-4',
};

// ─── Main Component ───────────────────────────────────────────────────────────

const ReuseImageGallery = ({
    items,
    columns = 3,
    className = '',
    withContainer = true,
}: ReuseImageGalleryProps) => {
    const [previewItem, setPreviewItem] = React.useState<PreviewGalleryItem | null>(null);

    const gallery = (
        <>
            <div className={`${columnClass[columns]} gap-3 space-y-3 ${className}`}>
                {items.map((item) =>
                    item.type === 'card' ? (
                        <CardItem key={item.id} item={item} />
                    ) : (
                        <PreviewItem key={item.id} item={item} onPreview={setPreviewItem} />
                    )
                )}
            </div>

            {previewItem && (
                <PreviewModal
                    src={previewItem.image}
                    alt={previewItem.alt || ''}
                    onClose={() => setPreviewItem(null)}
                />
            )}
        </>
    );

    if (withContainer) {
        return <Container className="">{gallery}</Container>;
    }

    return <div className="">{gallery}</div>;
};

export default ReuseImageGallery;