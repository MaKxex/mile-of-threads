"use client";

import { CloudShader } from "@/components/ui/cloud-shader";

export default function CloudShaderDemo() {
  return (
    // oxlint-disable-next-line solid/no-react-specific-props -- the component keeps the source's `className` prop.
    <CloudShader className="h-[40rem] w-full" />
  );
}
