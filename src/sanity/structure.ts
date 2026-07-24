import type { StructureResolver } from "sanity/structure";

/**
 * Custom Studio structure (blueprint 16): singletons as single editable
 * documents at the top, then collections. Keeps editors from creating duplicate
 * settings documents.
 */
export const structure: StructureResolver = (S) =>
  S.list()
    .title("MAVARI")
    .items([
      S.listItem()
        .title("Pages")
        .child(
          S.list()
            .title("Pages")
            .items([
              S.listItem()
                .title("Home")
                .child(S.document().schemaType("homePage").documentId("homePage")),
              S.listItem()
                .title("Work index")
                .child(S.document().schemaType("workIndexPage").documentId("workIndexPage")),
              S.listItem()
                .title("Studio")
                .child(S.document().schemaType("studioPage").documentId("studioPage")),
              S.listItem()
                .title("Services")
                .child(S.document().schemaType("servicesPage").documentId("servicesPage")),
              S.listItem()
                .title("Journal index")
                .child(S.document().schemaType("journalIndexPage").documentId("journalIndexPage")),
              S.listItem()
                .title("Contact")
                .child(S.document().schemaType("contactPage").documentId("contactPage")),
            ]),
        ),
      S.divider(),
      S.listItem()
        .title("Global settings")
        .id("globalSettings")
        .child(S.document().schemaType("globalSettings").documentId("globalSettings")),
      S.listItem()
        .title("Navigation")
        .id("navigation")
        .child(S.document().schemaType("navigation").documentId("navigation")),
      S.listItem()
        .title("Footer")
        .id("footer")
        .child(S.document().schemaType("footer").documentId("footer")),
      S.divider(),
      S.documentTypeListItem("project").title("Projects"),
      S.documentTypeListItem("service").title("Services"),
      S.documentTypeListItem("journalPost").title("Journal posts"),
      S.documentTypeListItem("testimonial").title("Testimonials"),
      S.documentTypeListItem("faq").title("FAQs"),
      S.divider(),
      S.documentTypeListItem("person").title("People"),
      S.documentTypeListItem("category").title("Categories"),
    ]);
