import * as React from "react";
import { StaticImage } from "gatsby-plugin-image";

import {
  container,
  globalMissionImgContainer,
  globalMissionContainer,
  globalMissionContext,
  globalMission,
  statementContainer,
  buttonContainer,
} from "../../../css/partners.module.css";
import { SecondaryButtonLink } from "../../Button";
import { HighlightedParagraph } from "../../shared/highlightedParagraph";

const Partners = () => (
  <div className={container}>
    <div className={globalMissionImgContainer}>
      <div>
        {/* Fills its column like the banner below it: 540px from lg, the page's content width below */}
        <StaticImage
          src="../../../images/about-hmi.jpg"
          alt="HMCC members in red t-shirts on a missions trip in Peru, teaching and doing activities with children at tables"
          layout="fullWidth"
          sizes="(min-width: 1024px) 540px, (min-width: 768px) calc(100vw - 112px), calc(100vw - 32px)"
        />
      </div>
    </div>
    <div className={statementContainer}>
      <div className="subheading">Our Partners</div>
      <h2>Harvest Mission International (HMI)</h2>
      <HighlightedParagraph>
        <p>
          As Christ has called us to{" "}
          <span>’make disciples of all nations’</span> (Matthew 28:19), we value
          the importance of the local church making an impact in its surrounding
          community for the Gospel of Jesus Christ. Similar to the early church
          seen in the Book of Acts, we believe in doing{" "}
          <span>missions through planting churches</span>.
        </p>
        <p>
          {" "}
          It is our desire to establish and raise up visible local bodies of
          Christ’s followers who are witnesses to their own communities.
          Specifically, we seek to target{" "}
          <span>cities with viable college campuses</span> as students are the
          future leaders of our world. As a church reaches a campus, we believe
          that it will begin to impact the community, the city, and ultimately,
          the nations.
        </p>
        <p>
          Currently HMI is involved in short-term projects both locally and
          internationally.
        </p>
      </HighlightedParagraph>
      <div className={buttonContainer}>
        <SecondaryButtonLink hasArrow={true} to={"/about/hmi"}>
          More Info
        </SecondaryButtonLink>
      </div>
    </div>
    <div className={globalMissionContainer}>
      <div className={globalMissionContext}>
        <div className={globalMission}>
          <h3>Our Global Mission</h3>
          <p>
            <span>Multiplying churches</span> in campuses and cities{" "}
            <span>to transform the next generation</span> among the nations.
          </p>
        </div>
      </div>
    </div>
  </div>
);

export default Partners;
