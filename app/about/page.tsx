import type { Metadata } from "next";
import Row from "@/components/row";
import { lorem } from "@/lib/content";

export const metadata: Metadata = { title: "About" };

export default function About() {
  return (
    <div className="px-6 pb-24 pt-32 md:px-12">
      <h1 className="mb-12 text-5xl font-semibold tracking-tight md:text-7xl">About</h1>
      
      <Row title="Who I Am">
        <p>
          I'm naturally curious, with interests that extend well beyond technology. 
          I've always enjoyed understanding how things work, questioning existing ideas 
          and exploring subjects ranging from mathematics and astronomy to psychology, 
          philosophy and human behaviour. I've never been particularly good at limiting my curiosity to one field.
          <span className="paragraph-gap" />
          Programming gives me a similar outlet for that curiosity: the freedom to experiment, think analytically 
          and turn ideas into something more tangible. I'm ambitious about what I enjoy taking on projects 
          that challenge what I know and give me an opportunity to explore new possibilities.
          <span className="paragraph-gap" />
          Outside engineering, I've participated in over 12 stage productions and two street plays, 
          and worked as an actor in Netflix's 2020 film, "<em>What Are the Odds?</em> ". 
          I'm also a poetry enthusiast, having written over 20 poems, some of which I've shared on my blog.
        </p>
      </Row>
      
      <Row title="Education">
        <div className="education-entry"> {/*School */}
          <h3 className="education-heading"> {/*School Name */}
            Dayanand Anglo-Vedic Public School (DAV)
          </h3>

          <div className="education-details"> {/*Class Details */}
            <p>
              <strong>Class 10: 93.3%</strong> | Mathematics:{" "}
              <strong>100/100</strong> | Sanskrit: <strong>100/100</strong>
            </p>
            <p><strong>Class 12: 89.6%</strong></p>

          </div>

          <p className="education-description">{/*School Description */}
            I was academically inclined, particularly towards mathematics.
            I participated in Mathematics Olympiads and the Homi Bhabha
            Olympiad. At DAVMUN, I received the{" "}
            <strong>Best Delegate award in DISEC</strong> and later headed
            the committee.
          </p>
        </div>

        <div className="education-entry"> {/*College */}
          <h3 className="education-heading"> {/*College Name */}
            Bachelor of Engineering (B.E.) in Information Technology
          </h3>

          <div className="education-details"> {/*College Details */}
            <p>
              <strong>
                International Institute of Information Technology (I²IT), Pune | SPPU | 2026</strong>
            </p>
            <p>
              <strong>CGPA: 7.82/10</strong> |{" "}
              <strong>Final-year SGPA:  9.07/10</strong>
            </p>
            <p>
              <strong>First Class with Distinction</strong> |{" "}
              <strong>Honors in Data Science</strong>
            </p>
          </div>

          <p className="education-description"> {/*College Description */}
            I chose Information Technology to focus on programming and software development,
            while my interest in mathematics led me towards Data Science and AI/ML.
            At I²IT, I served as{" "}
            <strong>Marketing Head at FESA</strong>, overseeing marketing,
            social media and campus promotions. I also co-authored a
            research paper,{" "}
            <a href="https://www.ijnrd.org/papers/IJNRD2604531.pdf" className="text-blue-400 underline underline-offset-4">
              <em>Early Alzheimer's Screening with Affordable ML Approach</em>
            </a>
            , published in International Journal of Novel Research and Development (IJNRD) in April 2026.
          </p>
        </div>
      </Row>

      <Row title="Technical Interests">
        <p>
          What interests me about technology is how much lies beneath the surface. 
          The deeper I explore a concept, the more layers, connections and 
          possibilities I discover.
          <span className="paragraph-gap" />
          I'm particularly interested in software engineering and building complete 
          systems, from their underlying architecture and data management to the 
          interfaces people interact with. I'm drawn to both the engineering that 
          makes a system work and the design that makes it useful.
          <span className="paragraph-gap" />
          Artificial Intelligence and Machine Learning fascinate me for their 
          mathematical foundations as much as their possibilities. There's something almost 
          like wizardry in a computer's ability to interpret language, understand 
          context and respond meaningfully. I'm especially intrigued by systems that 
          go beyond generating responses to using tools, interacting with their 
          environment and carrying out tasks.
          <span className="paragraph-gap" />
          I'm also fascinated by interconnected systems: how devices, applications 
          and larger infrastructures coordinate, share information and work together. 
          From seamless interaction between everyday devices or the 
          engineering behind systems, Its fascinating what becomes possible 
          when individual components work as one.
        </p>
      </Row>

      <Row title="Development Philosophy">
        <p>
          A problem statement tells me what needs to be built, but not necessarily why someone would use it. 
          I look beyond the stated requirements to understand the need, the people it serves, the alternatives 
          available and what would make this solution worth choosing.
          <span className="paragraph-gap" />
          I enjoy exploring what more an application could offer, 
          particularly features that improve convenience, accessibility and the overall experience. 
          But more functionality doesn't necessarily mean a better product. There is always something more 
          that could be added; the real question is what actually needs to be there. 
          Finding that balance is just as important as deciding what to build.
          <span className="paragraph-gap" />          
          I use AI to explore ideas and accelerate development, from exploring ideas to accelerating 
          implementation. Its initial output, however, is only a starting point. I make the architectural 
          and design decisions, question the technologies and approaches being used, evaluate the generated 
          code and refine the application as it takes shape. I want to understand what I'm building, 
          not simply accept what has been generated.
          <span className="paragraph-gap" />
          I also pay close attention to what happens beyond the intended path: how the application behaves, 
          where things can go wrong and whether the code can be understood, maintained and extended. 
          When something breaks, I prefer to understand why before attempting to fix it.
          <span className="paragraph-gap" />
          My approach is shaped by interests beyond technology. Poetry has made me conscious of 
          flow and sequence, while psychology has given me a greater appreciation of how people think 
          and interact with things. More broadly, I believe the way we think, the experiences we accumulate 
          and the subjects we expose ourselves to influence what we create. I don't see creativity and logical 
          thinking as opposing forces; they often work together in shaping what we imagine and eventually build.
        </p>
      </Row>
    </div>
  );
}
