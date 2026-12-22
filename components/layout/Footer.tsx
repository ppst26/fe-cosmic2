"use client";

import { useInFeatureChrome } from "./FeatureChromeContext";
import { MemberFooter } from "./MemberFooter";

export const Footer = () => (useInFeatureChrome() ? null : <MemberFooter />);
