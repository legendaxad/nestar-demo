import withLayoutBasic from "@/libs/components/layout/LayoutBasic";
import { NextPage } from "next";
import { useState } from "react";

const Community: NextPage = () => {
  console.log("COMMUNITY COMPONENNT - PAGES ROUTER");
  const [title, setTitle] = useState<string>("Hi");
  return (
    <div>
      Community{" "}
      <button onClick={() => alert("Hi MIT")} style={{ margin: "15px" }}>
        PressIt
      </button>
    </div>
  );
};

export default withLayoutBasic(Community);
