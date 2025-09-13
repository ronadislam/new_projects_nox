import React from 'react';
import HeroSection from './HeroSection';
import WhyChooseUs from './WhyChooseUs';
import PricingPlans from './PricingPlans';
import PremiumSlidingTestimonials from './PremiumSlidingTestimonials';



const Home = () => {
    return (
        <div>
            <HeroSection></HeroSection>
            <WhyChooseUs></WhyChooseUs>
            <PricingPlans></PricingPlans>
            <PremiumSlidingTestimonials></PremiumSlidingTestimonials>
        </div>
    );
};

export default Home;