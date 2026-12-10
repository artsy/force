/**
 * @generated SignedSource<<55c91271d1afeecaf1be95fceccb0069>>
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
  readonly " $fragmentSpreads": FragmentRefs<"ArtistHeaderEditorial_artist" | "ArtistStoryIntro_artist" | "ArtistStoryMobileHeader_artist" | "ArtistStoryRepresentation_artist" | "ArtistStorySplitHeader_artist" | "ArtistStoryVideoHeader_artist">;
  readonly " $fragmentType": "ArtistStoryHeader_artist";
};
export type ArtistStoryHeader_artist$key = {
  readonly " $data"?: ArtistStoryHeader_artist$data;
  readonly " $fragmentSpreads": FragmentRefs<"ArtistStoryHeader_artist">;
};

const node: ReaderFragment = {
  "argumentDefinitions": [],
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
      "args": null,
      "kind": "FragmentSpread",
      "name": "ArtistHeaderEditorial_artist"
    },
    {
      "args": null,
      "kind": "FragmentSpread",
      "name": "ArtistStoryRepresentation_artist"
    }
  ],
  "type": "Artist",
  "abstractKey": null
};

(node as any).hash = "faf0b55de78ad1554c29ce3d350bc57e";

export default node;
