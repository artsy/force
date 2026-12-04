import path from "path"
import ejs from "ejs"

const TEMPLATE_PATH = path.resolve(__dirname, "../templates/article.ejs")

const IMAGE = {
  width: 500,
  height: 400,
  src: "https://example.com/image.jpg",
  srcSet: "https://example.com/image.jpg 1x",
}

const renderArticle = (overrides: Record<string, unknown> = {}) => {
  const article = {
    href: "/article/an-article",
    thumbnailTitle: "An Article",
    byline: "Artsy Editorial",
    publishedAt: "2026-12-02T16:55:33.139Z",
    thumbnailImage: null,
    hero: null,
    sections: [],
    ...overrides,
  }

  return ejs.renderFile(TEMPLATE_PATH, {
    appUrl: "https://www.artsy.net",
    article,
  })
}

describe("RSS article template", () => {
  it("renders artwork images", async () => {
    const xml = await renderArticle({
      sections: [
        {
          __typename: "ArticleSectionImageCollection",
          figures: [
            {
              __typename: "Artwork",
              title: "Untitled",
              date: "2020",
              artists: [{ name: "Jane Doe" }],
              partner: { name: "A Gallery" },
              image: { resized: IMAGE },
            },
          ],
        },
      ],
    })

    expect(xml).toContain(`src="${IMAGE.src}"`)
    expect(xml).toContain("Jane Doe")
  })

  it("does not throw when an artwork has no image", async () => {
    const xml = await renderArticle({
      sections: [
        {
          __typename: "ArticleSectionImageCollection",
          figures: [
            {
              __typename: "Artwork",
              title: "Hampstead Heath, to Kenwood House",
              date: "1830",
              artists: [{ name: "John Constable" }],
              partner: null,
              image: null,
            },
          ],
        },
      ],
    })

    expect(xml).toContain("Hampstead Heath, to Kenwood House")
    expect(xml).not.toContain("<img")
  })

  it("does not throw when an image figure has no image", async () => {
    const xml = await renderArticle({
      sections: [
        {
          __typename: "ArticleSectionImageSet",
          figures: [{ __typename: "ArticleImageSection", image: null }],
        },
      ],
    })

    expect(xml).not.toContain("<img")
  })

  it("does not throw when the hero image has no resized version", async () => {
    await expect(
      renderArticle({ hero: { image: { resized: null }, embed: null } }),
    ).resolves.toContain("<item>")
  })
})
