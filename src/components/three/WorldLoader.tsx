"use client";

import dynamic from "next/dynamic";

// The 3D background loads after the page's first paint, so content appears faster.
const WorldBackdrop = dynamic(() => import("./WorldCanvas"), { ssr: false });

export default WorldBackdrop;