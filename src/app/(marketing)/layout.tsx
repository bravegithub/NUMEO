import React from "react";

interface Props {
  children: React.ReactNode;
}

const MarketingLayout = ({ children }: Props) => {
  return (
    <div className="w-full relative">
      {children}
    </div>
  );
};

export default MarketingLayout;
