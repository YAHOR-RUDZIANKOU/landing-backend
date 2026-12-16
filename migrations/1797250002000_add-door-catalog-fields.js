const columns = {
  slug: { type: 'text', unique: true },
  purpose: {
    type: 'text',
    check: "kind <> 'entrance' OR purpose IN ('apartment', 'house')",
  },
  price_from_byn: { type: 'numeric(10,2)' },
  sort_order: { type: 'integer' },
};

export const up = (pgm) => {
  pgm.addColumns('doors', columns);
};

export const down = (pgm) => {
  pgm.dropColumns('doors', Object.keys(columns));
};
