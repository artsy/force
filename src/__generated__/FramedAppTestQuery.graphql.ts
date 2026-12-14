/**
 * @generated SignedSource<<5dd271b12525313563e152ea03f223f6>>
 * @lightSyntaxTransform
 * @nogrep
 */

/* tslint:disable */
/* eslint-disable */
// @ts-nocheck

import { ConcreteRequest } from 'relay-runtime';
import { FragmentRefs } from "relay-runtime";
export type FramedAppTestQuery$variables = Record<PropertyKey, never>;
export type FramedAppTestQuery$data = {
  readonly me: {
    readonly framed: {
      readonly " $fragmentSpreads": FragmentRefs<"FramedApp_framed">;
    } | null | undefined;
  } | null | undefined;
};
export type FramedAppTestQuery = {
  response: FramedAppTestQuery$data;
  variables: FramedAppTestQuery$variables;
};

const node: ConcreteRequest = (function(){
var v0 = [
  {
    "kind": "Literal",
    "name": "year",
    "value": 2026
  }
],
v1 = {
  "alias": null,
  "args": null,
  "kind": "ScalarField",
  "name": "slug",
  "storageKey": null
},
v2 = {
  "alias": null,
  "args": null,
  "kind": "ScalarField",
  "name": "name",
  "storageKey": null
},
v3 = {
  "alias": null,
  "args": null,
  "kind": "ScalarField",
  "name": "id",
  "storageKey": null
},
v4 = {
  "alias": null,
  "args": null,
  "kind": "ScalarField",
  "name": "href",
  "storageKey": null
},
v5 = [
  (v1/*: any*/),
  {
    "alias": null,
    "args": null,
    "kind": "ScalarField",
    "name": "title",
    "storageKey": null
  },
  {
    "alias": null,
    "args": null,
    "kind": "ScalarField",
    "name": "date",
    "storageKey": null
  },
  {
    "alias": null,
    "args": null,
    "kind": "ScalarField",
    "name": "artistNames",
    "storageKey": null
  },
  {
    "alias": null,
    "args": null,
    "concreteType": "Partner",
    "kind": "LinkedField",
    "name": "partner",
    "plural": false,
    "selections": [
      (v2/*: any*/),
      (v3/*: any*/)
    ],
    "storageKey": null
  },
  {
    "alias": null,
    "args": null,
    "kind": "ScalarField",
    "name": "saleMessage",
    "storageKey": null
  },
  {
    "alias": null,
    "args": null,
    "kind": "ScalarField",
    "name": "isSold",
    "storageKey": null
  },
  {
    "alias": null,
    "args": null,
    "kind": "ScalarField",
    "name": "isForSale",
    "storageKey": null
  },
  {
    "alias": null,
    "args": null,
    "kind": "ScalarField",
    "name": "isAcquireable",
    "storageKey": null
  },
  {
    "alias": null,
    "args": null,
    "kind": "ScalarField",
    "name": "isOfferable",
    "storageKey": null
  },
  {
    "alias": null,
    "args": null,
    "kind": "ScalarField",
    "name": "isInquireable",
    "storageKey": null
  },
  (v4/*: any*/),
  {
    "alias": null,
    "args": null,
    "concreteType": "Image",
    "kind": "LinkedField",
    "name": "image",
    "plural": false,
    "selections": [
      {
        "alias": null,
        "args": [
          {
            "kind": "Literal",
            "name": "version",
            "value": [
              "main",
              "normalized",
              "larger",
              "large"
            ]
          }
        ],
        "kind": "ScalarField",
        "name": "url",
        "storageKey": "url(version:[\"main\",\"normalized\",\"larger\",\"large\"])"
      },
      {
        "alias": null,
        "args": null,
        "kind": "ScalarField",
        "name": "aspectRatio",
        "storageKey": null
      },
      {
        "alias": null,
        "args": null,
        "kind": "ScalarField",
        "name": "width",
        "storageKey": null
      },
      {
        "alias": null,
        "args": null,
        "kind": "ScalarField",
        "name": "height",
        "storageKey": null
      }
    ],
    "storageKey": null
  },
  (v3/*: any*/)
],
v6 = [
  (v1/*: any*/),
  (v2/*: any*/),
  {
    "alias": null,
    "args": null,
    "kind": "ScalarField",
    "name": "nationality",
    "storageKey": null
  },
  (v4/*: any*/),
  {
    "alias": null,
    "args": null,
    "concreteType": "Artwork",
    "kind": "LinkedField",
    "name": "coverArtwork",
    "plural": false,
    "selections": (v5/*: any*/),
    "storageKey": null
  },
  (v3/*: any*/)
],
v7 = {
  "enumValues": null,
  "nullable": true,
  "plural": false,
  "type": "String"
},
v8 = {
  "enumValues": null,
  "nullable": true,
  "plural": false,
  "type": "Artist"
},
v9 = {
  "enumValues": null,
  "nullable": true,
  "plural": false,
  "type": "Artwork"
},
v10 = {
  "enumValues": null,
  "nullable": false,
  "plural": false,
  "type": "ID"
},
v11 = {
  "enumValues": null,
  "nullable": true,
  "plural": false,
  "type": "Image"
},
v12 = {
  "enumValues": null,
  "nullable": false,
  "plural": false,
  "type": "Float"
},
v13 = {
  "enumValues": null,
  "nullable": true,
  "plural": false,
  "type": "Int"
},
v14 = {
  "enumValues": null,
  "nullable": true,
  "plural": false,
  "type": "Boolean"
},
v15 = {
  "enumValues": null,
  "nullable": true,
  "plural": false,
  "type": "Partner"
},
v16 = {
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
    "name": "FramedAppTestQuery",
    "selections": [
      {
        "alias": null,
        "args": null,
        "concreteType": "Me",
        "kind": "LinkedField",
        "name": "me",
        "plural": false,
        "selections": [
          {
            "alias": null,
            "args": (v0/*: any*/),
            "concreteType": "Framed",
            "kind": "LinkedField",
            "name": "framed",
            "plural": false,
            "selections": [
              {
                "args": null,
                "kind": "FragmentSpread",
                "name": "FramedApp_framed"
              }
            ],
            "storageKey": "framed(year:2026)"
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
    "argumentDefinitions": [],
    "kind": "Operation",
    "name": "FramedAppTestQuery",
    "selections": [
      {
        "alias": null,
        "args": null,
        "concreteType": "Me",
        "kind": "LinkedField",
        "name": "me",
        "plural": false,
        "selections": [
          {
            "alias": null,
            "args": (v0/*: any*/),
            "concreteType": "Framed",
            "kind": "LinkedField",
            "name": "framed",
            "plural": false,
            "selections": [
              {
                "alias": null,
                "args": null,
                "kind": "ScalarField",
                "name": "firstName",
                "storageKey": null
              },
              {
                "alias": null,
                "args": null,
                "kind": "ScalarField",
                "name": "topMedium",
                "storageKey": null
              },
              {
                "alias": null,
                "args": null,
                "kind": "ScalarField",
                "name": "hasPersonalRecommendations",
                "storageKey": null
              },
              {
                "alias": null,
                "args": null,
                "concreteType": "FramedStats",
                "kind": "LinkedField",
                "name": "stats",
                "plural": false,
                "selections": [
                  {
                    "alias": null,
                    "args": null,
                    "kind": "ScalarField",
                    "name": "artworksViewed",
                    "storageKey": null
                  },
                  {
                    "alias": null,
                    "args": null,
                    "kind": "ScalarField",
                    "name": "artistsEngaged",
                    "storageKey": null
                  },
                  {
                    "alias": null,
                    "args": null,
                    "kind": "ScalarField",
                    "name": "activeDays",
                    "storageKey": null
                  },
                  {
                    "alias": null,
                    "args": null,
                    "kind": "ScalarField",
                    "name": "busiestMonth",
                    "storageKey": null
                  }
                ],
                "storageKey": null
              },
              {
                "alias": null,
                "args": null,
                "concreteType": "FramedHeroItem",
                "kind": "LinkedField",
                "name": "hero",
                "plural": true,
                "selections": [
                  {
                    "alias": null,
                    "args": null,
                    "concreteType": "Artwork",
                    "kind": "LinkedField",
                    "name": "artwork",
                    "plural": false,
                    "selections": (v5/*: any*/),
                    "storageKey": null
                  },
                  {
                    "alias": null,
                    "args": null,
                    "concreteType": "Artist",
                    "kind": "LinkedField",
                    "name": "artist",
                    "plural": false,
                    "selections": (v6/*: any*/),
                    "storageKey": null
                  }
                ],
                "storageKey": null
              },
              {
                "alias": null,
                "args": null,
                "concreteType": "Artist",
                "kind": "LinkedField",
                "name": "topArtist",
                "plural": false,
                "selections": (v6/*: any*/),
                "storageKey": null
              },
              {
                "alias": null,
                "args": null,
                "concreteType": "Artist",
                "kind": "LinkedField",
                "name": "newArtists",
                "plural": true,
                "selections": (v6/*: any*/),
                "storageKey": null
              },
              {
                "alias": null,
                "args": null,
                "concreteType": "FramedWall",
                "kind": "LinkedField",
                "name": "wall",
                "plural": false,
                "selections": [
                  {
                    "alias": null,
                    "args": null,
                    "concreteType": "Artwork",
                    "kind": "LinkedField",
                    "name": "firstDiscovery",
                    "plural": false,
                    "selections": (v5/*: any*/),
                    "storageKey": null
                  },
                  {
                    "alias": null,
                    "args": null,
                    "concreteType": "Artwork",
                    "kind": "LinkedField",
                    "name": "newestAddition",
                    "plural": false,
                    "selections": (v5/*: any*/),
                    "storageKey": null
                  },
                  {
                    "alias": null,
                    "args": null,
                    "concreteType": "Artwork",
                    "kind": "LinkedField",
                    "name": "centerpiece",
                    "plural": false,
                    "selections": (v5/*: any*/),
                    "storageKey": null
                  },
                  {
                    "alias": null,
                    "args": null,
                    "concreteType": "Artwork",
                    "kind": "LinkedField",
                    "name": "commonThread",
                    "plural": false,
                    "selections": (v5/*: any*/),
                    "storageKey": null
                  }
                ],
                "storageKey": null
              },
              {
                "alias": null,
                "args": null,
                "concreteType": "Artwork",
                "kind": "LinkedField",
                "name": "recommendations",
                "plural": true,
                "selections": (v5/*: any*/),
                "storageKey": null
              }
            ],
            "storageKey": "framed(year:2026)"
          },
          (v3/*: any*/)
        ],
        "storageKey": null
      }
    ]
  },
  "params": {
    "cacheID": "b3a4ebcebe8f143e1d34422bc7f9c8b6",
    "id": null,
    "metadata": {
      "relayTestingSelectionTypeInfo": {
        "me": {
          "enumValues": null,
          "nullable": true,
          "plural": false,
          "type": "Me"
        },
        "me.framed": {
          "enumValues": null,
          "nullable": true,
          "plural": false,
          "type": "Framed"
        },
        "me.framed.firstName": (v7/*: any*/),
        "me.framed.hasPersonalRecommendations": {
          "enumValues": null,
          "nullable": false,
          "plural": false,
          "type": "Boolean"
        },
        "me.framed.hero": {
          "enumValues": null,
          "nullable": false,
          "plural": true,
          "type": "FramedHeroItem"
        },
        "me.framed.hero.artist": (v8/*: any*/),
        "me.framed.hero.artist.coverArtwork": (v9/*: any*/),
        "me.framed.hero.artist.coverArtwork.artistNames": (v7/*: any*/),
        "me.framed.hero.artist.coverArtwork.date": (v7/*: any*/),
        "me.framed.hero.artist.coverArtwork.href": (v7/*: any*/),
        "me.framed.hero.artist.coverArtwork.id": (v10/*: any*/),
        "me.framed.hero.artist.coverArtwork.image": (v11/*: any*/),
        "me.framed.hero.artist.coverArtwork.image.aspectRatio": (v12/*: any*/),
        "me.framed.hero.artist.coverArtwork.image.height": (v13/*: any*/),
        "me.framed.hero.artist.coverArtwork.image.url": (v7/*: any*/),
        "me.framed.hero.artist.coverArtwork.image.width": (v13/*: any*/),
        "me.framed.hero.artist.coverArtwork.isAcquireable": (v14/*: any*/),
        "me.framed.hero.artist.coverArtwork.isForSale": (v14/*: any*/),
        "me.framed.hero.artist.coverArtwork.isInquireable": (v14/*: any*/),
        "me.framed.hero.artist.coverArtwork.isOfferable": (v14/*: any*/),
        "me.framed.hero.artist.coverArtwork.isSold": (v14/*: any*/),
        "me.framed.hero.artist.coverArtwork.partner": (v15/*: any*/),
        "me.framed.hero.artist.coverArtwork.partner.id": (v10/*: any*/),
        "me.framed.hero.artist.coverArtwork.partner.name": (v7/*: any*/),
        "me.framed.hero.artist.coverArtwork.saleMessage": (v7/*: any*/),
        "me.framed.hero.artist.coverArtwork.slug": (v10/*: any*/),
        "me.framed.hero.artist.coverArtwork.title": (v7/*: any*/),
        "me.framed.hero.artist.href": (v7/*: any*/),
        "me.framed.hero.artist.id": (v10/*: any*/),
        "me.framed.hero.artist.name": (v7/*: any*/),
        "me.framed.hero.artist.nationality": (v7/*: any*/),
        "me.framed.hero.artist.slug": (v10/*: any*/),
        "me.framed.hero.artwork": (v9/*: any*/),
        "me.framed.hero.artwork.artistNames": (v7/*: any*/),
        "me.framed.hero.artwork.date": (v7/*: any*/),
        "me.framed.hero.artwork.href": (v7/*: any*/),
        "me.framed.hero.artwork.id": (v10/*: any*/),
        "me.framed.hero.artwork.image": (v11/*: any*/),
        "me.framed.hero.artwork.image.aspectRatio": (v12/*: any*/),
        "me.framed.hero.artwork.image.height": (v13/*: any*/),
        "me.framed.hero.artwork.image.url": (v7/*: any*/),
        "me.framed.hero.artwork.image.width": (v13/*: any*/),
        "me.framed.hero.artwork.isAcquireable": (v14/*: any*/),
        "me.framed.hero.artwork.isForSale": (v14/*: any*/),
        "me.framed.hero.artwork.isInquireable": (v14/*: any*/),
        "me.framed.hero.artwork.isOfferable": (v14/*: any*/),
        "me.framed.hero.artwork.isSold": (v14/*: any*/),
        "me.framed.hero.artwork.partner": (v15/*: any*/),
        "me.framed.hero.artwork.partner.id": (v10/*: any*/),
        "me.framed.hero.artwork.partner.name": (v7/*: any*/),
        "me.framed.hero.artwork.saleMessage": (v7/*: any*/),
        "me.framed.hero.artwork.slug": (v10/*: any*/),
        "me.framed.hero.artwork.title": (v7/*: any*/),
        "me.framed.newArtists": {
          "enumValues": null,
          "nullable": false,
          "plural": true,
          "type": "Artist"
        },
        "me.framed.newArtists.coverArtwork": (v9/*: any*/),
        "me.framed.newArtists.coverArtwork.artistNames": (v7/*: any*/),
        "me.framed.newArtists.coverArtwork.date": (v7/*: any*/),
        "me.framed.newArtists.coverArtwork.href": (v7/*: any*/),
        "me.framed.newArtists.coverArtwork.id": (v10/*: any*/),
        "me.framed.newArtists.coverArtwork.image": (v11/*: any*/),
        "me.framed.newArtists.coverArtwork.image.aspectRatio": (v12/*: any*/),
        "me.framed.newArtists.coverArtwork.image.height": (v13/*: any*/),
        "me.framed.newArtists.coverArtwork.image.url": (v7/*: any*/),
        "me.framed.newArtists.coverArtwork.image.width": (v13/*: any*/),
        "me.framed.newArtists.coverArtwork.isAcquireable": (v14/*: any*/),
        "me.framed.newArtists.coverArtwork.isForSale": (v14/*: any*/),
        "me.framed.newArtists.coverArtwork.isInquireable": (v14/*: any*/),
        "me.framed.newArtists.coverArtwork.isOfferable": (v14/*: any*/),
        "me.framed.newArtists.coverArtwork.isSold": (v14/*: any*/),
        "me.framed.newArtists.coverArtwork.partner": (v15/*: any*/),
        "me.framed.newArtists.coverArtwork.partner.id": (v10/*: any*/),
        "me.framed.newArtists.coverArtwork.partner.name": (v7/*: any*/),
        "me.framed.newArtists.coverArtwork.saleMessage": (v7/*: any*/),
        "me.framed.newArtists.coverArtwork.slug": (v10/*: any*/),
        "me.framed.newArtists.coverArtwork.title": (v7/*: any*/),
        "me.framed.newArtists.href": (v7/*: any*/),
        "me.framed.newArtists.id": (v10/*: any*/),
        "me.framed.newArtists.name": (v7/*: any*/),
        "me.framed.newArtists.nationality": (v7/*: any*/),
        "me.framed.newArtists.slug": (v10/*: any*/),
        "me.framed.recommendations": {
          "enumValues": null,
          "nullable": false,
          "plural": true,
          "type": "Artwork"
        },
        "me.framed.recommendations.artistNames": (v7/*: any*/),
        "me.framed.recommendations.date": (v7/*: any*/),
        "me.framed.recommendations.href": (v7/*: any*/),
        "me.framed.recommendations.id": (v10/*: any*/),
        "me.framed.recommendations.image": (v11/*: any*/),
        "me.framed.recommendations.image.aspectRatio": (v12/*: any*/),
        "me.framed.recommendations.image.height": (v13/*: any*/),
        "me.framed.recommendations.image.url": (v7/*: any*/),
        "me.framed.recommendations.image.width": (v13/*: any*/),
        "me.framed.recommendations.isAcquireable": (v14/*: any*/),
        "me.framed.recommendations.isForSale": (v14/*: any*/),
        "me.framed.recommendations.isInquireable": (v14/*: any*/),
        "me.framed.recommendations.isOfferable": (v14/*: any*/),
        "me.framed.recommendations.isSold": (v14/*: any*/),
        "me.framed.recommendations.partner": (v15/*: any*/),
        "me.framed.recommendations.partner.id": (v10/*: any*/),
        "me.framed.recommendations.partner.name": (v7/*: any*/),
        "me.framed.recommendations.saleMessage": (v7/*: any*/),
        "me.framed.recommendations.slug": (v10/*: any*/),
        "me.framed.recommendations.title": (v7/*: any*/),
        "me.framed.stats": {
          "enumValues": null,
          "nullable": false,
          "plural": false,
          "type": "FramedStats"
        },
        "me.framed.stats.activeDays": (v16/*: any*/),
        "me.framed.stats.artistsEngaged": (v16/*: any*/),
        "me.framed.stats.artworksViewed": (v16/*: any*/),
        "me.framed.stats.busiestMonth": (v7/*: any*/),
        "me.framed.topArtist": (v8/*: any*/),
        "me.framed.topArtist.coverArtwork": (v9/*: any*/),
        "me.framed.topArtist.coverArtwork.artistNames": (v7/*: any*/),
        "me.framed.topArtist.coverArtwork.date": (v7/*: any*/),
        "me.framed.topArtist.coverArtwork.href": (v7/*: any*/),
        "me.framed.topArtist.coverArtwork.id": (v10/*: any*/),
        "me.framed.topArtist.coverArtwork.image": (v11/*: any*/),
        "me.framed.topArtist.coverArtwork.image.aspectRatio": (v12/*: any*/),
        "me.framed.topArtist.coverArtwork.image.height": (v13/*: any*/),
        "me.framed.topArtist.coverArtwork.image.url": (v7/*: any*/),
        "me.framed.topArtist.coverArtwork.image.width": (v13/*: any*/),
        "me.framed.topArtist.coverArtwork.isAcquireable": (v14/*: any*/),
        "me.framed.topArtist.coverArtwork.isForSale": (v14/*: any*/),
        "me.framed.topArtist.coverArtwork.isInquireable": (v14/*: any*/),
        "me.framed.topArtist.coverArtwork.isOfferable": (v14/*: any*/),
        "me.framed.topArtist.coverArtwork.isSold": (v14/*: any*/),
        "me.framed.topArtist.coverArtwork.partner": (v15/*: any*/),
        "me.framed.topArtist.coverArtwork.partner.id": (v10/*: any*/),
        "me.framed.topArtist.coverArtwork.partner.name": (v7/*: any*/),
        "me.framed.topArtist.coverArtwork.saleMessage": (v7/*: any*/),
        "me.framed.topArtist.coverArtwork.slug": (v10/*: any*/),
        "me.framed.topArtist.coverArtwork.title": (v7/*: any*/),
        "me.framed.topArtist.href": (v7/*: any*/),
        "me.framed.topArtist.id": (v10/*: any*/),
        "me.framed.topArtist.name": (v7/*: any*/),
        "me.framed.topArtist.nationality": (v7/*: any*/),
        "me.framed.topArtist.slug": (v10/*: any*/),
        "me.framed.topMedium": (v7/*: any*/),
        "me.framed.wall": {
          "enumValues": null,
          "nullable": false,
          "plural": false,
          "type": "FramedWall"
        },
        "me.framed.wall.centerpiece": (v9/*: any*/),
        "me.framed.wall.centerpiece.artistNames": (v7/*: any*/),
        "me.framed.wall.centerpiece.date": (v7/*: any*/),
        "me.framed.wall.centerpiece.href": (v7/*: any*/),
        "me.framed.wall.centerpiece.id": (v10/*: any*/),
        "me.framed.wall.centerpiece.image": (v11/*: any*/),
        "me.framed.wall.centerpiece.image.aspectRatio": (v12/*: any*/),
        "me.framed.wall.centerpiece.image.height": (v13/*: any*/),
        "me.framed.wall.centerpiece.image.url": (v7/*: any*/),
        "me.framed.wall.centerpiece.image.width": (v13/*: any*/),
        "me.framed.wall.centerpiece.isAcquireable": (v14/*: any*/),
        "me.framed.wall.centerpiece.isForSale": (v14/*: any*/),
        "me.framed.wall.centerpiece.isInquireable": (v14/*: any*/),
        "me.framed.wall.centerpiece.isOfferable": (v14/*: any*/),
        "me.framed.wall.centerpiece.isSold": (v14/*: any*/),
        "me.framed.wall.centerpiece.partner": (v15/*: any*/),
        "me.framed.wall.centerpiece.partner.id": (v10/*: any*/),
        "me.framed.wall.centerpiece.partner.name": (v7/*: any*/),
        "me.framed.wall.centerpiece.saleMessage": (v7/*: any*/),
        "me.framed.wall.centerpiece.slug": (v10/*: any*/),
        "me.framed.wall.centerpiece.title": (v7/*: any*/),
        "me.framed.wall.commonThread": (v9/*: any*/),
        "me.framed.wall.commonThread.artistNames": (v7/*: any*/),
        "me.framed.wall.commonThread.date": (v7/*: any*/),
        "me.framed.wall.commonThread.href": (v7/*: any*/),
        "me.framed.wall.commonThread.id": (v10/*: any*/),
        "me.framed.wall.commonThread.image": (v11/*: any*/),
        "me.framed.wall.commonThread.image.aspectRatio": (v12/*: any*/),
        "me.framed.wall.commonThread.image.height": (v13/*: any*/),
        "me.framed.wall.commonThread.image.url": (v7/*: any*/),
        "me.framed.wall.commonThread.image.width": (v13/*: any*/),
        "me.framed.wall.commonThread.isAcquireable": (v14/*: any*/),
        "me.framed.wall.commonThread.isForSale": (v14/*: any*/),
        "me.framed.wall.commonThread.isInquireable": (v14/*: any*/),
        "me.framed.wall.commonThread.isOfferable": (v14/*: any*/),
        "me.framed.wall.commonThread.isSold": (v14/*: any*/),
        "me.framed.wall.commonThread.partner": (v15/*: any*/),
        "me.framed.wall.commonThread.partner.id": (v10/*: any*/),
        "me.framed.wall.commonThread.partner.name": (v7/*: any*/),
        "me.framed.wall.commonThread.saleMessage": (v7/*: any*/),
        "me.framed.wall.commonThread.slug": (v10/*: any*/),
        "me.framed.wall.commonThread.title": (v7/*: any*/),
        "me.framed.wall.firstDiscovery": (v9/*: any*/),
        "me.framed.wall.firstDiscovery.artistNames": (v7/*: any*/),
        "me.framed.wall.firstDiscovery.date": (v7/*: any*/),
        "me.framed.wall.firstDiscovery.href": (v7/*: any*/),
        "me.framed.wall.firstDiscovery.id": (v10/*: any*/),
        "me.framed.wall.firstDiscovery.image": (v11/*: any*/),
        "me.framed.wall.firstDiscovery.image.aspectRatio": (v12/*: any*/),
        "me.framed.wall.firstDiscovery.image.height": (v13/*: any*/),
        "me.framed.wall.firstDiscovery.image.url": (v7/*: any*/),
        "me.framed.wall.firstDiscovery.image.width": (v13/*: any*/),
        "me.framed.wall.firstDiscovery.isAcquireable": (v14/*: any*/),
        "me.framed.wall.firstDiscovery.isForSale": (v14/*: any*/),
        "me.framed.wall.firstDiscovery.isInquireable": (v14/*: any*/),
        "me.framed.wall.firstDiscovery.isOfferable": (v14/*: any*/),
        "me.framed.wall.firstDiscovery.isSold": (v14/*: any*/),
        "me.framed.wall.firstDiscovery.partner": (v15/*: any*/),
        "me.framed.wall.firstDiscovery.partner.id": (v10/*: any*/),
        "me.framed.wall.firstDiscovery.partner.name": (v7/*: any*/),
        "me.framed.wall.firstDiscovery.saleMessage": (v7/*: any*/),
        "me.framed.wall.firstDiscovery.slug": (v10/*: any*/),
        "me.framed.wall.firstDiscovery.title": (v7/*: any*/),
        "me.framed.wall.newestAddition": (v9/*: any*/),
        "me.framed.wall.newestAddition.artistNames": (v7/*: any*/),
        "me.framed.wall.newestAddition.date": (v7/*: any*/),
        "me.framed.wall.newestAddition.href": (v7/*: any*/),
        "me.framed.wall.newestAddition.id": (v10/*: any*/),
        "me.framed.wall.newestAddition.image": (v11/*: any*/),
        "me.framed.wall.newestAddition.image.aspectRatio": (v12/*: any*/),
        "me.framed.wall.newestAddition.image.height": (v13/*: any*/),
        "me.framed.wall.newestAddition.image.url": (v7/*: any*/),
        "me.framed.wall.newestAddition.image.width": (v13/*: any*/),
        "me.framed.wall.newestAddition.isAcquireable": (v14/*: any*/),
        "me.framed.wall.newestAddition.isForSale": (v14/*: any*/),
        "me.framed.wall.newestAddition.isInquireable": (v14/*: any*/),
        "me.framed.wall.newestAddition.isOfferable": (v14/*: any*/),
        "me.framed.wall.newestAddition.isSold": (v14/*: any*/),
        "me.framed.wall.newestAddition.partner": (v15/*: any*/),
        "me.framed.wall.newestAddition.partner.id": (v10/*: any*/),
        "me.framed.wall.newestAddition.partner.name": (v7/*: any*/),
        "me.framed.wall.newestAddition.saleMessage": (v7/*: any*/),
        "me.framed.wall.newestAddition.slug": (v10/*: any*/),
        "me.framed.wall.newestAddition.title": (v7/*: any*/),
        "me.id": (v10/*: any*/)
      }
    },
    "name": "FramedAppTestQuery",
    "operationKind": "query",
    "text": "query FramedAppTestQuery {\n  me {\n    framed(year: 2026) {\n      ...FramedApp_framed\n    }\n    id\n  }\n}\n\nfragment FramedApp_framed on Framed {\n  firstName\n  topMedium\n  hasPersonalRecommendations\n  stats {\n    artworksViewed\n    artistsEngaged\n    activeDays\n    busiestMonth\n  }\n  hero {\n    artwork {\n      ...framedPageData_artwork\n      id\n    }\n    artist {\n      ...framedPageData_artist\n      id\n    }\n  }\n  topArtist {\n    ...framedPageData_artist\n    id\n  }\n  newArtists {\n    ...framedPageData_artist\n    id\n  }\n  wall {\n    firstDiscovery {\n      ...framedPageData_artwork\n      id\n    }\n    newestAddition {\n      ...framedPageData_artwork\n      id\n    }\n    centerpiece {\n      ...framedPageData_artwork\n      id\n    }\n    commonThread {\n      ...framedPageData_artwork\n      id\n    }\n  }\n  recommendations {\n    ...framedPageData_artwork\n    id\n  }\n}\n\nfragment framedPageData_artist on Artist {\n  slug\n  name\n  nationality\n  href\n  coverArtwork {\n    ...framedPageData_artwork\n    id\n  }\n}\n\nfragment framedPageData_artwork on Artwork {\n  slug\n  title\n  date\n  artistNames\n  partner {\n    name\n    id\n  }\n  saleMessage\n  isSold\n  isForSale\n  isAcquireable\n  isOfferable\n  isInquireable\n  href\n  image {\n    url(version: [\"main\", \"normalized\", \"larger\", \"large\"])\n    aspectRatio\n    width\n    height\n  }\n}\n"
  }
};
})();

(node as any).hash = "dcfefda7886339147afc5aa1fb956e5d";

export default node;
