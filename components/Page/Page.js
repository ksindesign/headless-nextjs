import { BlockRenderer } from "components/BlockRenderer";
import { MainMenu } from "components/MainMenu";
import Head from "next/head";
import { useRouter } from "next/router";
import { useEffect, useState, useRef } from "react";

// import { useRouter } from "next/router";

export const Page = (props) => {
  const router = useRouter();
  const isHome = ["/"].includes(router.asPath);
  const mainRef = useRef(null);
  const [forceFullHeight, setForceFullHeight] = useState(false);

  useEffect(() => {
    if (!mainRef.current) return;

    const checkHeight = () => {
      const height = mainRef.current.offsetHeight;
      const viewportHeight = window.innerHeight;
      if (height < viewportHeight) {
        setForceFullHeight(true);
      }
    };

    // run once after mount + resize
    checkHeight();
    window.addEventListener("resize", checkHeight);

    return () => {
      window.removeEventListener("resize", checkHeight);
    };
  }, []);

  return (
    <>
      <Head>
        <title>Goodwell Estate</title>
        <meta name="description" content={props.seo.metaDesc} />
      </Head>
      <div>
        <MainMenu items={props.items} />
        <main
          ref={mainRef}
          className={!isHome ? "my-10" : ""}
          style={forceFullHeight ? { minHeight: "100vh" } : {}}
        >
          {" "}
          <BlockRenderer blocks={props.blocks} />
        </main>
        <footer className="flex h-[60px] bg-slate-700 text-white w-full justify-center items-center">
          ©︎ 2025 Goodwell Estate all rights reserved.
        </footer>
      </div>
    </>
  );
};
