import React from 'react';
import ReuseButton from '../ui/Button/ReuseButton';
import { HeartIcon } from 'lucide-react';

const AddToFavourite = () => {
    return (
        <ReuseButton variant="secondary" className="!text-sm sm:!text-base lg:!text-lg !px-2 py-1! w-fit " icon={<HeartIcon size={20} />}>Add To Favourite</ReuseButton>
    );
};

export default AddToFavourite;