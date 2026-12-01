import { useState } from "react";
import Image from "next/image";

const Experience = () => {
  const resumeData = [
    {
      id: "mcgill",
      logoAlt: "McGill University logo",
      logoSrc: "/static/img/thumbs/mcgill.png",
      title: "Software Developer",
      company: (
        <a href="https://www.mcgill.ca/" target="_blank">
          McGill University
        </a>
      ),
      location: "Montreal, QC",
      date: "Apr 2024 - Present",
      time: "Full Time",
      description: (
        <>
          <ul>
            <li>
              <b>Senior Full-stack / Infrastructure engineer</b> at McGill
              University, building and maintaining{" "}
              <b>high-uptime web platforms</b>, <b>data processing systems</b>,
              and <b>compute cluster infrastructure</b> used for large-scale
              astrophysical research.
            </li>
            <li>
              Improved reliability and performance of core <b>Python </b> /{" "}
              <b>Sanic APIs</b> and <b>MongoDB</b> by tracking down failure
              modes on multi-CPU nodes, hardening <b>Docker Swarm</b> configs,
              and load-testing with <b>Locust</b>, resulting in over <b>40%</b>{" "}
              fewer failed calls.
            </li>
            <li>
              Rebuilt the public <b>CHIME/FRB</b> website (
              <a
                href="https://www.chime-frb.ca"
                target="_blank"
                rel="noopener noreferrer"
              >
                chime-frb.ca
              </a>
              ) from scratch on <b>Next.js</b>, <b>PostgreSQL</b> and{" "}
              <b>Kubernetes</b>, opening <b>4,500+ fast radio bursts</b> to
              astronomers through searchable catalogs and a public API.
            </li>
            <li>
              Operating and scaling high-uptime <b>compute clusters</b>{" "}
              (petabyte-scale data flow): <b>containerized</b> legacy services,
              set up secure deployments with <b>Docker Secrets</b>,{" "}
              <b>Prometheus/Grafana</b> monitoring, automated backups/cron jobs,
              and recovery workflows for missing data and hardware issues (ZFS,
              disks, LDAP auth).
            </li>
            <li>
              <b>Led frontend work</b> on new features in <b>React</b> while
              maintaining and gradually deprecating <b>Vue 2</b>, <b>Django</b>,
              and other <b>legacy architecture</b>; migrated critical
              functionality into the newer platforms and documented it for
              non-technical stakeholders.
            </li>
          </ul>
        </>
      ),
    },
    {
      id: "afrokkstudio",
      logoAlt: "afrokk.studio logo",
      logoSrc: "/static/img/thumbs/afrokkstudio.png",
      title: "Founder & Lead Engineer",
      company: (
        <a
          href="https://afrokk.studio"
          target="_blank"
          rel="noopener noreferrer"
        >
          afrokk.studio
        </a>
      ),
      date: "May 2024 - Present",
      time: "Part Time",
      description: (
        <>
          <ul>
            <li>
              Founded <b>afrokk.studio</b>, a <b>boutique software studio</b>{" "}
              that partners with a handful of founders at a time to build their
              products <b>end to end</b>, across <b>fintech</b>,{" "}
              <b>healthcare</b>, <b>compliance</b> & <b>analytics</b>.
            </li>
            <li>
              <b>CTO</b> at{" "}
              <a
                href="https://www.seedja.com"
                target="_blank"
                rel="noopener noreferrer"
              >
                Seed Jamaica
              </a>
              , a digital microfinance company. Joined as a founding engineer,{" "}
              <b>rewrote the lending engine</b> with automated loan models, and
              grew the <b>loan portfolio</b> from <b>US$75K to US$135K</b>{" "}
              (+80%) in a year.
            </li>
            <li>
              Own <b>architecture and delivery</b> on every build: scope the
              roadmap with founders, lead small engineering teams from{" "}
              <b>prototype to production</b>, and keep products running after
              launch.
            </li>
            <li>
              Shipped <b>AI products</b> to production: <b>LLM</b> and{" "}
              <b>speech-to-text</b> pipelines, <b>RAG</b> and <b>embeddings</b>,
              document parsing, and <b>privacy-first</b> data handling for
              healthcare.
            </li>
          </ul>
        </>
      ),
    },
    {
      id: "yt",
      logoAlt: "xeetechcare YouTube channel logo",
      logoSrc: "/static/img/thumbs/yt.png",
      title: "Creative Development Manager",
      company: (
        <a href="https://www.xeetechcare.com/" target="_blank">
          xeetechcare
        </a>
      ),
      location: "Remote",
      date: "Mar 2019 - Present",
      time: "Part Time",
      description: (
        <>
          <ul>
            <li>
              Directing a thriving <b>1.7 million subscribers</b> YouTube
              channel to produce <b>tech content</b> for a worldwide audience.
            </li>
            <li>
              Managing partnerships with top-tier brands including{" "}
              <b>Samsung</b>, <b>Google</b>, <b>Chevrolet</b>, and more across
              diverse sectors.
            </li>
            <li>
              Generating over <b>3 million</b> monthly views by producing{" "}
              <b>2,000+</b> videos to date on emerging tech, spanning{" "}
              <b>smartphones</b>, <b>computers</b>, <b>electric vehicles</b>,
              and more.
            </li>
            <li>
              Engineered a <b>VueJS</b> channel website and an interactive
              Discord <b>Python chatbot</b> to boost community engagement.
            </li>
            <li>
              Enhanced views from <b>high CPM</b> regions by <b>40%</b> through
              SEO strategies, significantly boosting monetization potential.
            </li>
          </ul>
        </>
      ),
    },
    {
      id: "geeksultd",
      logoAlt: "GeeksULTD logo",
      logoSrc: "/static/img/thumbs/geeksultd.png",
      logoMono: true,
      title: "Co-Founder",
      company: "GeeksULTD",
      location: "Remote",
      date: "May 2016 - Feb 2019",
      time: "Part Time",
      description: (
        <>
          <ul>
            <li>
              Established and piloted <b>GeeksULTD.COM</b>, a{" "}
              <b>tech/gaming website</b> for <b>3+ years</b>.
            </li>
            <li>
              Achieved <b>2x</b> faster load times by optimizing{" "}
              <b>JavaScript</b> & <b>CSS</b> and integrating <b>CDN</b>{" "}
              technologies like <b>Cloudflare</b>.
            </li>
            <li>
              Authored <b>550+</b> articles and reviews related to{" "}
              <b>computers</b>,<b>technology</b>, and <b>gaming</b>, reaching{" "}
              <b>100K+</b> monthly viewers.
            </li>
            <li>
              Partnered with <b>Samsung</b>, <b>Logitech</b>, <b>MSi</b>, and
              more to publish <b>30+</b> product reviews and editorials.
            </li>
          </ul>
        </>
      ),
    },
  ];

  const [resumeCount, setResumeCount] = useState(3);
  const [hiddenExperiences, setHiddenExperiences] = useState(
    resumeData.length - resumeCount,
  );

  const handleLoadMore = () => {
    const remainingExperiences = resumeData.length - resumeCount;
    const increment = Math.min(1, remainingExperiences);
    setResumeCount(resumeCount + increment);
    setHiddenExperiences(remainingExperiences - increment);
  };

  return (
    <>
      <section
        id="experience"
        data-nav-tooltip="Experience"
        className="pp-section pp-scrollable section counter pb-5"
      >
        <div className="container">
          <div className="title">
            <h3>Experience.</h3>
          </div>
          <div className="resume-box">
            {resumeData.slice(0, resumeCount).map((experience) => (
              <div className="resume-row" key={experience.id}>
                <div className="row">
                  <div className="col-sm-3 col-md-3 col-xl-2">
                    <div className="rb-left">
                      <Image
                        src={experience.logoSrc}
                        alt={experience.logoAlt}
                        className={
                          experience.logoMono ? "rb-logo-mono" : undefined
                        }
                        width={350}
                        height={350}
                      />
                    </div>
                  </div>
                  <div className="col-sm-9 col-md-9 col-xl-10">
                    <div className="rb-right">
                      <h6>{experience.title}</h6>
                      <label>
                        {experience.company} |{" "}
                        {experience.location && <>{experience.location} | </>}
                        {experience.date}
                      </label>
                      {experience.time === "Full Time" && (
                        <label className="rb-time">
                          <b>{experience.time}</b>
                        </label>
                      )}
                      {experience.description}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="load-more-container">
            {hiddenExperiences > 0 && (
              <button className="load-more-btn" onClick={handleLoadMore}>
                <>
                  <i className="ti-angle-down"></i> Load More (
                  {hiddenExperiences})
                </>
              </button>
            )}
          </div>
        </div>
        <div className="pb-5"></div>
      </section>
    </>
  );
};

export default Experience;
