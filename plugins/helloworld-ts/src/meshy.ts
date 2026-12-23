import {
    command,
    type IApplication,
    type ICommand,
    PubSub
} from "@chili3d/core";

@command({
    key: "meshy.generate" as any,
    icon: {
        type: "path",
        value: "icons/hello.svg",
    },
    helpText: "Generate a 3D model with Meshy AI",
})
export class MeshyCommand implements ICommand {
    async execute(application: IApplication): Promise<void> {
        PubSub.default.pub(
            "showToast",
            "Meshy AI plugin is ready!"
        );
    }
}
