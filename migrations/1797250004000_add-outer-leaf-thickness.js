export const up = (pgm) => {
  pgm.addColumns('series', {
    outer_leaf_thickness_mm: {
      type: 'numeric',
      check: 'outer_leaf_thickness_mm > 0',
    },
  });

  pgm.sql(`
    UPDATE series AS door_series
    SET outer_leaf_thickness_mm = measurements.thickness_mm
    FROM (VALUES ('82', 1.2), ('Хаски B', 1.0)) AS measurements(name, thickness_mm)
    WHERE door_series.name = measurements.name;
  `);
};

export const down = (pgm) => {
  pgm.dropColumns('series', ['outer_leaf_thickness_mm']);
};
