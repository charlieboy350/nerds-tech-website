"use client";

import dynamic from "next/dynamic";

/**
 * Next.js ships the root not-found file's client code with every page on the
 * site. Loading the drawing on demand keeps it out of the pages that exist;
 * it is still rendered on the server when a 404 is shown.
 */
const LazyUnplugged404 = dynamic(() => import("./Unplugged404"));

export default LazyUnplugged404;
