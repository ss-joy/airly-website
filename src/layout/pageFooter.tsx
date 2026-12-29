import { Canvas, FooterCard, Typography } from "components";
import { padding } from "../constants";
import Image from "next/image";
import Link from "next/link"; //
import { Link as ScrollLink } from "react-scroll";
import Scroll from "react-scroll";

import { usePathname } from "next/navigation";
import { useRouter } from "next/router";
import { Flex, FlexColumn } from "components/flex";

export const PageFooter = () => {
  const pathname = usePathname();
  const router = useRouter();
  const scroller = Scroll.scroller;

  const scrollTarget = (target: string) =>
    scroller.scrollTo(target, { smooth: true, duration: 700, offset: -60 });

  const scrollToPage = async (target: string) => {
    if (pathname !== "/") {
      await router.push("/");
    }
    scrollTarget(target);
  };
  return (
    <Canvas
      containerClassName="2xl:w-[1264px]"
      classname="bg-main-lightBlue px-5 sm:px-[70px]"
    >
      <div
        id="contact_us"
        className={[
          "relative w-full mx-auto z-20 pt-[60px] 2xl:w-[1264px]",
          padding,
        ].join(" ")}
      >
        <div className="flex flex-col max-w-[585px] w-full gap-[13px] sm:gap-[6.3px] z-30 items-center 1xl:items-start mx-auto 1xl:mx-0">
          <div className="relative w-fit">
            <Typography
              variant="heading12"
              classname="text-main-deepBlue opacity-35 font-normal tracking-[-1.091px] 1xl:tracking-[-1.364px]"
            >
              Let’s Connect
            </Typography>
            <Image
              src={"/thunder@2x.png"}
              width={60}
              className="absolute -right-[55px] -top-[19px] 1xl:-top-[13px]"
              height={78}
              style={{ width: 60, height: 78 }}
              alt="hearth emoji"
              draggable={false}
            />
          </div>

          <Typography
            variant="heading11"
            classname="text-main-deepBlue text-center 1xl:text-start font-medium tracking-[-0.955px] sm:tracking-[-1.091px] 1xl:tracking-[-1.364px] leading-[100%] sm:leading-[114%] 1xl:leading-[110%] 1xl:w-[844px]"
          >
            Let us simplify the process of navigating the challenges in
            developing innovative digital products for you.
          </Typography>
        </div>
        <div className="h-[45px]" />
        <div className="flex gap-[37.5px] flex-wrap sm:flex-row justify-between sm:justify-center  1xl:justify-between">
          <FooterCard
            image={{
              path: "calendar@2x.png",
              width: 188,
              height: 112,
            }}
            title="Schedule a Meeting"
            desc="Let’s schedule a 15-minutes free consultation call. We are very eager to hear from you and collaborate."
            buttonText="schedule"
            type="meeting"
          />
          <FooterCard
            image={{
              path: "message@2x.png",
              width: 112,
              height: 112,
            }}
            title="Send Message"
            desc="Send us an in-site message and start a live chat."
            buttonText="message"
            type="message"
          />
          <FooterCard
            image={{
              path: "email&Phone@2x.png",
              width: 188,
              height: 112,
            }}
            title="Email & Phone"
            buttonText="Contact Now"
            desc="Send us an email about your project and we will get back to you as soon as possible."
            type="contact"
          />
        </div>

        <div className="flex mt-[33px] sm:mt-[45px] 1xl:mt-[54px]">
          <Flex className="gap-5 sm:gap-6 1xl:gap-[32.5px] flex-col sm:flex-row mx-auto items-center x:items-start">
            <div onClick={() => scrollToPage("design")}>
              <Typography
                classname="uppercase text-main-deepBlue font-medium cursor-pointer"
                variant="label2"
              >
                Design
              </Typography>
            </div>
            <div onClick={() => scrollToPage("development")}>
              <Typography
                classname="uppercase text-main-deepBlue font-medium cursor-pointer"
                variant="label2"
              >
                Development
              </Typography>
            </div>
            <div onClick={() => scrollToPage("marketing")}>
              <Typography
                classname="uppercase text-main-deepBlue font-medium cursor-pointer"
                variant="label2"
              >
                Marketing
              </Typography>
            </div>
            <div onClick={() => scrollToPage("clients")}>
              <Typography
                classname="uppercase text-main-deepBlue font-medium cursor-pointer"
                variant="label2"
              >
                Clients
              </Typography>
            </div>
            <div onClick={() => scrollToPage("Process")}>
              <Typography
                classname="uppercase text-main-deepBlue font-medium cursor-pointer"
                variant="label2"
              >
                Process
              </Typography>
            </div>
            <div onClick={() => scrollToPage("testmonials")}>
              <Typography
                classname="uppercase text-main-deepBlue font-medium cursor-pointer"
                variant="label2"
              >
                Testimonials
              </Typography>
            </div>
            <Link href="/career">
              <Typography
                classname="uppercase text-main-deepBlue font-medium cursor-pointer"
                variant="label2"
              >
                Career
              </Typography>
            </Link>
            <ScrollLink
              href="#contact_us"
              to={"contact_us"}
              spy={true}
              smooth={true}
              offset={-60}
              duration={500}
            >
              <Typography
                classname="uppercase text-main-deepBlue font-medium cursor-pointer"
                variant="label2"
              >
                Contact Us
              </Typography>
            </ScrollLink>
            <Link href="/policy">
              <Typography
                classname="uppercase text-main-deepBlue font-medium cursor-pointer"
                variant="label2"
              >
                Fulfillment Policy
              </Typography>
            </Link>
          </Flex>
        </div>
        <FlexColumn className="mb-[23px] sm:mb-[10.75px] gap-[15px] sm:gap-0">
          <div className="max-w-[322px] w-[206px] sm:w-full mx-auto text-center mt-[18px]">
            <Typography variant="body2" classname="text-main-deepBlue">
              Suite 4C Origin, Spring Gardens, Manchester, M2 2BQ, UK
            </Typography>
          </div>
          <div className="max-w-[322px] w-full mx-auto text-center">
            <Typography variant="body2" classname="text-main-deepBlue">
              44/A Judge Court Road, Cumilla, Bangladesh
            </Typography>
          </div>
        </FlexColumn>

        <div className="max-w-[477px] w-full mx-auto text-center mb-0 sm:mb-[20px] px-[28px] sm:px-0">
          <Typography variant="body3" classname="text-main-deepBlue">
            © 2014-2025 Airly Studio, LLC. All rights reserved. Trademarks and
            brands are the property of their respective owners.
          </Typography>
        </div>
        <Image
          src={"/footer@2x.png"}
          width={1080}
          height={351}
          style={{ width: 1080, height: 351 }}
          alt="footer"
          className="mx-auto hidden object-cover sm:block"
          draggable={false}
        />
      </div>
      <Image
        src={"/footer-mobile@2x.png"}
        width={360}
        height={335}
        style={{ width: 360, height: 335 }}
        alt="footer"
        className="mx-auto sm:hidden"
        draggable={false}
      />
    </Canvas>
  );
};
