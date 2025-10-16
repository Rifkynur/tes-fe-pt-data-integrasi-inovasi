import React, { ReactNode } from "react";

type ContainerProps = {
  children: ReactNode;
};

const Container = ({ children }: ContainerProps) => {
  return (
    <div className="p-4 min-h-screen md:p-6 max-w-[1920px] mx-auto">
      {children}
    </div>
  );
};

export default Container;
