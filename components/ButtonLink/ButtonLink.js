import Link from "next/link";

export const ButtonLink = ({ destination, label }) => {
  return (
    <Link href={destination}>
      <button className="btn">{label}</button>
    </Link>
  );
};
