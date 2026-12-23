import type { CommandKeys, Plugin } from "@chili3d/core";
import { MeshyCommand } from "./commands/meshy";

const MeshyPlugin: Plugin = {
    commands: [MeshyCommand],
    ribbons: [
        {
            tabName: "ribbon.tab.manager",
            groups: [
                {
                    groupName: "ribbon.group.other",
                    items: ["meshy.generate" as CommandKeys],
                },
            ],
        },
    ],
    guide: [
        {
            name: "Meshy AI",
            content: "Generate 3D models using Meshy AI.",
        },
    ],
    i18nResources: [
        {
            language: "en",
            display: "English",
            translation: {
                "command.meshy.generate": "Meshy AI",
            },
        } as any,
    ],
};

export default MeshyPlugin;
