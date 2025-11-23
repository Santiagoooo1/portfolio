import Hero from '../components/sections/Hero';
import Timeline from '../components/sections/Timeline';
import Highlights from '../components/sections/Highlights';
import Recommendations from '../components/sections/Recommendations';
import CoverLetter from '../components/sections/CoverLetter';
import Contact from '../components/sections/Contact';

function Home() {
    return (
        <>
            <Hero />
            <Timeline />
            <Highlights />
            <Recommendations />
            <CoverLetter />
            <Contact />
        </>
    );
}

export default Home;
