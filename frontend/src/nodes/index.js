import { BaseNode } from "./BaseNode";
import { nodeConfigs } from "./nodeConfigs";

export { nodeConfigs };

export const nodeConfigByType = nodeConfigs.reduce((acc, config) => {
  acc[config.type] = config;
  return acc;
}, {});

export const nodeTypes = nodeConfigs.reduce((acc, config) => {
  acc[config.type] = (props) => <BaseNode {...props} config={config} />;
  return acc;
}, {});
