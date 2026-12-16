/**
 * @generated SignedSource<<074ed7279ef69a101d38a29035ce9d0d>>
 * @lightSyntaxTransform
 * @nogrep
 */

/* tslint:disable */
/* eslint-disable */
// @ts-nocheck

import { ReaderFragment } from 'relay-runtime';
import { FragmentRefs } from "relay-runtime";
export type HomeApp_me$data = {
  readonly framed: {
    readonly year: number;
  } | null | undefined;
  readonly " $fragmentType": "HomeApp_me";
};
export type HomeApp_me$key = {
  readonly " $data"?: HomeApp_me$data;
  readonly " $fragmentSpreads": FragmentRefs<"HomeApp_me">;
};

const node: ReaderFragment = {
  "argumentDefinitions": [],
  "kind": "Fragment",
  "metadata": null,
  "name": "HomeApp_me",
  "selections": [
    {
      "alias": null,
      "args": [
        {
          "kind": "Literal",
          "name": "year",
          "value": 2026
        }
      ],
      "concreteType": "Framed",
      "kind": "LinkedField",
      "name": "framed",
      "plural": false,
      "selections": [
        {
          "alias": null,
          "args": null,
          "kind": "ScalarField",
          "name": "year",
          "storageKey": null
        }
      ],
      "storageKey": "framed(year:2026)"
    }
  ],
  "type": "Me",
  "abstractKey": null
};

(node as any).hash = "785f68939848b764a33da5c27d81f47a";

export default node;
