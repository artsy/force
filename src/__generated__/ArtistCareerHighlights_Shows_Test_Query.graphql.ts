/**
 * @generated SignedSource<<bbd2c8e85cf2e6b68c42204e227c903b>>
 * @lightSyntaxTransform
 * @nogrep
 */

/* tslint:disable */
/* eslint-disable */
// @ts-nocheck

import { ConcreteRequest } from 'relay-runtime';
import { FragmentRefs } from "relay-runtime";
export type ArtistCareerHighlights_Shows_Test_Query$variables = Record<PropertyKey, never>;
export type ArtistCareerHighlights_Shows_Test_Query$data = {
  readonly artist: {
    readonly " $fragmentSpreads": FragmentRefs<"ArtistCareerHighlights_artist">;
  } | null | undefined;
};
export type ArtistCareerHighlights_Shows_Test_Query = {
  response: ArtistCareerHighlights_Shows_Test_Query$data;
  variables: ArtistCareerHighlights_Shows_Test_Query$variables;
};

const node: ConcreteRequest = (function(){
var v0 = [
  {
    "kind": "Literal",
    "name": "id",
    "value": "example"
  }
],
v1 = {
  "alias": null,
  "args": null,
  "kind": "ScalarField",
  "name": "name",
  "storageKey": null
},
v2 = {
  "alias": null,
  "args": null,
  "kind": "ScalarField",
  "name": "totalCount",
  "storageKey": null
},
v3 = {
  "kind": "Literal",
  "name": "first",
  "value": 5
},
v4 = {
  "kind": "Literal",
  "name": "isReference",
  "value": true
},
v5 = {
  "kind": "Literal",
  "name": "sort",
  "value": "START_AT_DESC"
},
v6 = {
  "kind": "Literal",
  "name": "visibleToPublic",
  "value": false
},
v7 = {
  "alias": null,
  "args": null,
  "kind": "ScalarField",
  "name": "id",
  "storageKey": null
},
v8 = [
  (v1/*: any*/),
  (v7/*: any*/)
],
v9 = [
  (v2/*: any*/),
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
          (v1/*: any*/),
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
                "alias": null,
                "args": null,
                "kind": "ScalarField",
                "name": "__typename",
                "storageKey": null
              },
              {
                "kind": "InlineFragment",
                "selections": (v8/*: any*/),
                "type": "ExternalPartner",
                "abstractKey": null
              },
              {
                "kind": "InlineFragment",
                "selections": [
                  (v1/*: any*/)
                ],
                "type": "Partner",
                "abstractKey": null
              },
              {
                "kind": "InlineFragment",
                "selections": [
                  (v7/*: any*/)
                ],
                "type": "Node",
                "abstractKey": "__isNode"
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
            "selections": (v8/*: any*/),
            "storageKey": null
          },
          (v7/*: any*/)
        ],
        "storageKey": null
      }
    ],
    "storageKey": null
  }
],
v10 = {
  "enumValues": null,
  "nullable": true,
  "plural": false,
  "type": "Int"
},
v11 = {
  "enumValues": null,
  "nullable": true,
  "plural": false,
  "type": "ShowConnection"
},
v12 = {
  "enumValues": null,
  "nullable": true,
  "plural": true,
  "type": "ShowEdge"
},
v13 = {
  "enumValues": null,
  "nullable": true,
  "plural": false,
  "type": "Show"
},
v14 = {
  "enumValues": null,
  "nullable": true,
  "plural": false,
  "type": "Fair"
},
v15 = {
  "enumValues": null,
  "nullable": false,
  "plural": false,
  "type": "ID"
},
v16 = {
  "enumValues": null,
  "nullable": true,
  "plural": false,
  "type": "String"
},
v17 = {
  "enumValues": null,
  "nullable": true,
  "plural": false,
  "type": "PartnerTypes"
},
v18 = {
  "enumValues": null,
  "nullable": false,
  "plural": false,
  "type": "String"
};
return {
  "fragment": {
    "argumentDefinitions": [],
    "kind": "Fragment",
    "metadata": null,
    "name": "ArtistCareerHighlights_Shows_Test_Query",
    "selections": [
      {
        "alias": null,
        "args": (v0/*: any*/),
        "concreteType": "Artist",
        "kind": "LinkedField",
        "name": "artist",
        "plural": false,
        "selections": [
          {
            "args": [
              {
                "kind": "Literal",
                "name": "isArtistStoryEnabled",
                "value": true
              }
            ],
            "kind": "FragmentSpread",
            "name": "ArtistCareerHighlights_artist"
          }
        ],
        "storageKey": "artist(id:\"example\")"
      }
    ],
    "type": "Query",
    "abstractKey": null
  },
  "kind": "Request",
  "operation": {
    "argumentDefinitions": [],
    "kind": "Operation",
    "name": "ArtistCareerHighlights_Shows_Test_Query",
    "selections": [
      {
        "alias": null,
        "args": (v0/*: any*/),
        "concreteType": "Artist",
        "kind": "LinkedField",
        "name": "artist",
        "plural": false,
        "selections": [
          (v1/*: any*/),
          {
            "alias": null,
            "args": null,
            "kind": "ScalarField",
            "name": "href",
            "storageKey": null
          },
          {
            "alias": null,
            "args": [
              {
                "kind": "Literal",
                "name": "first",
                "value": 1
              }
            ],
            "concreteType": "ArticleConnection",
            "kind": "LinkedField",
            "name": "articlesConnection",
            "plural": false,
            "selections": [
              (v2/*: any*/)
            ],
            "storageKey": "articlesConnection(first:1)"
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
              {
                "alias": null,
                "args": null,
                "kind": "ScalarField",
                "name": "kind",
                "storageKey": null
              },
              {
                "alias": null,
                "args": null,
                "kind": "ScalarField",
                "name": "label",
                "storageKey": null
              },
              {
                "alias": null,
                "args": null,
                "kind": "ScalarField",
                "name": "entities",
                "storageKey": null
              },
              {
                "alias": null,
                "args": [
                  {
                    "kind": "Literal",
                    "name": "format",
                    "value": "HTML"
                  }
                ],
                "kind": "ScalarField",
                "name": "description",
                "storageKey": "description(format:\"HTML\")"
              }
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
              (v3/*: any*/),
              (v4/*: any*/),
              {
                "kind": "Literal",
                "name": "soloShow",
                "value": true
              },
              (v5/*: any*/),
              (v6/*: any*/)
            ],
            "concreteType": "ShowConnection",
            "kind": "LinkedField",
            "name": "showsConnection",
            "plural": false,
            "selections": (v9/*: any*/),
            "storageKey": "showsConnection(atAFair:false,first:5,isReference:true,soloShow:true,sort:\"START_AT_DESC\",visibleToPublic:false)"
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
              (v5/*: any*/),
              (v6/*: any*/)
            ],
            "concreteType": "ShowConnection",
            "kind": "LinkedField",
            "name": "showsConnection",
            "plural": false,
            "selections": (v9/*: any*/),
            "storageKey": "showsConnection(atAFair:true,first:5,isReference:true,sort:\"START_AT_DESC\",visibleToPublic:false)"
          },
          (v7/*: any*/)
        ],
        "storageKey": "artist(id:\"example\")"
      }
    ]
  },
  "params": {
    "cacheID": "6063bc2280e8b40105ce3c1ccfcc7ef9",
    "id": null,
    "metadata": {
      "relayTestingSelectionTypeInfo": {
        "artist": {
          "enumValues": null,
          "nullable": true,
          "plural": false,
          "type": "Artist"
        },
        "artist.articlesConnection": {
          "enumValues": null,
          "nullable": true,
          "plural": false,
          "type": "ArticleConnection"
        },
        "artist.articlesConnection.totalCount": (v10/*: any*/),
        "artist.fairBooths": (v11/*: any*/),
        "artist.fairBooths.edges": (v12/*: any*/),
        "artist.fairBooths.edges.node": (v13/*: any*/),
        "artist.fairBooths.edges.node.fair": (v14/*: any*/),
        "artist.fairBooths.edges.node.fair.id": (v15/*: any*/),
        "artist.fairBooths.edges.node.fair.name": (v16/*: any*/),
        "artist.fairBooths.edges.node.id": (v15/*: any*/),
        "artist.fairBooths.edges.node.name": (v16/*: any*/),
        "artist.fairBooths.edges.node.partner": (v17/*: any*/),
        "artist.fairBooths.edges.node.partner.__isNode": (v18/*: any*/),
        "artist.fairBooths.edges.node.partner.__typename": (v18/*: any*/),
        "artist.fairBooths.edges.node.partner.id": (v15/*: any*/),
        "artist.fairBooths.edges.node.partner.name": (v16/*: any*/),
        "artist.fairBooths.edges.node.startAt": (v16/*: any*/),
        "artist.fairBooths.totalCount": (v10/*: any*/),
        "artist.href": (v16/*: any*/),
        "artist.id": (v15/*: any*/),
        "artist.insights": {
          "enumValues": null,
          "nullable": false,
          "plural": true,
          "type": "ArtistInsight"
        },
        "artist.insights.description": (v16/*: any*/),
        "artist.insights.entities": {
          "enumValues": null,
          "nullable": false,
          "plural": true,
          "type": "String"
        },
        "artist.insights.kind": {
          "enumValues": [
            "ACTIVE_SECONDARY_MARKET",
            "ARTSY_VANGUARD_YEAR",
            "AWARDS",
            "BIENNIAL",
            "COLLECTED",
            "CRITICALLY_ACCLAIMED",
            "CURATORS_PICK_EMERGING",
            "FOUNDATIONS",
            "GAINING_FOLLOWERS",
            "GROUP_SHOW",
            "HIGH_AUCTION_RECORD",
            "PRIVATE_COLLECTIONS",
            "RECENT_CAREER_EVENT",
            "RESIDENCIES",
            "REVIEWED",
            "SOLO_SHOW",
            "TRENDING_NOW"
          ],
          "nullable": true,
          "plural": false,
          "type": "ArtistInsightKind"
        },
        "artist.insights.label": (v18/*: any*/),
        "artist.name": (v16/*: any*/),
        "artist.soloShows": (v11/*: any*/),
        "artist.soloShows.edges": (v12/*: any*/),
        "artist.soloShows.edges.node": (v13/*: any*/),
        "artist.soloShows.edges.node.fair": (v14/*: any*/),
        "artist.soloShows.edges.node.fair.id": (v15/*: any*/),
        "artist.soloShows.edges.node.fair.name": (v16/*: any*/),
        "artist.soloShows.edges.node.id": (v15/*: any*/),
        "artist.soloShows.edges.node.name": (v16/*: any*/),
        "artist.soloShows.edges.node.partner": (v17/*: any*/),
        "artist.soloShows.edges.node.partner.__isNode": (v18/*: any*/),
        "artist.soloShows.edges.node.partner.__typename": (v18/*: any*/),
        "artist.soloShows.edges.node.partner.id": (v15/*: any*/),
        "artist.soloShows.edges.node.partner.name": (v16/*: any*/),
        "artist.soloShows.edges.node.startAt": (v16/*: any*/),
        "artist.soloShows.totalCount": (v10/*: any*/)
      }
    },
    "name": "ArtistCareerHighlights_Shows_Test_Query",
    "operationKind": "query",
    "text": "query ArtistCareerHighlights_Shows_Test_Query {\n  artist(id: \"example\") {\n    ...ArtistCareerHighlights_artist_1YNAIj\n    id\n  }\n}\n\nfragment ArtistCareerHighlightRecentShows_shows on ShowConnection {\n  edges {\n    node {\n      name\n      startAt(format: \"YYYY\")\n      partner {\n        __typename\n        ... on ExternalPartner {\n          name\n          id\n        }\n        ... on Partner {\n          name\n        }\n        ... on Node {\n          __isNode: __typename\n          id\n        }\n      }\n      fair {\n        name\n        id\n      }\n      id\n    }\n  }\n}\n\nfragment ArtistCareerHighlight_insight on ArtistInsight {\n  kind\n  label\n  entities\n  description(format: HTML)\n}\n\nfragment ArtistCareerHighlights_artist_1YNAIj on Artist {\n  name\n  href\n  articlesConnection(first: 1) {\n    totalCount\n  }\n  insights(excludeBlanks: true) {\n    ...ArtistCareerHighlight_insight\n    kind\n    entities\n    description(format: HTML)\n  }\n  soloShows: showsConnection(first: 5, sort: START_AT_DESC, atAFair: false, soloShow: true, isReference: true, visibleToPublic: false) {\n    totalCount\n    ...ArtistCareerHighlightRecentShows_shows\n  }\n  fairBooths: showsConnection(first: 5, sort: START_AT_DESC, atAFair: true, isReference: true, visibleToPublic: false) {\n    totalCount\n    ...ArtistCareerHighlightRecentShows_shows\n  }\n}\n"
  }
};
})();

(node as any).hash = "e7b4b8effda362a223b9b136720b8bfc";

export default node;
