import Head from "next/head";
import { FC } from "react";
import { Header } from "./header";
import { PageFooter } from "./pageFooter";

type Props = {
  children: React.ReactNode;
};

const PageLayout: FC<Props> = ({ children }) => {
  return (
    <>
      <Head>
        <title>Airly Studio</title>
        <meta name="description" content="The complete solution agency" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta
          property="og:image"
          content="https://airlystudio.com/website_thumbnail@1x.png"
        />
        <link rel="icon" href="/apple-icon.png" />
      </Head>
      <Header />
      <main className={["mt-[60px]"].join(" ")}>{children}</main>
      <PageFooter />
    </>
  );
};

export default PageLayout;
export * from "./header";
