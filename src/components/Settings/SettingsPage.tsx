import { Suspense, ReactNode } from 'react';
import SectionBanner from '../ui/SectionBanner';
import Container from '../ui/Container';
import SettingsTabsSection from './SettingsTabsSection';

interface Props {
    tabs: { label: string; value: string; content: ReactNode }[];
}

const SettingsPage = ({ tabs }: Props) => {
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
                    <SettingsTabsSection tabs={tabs} />
                </Suspense>
            </Container>
        </div>
    );
};

export default SettingsPage;
