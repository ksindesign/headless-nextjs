import { ButtonLink } from "components/ButtonLink";
import Link from "next/link";
import { FaHouseUser, FaHeart } from "react-icons/fa";

export const MainMenu = () => {
  const items = [
    {
      id: 1,
      label: "Home",
      destination: "/",
    },
    {
      id: 2,
      label: "Selling",
      destination: "/selling",
      subMenuItems: [
        {
          id: 1,
          label: "Guide to selling",
          destination: "/guide-to-selling",
        },
        {
          id: 2,
          label: "Book a valuation",
          destination: "/book-a-valuation",
        },
      ],
    },
    {
      id: 3,
      label: "Buying",
      destination: "/buying",
      subMenuItems: [
        {
          id: 1,
          label: "Guide to buying",
          destination: "/guide-to-buying",
        },
        {
          id: 2,
          label: "All properties",
          destination: "/all-properties",
        },
      ],
    },
  ];

  const ctaBtn = {
    label: "Get in touch",
    destination: "/contact-us",
  };

  return (
    <header className="flex flex-wrap justify-between bg-slate-800 text-white px-5 h-[64px] sticky top-0 z-20 ">
      <Link href={"/"}>
        <div className="logo-container py-4 pl-5 text-yellow-400 flex flex-wrap gap-2">
          <FaHouseUser size={30} />
          <FaHeart size={30} />
        </div>
      </Link>
      <nav className="flex flex-1 justify-end">
        <ul className="flex flex-wrap gap-5 ">
          {items.map((item) => (
            <li
              key={item.id}
              className="hover:bg-slate-700 cursor-pointer relative group"
            >
              <Link key={item.id} href={item.destination} className="p-5 block">
                {item.label}
              </Link>

              {!!item.subMenuItems?.length && (
                <ul className="group-hover:block hidden bg-slate-800 text-right absolute right-0 top-full -mt-3">
                  {item.subMenuItems.map((subMenuItem) => (
                    <Link
                      key={subMenuItem.id}
                      href={item.destination + subMenuItem.destination}
                      className="block whitespace-nowrap p-5 hover:bg-slate-700"
                    >
                      <li> {subMenuItem.label}</li>
                    </Link>
                  ))}
                </ul>
              )}
            </li>
          ))}
          <li className="ml-3 my-auto">
            <ButtonLink destination={ctaBtn.destination} label={ctaBtn.label} />
          </li>
        </ul>
      </nav>
    </header>
  );
};
