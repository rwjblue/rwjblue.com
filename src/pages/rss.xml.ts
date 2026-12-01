import rss from "@astrojs/rss";
import type { CollectionEntry } from "astro:content";
import MarkdownIt from "markdown-it";
import sanitizeHtml from "sanitize-html";
import emisarControls from "../components/EmisarControls.md?raw";
import { notePublicationDate } from "../lib/note-publication";
import { compareNotesNewestFirst, getPublicNotes } from "../lib/notes";
import { SITE_URL } from "../lib/structured-data";

const FEED_TITLE = "Robert Jackson / Notes";
const FEED_DESCRIPTION =
  "Field logs, software observations, radio updates, and site notes from Robert Jackson.";

const parser = new MarkdownIt({
  html: true,
  linkify: true,
});
// Preserve automatic links for bare domains in existing notes.
parser.linkify.set({ fuzzyLink: true });

type NoteEntry = CollectionEntry<"notes">;

const canonicalUrlForNote = (note: NoteEntry) =>
  `${SITE_URL}/notes/${note.id}/`;

// Preserve feed identities so changing the canonical domain does not duplicate
// existing entries in feed readers.
const guidForNote = (note: NoteEntry) => {
  const host = note.data.tags.includes("radio")
    ? "https://n1rwj.com"
    : "https://rwjblue.com";
  return `${host}/notes/${note.id}/`;
};

const absoluteAttribute = (value: string | undefined, baseUrl: string) => {
  if (!value) {
    return value;
  }

  return new URL(value, baseUrl).toString();
};

const renderContent = (note: NoteEntry) => {
  const noteUrl = canonicalUrlForNote(note);
  const body = note.data.emisarControls
    ? `${note.body}\n\n${emisarControls}`
    : note.body;

  return sanitizeHtml(parser.render(body), {
    allowedTags: sanitizeHtml.defaults.allowedTags.concat(["img"]),
    allowedAttributes: {
      ...sanitizeHtml.defaults.allowedAttributes,
      a: ["href", "name", "target", "rel"],
      img: ["src", "alt", "title", "width", "height"],
    },
    transformTags: {
      a: (tagName, attribs) => ({
        tagName,
        attribs: {
          ...attribs,
          href: absoluteAttribute(attribs.href, noteUrl),
        },
      }),
      img: (tagName, attribs) => ({
        tagName,
        attribs: {
          ...attribs,
          src: absoluteAttribute(attribs.src, noteUrl),
        },
      }),
    },
  });
};

export async function GET() {
  const notes = (await getPublicNotes()).sort(compareNotesNewestFirst);

  return rss({
    title: FEED_TITLE,
    description: FEED_DESCRIPTION,
    site: SITE_URL,
    items: notes.map((note) => {
      const noteUrl = canonicalUrlForNote(note);

      return {
        title: note.data.title,
        description: note.data.summary,
        pubDate: notePublicationDate(note),
        categories: note.data.tags,
        link: noteUrl,
        customData: `<guid isPermaLink="true">${guidForNote(note).replaceAll("&", "&amp;").replaceAll("<", "&lt;")}</guid>`,
        content: renderContent(note),
      };
    }),
  });
}
