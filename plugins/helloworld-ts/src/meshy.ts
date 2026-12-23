import {
    command,
    type IApplication,
    type ICommand,
} from "@chili3d/core";

import { createMeshyPanel } from "../ui/panel";

@command({
    key: "meshy.generate" as any,
    icon: {
        type: "path",
        value: "icons/meshy.svg",
    },
    helpText: "Open Meshy AI",
})
export class MeshyCommand implements ICommand {
    async execute(application: IApplication): Promise<void> {
        const panel = createMeshyPanel();
        panel.style.position = "fixed";
        panel.style.top = "80px";
        panel.style.right = "30px";
        panel.style.zIndex = "9999";

        application.mainWindow?.append(panel);
    }
}
