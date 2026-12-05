import {FC} from 'react';

import {IconProps} from '../components/Icon/Icon';

export interface HomepageMeta {
  title: string;
  description: string;
  ogImageUrl?: string;
  twitterCardType?: 'summary' | 'summary_large_image';
  twitterTitle?: string;
  twitterSite?: string;
  twitterCreator?: string;
  twitterDomain?: string;
  twitterUrl?: string;
  twitterDescription?: string;
  twitterImageUrl?: string;
}

/**
 * One bar in the career trace. Roles are employment; projects are part-time side work.
 * Dates are `YYYY-MM`; `end: null` means the span is still running.
 */
export type SpanKind = 'role' | 'project';

export interface Span {
  id: string;
  kind: SpanKind;
  title: string;
  org: string;
  /** Period exactly as the CV words it, shown to visitors. */
  period: string;
  start: string;
  end: string | null;
  location?: string;
  note?: string;
  bullets: string[];
  /** Skill names (must match `skillGroups` entries) this span used. */
  tags: string[];
}

export interface SkillGroup {
  name: string;
  skills: string[];
}

export interface Credential {
  title: string;
  issuer: string;
  year: string;
}

export interface Testimonial {
  name: string;
  text: string;
}

export interface Social {
  label: string;
  Icon: FC<IconProps>;
  href: string;
}
