import React from 'react';
import GradientCard from '../shared/GradientCard';

const Banner = () => {
return (
<div>
<div className='h-screen'></div>
<GradientCard
        from="#C2FEFF00"
        to="#E3D1FF00"
        direction='to-b'
        className="w-full h-screen flex flex-col justify-center items-center text-center border"
      >
<h3>Card Title</h3>
<p>Card content here </p>
<GradientCard from="#99FDFF" to="#D1B3FF" direction='to-r' bgClassName="absolute bottom-0 left-1/2 -translate-x-1/2 z-[4] w-[578px] h-44 blur-none"
        />
</GradientCard>
<div className='h-screen'></div>

    </div>

);
};

export default Banner;
