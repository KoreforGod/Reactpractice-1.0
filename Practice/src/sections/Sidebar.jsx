// import { ChevronsRight } from "lucide";

export const Sidebar = () => {
  return (
    <>
      <div
        className="
            bg-background
            md:max-h-screen  
            md:float-right
            md:overflow-scroll
            md:w-1/2
            flex
            justify-center
            "
      >
        <div className="my-auto grid py-20 px-20 wrap">
          <div className="text-2 relative">
            <h1 className="text-active flex">
              ODESANYA KORETIMI{" "}
              <div className="bg-active w-1.5 h-1.5 rounded-full mx-2 my-auto" />
              THE JUNIOR DEVELOPER
            </h1>
          </div>
          <div>
            <h2 className="text-header font-serif">
              Software <br />
              <span>Engineer.</span>
            </h2>
          </div>
          <p className="writings text-header/60">
            Innovative senior software engineer with 3+ months of experience in
            developing simple web and mobile applications. Recognized for his
            simple designs, and expertise in Html and CSS. Passionate about
            fostering developer communities and driving technological
            advancements.
          </p>
          <br />
          <p className="writings text-header/60 mt-10">
            He works with a wide variety of technologies and frameworks
            including but not limited to HTML, CSS, JavaScript, TypeScript, PHP, 
            Python,React.js,Tailwind CSS ,Vite.
          </p>

          <div className="mt-18 arrangement">
            {/* <ChevronsRight /> */}
            <p>
              <a
                href="https://www.linkedin.com/in/oluwakoretimi-odesanya-00a0a6449?utm_source=share_via&utm_content=profile&utm_medium=member_android"
                className="writings text-header/60 hover:text-active"
              >
                LinkedIn
              </a>
            </p>
            <p>
              <a
                href="https://stackoverflow.com/users/33278358/oluwakoretimi-odesanya"
                className="writings text-header/60 hover:text-active"
              >
                StackOverflow
              </a>
            </p>
            {/* <p>
              <a
                href="#"
                className="writings text-header/60 hover:text-active"
              >
                Blog
              </a>
            </p> */}
            {/* <p>
              <a
                href="#"
                className="writings text-header/60 hover:text-active"
              >
                Codepen
              </a>
            </p> */}
            {/* <p>
              <a
                href="#"
                className="writings text-header/60 hover:text-active"
              >
                IMDB
              </a>
            </p> */}
            <p>
              <a
                href="https://github.com/KoreforGod"
                className="writings text-header/60 hover:text-active"
              >
                GitHub
              </a>
            </p>
            {/* <p>
              <a
                href="#"
                className="writings text-header/60 hover:text-active"
              >
                CodersRank
              </a>
            </p> */}
            <p>
              <a
                href="https://x.com/Koretimi_on_God"
                className="writings text-header/60 hover:text-active"
              >
                Twitter
              </a>
            </p>
            <p>
              <a href="koretimiodesanya@gmail.com" className="writings text-header/60 hover:text-active">
                Email
              </a>
            </p>
            {/* <p>
              <a
                href="#"
                className="writings text-header/60 hover:text-active"
              >
                Resume
              </a>
            </p> */}
          </div>

          <div className="mt-15">
            <p className="text-header">Copyright © 2026, Odesanya Koretimi.</p>
          </div>
        </div>
      </div>
    </>
  );
};
