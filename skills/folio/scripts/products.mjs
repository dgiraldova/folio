import sources from '../references/products.json' with { type: 'json' }

// The platform describes the product, even if the evidence is a web guide
// or a store listing. A source has no exportable screen file.
export const products = sources.map((source) => ({
  ...source,
  real: true,
  style: source.kind,
  screens: { [source.platform]: { idea: source.observed } },
}))
