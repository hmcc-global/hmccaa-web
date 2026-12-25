import * as React from "react";
import { StaticImage } from "gatsby-plugin-image";
import { SecondaryButtonLink } from "../Button";
import Link from "../Link";

const MapDetails = () => {
  return (
    // The parking note shares this width so it lines up with the map box
    <div className="flex flex-col gap-y-5 w-full lg:max-w-[73.75rem]">
      <div className="flex flex-col w-full text-center justify-center pt-5 bg-Primary-700 lg:flex-row lg:pt-0 lg:rounded-2xl">
        <div className="flex flex-col gap-5 pb-4 lg:gap-0 lg:flex-[0_0_18.25rem] xl:flex-[0_0_26.25rem] lg:px-4 xl:px-17 lg:py-11">
          <div className="flex flex-col gap-3 mb-8">
            <h5 className="text-base font-normal text-[#7AD1FF] uppercase">
              Harvest Mission <br /> Community Church
            </h5>
          </div>
          <div className="text-4xl font-bold leading-tighter text-Neutral-50 lg:mb-8 ">
            <h1 className="mb-0">
              Join us on <br /> Sunday
            </h1>
          </div>
          <h3 className="font-bold text-2xl text-Secondary-700 lg:mb-8">
            10 AM
          </h3>
          <div className="flex flex-col gap-1 lg:gap-2 lg:mb-4">
            <h5 className="font-medium text-lg text-Neutral-50">
              Transformation Center
            </h5>
            <h3 className="font-medium text-2xl text-Secondary-700">
              1001 E Huron St, <br /> Ann Arbor, MI 48104
            </h3>
          </div>
          <div className="flex justify-center w-auto">
            <SecondaryButtonLink
              hasArrow={true}
              className={"bg-Shades-0"}
              href="https://www.google.com/maps/place/Harvest+Mission+Community+Church/@42.2816338,-83.7372209,17z/data=!4m5!3m4!1s0x883cae6a77eef201:0xaf4019d9fc7aec8e!8m2!3d42.2816359!4d-83.7371982?hl=en&shorturl=1"
            >
              MAPS & DIRECTIONS
            </SecondaryButtonLink>
          </div>
        </div>
        <div className="lg:max-w-[47.5rem] py-2 lg:flex-[0_1_auto] lg:pr-[12px]">
          <div className="lg:w-full h-full lg:overflow-hidden lg:rounded-tr-2xl lg:rounded-br-2xl border-[#D0E3ED] border-solid border-y-0 lg:border-y-[8px] border-x-[14px] bg-[#D0E3ED]">
            <StaticImage
              src="../../images/connect-updated-map-parking.png"
              alt="Map to Harvest Mission Community Church and parking locations, located between East Huron Street and East Ann Street, showing free street parking on E Ann St and N Ingalls St, reserved church parking on E Ann St, Sunday free parking at Dental School Parking Structure on Fletcher St and E Washington St, and pick-up and drop-off at Pharm School Loop"
              // Flat graphic with text: WebP rings around edges at any quality, while a
              // palette PNG is effectively lossless and smaller
              formats={["auto"]}
              quality={100}
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>
      <p className="mb-0 px-4 lg:px-0 text-left text-lg leading-relaxed text-Neutral-800">
        ***Street parking tends to fill up quickly, especially on Sunday
        mornings. If you arrive around 10:00 a.m., we recommend heading directly
        to the Dental School Parking Structure. U-M students and employees can
        also use this{" "}
        <Link
          href="https://umich.aimsparking.com/"
          className="font-medium text-Primary-500 underline"
        >
          link
        </Link>{" "}
        and select “Purchase Permit” to obtain a free parking permit for
        designated U-M parking lots on Fridays through Sundays.
      </p>
    </div>
  );
};

export default MapDetails;
