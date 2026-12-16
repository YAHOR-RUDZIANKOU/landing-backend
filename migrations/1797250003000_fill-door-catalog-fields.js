export const up = (pgm) => {
  // Price values are provisional and match the frontend catalog.
  pgm.sql(`
    UPDATE doors AS door
    SET
      slug = COALESCE(door.slug, catalog.slug),
      purpose = COALESCE(door.purpose, catalog.purpose),
      price_from_byn = COALESCE(door.price_from_byn, catalog.price_from_byn),
      sort_order = COALESCE(door.sort_order, catalog.sort_order)
    FROM (VALUES
      ('Бронкс', 'bronks', 'apartment', 1890, 1),
      ('Плимут', 'plimut', 'apartment', 2150, 2),
      ('Марна', 'marna', 'apartment', 2350, 3),
      ('Блейк', 'bleyk', 'apartment', 2690, 4),
      ('Реймс', 'reyms', 'apartment', 1990, 5),
      ('Эври', 'evri', 'apartment', 2490, 6),
      ('Рафаэль', 'rafael', 'apartment', 2890, 7),
      ('Авиор (для дома)', 'avior-house', 'house', 2490, 8),
      ('Гелиос (для дома)', 'gelios-house', 'house', 2890, 9),
      ('Версаче (для дома)', 'versache-house', 'house', 3190, 10),
      ('Онтарио (для дома)', 'ontario-house', 'house', 3390, 11),
      ('Арктик (Хаски)', 'arktik-husky', 'house', 3290, 12),
      ('Скаген (Хаски)', 'skagen-husky', 'house', 3590, 13),
      ('Авенида (Хаски)', 'avenida-husky', 'house', 3490, 14),
      ('Алерт (Хаски)', 'alert-husky', 'house', 3690, 15),
      ('Корнуэлл (Хаски)', 'kornuell-husky', 'house', 3890, 16)
    ) AS catalog(name, slug, purpose, price_from_byn, sort_order)
    WHERE door.kind = 'entrance' AND door.name = catalog.name;
  `);
};

export const down = () => {
  throw new Error('The populated catalog fields cannot be reverted automatically.');
};
