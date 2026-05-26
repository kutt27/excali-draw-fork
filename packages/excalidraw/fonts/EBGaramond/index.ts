import { type ExcalidrawFontFaceDescriptor } from "../Fonts";

// Note: You need to place the actual font files in public/fonts/eb-garamond/
// For now, we're using relative paths that will be resolved at runtime
// The font files should be: eb-garamond-v9-latin-regular.woff2, .woff, .ttf, .eot, .svg

export const EBGaramondFontFaces: ExcalidrawFontFaceDescriptor[] = [
  {
    uri: "/fonts/eb-garamond/eb-garamond-v9-latin-regular.woff2",
    descriptors: {
      weight: "400",
    },
  },
];

