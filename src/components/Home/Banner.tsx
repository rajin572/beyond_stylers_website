import Image from 'next/image';
import { AllImages } from '../../../public/assets/AllImages';
import Revel from '../ui/Animation/Revel';

const Banner = () => {
  return (
    <section className="w-full z-10 text-secondary-color flex justify-center items-center mx-auto relative overflow-hidden">

      {/* svh = the *visible* viewport on mobile browsers (vh includes the URL bar and crops the hero) */}
      <div className="relative bg-cover bg-center h-svh w-full">
        {/* The hero is the LCP element — the only image on the site that should be `priority`.
            `sizes` lets the browser pick a phone-sized file instead of the 2x/3x desktop one. */}
        <Image
          src={AllImages.herobanner}
          alt="Hero Image"
          width={1000}
          height={1000}
          fetchPriority='high'
          priority={true}
          sizes="100vw"
          className='object-cover w-full h-svh'
        />
        {/* Dark overlay — the backdrop blur is only worth its GPU cost on larger screens */}
        <div className="absolute inset-0 bg-black/50 md:backdrop-blur-xs"></div>
        <div className="absolute px-4 lg:px-0 inset-0 flex items-center justify-center m-auto">
          <div className="text-center flex flex-col items-center justify-center">
            <Revel>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold mb-8 leading-tight lg:leading-12 xl:leading-14 text-primary-color text-shadow text-shadow-black font-cagliari">
                Discover Your Perfect Style
              </h1>
            </Revel>

            <Revel delay={0.5}>
              <p className="text-lg sm:text-xl lg:text-2xl font-medium mb-8 text-primary-color text-shadow text-shadow-black">
                Explore trusted professionals, real work, and seamless booking.
              </p>
            </Revel>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Banner;
