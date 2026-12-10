/**
 * @generated SignedSource<<25e152b446895922811aeb47488d8de2>>
 * @lightSyntaxTransform
 * @nogrep
 */

/* tslint:disable */
/* eslint-disable */
// @ts-nocheck

import { ReaderFragment } from 'relay-runtime';
import { FragmentRefs } from "relay-runtime";
export type ArtistStoryHeader_artist$data = {
  readonly featuredStory: {
    readonly headerVideo: {
      readonly internalID: string;
    } | null | undefined;
  } | null | undefined;
  readonly " $fragmentSpreads": FragmentRefs<"ArtistHeaderEditorial_artist" | "ArtistStoryIntro_artist" | "ArtistStoryMobileHeader_artist" | "ArtistStorySplitHeader_artist" | "ArtistStoryVideoHeader_artist">;
  readonly " $fragmentType": "ArtistStoryHeader_artist";
};
export type ArtistStoryHeader_artist$key = {
  readonly " $data"?: ArtistStoryHeader_artist$data;
  readonly " $fragmentSpreads": FragmentRefs<"ArtistStoryHeader_artist">;
};

const node: ReaderFragment = {
  "argumentDefinitions": [
    {
      "defaultValue": 3,
      "kind": "LocalArgument",
      "name": "articlesFirst"
    }
  ],
  "kind": "Fragment",
  "metadata": null,
  "name": "ArtistStoryHeader_artist",
  "selections": [
    {
      "alias": null,
      "args": null,
      "concreteType": "ArtistStory",
      "kind": "LinkedField",
      "name": "featuredStory",
      "plural": false,
      "selections": [
        {
          "alias": null,
          "args": null,
          "concreteType": "ArtistStoryVideo",
          "kind": "LinkedField",
          "name": "headerVideo",
          "plural": false,
          "selections": [
            {
              "alias": null,
              "args": null,
              "kind": "ScalarField",
              "name": "internalID",
              "storageKey": null
            }
          ],
          "storageKey": null
        }
      ],
      "storageKey": null
    },
    {
      "args": null,
      "kind": "FragmentSpread",
      "name": "ArtistStoryMobileHeader_artist"
    },
    {
      "args": null,
      "kind": "FragmentSpread",
      "name": "ArtistStorySplitHeader_artist"
    },
    {
      "args": null,
      "kind": "FragmentSpread",
      "name": "ArtistStoryVideoHeader_artist"
    },
    {
      "args": null,
      "kind": "FragmentSpread",
      "name": "ArtistStoryIntro_artist"
    },
    {
      "args": [
        {
          "kind": "Variable",
          "name": "articlesFirst",
          "variableName": "articlesFirst"
        }
      ],
      "kind": "FragmentSpread",
      "name": "ArtistHeaderEditorial_artist"
    }
  ],
  "type": "Artist",
  "abstractKey": null
};

(node as any).hash = "7f0389fd5de56817f8dcc9c98a8c78cf";

export default node;
