import { Suspense } from 'react';
import SectionBanner from '../ui/SectionBanner';
import Container from '../ui/Container';
import SettingsTabsSection from './SettingsTabsSection';
import { IAddress } from '@/types';

const SettingsPage = ({ addresses }: { addresses: IAddress[] }) => {
    return (
        <div>
            <SectionBanner
                title="My"
                highlight="Profile"
                wrapTitles={true}
                description="Manage your account settings and preferences."
            />
            <Container className="relative min-h-[80vh] pb-20 z-10 -mt-20">
                <Suspense fallback={null}>
                    <SettingsTabsSection addresses={addresses} />
                </Suspense>
            </Container>
        </div>
    );
};

export default SettingsPage;
