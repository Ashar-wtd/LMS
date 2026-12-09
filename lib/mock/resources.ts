import type { ResourceFolder } from "@/types/resources";

/**
 * The centre's resources, from the top folder down. Sample copied from the
 * design: a "Test" folder holding "Unit 1", which holds one file.
 * TODO: replace with a call to the resources API.
 */
export async function getCentreResources(): Promise<ResourceFolder> {
  return {
    id: "root",
    name: "Centre Resources",
    files: [],
    folders: [
      {
        id: "test",
        name: "Test",
        files: [],
        folders: [
          {
            id: "unit-1",
            name: "Unit 1",
            folders: [],
            files: [
              {
                name: "OneFile documentation.pdf",
                url: "https://example.com/files/onefile-documentation.pdf",
              },
            ],
          },
        ],
      },
    ],
  };
}
