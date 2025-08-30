import { ButtonLink } from "components/ButtonLink";

export const CallToActionButton = ({ buttonLabel, destination, align }) => {
  const alignMap = {
    left: "text-align",
    center: "text-center",
    right: "text-right",
  };
  return (
    <div className={alignMap[align]}>
      {/* use the button component */}
      <ButtonLink destination={destination} label={buttonLabel} align={align} />
    </div>
  );
};
