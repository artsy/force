/**
 * @generated SignedSource<<a9b6e7a91ac024adc1245bb906e18bd6>>
 * @lightSyntaxTransform
 * @nogrep
 */

/* tslint:disable */
/* eslint-disable */
// @ts-nocheck

import { ConcreteRequest } from 'relay-runtime';
import { FragmentRefs } from "relay-runtime";
export type artistRoutes_ArtistAboutQuery$variables = {
  artistID: string;
  isArtistStoryEnabled: boolean;
};
export type artistRoutes_ArtistAboutQuery$data = {
  readonly artist: {
    readonly " $fragmentSpreads": FragmentRefs<"ArtistCombinedRoute_artist">;
  } | null | undefined;
};
export type artistRoutes_ArtistAboutQuery = {
  response: artistRoutes_ArtistAboutQuery$data;
  variables: artistRoutes_ArtistAboutQuery$variables;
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
  "kind": "Literal",
  "name": "first",
  "value": 1
},
v3 = [
  (v2/*: any*/)
],
v4 = {
  "alias": null,
  "args": null,
  "kind": "ScalarField",
  "name": "__typename",
  "storageKey": null
},
v5 = {
  "alias": null,
  "args": null,
  "kind": "ScalarField",
  "name": "id",
  "storageKey": null
},
v6 = [
  (v4/*: any*/),
  (v5/*: any*/)
],
v7 = {
  "kind": "Literal",
  "name": "first",
  "value": 0
},
v8 = {
  "kind": "Literal",
  "name": "isReference",
  "value": true
},
v9 = {
  "kind": "Literal",
  "name": "visibleToPublic",
  "value": false
},
v10 = [
  {
    "alias": null,
    "args": null,
    "kind": "ScalarField",
    "name": "totalCount",
    "storageKey": null
  }
];
return {
  "fragment": {
    "argumentDefinitions": (v0/*: any*/),
    "kind": "Fragment",
    "metadata": null,
    "name": "artistRoutes_ArtistAboutQuery",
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
            "name": "ArtistCombinedRoute_artist"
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
    "name": "artistRoutes_ArtistAboutQuery",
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
                "args": (v3/*: any*/),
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
                        "selections": (v6/*: any*/),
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
                "selections": [
                  (v4/*: any*/)
                ],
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
                  (v7/*: any*/),
                  (v8/*: any*/),
                  {
                    "kind": "Literal",
                    "name": "soloShow",
                    "value": true
                  },
                  (v9/*: any*/)
                ],
                "concreteType": "ShowConnection",
                "kind": "LinkedField",
                "name": "showsConnection",
                "plural": false,
                "selections": (v10/*: any*/),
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
                  (v7/*: any*/),
                  (v8/*: any*/),
                  (v9/*: any*/)
                ],
                "concreteType": "ShowConnection",
                "kind": "LinkedField",
                "name": "showsConnection",
                "plural": false,
                "selections": (v10/*: any*/),
                "storageKey": "showsConnection(atAFair:true,first:0,isReference:true,visibleToPublic:false)"
              },
              {
                "alias": "artistSeries",
                "args": [
                  (v7/*: any*/)
                ],
                "concreteType": "ArtistSeriesConnection",
                "kind": "LinkedField",
                "name": "artistSeriesConnection",
                "plural": false,
                "selections": (v10/*: any*/),
                "storageKey": "artistSeriesConnection(first:0)"
              },
              {
                "alias": "currentShows",
                "args": [
                  (v7/*: any*/),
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
                "selections": (v10/*: any*/),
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
                      (v2/*: any*/),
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
                            "selections": (v6/*: any*/),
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
                    "args": (v3/*: any*/),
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
                            "selections": (v6/*: any*/),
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
          },
          (v5/*: any*/)
        ],
        "storageKey": null
      }
    ]
  },
  "params": {
    "cacheID": "36332632436cc27f6077933d89426abe",
    "id": null,
    "metadata": {},
    "name": "artistRoutes_ArtistAboutQuery",
    "operationKind": "query",
    "text": "query artistRoutes_ArtistAboutQuery(\n  $artistID: String!\n  $isArtistStoryEnabled: Boolean!\n) @cacheable {\n  artist(id: $artistID) @principalField {\n    ...ArtistCombinedRoute_artist_32NYO1\n    id\n  }\n}\n\nfragment ArtistCombinedRoute_artist_32NYO1 on Artist {\n  internalID\n  instagramHandle\n  statuses @include(if: $isArtistStoryEnabled) {\n    auctionLots\n  }\n  auctionResultsConnection(first: 1) @include(if: $isArtistStoryEnabled) {\n    edges {\n      node {\n        __typename\n        id\n      }\n    }\n  }\n  insights(excludeBlanks: true) @include(if: $isArtistStoryEnabled) {\n    __typename\n  }\n  soloShows: showsConnection(first: 0, atAFair: false, soloShow: true, isReference: true, visibleToPublic: false) @include(if: $isArtistStoryEnabled) {\n    totalCount\n  }\n  fairBooths: showsConnection(first: 0, atAFair: true, isReference: true, visibleToPublic: false) @include(if: $isArtistStoryEnabled) {\n    totalCount\n  }\n  artistSeries: artistSeriesConnection(first: 0) @include(if: $isArtistStoryEnabled) {\n    totalCount\n  }\n  currentShows: showsConnection(first: 0, status: \"running\") @include(if: $isArtistStoryEnabled) {\n    totalCount\n  }\n  related @include(if: $isArtistStoryEnabled) {\n    artistsConnection(kind: MAIN, first: 1) {\n      edges {\n        node {\n          __typename\n          id\n        }\n      }\n    }\n    genes(first: 1) {\n      edges {\n        node {\n          __typename\n          id\n        }\n      }\n    }\n  }\n}\n"
  }
};
})();

(node as any).hash = "fd4525faf24e0d2a86c9ad288488cd7d";

export default node;
