/**
 * @generated SignedSource<<31e6bed230c3be8fd35db33c234c9898>>
 * @lightSyntaxTransform
 * @nogrep
 */

/* tslint:disable */
/* eslint-disable */
// @ts-nocheck

import { ReaderFragment } from 'relay-runtime';
import { FragmentRefs } from "relay-runtime";
export type ArtistOverview_artist$data = {
  readonly articlesConnection: {
    readonly totalCount: number | null | undefined;
  } | null | undefined;
  readonly artistSeries: {
    readonly totalCount: number;
  } | null | undefined;
  readonly counts: {
    readonly relatedArtists: number | null | undefined;
  } | null | undefined;
  readonly currentShows: {
    readonly totalCount: number | null | undefined;
  } | null | undefined;
  readonly fairBooths?: {
    readonly totalCount: number | null | undefined;
  } | null | undefined;
  readonly href: string | null | undefined;
  readonly insights: ReadonlyArray<{
    readonly __typename: "ArtistInsight";
  }>;
  readonly internalID: string;
  readonly name: string | null | undefined;
  readonly related: {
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
  readonly " $fragmentType": "ArtistOverview_artist";
};
export type ArtistOverview_artist$key = {
  readonly " $data"?: ArtistOverview_artist$data;
  readonly " $fragmentSpreads": FragmentRefs<"ArtistOverview_artist">;
};

const node: ReaderFragment = (function(){
var v0 = [
  {
    "alias": null,
    "args": null,
    "kind": "ScalarField",
    "name": "__typename",
    "storageKey": null
  }
],
v1 = {
  "kind": "Literal",
  "name": "first",
  "value": 0
},
v2 = {
  "kind": "Literal",
  "name": "isReference",
  "value": true
},
v3 = {
  "kind": "Literal",
  "name": "visibleToPublic",
  "value": false
},
v4 = [
  {
    "alias": null,
    "args": null,
    "kind": "ScalarField",
    "name": "totalCount",
    "storageKey": null
  }
],
v5 = [
  {
    "kind": "Literal",
    "name": "first",
    "value": 1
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
  "name": "ArtistOverview_artist",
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
      "name": "href",
      "storageKey": null
    },
    {
      "alias": null,
      "args": null,
      "kind": "ScalarField",
      "name": "name",
      "storageKey": null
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
      "selections": (v0/*: any*/),
      "storageKey": "insights(excludeBlanks:true)"
    },
    {
      "condition": "isArtistStoryEnabled",
      "kind": "Condition",
      "passingValue": true,
      "selections": [
        {
          "alias": "soloShows",
          "args": [
            {
              "kind": "Literal",
              "name": "atAFair",
              "value": false
            },
            (v1/*: any*/),
            (v2/*: any*/),
            {
              "kind": "Literal",
              "name": "soloShow",
              "value": true
            },
            (v3/*: any*/)
          ],
          "concreteType": "ShowConnection",
          "kind": "LinkedField",
          "name": "showsConnection",
          "plural": false,
          "selections": (v4/*: any*/),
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
            (v1/*: any*/),
            (v2/*: any*/),
            (v3/*: any*/)
          ],
          "concreteType": "ShowConnection",
          "kind": "LinkedField",
          "name": "showsConnection",
          "plural": false,
          "selections": (v4/*: any*/),
          "storageKey": "showsConnection(atAFair:true,first:0,isReference:true,visibleToPublic:false)"
        }
      ]
    },
    {
      "alias": null,
      "args": (v5/*: any*/),
      "concreteType": "ArticleConnection",
      "kind": "LinkedField",
      "name": "articlesConnection",
      "plural": false,
      "selections": (v4/*: any*/),
      "storageKey": "articlesConnection(first:1)"
    },
    {
      "alias": "artistSeries",
      "args": [
        (v1/*: any*/)
      ],
      "concreteType": "ArtistSeriesConnection",
      "kind": "LinkedField",
      "name": "artistSeriesConnection",
      "plural": false,
      "selections": (v4/*: any*/),
      "storageKey": "artistSeriesConnection(first:0)"
    },
    {
      "alias": "currentShows",
      "args": [
        (v1/*: any*/),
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
      "selections": (v4/*: any*/),
      "storageKey": "showsConnection(first:0,status:\"running\")"
    },
    {
      "alias": null,
      "args": null,
      "concreteType": "ArtistCounts",
      "kind": "LinkedField",
      "name": "counts",
      "plural": false,
      "selections": [
        {
          "alias": null,
          "args": null,
          "kind": "ScalarField",
          "name": "relatedArtists",
          "storageKey": null
        }
      ],
      "storageKey": null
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
          "args": (v5/*: any*/),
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
                  "selections": (v0/*: any*/),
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
  ],
  "type": "Artist",
  "abstractKey": null
};
})();

(node as any).hash = "0029b19970b8cac12e3aab6e03240a55";

export default node;
