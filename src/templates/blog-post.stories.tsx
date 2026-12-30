import preview from "../../.storybook/preview"
import { Badge } from "@/components/ui/badge"
import { MarginNote } from "@/components/ui/margin-note"
import { Separator } from "@/components/ui/separator"
import { Picture } from "./picture"
import { SiteHeader } from "./site-header"

const meta = preview.meta({
  title: "Templates/Blog post",
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    frame: 800,
    docs: {
      description: {
        component: `A page to read: a title, a picture, text with notes in the margin, and links to the posts before and after.`,
      },
    },
    usage: `
## When to use it

- For a post, a case study or any long text.
- For a page of pictures, start from the [gallery](?path=/docs/templates-gallery--docs).

## How to use it

- **Keep the text narrow.** Lines of about 65 characters are the easiest to read.
- **Use one \`h1\`,** for the title, and an \`h2\` for each part.
- **Put side remarks in the margin.** On a phone they go under the paragraph.
- **Describe each picture** in its \`alt\`, and use the caption for what the picture doesn't show.
- **If your posts are in Markdown,** copy the classes to your site's own styles for \`p\`, \`h2\`, \`ul\` and so on.
`,
  },
})

const link =
  "text-link underline decoration-link-underline underline-offset-3 hover:decoration-marker hover:decoration-2"

function BlogPost() {
  return (
    <div className="min-h-svh">
      <SiteHeader current="Blog" />
      <main className="mx-auto w-full max-w-5xl px-4 pt-8 pb-16 md:px-7 md:pt-14">
        <article className="grid grid-cols-1 gap-x-10 gap-y-6 text-base/7 lg:grid-cols-[minmax(0,65ch)_13rem] [&>*]:lg:col-start-1">
          <header className="flex flex-col gap-4">
            <h1 className="font-heading text-4xl font-bold text-balance">
              A pot of puchero for a cold Sunday
            </h1>
            <div className="flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
              <time dateTime="2026-01-18">18 January 2026</time>
              <span>4 min read</span>
              <Badge variant="secondary">Cooking</Badge>
            </div>
          </header>

          <figure className="my-2 flex flex-col gap-2">
            <Picture scene="hills" alt="Green hills under a low red sun" />
            <figcaption className="text-sm text-muted-foreground">
              The view from the kitchen, about an hour before dinner.
            </figcaption>
          </figure>

          <p>
            Puchero is a stew that asks for very little: a big pot, a slow
            morning and whatever the market had. Most of the work is waiting,
            which makes it{" "}
            <a href="#" className={link}>
              a good Sunday recipe
            </a>
            .
          </p>
          <p>
            Every house makes it in its own way. This one has chickpeas, a piece
            of beef, some chicken and the vegetables that were left in the
            fridge.
          </p>
          <div className="lg:col-start-2! lg:row-span-2 lg:row-start-3">
            <MarginNote>
              <strong>The name.</strong> The pot is a puchero too, so the dish
              is named after what it's cooked in.
            </MarginNote>
          </div>

          <h2 className="mt-4 font-heading text-2xl font-bold">
            The night before
          </h2>
          <p>
            Put the chickpeas in plenty of cold water with a little salt. They
            need about twelve hours, so do it before going to bed.
          </p>
          <ul className="flex list-disc flex-col gap-1 pl-5 marker:text-muted-foreground">
            <li>250 g of dried chickpeas</li>
            <li>500 g of beef shank, in one piece</li>
            <li>Two carrots, a leek and a potato</li>
          </ul>

          <h2 className="mt-4 font-heading text-2xl font-bold">Low and slow</h2>
          <p>
            Cover the meat with cold water and bring it up gently. Take off the
            foam, add the chickpeas, and turn the heat down until you see only a
            bubble now and then.
          </p>
          <blockquote className="my-2 border-l-2 border-foreground pl-5 font-heading text-xl font-bold text-balance">
            If it's boiling, it's too hot. If it's quiet, leave it alone.
          </blockquote>
          <p>
            After two hours, add the vegetables. Half an hour later it's ready,
            and it will be even better tomorrow.
          </p>
        </article>

        <Separator className="mt-12 mb-6" />
        <nav
          aria-label="More posts"
          className="flex flex-wrap justify-between gap-x-8 gap-y-4 text-sm"
        >
          <div>
            <p className="text-muted-foreground">Before</p>
            <a href="#" className={link}>
              Bread without a plan
            </a>
          </div>
          <div className="sm:text-right">
            <p className="text-muted-foreground">After</p>
            <a href="#" className={link}>
              What to do with the leftovers
            </a>
          </div>
        </nav>
      </main>
    </div>
  )
}

export const Default = meta.story({
  render: () => <BlogPost />,
})
