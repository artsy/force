/**
 * @generated SignedSource<<197d33d5afb252ef363ecaaaccf11aa7>>
 * @lightSyntaxTransform
 * @nogrep
 */

/* tslint:disable */
/* eslint-disable */
// @ts-nocheck

import { ReaderInlineDataFragment } from 'relay-runtime';
import { FragmentRefs } from "relay-runtime";
export type framedPageData_artwork$data = {
  readonly artistNames: string | null | undefined;
  readonly href: string | null | undefined;
  readonly image: {
    readonly aspectRatio: number;
    readonly height: number | null | undefined;
    readonly url: string | null | undefined;
    readonly width: number | null | undefined;
  } | null | undefined;
  readonly slug: string;
  readonly title: string | null | undefined;
  readonly " $fragmentType": "framedPageData_artwork";
};
export type framedPageData_artwork$key = {
  readonly " $data"?: framedPageData_artwork$data;
  readonly " $fragmentSpreads": FragmentRefs<"framedPageData_artwork">;
};

const node: ReaderInlineDataFragment = {
  "kind": "InlineDataFragment",
  "name": "framedPageData_artwork"
};

(node as any).hash = "7a8b8916b2e4e63a62f0550a4568b5db";

export default node;
