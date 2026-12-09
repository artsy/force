import {
  createJumpHash,
  extractJumpTargetIDFromHash,
  injectHeadingIDsIntoBodies,
  stripEmptyParagraphs,
} from "../extractHeadings"

describe("injectHeadingIDsIntoBodies", () => {
  const articleSlug = "article-slug"

  it("injects IDs across multiple bodies using shared slug queues", () => {
    const bodies = [
      "<h2>First</h2><p>Content</p>",
      null,
      "<h2>Second</h2><p>More</p>",
    ]
    const outline = [
      { heading: "First", slug: "first" },
      { heading: "Second", slug: "second" },
    ]

    const result = injectHeadingIDsIntoBodies(bodies, outline, articleSlug)

    expect(result).toEqual([
      '<h2 id="JUMP--article-slug--first">First</h2><p>Content</p>',
      null,
      '<h2 id="JUMP--article-slug--second">Second</h2><p>More</p>',
    ])
  })

  it("strips empty paragraphs from each body", () => {
    const bodies = [
      "<p>Intro</p><p><br></p>",
      "<p>&nbsp;</p><h2>Section</h2><p>Body</p><p> </p>",
    ]
    const outline = [{ heading: "Section", slug: "section" }]

    const result = injectHeadingIDsIntoBodies(bodies, outline, articleSlug)

    expect(result).toEqual([
      "<p>Intro</p>",
      '<h2 id="JUMP--article-slug--section">Section</h2><p>Body</p>',
    ])
  })

  it("handles duplicate heading text across bodies", () => {
    const bodies = ["<h2>Overview</h2>", "<h2>Overview</h2>"]
    const outline = [
      { heading: "Overview", slug: "overview" },
      { heading: "Overview", slug: "overview-1" },
    ]

    const result = injectHeadingIDsIntoBodies(bodies, outline, articleSlug)

    expect(result).toEqual([
      '<h2 id="JUMP--article-slug--overview">Overview</h2>',
      '<h2 id="JUMP--article-slug--overview-1">Overview</h2>',
    ])
  })
})

describe("stripEmptyParagraphs", () => {
  it.each([
    ["<p></p>", ""],
    ["<p> </p>", ""],
    ["<p>\n\t</p>", ""],
    ["<p><br></p>", ""],
    ["<p><br/></p>", ""],
    ["<p><br /></p>", ""],
    ["<p>&nbsp;</p>", ""],
    ["<p>&#160;</p>", ""],
    ['<p class="foo"><br></p>', ""],
  ])("removes empty paragraph %p", (input, expected) => {
    expect(stripEmptyParagraphs(input)).toBe(expected)
  })

  it("preserves paragraphs with text content", () => {
    expect(stripEmptyParagraphs("<p>Hello</p>")).toBe("<p>Hello</p>")
  })

  it("preserves paragraphs containing inline elements with text", () => {
    expect(stripEmptyParagraphs("<p>Hi<br>there</p>")).toBe(
      "<p>Hi<br>there</p>",
    )
  })

  it("only removes empty paragraphs, leaving surrounding markup intact", () => {
    expect(
      stripEmptyParagraphs("<p>One</p><p><br></p><p>Two</p><p>&nbsp;</p>"),
    ).toBe("<p>One</p><p>Two</p>")
  })
})

describe("extractJumpTargetIDFromHash", () => {
  it("extracts the target id without the JUMP namespace", () => {
    expect(
      extractJumpTargetIDFromHash(
        createJumpHash({
          articleSlug: "article-slug",
          slug: "first-section",
        }),
      ),
    ).toBe("article-slug--first-section")
  })

  it("returns null for non-jump hashes", () => {
    expect(extractJumpTargetIDFromHash("#not-a-jump-target")).toBeNull()
  })
})
