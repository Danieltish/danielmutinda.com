import { Client } from "@notionhq/client";
import { NotionToMarkdown } from "notion-to-md";

// Initializing a client
export const notion = new Client({
  auth: process.env.NOTION_API_KEY,
});

// Initializing notion-to-md parser
export const n2m = new NotionToMarkdown({ notionClient: notion });

interface BlogPost {
  id: string;
  title: string;
  description: string;
  date: string;
  slug: string;
  tags: string[];
}

interface NotionRichText {
  plain_text?: string;
}

interface NotionPropertyValue {
  title?: NotionRichText[];
  rich_text?: NotionRichText[];
  date?: { start?: string } | null;
  multi_select?: { name: string }[];
}

interface NotionPage {
  id: string;
  properties: Record<string, NotionPropertyValue | undefined>;
}

export const getPublishedBlogs = async (): Promise<BlogPost[]> => {
  const dataSourceId = process.env.NOTION_DATABASE_ID;

  if (!dataSourceId) {
    throw new Error("Missing NOTION_DATABASE_ID in environment variables");
  }

  const response = await notion.dataSources.query({
    data_source_id: dataSourceId,
    filter: {
      property: "Published",
      checkbox: {
        equals: true,
      },
    },
    sorts: [
      {
        property: "Date",
        direction: "descending",
      },
    ],
  });

  return response.results.map((result) => {
    const page = result as unknown as NotionPage;
    const props = page.properties;
    return {
      id: page.id,
      title: props.Name?.title?.[0]?.plain_text || "Untitled",
      description: props.Description?.rich_text?.[0]?.plain_text || "",
      date: props.Date?.date?.start || "",
      slug: props.Slug?.rich_text?.[0]?.plain_text || "",
      tags: props.Tags?.multi_select?.map((tag) => tag.name) || [],
    };
  });
};

export const getSingleBlogPost = async (slug: string) => {
  const dataSourceId = process.env.NOTION_DATABASE_ID;

  if (!dataSourceId) {
    throw new Error("Missing NOTION_DATABASE_ID in environment variables");
  }

  // 1. Fetch exactly the one record matching the slug
  const response = await notion.dataSources.query({
    data_source_id: dataSourceId,
    filter: {
      property: "Slug",
      formula: {
        string: {
          equals: slug, // Assumes Slug is a formula or rich_text property
        },
      },
    },
  });

  if (!response.results[0]) {
    return null;
  }

  const page = response.results[0] as unknown as NotionPage;
  const props = page.properties;

  // 2. Fetch the page blocks/content strings and convert to Markdown
  const mdBlocks = await n2m.pageToMarkdown(page.id);
  const mdString = n2m.toMarkdownString(mdBlocks);

  return {
    metadata: {
      id: page.id,
      title: props.Name?.title?.[0]?.plain_text,
      date: props.Date?.date?.start,
    },
    markdown: mdString.parent,
  };
};
