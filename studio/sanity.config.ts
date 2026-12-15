import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { visionTool } from "@sanity/vision";
import { schema } from "./sanity/schemas";

// Documents that exist exactly once: opened directly instead of as a list.
const singletons = [
  { type: "siteText", title: "Website text" },
  { type: "studioSection", title: "About the studio (home page)" },
];
const singletonTypes = new Set(singletons.map((s) => s.type));

export default defineConfig({
  name: "wildflower-tattoo",
  title: "Wildflower Tattoo Studio",
  projectId: "wkwwiwo5",
  dataset: "production",
  plugins: [
    structureTool({
      structure: (S) =>
        S.list()
          .title("Content")
          .items([
            ...singletons.map(({ type, title }) =>
              S.listItem().title(title).id(type).child(S.document().schemaType(type).documentId(type).title(title)),
            ),
            S.divider(),
            ...S.documentTypeListItems().filter((item) => !singletonTypes.has(item.getId() ?? "")),
          ]),
    }),
    visionTool({ defaultApiVersion: "2024-01-01" }),
  ],
  schema: {
    ...schema,
    // Singletons can't be created again from "New document".
    templates: (templates) => templates.filter(({ schemaType }) => !singletonTypes.has(schemaType)),
  },
});
