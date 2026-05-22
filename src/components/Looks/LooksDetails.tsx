'use client';
import { useState } from 'react';
import { AllImages } from '../../../public/assets/AllImages';
import Container from '../ui/Container';
import LooksDetailsCard from '../ui/Cards/LooksDetailsCard';
import LooksDetailsModal from '../ui/modal/LooksDetailsModal';
import BackToPreviousPage from '../ui/BackToPreviousPage';

const posts = [
    { id: 1, image: AllImages.model1, name: 'Hair Haven', location: 'Liverpool, UK', profile: AllImages.model9 },
    { id: 2, image: AllImages.model2, name: 'Hair Haven', location: 'Liverpool, UK', profile: AllImages.model9 },
    { id: 3, image: AllImages.model3, name: 'Hair Haven', location: 'Liverpool, UK', profile: AllImages.model9 },
    { id: 4, image: AllImages.model4, name: 'Hair Haven', location: 'Liverpool, UK', profile: AllImages.model9 },
    { id: 5, image: AllImages.model5, name: 'Hair Haven', location: 'Liverpool, UK', profile: AllImages.model9 },
    { id: 6, image: AllImages.model6, name: 'Hair Haven', location: 'Liverpool, UK', profile: AllImages.model9 },
    { id: 7, image: AllImages.model7, name: 'Hair Haven', location: 'Liverpool, UK', profile: AllImages.model9 },
    { id: 8, image: AllImages.model8, name: 'Hair Haven', location: 'Liverpool, UK', profile: AllImages.model9 },
    { id: 9, image: AllImages.model1, name: 'Hair Haven', location: 'Liverpool, UK', profile: AllImages.model9 },
    { id: 10, image: AllImages.model2, name: 'Hair Haven', location: 'Liverpool, UK', profile: AllImages.model9 },
    { id: 11, image: AllImages.model3, name: 'Hair Haven', location: 'Liverpool, UK', profile: AllImages.model9 },
    { id: 12, image: AllImages.model4, name: 'Hair Haven', location: 'Liverpool, UK', profile: AllImages.model9 },
    { id: 13, image: AllImages.model4, name: 'Hair Haven', location: 'Liverpool, UK', profile: AllImages.model9 },
    { id: 14, image: AllImages.model4, name: 'Hair Haven', location: 'Liverpool, UK', profile: AllImages.model9 },
];

const LooksDetails = () => {
    const [open, setOpen] = useState(false);
    const [currentRecord, setCurrentRecord] = useState<typeof posts[0] | null>(null);

    const handleOpen = (post: typeof posts[0]) => {
        setCurrentRecord(post);
        setOpen(true);
    };

    const handleClose = () => {
        setOpen(false);
        setCurrentRecord(null);
    };

    return (
        <Container className="py-16 lg:py-20 mt-10 lg:mt-14 ">
            <BackToPreviousPage />
            <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-x-5 gap-y-8">
                {posts.map((post) => (
                    <LooksDetailsCard key={post.id} post={post} onClick={() => handleOpen(post)} />
                ))}
            </div>

            <LooksDetailsModal open={open} onClose={handleClose} record={currentRecord} />
        </Container>
    );
};

export default LooksDetails;
