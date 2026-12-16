export const up = (pgm) => {
  pgm.sql(`
    INSERT INTO series (
      name, purpose, outer_leaf_sheet, frame_sheet, inner_leaf_sheet,
      leaf_thickness_mm, frame_thickness_mm, seal_contour_count, seals,
      leaf_insulation, frame_insulation, thermal_break, sound_insulation_db,
      main_lock, additional_lock, night_latch, peephole, standard_sizes, custom_sizes
    )
    VALUES
      (
        '82', 'улучшенная двухконтурная', '1.2', '1.2', '12',
        97, 120, 2, 'каучуковый D + комбинированный',
        '2 слоя минеральной ваты, 100 мм', 'минеральная вата + фольгированный порилекс',
        'нет', 35,
        'Vela V252/ Vela V257 ,4 класс', 'Эти все замки можно устновить на любую дверь',
        'По желанию', 'По желанию', 'от 800х1900 до 950х2050',
        'любой размер шире 1040 мм - двухстврчатая , Любой размер выше 2200 мм - с фрамугй'
      ),
      
        'Хаски B', 'теплая, усиленные полотно и коробка, вход с тамбуром',
        'сталь ZN 1мм', 'сталь ZN 1мм', 'сталь ZN 1мм',
        77, 76, 3, 'каучуковый D: 2 в полотне, 1 в коробке',
        'пенополистирол', 'клееный брус', 'есть', NULL,
        'Vela V252/ Vela V257 ,4 класс', NULL,
        'По желанию', 'По желанию', 'от 800х1900 до 950х2050',
        'любой размер шире 1040 мм - двухстврчатая , Любой размер выше 2170 мм - с фрамугй'
      )
    ON CONFLICT (name) DO UPDATE SET
      purpose = EXCLUDED.purpose,
      outer_leaf_sheet = EXCLUDED.outer_leaf_sheet,
      frame_sheet = EXCLUDED.frame_sheet,
      inner_leaf_sheet = EXCLUDED.inner_leaf_sheet,
      leaf_thickness_mm = EXCLUDED.leaf_thickness_mm,
      frame_thickness_mm = EXCLUDED.frame_thickness_mm,
      seal_contour_count = EXCLUDED.seal_contour_count,
      seals = EXCLUDED.seals,
      leaf_insulation = EXCLUDED.leaf_insulation,
      frame_insulation = EXCLUDED.frame_insulation,
      thermal_break = EXCLUDED.thermal_break,
      sound_insulation_db = EXCLUDED.sound_insulation_db,
      main_lock = EXCLUDED.main_lock,
      additional_lock = EXCLUDED.additional_lock,
      night_latch = EXCLUDED.night_latch,
      peephole = EXCLUDED.peephole,
      standard_sizes = EXCLUDED.standard_sizes,
      custom_sizes = EXCLUDED.custom_sizes;
  `);

  pgm.sql(`
    INSERT INTO doors (name, kind, series_id)
    SELECT catalog.door_name, 'entrance', series.id
    FROM (VALUES
      ('Бронкс', '82'),
      ('Плимут', '82'),
      ('Марна', '82'),
      ('Блейк', '82'),
      ('Реймс', '82'),
      ('Эври', '82'),
      ('Рафаэль', '82'),
      ('Авиор (для дома)', '82'),
      ('Гелиос (для дома)', '82'),
      ('Версаче (для дома)', '82'),
      ('Онтарио (для дома)', '82'),
      ('Арктик (Хаски)', 'Хаски B'),
      ('Скаген (Хаски)', 'Хаски B'),
      ('Авенида (Хаски)', 'Хаски B'),
      ('Алерт (Хаски)', 'Хаски B'),
      ('Корнуэлл (Хаски)', 'Хаски B')
    ) AS catalog(door_name, series_name)
    JOIN series ON series.name = catalog.series_name
    WHERE NOT EXISTS (
      SELECT 1 FROM doors
      WHERE doors.name = catalog.door_name
        AND doors.kind = 'entrance'
    );
  `);
};

export const down = () => {
  throw new Error("The catalog import cannot be reverted automatically.");
};
