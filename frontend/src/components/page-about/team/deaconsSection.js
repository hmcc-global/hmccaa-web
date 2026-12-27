import * as React from "react";
import { TeamHeading } from "./heading";
import Team from "../shared/team";
import TeamCard from "../shared/teamCard";

const DeaconsSection = ({ deacons = [] }) => {
  const deaconInfo = deacons
    .map(deacon => ({
      gatsbyImageData: deacon.Headshot?.file?.childImageSharp?.gatsbyImageData,
      imgAlt: deacon.Headshot?.alternativeText,
      name: deacon.DisplayName,
      email: deacon.Email,
      ministries: deacon.focus_areas?.map(fa => fa.FocusArea) || [],
    }))
    .sort((a, b) => a.name.localeCompare(b.name));

  return (
    <div className="max-w-container w-full flex flex-col items-center gap-y-5 lg:gap-y-[3.75rem]">
      <TeamHeading title="Meet Our Deacons"></TeamHeading>
      <Team className="max-w-[36.25rem] lg:max-w-none gap-x-5">
        {deaconInfo.map((item, index) => (
          <TeamCard
            info={item}
            key={`team-deacon-${index + 1}`}
            customClassName={{
              container: "",
              h3: "text-lg lg:text-xl",
            }}
          />
        ))}
      </Team>
    </div>
  );
};

export default DeaconsSection;
