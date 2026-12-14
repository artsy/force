/**
 * @generated SignedSource<<7684f01aea02780f16357dd5bffa37e4>>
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
  readonly date: string | null | undefined;
  readonly href: string | null | undefined;
  readonly image: {
    readonly aspectRatio: number;
    readonly height: number | null | undefined;
    readonly url: string | null | undefined;
    readonly width: number | null | undefined;
  } | null | undefined;
  readonly isAcquireable: boolean | null | undefined;
  readonly isForSale: boolean | null | undefined;
  readonly isInquireable: boolean | null | undefined;
  readonly isOfferable: boolean | null | undefined;
  readonly isSold: boolean | null | undefined;
  readonly partner: {
    readonly name: string | null | undefined;
  } | null | undefined;
  readonly saleMessage: string | null | undefined;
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

(node as any).hash = "080ed5aa03dd01e15a14a273e1dfa9e4";

export default node;
