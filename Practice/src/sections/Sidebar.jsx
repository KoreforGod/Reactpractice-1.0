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
            Innovative senior software engineer with 7+ years of experience in
            developing cutting-edge web and mobile applications. Recognized for
            technical leadership, mentoring capabilities, and expertise in
            JavaScript, PHP, and Dart. Passionate about fostering developer
            communities and driving technological advancements.
          </p>
          <p className="writings text-header/60">
            He works with a wide variety of technologies and frameworks
            including but not limited to HTML, CSS, JavaScript, TypeScript, PHP,
            Dart, Python, C#, Laravel, FilamentPHP, Livewire, Symfony,
            WordPress, GoFiber, Adonis.js, Nest.js, React.js, Vue.js, Next.js,
            Nuxt.js, Tailwind CSS, Alpine.js, jQuery, Flutter, Masonite,
            ASP.NET, MySQL, PostgreSQL, SQLite, Firebase, Convex, MongoDB,
            Memcached, Redis, Linux, GraphQL, WebSocket, OpenAPI/Swagger,
            JSON:API, Git, Docker, Kubernetes, AWS, Google Cloud Platform,
            Digital Ocean, CPanel, Parcel, Vite, Webpack, Agile, Scrum, &
            Test-Driven Development (TDD).{" "}
          </p>

          <div className="mt-18 arrangement">
            {/* <ChevronsRight /> */}
            <p>
              <a
                href="https://www.linkedin.com/in/devhammed"
                className="writings text-header/60 hover:text-active"
              >
                LinkedIn
              </a>
            </p>
            <p>
              <a
                href="https://stackoverflow.com/users/8540949/hammed-oyedele"
                className="writings text-header/60 hover:text-active"
              >
                StackOverflow
              </a>
            </p>
            <p>
              <a
                href="https://hammed.dev/blog"
                className="writings text-header/60 hover:text-active"
              >
                Blog
              </a>
            </p>
            <p>
              <a
                href="https://codepen.io/devhammed"
                className="writings text-header/60 hover:text-active"
              >
                Codepen
              </a>
            </p>
            <p>
              <a
                href="https://www.imdb.com/user/p.swl3z5cdwikltb2ulfuwcvxgeu"
                className="writings text-header/60 hover:text-active"
              >
                IMDB
              </a>
            </p>
            <p>
              <a
                href="https://github.com/devhammed"
                className="writings text-header/60 hover:text-active"
              >
                GitHub
              </a>
            </p>
            <p>
              <a
                href="profile.codersrank.io/user/devhammed"
                className="writings text-header/60 hover:text-active"
              >
                CodersRank
              </a>
            </p>
            <p>
              <a
                href="https://x.com/devhammed"
                className="writings text-header/60 hover:text-active"
              >
                Twitter
              </a>
            </p>
            <p>
              <a href="" className="writings text-header/60 hover:text-active">
                Email
              </a>
            </p>
            <p>
              <a
                href="https://hammed.dev/resume.pdf"
                className="writings text-header/60 hover:text-active"
              >
                Resume
              </a>
            </p>
          </div>

          <div className="mt-15">
            <p className="text-header">Copyright © 2026, Hammed Oyedele.</p>
          </div>
        </div>
      </div>
    </>
  );
};
