import { Hero, StrategicRoadmap, Partners, PartnerCTA } from '../components';

const Home = ({ content }) => {
    return (
        <>
            <Hero content={content.hero} />
            <StrategicRoadmap content={content.roadmap} />
            <Partners content={content.partners} />
            <PartnerCTA />
        </>
    );
};

export default Home;
