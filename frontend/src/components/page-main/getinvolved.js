import * as React from "react";
import { StaticImage } from "gatsby-plugin-image";
import Link from "../Link";

// StaticImage needs literal props, so each image is declared here and picked by key
const images = {
  belong: (
    <StaticImage
      src="../../images/about-belong.jpg"
      width={760}
      alt="A Life Group sharing a meal together"
      className="!absolute inset-0 h-full w-full"
    />
  ),
  believe: (
    <StaticImage
      src="../../images/about-believe.jpg"
      width={760}
      alt="A baptism during a Sunday Celebration"
      className="!absolute inset-0 h-full w-full"
    />
  ),
  become: (
    <StaticImage
      src="../../images/about-become.jpg"
      width={760}
      alt="Church members serving together"
      className="!absolute inset-0 h-full w-full"
    />
  ),
};

const linkClassName = "font-bold text-Accent-700 underline";

const steps = [
  {
    key: "belong",
    heading: "Belong.",
    background: "bg-[#CCEDFE]",
    lead: "Belong in a biblical community of grace and truth.",
    links: [
      {
        prefix: "New to HMCC?",
        text: "Start Here",
        suffix: "!",
        href: "https://forms.gle/iyWherd9YBMySJCx8",
        external: true,
      },
      {
        prefix: "Join a",
        text: "Life Group",
        href: "/get-involved/lifegroups",
      },
    ],
  },
  {
    key: "believe",
    heading: "Believe.",
    background: "bg-[#F8F4BD]",
    lead: "Believe in the gospel and commit to the church.",
    links: [
      {
        prefix: "More on",
        text: "Membership",
        href: "/get-involved/membership",
      },
      { prefix: "More on", text: "Baptism", href: "/get-involved/baptism" },
      { prefix: "More on", text: "Church Gatherings", href: "/events" },
    ],
  },
  {
    key: "become",
    heading: "Become.",
    background: "bg-[#FDE3ED]",
    lead: "Become a disciple who seeks Jesus, serves, and is sent.",
    links: [
      {
        prefix: "Join a",
        text: "Ministry Team",
        href: "/get-involved/ministryteams",
      },
      {
        prefix: "Our",
        text: "Mission Opportunities",
        href: "/get-involved/missions",
      },
    ],
  },
];

const GetInvolved = () => (
  <div className="flex max-w-container w-full justify-center">
    <div className="w-full flex flex-col gap-y-10 items-center">
      <div className="text-center">
        <div className="subheading">Get Involved</div>
        <h2>Take It Step by Step</h2>
      </div>
      <div className="flex flex-col md:flex-row gap-5 w-full max-w-[1180px] justify-center">
        {steps.map(({ key, heading, background, lead, links }) => (
          <div key={key} className="flex flex-col md:flex-1">
            <div className="relative aspect-[3/2] md:aspect-[380/238] flex items-center justify-center overflow-hidden">
              {images[key]}
              <h3 className="relative font-merriweather text-[2rem] md:text-[2.5rem] font-bold normal-case text-Shades-0 leading-tighter mb-0">
                {heading}
              </h3>
            </div>
            <div
              className={`${background} flex-1 px-8 py-8 text-Shades-100 font-nunito`}
            >
              <p className="font-bold text-[1.25rem] leading-normal mb-4">
                {lead}
              </p>
              <ul className="list-disc pl-6 mb-0 flex flex-col gap-y-3 text-[1.25rem] leading-normal font-normal">
                {links.map(({ prefix, text, suffix, href, external }) => (
                  <li key={text}>
                    {prefix}{" "}
                    {external ? (
                      <Link href={href} className={linkClassName}>
                        {text}
                      </Link>
                    ) : (
                      <Link to={href} className={linkClassName}>
                        {text}
                      </Link>
                    )}
                    {suffix}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </div>
  </div>
);

export default GetInvolved;
