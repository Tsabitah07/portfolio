import { createApp } from "vue";
import HelloWorld from "@/components/HelloWorld.vue";

describe("HelloWorld.vue", () => {
  it("renders props.msg when passed", () => {
    const msg = "new message";
    const app = createApp(HelloWorld, { msg });
    const root = document.createElement("div");

    app.mount(root);
    expect(root.textContent).toContain(msg);
    app.unmount();
  });
});
