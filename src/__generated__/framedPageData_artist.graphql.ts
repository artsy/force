/**
 * @generated SignedSource<<3ddb09c5ddef63306a3e4e0f970e8d47>>
 * @lightSyntaxTransform
 * @nogrep
 */

/* tslint:disable */
/* eslint-disable */
// @ts-nocheck

import { ReaderInlineDataFragment } from 'relay-runtime';
import { FragmentRefs } from "relay-runtime";
export type framedPageData_artist$data = {
  readonly coverArtwork: {
    readonly " $fragmentSpreads": FragmentRefs<"framedPageData_artwork">;
  } | null | undefined;
  readonly href: string | null | undefined;
  readonly name: string | null | undefined;
  readonly nationality: string | null | undefined;
  readonly slug: string;
  readonly " $fragmentType": "framedPageData_artist";
};
export type framedPageData_artist$key = {
  readonly " $data"?: framedPageData_artist$data;
  readonly " $fragmentSpreads": FragmentRefs<"framedPageData_artist">;
};

const node: ReaderInlineDataFragment = {
  "kind": "InlineDataFragment",
  "name": "framedPageData_artist"
};

(node as any).hash = "45b252c6c5df21b1bfe049eec772b429";

export default node;
