import * as React from "react";
import { graphql } from "gatsby";

import Layout from "../../components/layout";
import Seo, { PageDescriptions } from "../../components/seo";
import Partners from "../../components/page-about/index/partners";
import Mission from "../../components/page-about/index/mission";
import Belief from "../../components/page-about/index/belief";
import Vision from "../../components/page-about/index/vision";
import BelongBelieveBecome from "../../components/page-about/index/belong-believe-become";
import LeadershipSection from "../../components/page-about/index/leadership";
import Feedback from "../../components/page-about/index/feedback";
import OurStory from "../../components/page-about/index/our-story";
import Banner from "../../components/shared/banner";

export const Head = () => (
  <Seo title="About" description={PageDescriptions.about} />
);

const AboutPage = ({ data: { strapiOurTeamPage } = {} }) => {
  const { Elders } = strapiOurTeamPage || {};
  return (
    <Layout>
      <Banner bgImage="bg-about bg-[center_top] ">About Us</Banner>
      <div className="content-padding-full">
        <OurStory />
      </div>
      {/* Mission, Belong/Believe/Become and Vision meet with no gap between them */}
      <div className="section-band">
        <Mission />
        <BelongBelieveBecome />
        <Vision />
      </div>
      <div className="content-padding-full">
        <LeadershipSection elders={Elders} />
        <Belief />
        <Partners />
      </div>
      <Feedback />
    </Layout>
  );
};

export default AboutPage;

export const pageQuery = graphql`
  query AboutPageQuery {
    strapiOurTeamPage {
      Elders {
        Role
        TeamMember {
          DisplayName
          Headshot {
            alternativeText
            file {
              childImageSharp {
                gatsbyImageData
              }
            }
          }
        }
      }
    }
  }
`;
