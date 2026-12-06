import ContactLink from '../../components/ContactLink';
import headshot from '../../images/headshot.webp';

const Home = () => {
  return (
    <div className="animate-fade-in">
      <section className="mb-6 max-w-4xl mx-auto">
        <img
          src={headshot}
          alt="Michael Black"
          width={240}
          height={240}
          // Largest image on the page: fetch it first. Lowercase because React 18 doesn't know fetchPriority yet.
          {...{ fetchpriority: 'high' }}
          className="mx-auto md:float-left md:mr-8 mb-4 w-60 h-60 rounded-full shadow-xl border-2 border-[--primary-color] block" 
        />
        <h1 className="text-4xl font-medium mb-4 text-center clear-left md:clear-none dark:text-white">Hi, I'm Michael Black</h1>
        <div className="text-lg font-thin text-gray-600 mb-6 dark:text-gray-200">       
        <p className="mb-4">I'm a web developer, project manager, barbershop harmony enthusiast, and trivia lover based in Fergus, Ontario.</p>

          <p className="mb-4">Right now I split my time between two companies: I'm the Digital Team Lead at <a href="https://synthesis.ag/" className="font-medium" target="_blank" rel="noopener noreferrer">Synthesis Agri-Food Network</a>, where I spent over a decade before returning in 2026, and a Full Stack Developer with <a href="https://farmhealthguardian.com/" className="font-medium" target="_blank" rel="noopener noreferrer">Farm Health Guardian</a>, both based in nearby Guelph. Between them, I get to build digital tools and sites that serve customers and clients across the agri-food sector.</p>

          <p className="mb-4">On the side, I co-founded <a href="https://ringsideseat.com/" className="font-medium" target="_blank" rel="noopener noreferrer">Ringside Seat</a> with my two brothers. It's a live tracking platform for livestock shows that grew out of <a href="https://whosup.live/" className="font-medium" target="_blank" rel="noopener noreferrer">Who's Up</a>, a tool I built so barbershop audiences and competitors could follow along with contests in real time...it turns out exhibitors fitting cattle and waiting for their class to come up have the exact same problem.</p>

          <p className="mb-4">I'm also proud to serve as Chair of the Board for the <a href="https://www.tessresearch.org/" className="font-medium" target="_blank" rel="noopener noreferrer">TESS Research Foundation</a>, a patient-led non-profit working to improve the lives of families affected by SLC13A5 Epilepsy. <a href="https://youtu.be/FjhdkjMSZA0?si=h6kjV0RvwHNuCsGw" className="font-medium" target="_blank" rel="noopener noreferrer">Here's a quick video</a> if you want to learn more.</p>

          <p className="mb-4">Outside of work, you'll usually find me hanging out with my wife, Amber, and sons, Rowan and Malcolm, solving or building crossword puzzles, working on custom websites, enjoying a good beer, 3D printing something, or listening to a podcast. Always looking for the next great project — if you've got an idea, <ContactLink type="email" className="font-medium" placeholder="drop me a line">drop me a line</ContactLink>. I love a new challenge!</p>

          <p className="text-lg text-[--primary-color]">
            Like what I do? Please consider <a href="https://www.buymeacoffee.com/michael.black" className="font-medium" target="_blank" rel="noopener noreferrer">buying me a coffee</a>.
          </p>
        </div>
      </section>

    </div>
  );
};

export default Home; 