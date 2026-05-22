import Image from 'next/image';
import React from 'react';
import Container from '../ui/Container';
import BackToPreviousPage from '../ui/BackToPreviousPage';
import AddToFavourite from '../shared/AddToFavourite';
import { AllImages } from '../../../public/assets/AllImages';
import { BsStarFill } from "react-icons/bs";
import { TbMapPin } from 'react-icons/tb';
import CreateMessageButton from '../shared/CreateMessageButton';

const SpecialistsDetailsHeader = () => {
    return (
        <div>
            <div className="relative h-[60vh]">
                <Image
                    src={AllImages?.partners1}
                    alt={"specialist"}
                    width={1000}
                    height={1000}
                    fetchPriority='high'
                    priority={true}
                    className="object-cover absolute w-full  h-[60vh]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent"></div>
                {/* Badges */}
                <Container className="relative h-[60vh]">
                    <div className="absolute top-20 left-0 flex items-center gap-2">
                        <BackToPreviousPage />
                    </div>
                    <div className="absolute top-20 right-0 flex items-center gap-2">
                        <AddToFavourite />
                    </div>
                    <div className="absolute bottom-5 right-0 flex items-center gap-2">
                        <span className="bg-success text-white text-sm lg:text-base px-2 py-0.5 rounded">
                            {/* {specialist.isOpen ? 'Open' : 'Closed'} */} Open
                        </span>
                        <span className="bg-white text-black text-sm lg:text-base px-2 py-0.5 rounded">
                            {/* {specialist.distance} */} 0.9 km
                        </span>
                    </div>
                </Container>

            </div>
            <div className='relative flex flex-col items-center gap-2'>
                <Image
                    src={AllImages?.model9}
                    alt={"specialist"}
                    width={1000}
                    height={1000}
                    fetchPriority='high'
                    priority={true}
                    className="object-cover h-40 w-40 rounded-full -translate-y-1/2 -mb-20"
                />
                <h3 className='text-lg sm:text-xl lg:text-2xl xl:text-3xl font-extrabold mt-3'>Braids by Kayla</h3>
                <div className='flex items-center gap-1'>
                    <TbMapPin className='text-base-color' size={20} />
                    <p className='text-sm sm:text-base lg:text-lg xl:text-xl font-medium'>Hair Stylist</p>
                </div>
                <div className='flex items-center gap-1 mb-4'>
                    <BsStarFill className='text-warning' size={20} />
                    <p className='text-sm sm:text-base lg:text-lg xl:text-xl font-medium'>4.6 (134 reviews)</p>
                </div>
                <CreateMessageButton />
            </div>
        </div>
    );
};

export default SpecialistsDetailsHeader;