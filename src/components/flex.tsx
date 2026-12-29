import { HTMLAttributes, ReactNode } from "react";

type FlexProps = {
  children: ReactNode;
  className?: string;
};
export const Flex = ({ children, className, ...rest }: FlexProps) => {
  return (
    <div className={[`flex`, className].join(" ")} {...rest}>
      {children}
    </div>
  );
};

interface FlexColumnProps extends HTMLAttributes<HTMLDivElement> {}

export const FlexColumn = ({
  children,
  className,
  ...rest
}: FlexColumnProps) => {
  return (
    <div className={[`flex flex-col`, className].join(" ")} {...rest}>
      {children}
    </div>
  );
};
