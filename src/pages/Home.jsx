import React from 'react';
import HeroSection from './HeroSection';
import WhyChooseUs from './WhyChooseUs';
import PricingPlans from './PricingPlans';
import PremiumSlidingTestimonials from './PremiumSlidingTestimonials';
import SingleTools from './singleTools';
import HomeTopTools from './HomeTopTools';
import FAQSection from './FAQSection';



const Home = () => {
    return (
        <div>
            <HeroSection></HeroSection>
            <WhyChooseUs></WhyChooseUs>
            <PricingPlans></PricingPlans>
            <HomeTopTools></HomeTopTools>
            
            <PremiumSlidingTestimonials></PremiumSlidingTestimonials>
            <FAQSection></FAQSection>
        </div>
    );
};

export default Home;