export const up = (pgm) => {
  pgm.createTable('series', {
    id: {
      type: 'serial',
      primaryKey: true,
    },
    name: {
      type: 'varchar(100)',
      notNull: true,
      unique: true,
    },
  });
};

export const down = (pgm) => {
  pgm.dropTable('series');
};