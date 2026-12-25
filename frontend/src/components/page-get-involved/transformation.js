import { StaticImage } from "gatsby-plugin-image";
import * as React from "react";
import { SecondaryButtonLink } from "../Button";

const Transformation = () => (
  <div className="max-w-container w-full flex flex-col md:flex-row content-image gap-y-5 lg:items-center">
    <div className="max-w-[26.25rem] md:max-w-none image-container">
      <StaticImage
        src="../../images/transformation-classes.jpg"
        alt="A man teaching a class of students in a room with a microphone and PowerPoint slides"
      />
    </div>
    <div className="content-container flex flex-col gap-y-5">
      <div className="flex flex-col">
        <div className="subheading">Transformation Classes</div>
        <h2>Dig Deeper.</h2>
      </div>
      <div className="flex flex-col text-base md:text-lg">
        <p>
          Transformation classes dive deeper into some fundamentals of our faith
          - such as what it means to be a disciple of Christ, how to break free
          from our past, or how to spread God&apos;s Word.
        </p>
      </div>
      <div className="lg:flex">
        <SecondaryButtonLink to="/get-involved/transformation">
          More Info
        </SecondaryButtonLink>
      </div>
    </div>
  </div>
);

export default Transformation;
