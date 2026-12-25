import * as React from "react";
import { HighlightedParagraph } from "../shared/highlightedParagraph";
import { SecondaryButtonLink } from "../Button";
import { mediaWrapper } from "../../css/media.module.css";
import OEmbedVideo from "../shared/oembed";

const TopLGSummary = ({ oembed }) => {
  return (
    <div className="flex flex-col gap-y-9 lg:gap-y-15">
      <h1 className="lg:text-center text-[2.5rem] font-bold mb-0">
        LIFE GROUPS
      </h1>

      <div className="flex flex-col lg:flex-row gap-y-5 content-image">
        <OEmbedVideo
          oembedString={oembed}
          defaultTitle="Video explaining what Life Group is all about"
          className={`${mediaWrapper} lg:order-1 text-center image-container`}
        />
        <div className="text-left content-container">
          <HighlightedParagraph className="text-lg">
            <p>
              In the Bible, Jesus talks about living an abundant life. The
              vision of Life Group is:{" "}
              <span>
                {" "}
                to experience the fullness of life in a Biblical community where
                the Gospel is radically lived out.{" "}
              </span>
              Life Groups seek to accomplish this by sharing our lives with one
              another within various life stages.
            </p>
            <p>
              More than just a weekly gathering, we believe that it is
              <span>
                {" "}
                an avenue to develop Christ-centered, genuine relationships for
                the greater empowerment of the body of Christ.
              </span>
            </p>
            <p>
              If you are new to our church, there is no better way to get a
              taste of who we are and what we believe in than to check out one
              of our Life Groups. Don&apos;t miss out this opportunity to
              experience the life-changing power of Biblical community.
            </p>
          </HighlightedParagraph>
          <div className="lg:flex lg:justify-start">
            <SecondaryButtonLink hasArrow={true} to="#lg-signups-anchor">
              CHECK OUT A LIFE GROUP
            </SecondaryButtonLink>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TopLGSummary;
