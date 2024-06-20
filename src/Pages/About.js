import React, { useEffect } from 'react';
import Work from '../Components/Work';
import { personalDetails, workDetails, eduDetails } from '../Details';
import '../index'

function About() {
  useEffect(() => {
    const handleScroll = () => {
      const elements = document.querySelectorAll('.fade-in');
      const windowHeight = window.innerHeight;
      elements.forEach(element => {
        const position = element.getBoundingClientRect().top;
        if (position < windowHeight - 120) {
          element.classList.add('fade-in-visible');
        }
      });
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); 

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <main style={{ width: "100%" }} className="container mx-auto max-width pt-10 pb-20">
      <section className="fade-in">
        <h1 className="text-2xl text-dark-heading dark:text-light-heading md:text-4xl xl:text-5xl xl:leading-tight font-bold">
          About Me
        </h1>
        <p className="text-content py-8">
          {personalDetails.about}
        </p>
      </section>
      <section className="fade-in">
        <h1 className="text-2xl text-dark-heading dark:text-light-heading md:text-4xl xl:text-5xl xl:leading-tight font-bold">
          Work Experience
        </h1>
        <div className="flex flex-col space-y-8">
          {workDetails.map(({ Position, Company, Location, Type, Duration }) => (
            <Work
              key={`${Company}-${Position}`}
              position={Position}
              company={Company}
              location={Location}
              type={Type}
              duration={Duration}
            />
          ))}
        </div>
      </section>
      <section className="fade-in">
        <h1 className="text-2xl pt-10 text-dark-heading dark:text-light-heading md:text-4xl xl:text-5xl xl:leading-tight font-bold">
          Education
        </h1>
        <div className="flex flex-col space-y-8">
          {eduDetails.map(({ Position, Company, Location, Type, Duration }) => (
            <Work
              key={`${Company}-${Position}`}
              position={Position}
              company={Company}
              location={Location}
              type={Type}
              duration={Duration}
            />
          ))}
        </div>
      </section>
    </main>
  );
}

export default About;
