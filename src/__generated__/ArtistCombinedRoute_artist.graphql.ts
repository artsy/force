/**
 * @generated SignedSource<<109c7bded2d3011cb3b79e61deaa2c30>>
 * @lightSyntaxTransform
 * @nogrep
 */

/* tslint:disable */
/* eslint-disable */
// @ts-nocheck

import { ReaderFragment } from 'relay-runtime';
import { FragmentRefs } from "relay-runtime";
export type ArtistCombinedRoute_artist$data = {
  readonly artistSeries?: {
    readonly totalCount: number;
  } | null | undefined;
  readonly auctionResultsConnection?: {
    readonly edges: ReadonlyArray<{
      readonly node: {
        readonly __typename: "AuctionResult";
      } | null | undefined;
    } | null | undefined> | null | undefined;
  } | null | undefined;
  readonly currentShows?: {
    readonly totalCount: number | null | undefined;
  } | null | undefined;
  readonly fairBooths?: {
    readonly totalCount: number | null | undefined;
  } | null | undefined;
  readonly insights?: ReadonlyArray<{
    readonly __typename: "ArtistInsight";
  }>;
  readonly instagramHandle: string | null | undefined;
  readonly internalID: string;
  readonly related?: {
    readonly artistsConnection: {
      readonly edges: ReadonlyArray<{
        readonly node: {
          readonly __typename: "Artist";
        } | null | undefined;
      } | null | undefined> | null | undefined;
    } | null | undefined;
    readonly genes: {
      readonly edges: ReadonlyArray<{
        readonly node: {
          readonly __typename: "Gene";
        } | null | undefined;
      } | null | undefined> | null | undefined;
    } | null | undefined;
  } | null | undefined;
  readonly soloShows?: {
    readonly totalCount: number | null | undefined;
  } | null | undefined;
  readonly statuses?: {
    readonly auctionLots: boolean | null | undefined;
  } | null | undefined;
  readonly " $fragmentType": "ArtistCombinedRoute_artist";
};
export type ArtistCombinedRoute_artist$key = {
  readonly " $data"?: ArtistCombinedRoute_artist$data;
  readonly " $fragmentSpreads": FragmentRefs<"ArtistCombinedRoute_artist">;
};

const node: ReaderFragment = (function(){
var v0 = {
  "kind": "Literal",
  "name": "first",
  "value": 1
},
v1 = [
  (v0/*: any*/)
],
v2 = [
  {
    "alias": null,
    "args": null,
    "kind": "ScalarField",
    "name": "__typename",
    "storageKey": null
  }
],
v3 = {
  "kind": "Literal",
  "name": "first",
  "value": 0
},
v4 = {
  "kind": "Literal",
  "name": "isReference",
  "value": true
},
v5 = {
  "kind": "Literal",
  "name": "visibleToPublic",
  "value": false
},
v6 = [
  {
    "alias": null,
    "args": null,
    "kind": "ScalarField",
    "name": "totalCount",
    "storageKey": null
  }
];
return {
  "argumentDefinitions": [
    {
      "defaultValue": false,
      "kind": "LocalArgument",
      "name": "isArtistStoryEnabled"
    }
  ],
  "kind": "Fragment",
  "metadata": null,
  "name": "ArtistCombinedRoute_artist",
  "selections": [
    {
      "alias": null,
      "args": null,
      "kind": "ScalarField",
      "name": "internalID",
      "storageKey": null
    },
    {
      "alias": null,
      "args": null,
      "kind": "ScalarField",
      "name": "instagramHandle",
      "storageKey": null
    },
    {
      "condition": "isArtistStoryEnabled",
      "kind": "Condition",
      "passingValue": true,
      "selections": [
        {
          "alias": null,
          "args": null,
          "concreteType": "ArtistStatuses",
          "kind": "LinkedField",
          "name": "statuses",
          "plural": false,
          "selections": [
            {
              "alias": null,
              "args": null,
              "kind": "ScalarField",
              "name": "auctionLots",
              "storageKey": null
            }
          ],
          "storageKey": null
        },
        {
          "alias": null,
          "args": (v1/*: any*/),
          "concreteType": "AuctionResultConnection",
          "kind": "LinkedField",
          "name": "auctionResultsConnection",
          "plural": false,
          "selections": [
            {
              "alias": null,
              "args": null,
              "concreteType": "AuctionResultEdge",
              "kind": "LinkedField",
              "name": "edges",
              "plural": true,
              "selections": [
                {
                  "alias": null,
                  "args": null,
                  "concreteType": "AuctionResult",
                  "kind": "LinkedField",
                  "name": "node",
                  "plural": false,
                  "selections": (v2/*: any*/),
                  "storageKey": null
                }
              ],
              "storageKey": null
            }
          ],
          "storageKey": "auctionResultsConnection(first:1)"
        },
        {
          "alias": null,
          "args": [
            {
              "kind": "Literal",
              "name": "excludeBlanks",
              "value": true
            }
          ],
          "concreteType": "ArtistInsight",
          "kind": "LinkedField",
          "name": "insights",
          "plural": true,
          "selections": (v2/*: any*/),
          "storageKey": "insights(excludeBlanks:true)"
        },
        {
          "alias": "soloShows",
          "args": [
            {
              "kind": "Literal",
              "name": "atAFair",
              "value": false
            },
            (v3/*: any*/),
            (v4/*: any*/),
            {
              "kind": "Literal",
              "name": "soloShow",
              "value": true
            },
            (v5/*: any*/)
          ],
          "concreteType": "ShowConnection",
          "kind": "LinkedField",
          "name": "showsConnection",
          "plural": false,
          "selections": (v6/*: any*/),
          "storageKey": "showsConnection(atAFair:false,first:0,isReference:true,soloShow:true,visibleToPublic:false)"
        },
        {
          "alias": "fairBooths",
          "args": [
            {
              "kind": "Literal",
              "name": "atAFair",
              "value": true
            },
            (v3/*: any*/),
            (v4/*: any*/),
            (v5/*: any*/)
          ],
          "concreteType": "ShowConnection",
          "kind": "LinkedField",
          "name": "showsConnection",
          "plural": false,
          "selections": (v6/*: any*/),
          "storageKey": "showsConnection(atAFair:true,first:0,isReference:true,visibleToPublic:false)"
        },
        {
          "alias": "artistSeries",
          "args": [
            (v3/*: any*/)
          ],
          "concreteType": "ArtistSeriesConnection",
          "kind": "LinkedField",
          "name": "artistSeriesConnection",
          "plural": false,
          "selections": (v6/*: any*/),
          "storageKey": "artistSeriesConnection(first:0)"
        },
        {
          "alias": "currentShows",
          "args": [
            (v3/*: any*/),
            {
              "kind": "Literal",
              "name": "status",
              "value": "running"
            }
          ],
          "concreteType": "ShowConnection",
          "kind": "LinkedField",
          "name": "showsConnection",
          "plural": false,
          "selections": (v6/*: any*/),
          "storageKey": "showsConnection(first:0,status:\"running\")"
        },
        {
          "alias": null,
          "args": null,
          "concreteType": "ArtistRelatedData",
          "kind": "LinkedField",
          "name": "related",
          "plural": false,
          "selections": [
            {
              "alias": null,
              "args": [
                (v0/*: any*/),
                {
                  "kind": "Literal",
                  "name": "kind",
                  "value": "MAIN"
                }
              ],
              "concreteType": "ArtistConnection",
              "kind": "LinkedField",
              "name": "artistsConnection",
              "plural": false,
              "selections": [
                {
                  "alias": null,
                  "args": null,
                  "concreteType": "ArtistEdge",
                  "kind": "LinkedField",
                  "name": "edges",
                  "plural": true,
                  "selections": [
                    {
                      "alias": null,
                      "args": null,
                      "concreteType": "Artist",
                      "kind": "LinkedField",
                      "name": "node",
                      "plural": false,
                      "selections": (v2/*: any*/),
                      "storageKey": null
                    }
                  ],
                  "storageKey": null
                }
              ],
              "storageKey": "artistsConnection(first:1,kind:\"MAIN\")"
            },
            {
              "alias": null,
              "args": (v1/*: any*/),
              "concreteType": "GeneConnection",
              "kind": "LinkedField",
              "name": "genes",
              "plural": false,
              "selections": [
                {
                  "alias": null,
                  "args": null,
                  "concreteType": "GeneEdge",
                  "kind": "LinkedField",
                  "name": "edges",
                  "plural": true,
                  "selections": [
                    {
                      "alias": null,
                      "args": null,
                      "concreteType": "Gene",
                      "kind": "LinkedField",
                      "name": "node",
                      "plural": false,
                      "selections": (v2/*: any*/),
                      "storageKey": null
                    }
                  ],
                  "storageKey": null
                }
              ],
              "storageKey": "genes(first:1)"
            }
          ],
          "storageKey": null
        }
      ]
    }
  ],
  "type": "Artist",
  "abstractKey": null
};
})();

(node as any).hash = "205f0a3bf0d4c094a68785aecf8152c6";

export default node;
