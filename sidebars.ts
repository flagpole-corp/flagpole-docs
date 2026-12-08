import type { SidebarsConfig } from "@docusaurus/plugin-content-docs";

const sidebars: SidebarsConfig = {
  docs: [
    {
      type: "doc",
      id: "overview",
    },
    {
      type: "doc",
      id: "getting-started",
    },
    {
      type: "doc",
      id: "concepts",
    },
    {
      type: "doc",
      id: "modeling-your-setup",
    },
    {
      type: "doc",
      id: "moving-to-environment-keys",
    },
    {
      type: "category",
      label: "Client SDKs",
      items: [
        "client/react",
        "client/angular",
        "client/vue",
        "client/react-native",
        "client/flutter",
        "client/swift",
        "client/kotlin",
      ],
    },
    {
      type: "category",
      label: "Server SDKs",
      items: [
        "server/nodejs",
        "server/python",
        "server/go",
        "server/java",
        "server/dotnet",
        "server/php",
      ],
    },
  ],
};

export default sidebars;
