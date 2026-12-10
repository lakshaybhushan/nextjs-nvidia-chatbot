/** @type {import('next').NextConfig} */
const nextConfig = {
  // @babel/runtime 8 dropped the helpers/esm entrypoints that
  // react-textarea-autosize still imports. The helpers live at helpers/*.
  turbopack: {
    resolveAlias: {
      "@babel/runtime/helpers/esm/extends":
        "@babel/runtime/helpers/extends",
      "@babel/runtime/helpers/esm/objectWithoutPropertiesLoose":
        "@babel/runtime/helpers/objectWithoutPropertiesLoose",
    },
  },
};

export default nextConfig;
