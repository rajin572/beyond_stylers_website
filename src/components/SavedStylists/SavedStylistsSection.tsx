"use client";
import React from 'react';
import SectionBanner from '../ui/SectionBanner';
import Container from '../ui/Container';
import SpecialistCard from '../ui/Cards/SpecialistCard';
import { useAppSelector } from '@/redux/hooks';
import { selectFavorites } from '@/redux/features/stylist/stylistSlice';

const SavedStylistsSection = () => {
    const favorites = useAppSelector(selectFavorites);

    return (
        <div>
            <SectionBanner
                title="Saved"
                highlight="Stylists"
                wrapTitles={true}
                description="Find your favorite stylists and book appointments with ease."
            />
            <Container className="relative min-h-[80vh] pb-10 z-10 -mt-20">
                {favorites?.length ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
                        {favorites.map((specialist) => (
                            <SpecialistCard key={specialist._id} specialist={specialist} />
                        ))}
                    </div>
                ) : (
                    <p className="text-center text-gray-500 mt-16">
                        You haven&apos;t saved any stylists yet.
                    </p>
                )}
            </Container>
        </div>
    );
};

export default SavedStylistsSection;
