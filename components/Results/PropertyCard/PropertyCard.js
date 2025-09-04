import {
  faBathtub,
  faBed,
  faCar,
  faDog,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Image from "next/image";
import Link from "next/link";
import numeral from "numeral";

export const PropertyCard = ({
  title,
  destination,
  image,
  bedrooms,
  bathrooms,
  price,
  hasParking,
  petFriendly,
  alt,
}) => {
  return (
    <div className="flex flex-col items-center">
      <Link
        href={destination}
        className="border-2 border-slate-300 h-[420px] p-5 block bg-slate-100 hover:bg-slate-300"
      >
        <div className="img-container flex w-full h-[200px] overflow-hidden relative">
          <Image
            src={image}
            fill
            sizes="300px"
            className="object-cover"
            alt={alt ? alt : ""}
            priority
          />
        </div>
        <div className="mt-3 text-lg font-bold">{title}</div>
        <div className="text-lg">${numeral(price).format("0,0")}</div>
        <div className="flex justify-between text-sm mt-3">
          <div>
            <FontAwesomeIcon icon={faBathtub} />
            <span className="pl-2">{bathrooms} bathrooms</span>
          </div>
          <div>
            <FontAwesomeIcon icon={faBed} />
            <span className="pl-2">{bedrooms} bedrooms</span>
          </div>
        </div>
        {(!!hasParking || !!petFriendly) && (
          <div className="flex justify-between text-sm mt-3">
            <div>
              {!!hasParking && (
                <>
                  <FontAwesomeIcon icon={faCar} /> parking available
                </>
              )}
            </div>
            <div>
              {!!petFriendly && (
                <>
                  <FontAwesomeIcon icon={faDog} /> pet friendly
                </>
              )}
            </div>
          </div>
        )}
      </Link>
    </div>
  );
};
