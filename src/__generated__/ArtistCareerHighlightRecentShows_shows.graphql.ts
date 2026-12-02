/**
 * @generated SignedSource<<7da86dd08252ebd9d54b06a2dbca9fd7>>
 * @lightSyntaxTransform
 * @nogrep
 */

/* tslint:disable */
/* eslint-disable */
// @ts-nocheck

import { ReaderFragment } from 'relay-runtime';
import { FragmentRefs } from "relay-runtime";
export type ArtistCareerHighlightRecentShows_shows$data = {
  readonly edges: ReadonlyArray<{
    readonly node: {
      readonly fair: {
        readonly name: string | null | undefined;
      } | null | undefined;
      readonly name: string | null | undefined;
      readonly partner: {
        readonly name?: string | null | undefined;
      } | null | undefined;
      readonly startAt: string | null | undefined;
    } | null | undefined;
  } | null | undefined> | null | undefined;
  readonly " $fragmentType": "ArtistCareerHighlightRecentShows_shows";
};
export type ArtistCareerHighlightRecentShows_shows$key = {
  readonly " $data"?: ArtistCareerHighlightRecentShows_shows$data;
  readonly " $fragmentSpreads": FragmentRefs<"ArtistCareerHighlightRecentShows_shows">;
};

const node: ReaderFragment = (function(){
var v0 = {
  "alias": null,
  "args": null,
  "kind": "ScalarField",
  "name": "name",
  "storageKey": null
},
v1 = [
  (v0/*: any*/)
];
return {
  "argumentDefinitions": [],
  "kind": "Fragment",
  "metadata": null,
  "name": "ArtistCareerHighlightRecentShows_shows",
  "selections": [
    {
      "alias": null,
      "args": null,
      "concreteType": "ShowEdge",
      "kind": "LinkedField",
      "name": "edges",
      "plural": true,
      "selections": [
        {
          "alias": null,
          "args": null,
          "concreteType": "Show",
          "kind": "LinkedField",
          "name": "node",
          "plural": false,
          "selections": [
            (v0/*: any*/),
            {
              "alias": null,
              "args": [
                {
                  "kind": "Literal",
                  "name": "format",
                  "value": "YYYY"
                }
              ],
              "kind": "ScalarField",
              "name": "startAt",
              "storageKey": "startAt(format:\"YYYY\")"
            },
            {
              "alias": null,
              "args": null,
              "concreteType": null,
              "kind": "LinkedField",
              "name": "partner",
              "plural": false,
              "selections": [
                {
                  "kind": "InlineFragment",
                  "selections": (v1/*: any*/),
                  "type": "ExternalPartner",
                  "abstractKey": null
                },
                {
                  "kind": "InlineFragment",
                  "selections": (v1/*: any*/),
                  "type": "Partner",
                  "abstractKey": null
                }
              ],
              "storageKey": null
            },
            {
              "alias": null,
              "args": null,
              "concreteType": "Fair",
              "kind": "LinkedField",
              "name": "fair",
              "plural": false,
              "selections": (v1/*: any*/),
              "storageKey": null
            }
          ],
          "storageKey": null
        }
      ],
      "storageKey": null
    }
  ],
  "type": "ShowConnection",
  "abstractKey": null
};
})();

(node as any).hash = "721b26d78a36e9e77a6dc164a9a1cb7a";

export default node;
