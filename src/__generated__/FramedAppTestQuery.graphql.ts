/**
 * @generated SignedSource<<f087fcad25b9d67bd3e63bc7eb8ef464>>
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
  "name": "href",
  "storageKey": null
},
v3 = {
  "alias": null,
  "args": null,
  "kind": "ScalarField",
  "name": "id",
  "storageKey": null
},
v4 = [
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
    "name": "artistNames",
    "storageKey": null
  },
  (v2/*: any*/),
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
              "larger",
              "large"
            ]
          }
        ],
        "kind": "ScalarField",
        "name": "url",
        "storageKey": "url(version:[\"larger\",\"large\"])"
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
v5 = [
  (v1/*: any*/),
  {
    "alias": null,
    "args": null,
    "kind": "ScalarField",
    "name": "name",
    "storageKey": null
  },
  {
    "alias": null,
    "args": null,
    "kind": "ScalarField",
    "name": "nationality",
    "storageKey": null
  },
  (v2/*: any*/),
  {
    "alias": null,
    "args": null,
    "concreteType": "Artwork",
    "kind": "LinkedField",
    "name": "coverArtwork",
    "plural": false,
    "selections": (v4/*: any*/),
    "storageKey": null
  },
  (v3/*: any*/)
],
v6 = {
  "enumValues": null,
  "nullable": true,
  "plural": false,
  "type": "String"
},
v7 = {
  "enumValues": null,
  "nullable": true,
  "plural": false,
  "type": "Artist"
},
v8 = {
  "enumValues": null,
  "nullable": true,
  "plural": false,
  "type": "Artwork"
},
v9 = {
  "enumValues": null,
  "nullable": false,
  "plural": false,
  "type": "ID"
},
v10 = {
  "enumValues": null,
  "nullable": true,
  "plural": false,
  "type": "Image"
},
v11 = {
  "enumValues": null,
  "nullable": false,
  "plural": false,
  "type": "Float"
},
v12 = {
  "enumValues": null,
  "nullable": true,
  "plural": false,
  "type": "Int"
},
v13 = {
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
                    "selections": (v4/*: any*/),
                    "storageKey": null
                  },
                  {
                    "alias": null,
                    "args": null,
                    "concreteType": "Artist",
                    "kind": "LinkedField",
                    "name": "artist",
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
                "concreteType": "Artist",
                "kind": "LinkedField",
                "name": "topArtist",
                "plural": false,
                "selections": (v5/*: any*/),
                "storageKey": null
              },
              {
                "alias": null,
                "args": null,
                "concreteType": "Artist",
                "kind": "LinkedField",
                "name": "newArtists",
                "plural": true,
                "selections": (v5/*: any*/),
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
                    "selections": (v4/*: any*/),
                    "storageKey": null
                  },
                  {
                    "alias": null,
                    "args": null,
                    "concreteType": "Artwork",
                    "kind": "LinkedField",
                    "name": "newestAddition",
                    "plural": false,
                    "selections": (v4/*: any*/),
                    "storageKey": null
                  },
                  {
                    "alias": null,
                    "args": null,
                    "concreteType": "Artwork",
                    "kind": "LinkedField",
                    "name": "centerpiece",
                    "plural": false,
                    "selections": (v4/*: any*/),
                    "storageKey": null
                  },
                  {
                    "alias": null,
                    "args": null,
                    "concreteType": "Artwork",
                    "kind": "LinkedField",
                    "name": "commonThread",
                    "plural": false,
                    "selections": (v4/*: any*/),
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
                "selections": (v4/*: any*/),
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
    "cacheID": "28dcf31c4fb96d45090d2ce70a4ae37f",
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
        "me.framed.firstName": (v6/*: any*/),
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
        "me.framed.hero.artist": (v7/*: any*/),
        "me.framed.hero.artist.coverArtwork": (v8/*: any*/),
        "me.framed.hero.artist.coverArtwork.artistNames": (v6/*: any*/),
        "me.framed.hero.artist.coverArtwork.href": (v6/*: any*/),
        "me.framed.hero.artist.coverArtwork.id": (v9/*: any*/),
        "me.framed.hero.artist.coverArtwork.image": (v10/*: any*/),
        "me.framed.hero.artist.coverArtwork.image.aspectRatio": (v11/*: any*/),
        "me.framed.hero.artist.coverArtwork.image.height": (v12/*: any*/),
        "me.framed.hero.artist.coverArtwork.image.url": (v6/*: any*/),
        "me.framed.hero.artist.coverArtwork.image.width": (v12/*: any*/),
        "me.framed.hero.artist.coverArtwork.slug": (v9/*: any*/),
        "me.framed.hero.artist.coverArtwork.title": (v6/*: any*/),
        "me.framed.hero.artist.href": (v6/*: any*/),
        "me.framed.hero.artist.id": (v9/*: any*/),
        "me.framed.hero.artist.name": (v6/*: any*/),
        "me.framed.hero.artist.nationality": (v6/*: any*/),
        "me.framed.hero.artist.slug": (v9/*: any*/),
        "me.framed.hero.artwork": (v8/*: any*/),
        "me.framed.hero.artwork.artistNames": (v6/*: any*/),
        "me.framed.hero.artwork.href": (v6/*: any*/),
        "me.framed.hero.artwork.id": (v9/*: any*/),
        "me.framed.hero.artwork.image": (v10/*: any*/),
        "me.framed.hero.artwork.image.aspectRatio": (v11/*: any*/),
        "me.framed.hero.artwork.image.height": (v12/*: any*/),
        "me.framed.hero.artwork.image.url": (v6/*: any*/),
        "me.framed.hero.artwork.image.width": (v12/*: any*/),
        "me.framed.hero.artwork.slug": (v9/*: any*/),
        "me.framed.hero.artwork.title": (v6/*: any*/),
        "me.framed.newArtists": {
          "enumValues": null,
          "nullable": false,
          "plural": true,
          "type": "Artist"
        },
        "me.framed.newArtists.coverArtwork": (v8/*: any*/),
        "me.framed.newArtists.coverArtwork.artistNames": (v6/*: any*/),
        "me.framed.newArtists.coverArtwork.href": (v6/*: any*/),
        "me.framed.newArtists.coverArtwork.id": (v9/*: any*/),
        "me.framed.newArtists.coverArtwork.image": (v10/*: any*/),
        "me.framed.newArtists.coverArtwork.image.aspectRatio": (v11/*: any*/),
        "me.framed.newArtists.coverArtwork.image.height": (v12/*: any*/),
        "me.framed.newArtists.coverArtwork.image.url": (v6/*: any*/),
        "me.framed.newArtists.coverArtwork.image.width": (v12/*: any*/),
        "me.framed.newArtists.coverArtwork.slug": (v9/*: any*/),
        "me.framed.newArtists.coverArtwork.title": (v6/*: any*/),
        "me.framed.newArtists.href": (v6/*: any*/),
        "me.framed.newArtists.id": (v9/*: any*/),
        "me.framed.newArtists.name": (v6/*: any*/),
        "me.framed.newArtists.nationality": (v6/*: any*/),
        "me.framed.newArtists.slug": (v9/*: any*/),
        "me.framed.recommendations": {
          "enumValues": null,
          "nullable": false,
          "plural": true,
          "type": "Artwork"
        },
        "me.framed.recommendations.artistNames": (v6/*: any*/),
        "me.framed.recommendations.href": (v6/*: any*/),
        "me.framed.recommendations.id": (v9/*: any*/),
        "me.framed.recommendations.image": (v10/*: any*/),
        "me.framed.recommendations.image.aspectRatio": (v11/*: any*/),
        "me.framed.recommendations.image.height": (v12/*: any*/),
        "me.framed.recommendations.image.url": (v6/*: any*/),
        "me.framed.recommendations.image.width": (v12/*: any*/),
        "me.framed.recommendations.slug": (v9/*: any*/),
        "me.framed.recommendations.title": (v6/*: any*/),
        "me.framed.stats": {
          "enumValues": null,
          "nullable": false,
          "plural": false,
          "type": "FramedStats"
        },
        "me.framed.stats.activeDays": (v13/*: any*/),
        "me.framed.stats.artistsEngaged": (v13/*: any*/),
        "me.framed.stats.artworksViewed": (v13/*: any*/),
        "me.framed.stats.busiestMonth": (v6/*: any*/),
        "me.framed.topArtist": (v7/*: any*/),
        "me.framed.topArtist.coverArtwork": (v8/*: any*/),
        "me.framed.topArtist.coverArtwork.artistNames": (v6/*: any*/),
        "me.framed.topArtist.coverArtwork.href": (v6/*: any*/),
        "me.framed.topArtist.coverArtwork.id": (v9/*: any*/),
        "me.framed.topArtist.coverArtwork.image": (v10/*: any*/),
        "me.framed.topArtist.coverArtwork.image.aspectRatio": (v11/*: any*/),
        "me.framed.topArtist.coverArtwork.image.height": (v12/*: any*/),
        "me.framed.topArtist.coverArtwork.image.url": (v6/*: any*/),
        "me.framed.topArtist.coverArtwork.image.width": (v12/*: any*/),
        "me.framed.topArtist.coverArtwork.slug": (v9/*: any*/),
        "me.framed.topArtist.coverArtwork.title": (v6/*: any*/),
        "me.framed.topArtist.href": (v6/*: any*/),
        "me.framed.topArtist.id": (v9/*: any*/),
        "me.framed.topArtist.name": (v6/*: any*/),
        "me.framed.topArtist.nationality": (v6/*: any*/),
        "me.framed.topArtist.slug": (v9/*: any*/),
        "me.framed.topMedium": (v6/*: any*/),
        "me.framed.wall": {
          "enumValues": null,
          "nullable": false,
          "plural": false,
          "type": "FramedWall"
        },
        "me.framed.wall.centerpiece": (v8/*: any*/),
        "me.framed.wall.centerpiece.artistNames": (v6/*: any*/),
        "me.framed.wall.centerpiece.href": (v6/*: any*/),
        "me.framed.wall.centerpiece.id": (v9/*: any*/),
        "me.framed.wall.centerpiece.image": (v10/*: any*/),
        "me.framed.wall.centerpiece.image.aspectRatio": (v11/*: any*/),
        "me.framed.wall.centerpiece.image.height": (v12/*: any*/),
        "me.framed.wall.centerpiece.image.url": (v6/*: any*/),
        "me.framed.wall.centerpiece.image.width": (v12/*: any*/),
        "me.framed.wall.centerpiece.slug": (v9/*: any*/),
        "me.framed.wall.centerpiece.title": (v6/*: any*/),
        "me.framed.wall.commonThread": (v8/*: any*/),
        "me.framed.wall.commonThread.artistNames": (v6/*: any*/),
        "me.framed.wall.commonThread.href": (v6/*: any*/),
        "me.framed.wall.commonThread.id": (v9/*: any*/),
        "me.framed.wall.commonThread.image": (v10/*: any*/),
        "me.framed.wall.commonThread.image.aspectRatio": (v11/*: any*/),
        "me.framed.wall.commonThread.image.height": (v12/*: any*/),
        "me.framed.wall.commonThread.image.url": (v6/*: any*/),
        "me.framed.wall.commonThread.image.width": (v12/*: any*/),
        "me.framed.wall.commonThread.slug": (v9/*: any*/),
        "me.framed.wall.commonThread.title": (v6/*: any*/),
        "me.framed.wall.firstDiscovery": (v8/*: any*/),
        "me.framed.wall.firstDiscovery.artistNames": (v6/*: any*/),
        "me.framed.wall.firstDiscovery.href": (v6/*: any*/),
        "me.framed.wall.firstDiscovery.id": (v9/*: any*/),
        "me.framed.wall.firstDiscovery.image": (v10/*: any*/),
        "me.framed.wall.firstDiscovery.image.aspectRatio": (v11/*: any*/),
        "me.framed.wall.firstDiscovery.image.height": (v12/*: any*/),
        "me.framed.wall.firstDiscovery.image.url": (v6/*: any*/),
        "me.framed.wall.firstDiscovery.image.width": (v12/*: any*/),
        "me.framed.wall.firstDiscovery.slug": (v9/*: any*/),
        "me.framed.wall.firstDiscovery.title": (v6/*: any*/),
        "me.framed.wall.newestAddition": (v8/*: any*/),
        "me.framed.wall.newestAddition.artistNames": (v6/*: any*/),
        "me.framed.wall.newestAddition.href": (v6/*: any*/),
        "me.framed.wall.newestAddition.id": (v9/*: any*/),
        "me.framed.wall.newestAddition.image": (v10/*: any*/),
        "me.framed.wall.newestAddition.image.aspectRatio": (v11/*: any*/),
        "me.framed.wall.newestAddition.image.height": (v12/*: any*/),
        "me.framed.wall.newestAddition.image.url": (v6/*: any*/),
        "me.framed.wall.newestAddition.image.width": (v12/*: any*/),
        "me.framed.wall.newestAddition.slug": (v9/*: any*/),
        "me.framed.wall.newestAddition.title": (v6/*: any*/),
        "me.id": (v9/*: any*/)
      }
    },
    "name": "FramedAppTestQuery",
    "operationKind": "query",
    "text": "query FramedAppTestQuery {\n  me {\n    framed(year: 2026) {\n      ...FramedApp_framed\n    }\n    id\n  }\n}\n\nfragment FramedApp_framed on Framed {\n  firstName\n  topMedium\n  hasPersonalRecommendations\n  stats {\n    artworksViewed\n    artistsEngaged\n    activeDays\n    busiestMonth\n  }\n  hero {\n    artwork {\n      ...framedPageData_artwork\n      id\n    }\n    artist {\n      ...framedPageData_artist\n      id\n    }\n  }\n  topArtist {\n    ...framedPageData_artist\n    id\n  }\n  newArtists {\n    ...framedPageData_artist\n    id\n  }\n  wall {\n    firstDiscovery {\n      ...framedPageData_artwork\n      id\n    }\n    newestAddition {\n      ...framedPageData_artwork\n      id\n    }\n    centerpiece {\n      ...framedPageData_artwork\n      id\n    }\n    commonThread {\n      ...framedPageData_artwork\n      id\n    }\n  }\n  recommendations {\n    ...framedPageData_artwork\n    id\n  }\n}\n\nfragment framedPageData_artist on Artist {\n  slug\n  name\n  nationality\n  href\n  coverArtwork {\n    ...framedPageData_artwork\n    id\n  }\n}\n\nfragment framedPageData_artwork on Artwork {\n  slug\n  title\n  artistNames\n  href\n  image {\n    url(version: [\"larger\", \"large\"])\n    aspectRatio\n    width\n    height\n  }\n}\n"
  }
};
})();

(node as any).hash = "dcfefda7886339147afc5aa1fb956e5d";

export default node;
