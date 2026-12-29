import {
  EXPERIMENTAL_TableFeature,
  FixedToolbarFeature,
  HeadingFeature,
  type FeatureProviderServer,
} from "@payloadcms/richtext-lexical";

type Recursos = { defaultFeatures: FeatureProviderServer<any, any, any>[] }; // eslint-disable-line @typescript-eslint/no-explicit-any

/** Recursos do editor. Sem H1: o único H1 da página é o título do post. */
export const recursosEditor = ({ defaultFeatures }: Recursos) => [
  ...defaultFeatures.filter((f) => f.key !== "heading"),
  HeadingFeature({ enabledHeadingSizes: ["h2", "h3", "h4"] }),
  EXPERIMENTAL_TableFeature(),
  FixedToolbarFeature(),
];
