// Paints the tree away from the main thread, so the page stays responsive.
import { buffersOf, paintTree } from "./paint-tree";

self.onmessage = ({ data }) => {
  const painting = paintTree(data.apples, data.goal);
  self.postMessage(painting, buffersOf(painting));
};
