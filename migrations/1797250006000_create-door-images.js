export const up = (pgm) => {
  pgm.createTable('door_images', {
    id: { type: 'serial', primaryKey: true },
    variant_id: {
      type: 'integer',
      notNull: true,
      references: 'door_variants(id)',
      onDelete: 'CASCADE',
    },
    side: {
      type: 'text',
      notNull: true,
      check: "side IN ('outside', 'inside')",
    },
    object_key: { type: 'text', notNull: true },
  }, {
    constraints: { unique: ['variant_id', 'side'] },
  });
};

export const down = (pgm) => {
  pgm.dropTable('door_images');
};
