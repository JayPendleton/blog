import Link from "next/link";
import Image from "next/image";

export default function AboutPage() {
  return (
    <main className="page">
      <Link className="back" href="/">← Home</Link>

      <h1>About</h1>

      <p>Jay Pendleton</p>

     { /* <Image
      src=""
      alt="photo of jay"
      width={300}
      height={400}
      style={{
        borderRadius:"12px",
        objectFit: "cover",
      }}

      */}

      {/* <p className="page-description">
       I am a Data Analyst, Developer, and Integration Solutions Lead with experience building and supporting 
       AI solutions for organizational AI and analytics communities. My work combines data management, strategy, 
       and creativity to improve processes and user experiences. Previously, I’ve held roles in data product management, 
       data science, and technology recruiting. 
I earned my M.S. in Information Technology from North Carolina Agricultural and Technical State University 
and a B.S. in Business Administration from UNC Greensboro. I’m passionate about exploring how technology 
and self‑expression influence one another, and continuing to expand my expertise in both fields.

I plan to use this corner of the internet to share my learnings of technology and life. 
This platform is more than just a blog. It's a space where curiosity, creativity, and growth come together. 
I see technology as more than tools and systems. It's part of how we express ourselves, solve problems, 
and shape the world around us. By sharing what I learn and experience, 
I hope to spark inspiration and encourage others to explore where innovation meets identity. 
Maybe you'll even discover something new about yourself along the way.
      </p>

      <article className="article">
        <p>
          This site is a minimal archive for essays, notes, and projects. It is
          intentionally text-first, quiet, and direct.
        </p>

        <p>
          I am most interested in software that makes people more capable:
          systems that help decide, prioritize, reflect, and execute.
        </p>

        <h2>Contact</h2>
        <p>
          For inquiries, email{" "}
          <a href="mailto:jaypendleton07@gmail.com">jaypendleton07@gmail.com</a>.
        </p>
      </article> */}
    </main>
  );
}
