import * as React from "react";

import Layout from "../../components/layout";
import Seo, { PageDescriptions } from "../../components/seo";
import { Breadcrumb } from "gatsby-plugin-breadcrumb";
import { PrimaryButtonLink } from "../../components/Button";
import { StaticImage } from "gatsby-plugin-image";
import "../../css/button-compnent.css";

const BaptismPage = ({ pageContext }) => {
  const {
    breadcrumb: { crumbs },
  } = pageContext;
  return (
    <Layout>
      <div className="content-padding-full pt-[1.375rem] lg:pt-10">
        <div className="max-w-container w-full flex flex-col gap-y-9 lg:gap-y-15 items-center">
          <Breadcrumb crumbs={crumbs} crumbSeparator=" > " />
          <h1 className="text-2xl lg:text-4xl font-semibold lg:font-bold leading-tighter mb-0 uppercase">
            Baptism
          </h1>
          <div className="gap-y-5 gap-x-15 flex flex-col lg:flex-row items-center lg:items-start">
            <div className="image-container lg:order-1">
              <StaticImage
                alt="Pastor baptizing a new believer in a water tank along with close friends nearby"
                src="../../images/baptism.jpg"
                width={580}
              />
            </div>
            <div className="content-container flex flex-col gap-y-5 lg:gap-y-10">
              <div className="text-base lg:text-lg">
                <p>
                  At HMCC, we believe that baptism is an important step in the
                  Christian faith as an outward expression of our inward faith.
                </p>
                <p>
                  Baptism represents a union with Jesus in his death and
                  resurrection, which is only possible through saving faith in
                  him. It is a response to the saving work of Christ and an
                  inward faith in the life of believer, but not a means of
                  salvation. Baptism allows the believer to publicly declare
                  their commitment to follow Jesus and to celebrate that with
                  their church community.
                </p>
                <p className="mb-0">
                  <span className="font-bold">
                    If you are interested in learning more about baptism or
                    becoming baptized
                  </span>
                  , please check our Events page for any upcoming{" "}
                  <span className="text-Accent-700 font-bold">
                    Baptism classes
                  </span>{" "}
                  or email us at{" "}
                  <span className="font-bold">annarbor@hmcc.net</span>
                </p>
              </div>
              <div className="flex btn-container-wide justify-center lg:justify-start">
                <PrimaryButtonLink to="/events" hasArrow={true}>
                  Events Page
                </PrimaryButtonLink>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export const Head = () => (
  <Seo title="Baptism" description={PageDescriptions["get-involved-baptism"]} />
);

export default BaptismPage;
