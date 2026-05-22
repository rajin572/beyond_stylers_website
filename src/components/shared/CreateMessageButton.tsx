import React from 'react';
import ReuseButton from '../ui/Button/ReuseButton';
import { TbMessageCircle } from 'react-icons/tb';

const CreateMessageButton = () => {
    return (
        <ReuseButton variant="secondary" className="!text-sm sm:!text-base lg:!text-lg !px-2 py-1! w-fit " icon={<TbMessageCircle size={20} />}>Message</ReuseButton>
    );
};

export default CreateMessageButton;