/**
 * @generated SignedSource<<9271020fcf3789fcf1bc2ca06cde3878>>
 * @lightSyntaxTransform
 * @nogrep
 */

/* tslint:disable */
/* eslint-disable */
// @ts-nocheck

import { ConcreteRequest } from 'relay-runtime';
import { FragmentRefs } from "relay-runtime";
export type ArtistOverviewQueryRendererQuery$variables = {
  artistID: string;
  isArtistStoryEnabled: boolean;
};
export type ArtistOverviewQueryRendererQuery$data = {
  readonly artist: {
    readonly " $fragmentSpreads": FragmentRefs<"ArtistOverview_artist">;
  } | null | undefined;
};
export type ArtistOverviewQueryRendererQuery = {
  response: ArtistOverviewQueryRendererQuery$data;
  variables: ArtistOverviewQueryRendererQuery$variables;
};

const node: ConcreteRequest = (function(){
var v0 = [
  {
    "defaultValue": null,
    "kind": "LocalArgument",
    "name": "artistID"
  },
  {
    "defaultValue": null,
    "kind": "LocalArgument",
    "name": "isArtistStoryEnabled"
  }
],
v1 = [
  {
    "kind": "Variable",
    "name": "id",
    "variableName": "artistID"
  }
],
v2 = {
  "alias": null,
  "args": null,
  "kind": "ScalarField",
  "name": "__typename",
  "storageKey": null
},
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
],
v7 = [
  {
    "kind": "Literal",
    "name": "first",
    "value": 1
  }
],
v8 = {
  "alias": null,
  "args": null,
  "kind": "ScalarField",
  "name": "id",
  "storageKey": null
};
return {
  "fragment": {
    "argumentDefinitions": (v0/*: any*/),
    "kind": "Fragment",
    "metadata": null,
    "name": "ArtistOverviewQueryRendererQuery",
    "selections": [
      {
        "alias": null,
        "args": (v1/*: any*/),
        "concreteType": "Artist",
        "kind": "LinkedField",
        "name": "artist",
        "plural": false,
        "selections": [
          {
            "args": [
              {
                "kind": "Variable",
                "name": "isArtistStoryEnabled",
                "variableName": "isArtistStoryEnabled"
              }
            ],
            "kind": "FragmentSpread",
            "name": "ArtistOverview_artist"
          }
        ],
        "storageKey": null
      }
    ],
    "type": "Query",
    "abstractKey": null
  },
  "kind": "Request",
  "operation": {
    "argumentDefinitions": (v0/*: any*/),
    "kind": "Operation",
    "name": "ArtistOverviewQueryRendererQuery",
    "selections": [
      {
        "alias": null,
        "args": (v1/*: any*/),
        "concreteType": "Artist",
        "kind": "LinkedField",
        "name": "artist",
        "plural": false,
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
            "selections": [
              (v2/*: any*/)
            ],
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
              }
            ]
          },
          {
            "alias": null,
            "args": (v7/*: any*/),
            "concreteType": "ArticleConnection",
            "kind": "LinkedField",
            "name": "articlesConnection",
            "plural": false,
            "selections": (v6/*: any*/),
            "storageKey": "articlesConnection(first:1)"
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
                "args": (v7/*: any*/),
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
                        "selections": [
                          (v2/*: any*/),
                          (v8/*: any*/)
                        ],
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
          },
          (v8/*: any*/)
        ],
        "storageKey": null
      }
    ]
  },
  "params": {
    "cacheID": "9cf1073559a2046415b8ce5ea0dfe28d",
    "id": null,
    "metadata": {},
    "name": "ArtistOverviewQueryRendererQuery",
    "operationKind": "query",
    "text": "query ArtistOverviewQueryRendererQuery(\n  $artistID: String!\n  $isArtistStoryEnabled: Boolean!\n) @cacheable {\n  artist(id: $artistID) {\n    ...ArtistOverview_artist_32NYO1\n    id\n  }\n}\n\nfragment ArtistOverview_artist_32NYO1 on Artist {\n  internalID\n  href\n  name\n  insights(excludeBlanks: true) {\n    __typename\n  }\n  soloShows: showsConnection(first: 0, atAFair: false, soloShow: true, isReference: true, visibleToPublic: false) @include(if: $isArtistStoryEnabled) {\n    totalCount\n  }\n  fairBooths: showsConnection(first: 0, atAFair: true, isReference: true, visibleToPublic: false) @include(if: $isArtistStoryEnabled) {\n    totalCount\n  }\n  articlesConnection(first: 1) {\n    totalCount\n  }\n  artistSeries: artistSeriesConnection(first: 0) {\n    totalCount\n  }\n  currentShows: showsConnection(first: 0, status: \"running\") {\n    totalCount\n  }\n  counts {\n    relatedArtists\n  }\n  related {\n    genes(first: 1) {\n      edges {\n        node {\n          __typename\n          id\n        }\n      }\n    }\n  }\n}\n"
  }
};
})();

(node as any).hash = "58222c8e9e31b9e4ba534bc13394ebe9";

export default node;
