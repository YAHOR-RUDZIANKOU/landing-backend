export const up = (pgm) => {
  pgm.createTable('doors', {
    id: {
      type: 'serial',
      primaryKey: true,
    },
    name: {
      type: 'varchar(255)',
      notNull: true,
    },
    kind: {
      type: 'varchar(20)',
      notNull: true,
    },
    series_id: {
      type: 'integer',
      notNull: true,
      references: 'series(id)',
    },
  });
};

export const down = (pgm) => {
  pgm.dropTable('doors');
};