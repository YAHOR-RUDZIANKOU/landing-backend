export const up = (pgm) => {
  pgm.createTable('door_variants', {
    id: { type: 'serial', primaryKey: true },
    door_id: {
      type: 'integer',
      notNull: true,
      references: 'doors(id)',
      onDelete: 'CASCADE',
    },
    code: { type: 'text', notNull: true },
    sort_order: { type: 'integer', notNull: true, check: 'sort_order > 0' },
    outside_material: { type: 'text' },
    outside_color: { type: 'text' },
    outside_swatch_hex: {
      type: 'text',
      notNull: true,
      check: "outside_swatch_hex ~ '^#[0-9a-fA-F]{6}$'",
    },
    inside_material: { type: 'text' },
    inside_color: { type: 'text' },
    inside_swatch_hex: {
      type: 'text',
      check: "inside_swatch_hex ~ '^#[0-9a-fA-F]{6}$'",
    },
    frame_finish: { type: 'text' },
    handles: {
      type: 'jsonb',
      notNull: true,
      default: pgm.func("'[]'::jsonb"),
      check: "jsonb_typeof(handles) = 'array'",
    },
    smart_lock: { type: 'text' },
    window: { type: 'text' },
  }, {
    constraints: { unique: ['door_id', 'code'] },
  });

  // Snapshot of the entrance variants in doors-landing/src/data/doors.json.
  pgm.sql(`
    INSERT INTO door_variants (
      door_id, code, sort_order,
      outside_material, outside_color, outside_swatch_hex,
      inside_material, inside_color, inside_swatch_hex,
      frame_finish, handles, smart_lock, "window"
    )
    SELECT
      door.id, catalog.code, catalog.sort_order,
      catalog.outside_material, catalog.outside_color, catalog.outside_swatch_hex,
      catalog.inside_material, catalog.inside_color, catalog.inside_swatch_hex,
      catalog.frame_finish, catalog.handles::jsonb, catalog.smart_lock, catalog.glazing
    FROM (VALUES
      (
        'bronks', 'bronks-v1', 1,
        'Soft Touch', 'Дымчатый кашемир', '#68635F',
        'Soft Touch', 'Белый кашемир', '#ECECEC',
        'муар «Черный»', '[{"type":"handle","model":"Squid","finish":"черный"}]', NULL, NULL
      ),
      (
        'bronks', 'bronks-v2', 2,
        'SteelLak®', 'Синий', '#2B333E',
        'Экошпон Premium', 'Ясень сливочный', '#F3EEDB',
        'муар «Черный» / «Слоновая кость»', '[{"type":"handle","model":"Squid","finish":"сатин"}]', NULL, NULL
      ),
      (
        'bronks', 'bronks-v3', 3,
        'Concord Panel', 'Эбен', '#684A2A',
        'SteelLak®', 'Слоновая кость', '#E6DDD4',
        'муар «Черный»', '[{"type":"handle","model":"Flow","finish":"черный"}]', NULL, NULL
      ),
      (
        'bronks', 'bronks-v4', 4,
        'PVC', 'Бетон бежевый', '#ABA29B',
        'PVC', 'Ясень белый', '#F2EFEA',
        'муар «Черный»', '[{"type":"handle","model":"Flow","finish":"черный"}]', NULL, NULL
      ),

      (
        'plimut', 'plimut-v1', 1,
        'Bjork Panel', 'Либерика', '#503730',
        'SteelLak®', 'Белый', '#DFDFDF',
        'муар «Черный»', '[{"type":"handle","model":"Flow","finish":"черный"}]', NULL, NULL
      ),
      (
        'plimut', 'plimut-v2', 2,
        'Color Shade', 'Тауп', '#A59E95',
        'Камень', 'Травертин кремовый', '#A29E97',
        'муар «Черный»', '[{"type":"handle","model":"Flow","finish":"сатинированное золото"}]', NULL, NULL
      ),
      (
        'plimut', 'plimut-v3', 3,
        'Concord Panel', 'Эбен', '#74532D',
        'Concord Panel', 'Эбен', '#73522A',
        'муар «Черный»', '[{"type":"handle","model":"Flow","finish":"черный"}]', NULL, NULL
      ),
      (
        'plimut', 'plimut-v4', 4,
        'SteelTex®', 'Антрацит', '#444348',
        'Камень', 'Травертин пепельный', '#6C6C71',
        'муар «Черный»', '[{"type":"handle","model":"Flow","finish":"матовый хром"}]', NULL, NULL
      ),

      (
        'marna', 'marna-v1', 1,
        'Soft Touch', 'Дымчатый кашемир', '#696460',
        'Soft Touch', 'Снежный кашемир', '#DDDDDD',
        'муар «Черный»', '[{"type":"handle","model":"Flow","finish":"матовый хром"}]', NULL, NULL
      ),
      (
        'marna', 'marna-v2', 2,
        'Soft Touch', 'Снежный кашемир', '#DDDDDD',
        'Soft Touch', 'Серый кашемир', '#998D84',
        'муар «Черный»', '[{"type":"handle","model":"Flow","finish":"черный"}]', NULL, NULL
      ),
      (
        'marna', 'marna-v3', 3,
        'SteelTex®', 'Шагрень антрацит', '#434247',
        'PVC', 'Серая лазурь', '#888481',
        'муар «Черный»', '[{"type":"handle","model":"Squid","finish":"хром"}]', NULL, NULL
      ),
      (
        'marna', 'marna-v4', 4,
        'Soft Touch', 'Черный кашемир', '#313332',
        'Soft Touch', 'Белый кашемир', '#DCD9D0',
        'муар «Черный»', '[{"type":"handle","model":"Flow","finish":"матовый хром"}]', NULL, NULL
      ),

      (
        'bleyk', 'bleyk-v1', 1,
        'SteelLak®', 'Небесно-голубой', '#768EB2',
        'Soft Touch', 'Снежный кашемир', '#BEBEBE',
        'муар «Черный» / «Белый»', '[{"type":"handle","model":"Armadillo Pava","finish":"золото"}]', NULL, NULL
      ),
      (
        'bleyk', 'bleyk-v2', 2,
        'SteelLak®', 'Марсала', '#612A27',
        'SteelTex®', 'Белый', '#BEBEBE',
        'муар «Черный»', '[{"type":"handle","model":"Flow","finish":"черный"}]', NULL, NULL
      ),
      (
        'bleyk', 'bleyk-v3', 3,
        'SteelTex®', 'Шагрень антрацит', '#414247',
        'SteelTex®', 'Шагрень антрацит', '#AFAFAF',
        'муар «Черный»', '[{"type":"handle","model":"Squid","finish":"черный"}]', NULL, NULL
      ),
      (
        'bleyk', 'bleyk-v4', 4,
        'PVC', 'Шагрень зеленая', '#414840',
        'PVC', 'Ясень белый', '#BEBEBE',
        'муар «Черный» / «Белый»', '[{"type":"handle","model":"Squid","finish":"бронза"}]', NULL, NULL
      ),

      (
        'reyms', 'reyms-v1', 1,
        'SteelLak®', 'Небесно-голубой', '#768EB4',
        'SteelLak®', 'Снежный', '#E6E2DE',
        'муар «Черный»', '[{"type":"handle","model":"Squid","finish":"сатин"}]', NULL, NULL
      ),
      (
        'reyms', 'reyms-v2', 2,
        'SteelLak®', NULL, '#676A59',
        'SteelLak®', 'Слоновая кость', '#E6DDD4',
        'муар «Черный»', '[{"type":"handle","model":"Squid","finish":"бронза"}]', NULL, NULL
      ),

      (
        'evri', 'evri-v1', 1,
        'Камень', 'Травертин пепельный', '#6C6B71',
        'Soft Touch', 'Белый кашемир', '#DAD7CE',
        'муар «Черный»', '[{"type":"handle","model":"Flow","finish":"черный"}]', NULL, NULL
      ),
      (
        'evri', 'evri-v2', 2,
        'Экошпон Premium', 'Ясень сливочный', '#F3ECDA',
        'Экошпон Premium', 'Дуб снежный', '#E2E4E5',
        'муар «Слоновая кость» / «Снежный»', '[{"type":"handle","model":"Squid","finish":"сатин"}]', NULL, NULL
      ),
      (
        'evri', 'evri-v3', 3,
        'SteelLak®', 'Зеленый турмалин', '#28523E',
        'SteelLak®', 'Слоновая кость', '#E6DDD4',
        'муар «Черный» / «Слоновая кость»', '[{"type":"handle","model":"Apecs 08-60","finish":"бронза"}]', NULL, NULL
      ),
      (
        'evri', 'evri-v4', 4,
        'PVC', 'Шагрень зеленая', '#414840',
        'Soft Touch', 'Серый кашемир', '#9B8E86',
        'муар «Черный»', '[{"type":"handle","model":"Flow","finish":"сатинированное золото"}]', NULL, NULL
      ),

      (
        'rafael', 'rafael-v1', 1,
        'SteelLak®', NULL, '#4E6677',
        'SteelTex®', 'Белый', '#DBDBDB',
        'муар «Черный»', '[{"type":"handle","model":"Squid","finish":"сатин"}]', NULL, NULL
      ),
      (
        'rafael', 'rafael-v2', 2,
        'SteelLak®', 'Черный', '#202020',
        'SteelLak®', 'Слоновая кость', '#E4DCD3',
        'муар «Черный» / «Снежный»', '[{"type":"handle","model":"Apecs 08-60","finish":"бронза"}]', NULL, NULL
      ),

      (
        'avior-house', 'avior-house-v1', 1,
        'SteelLak®', 'Слоновая кость', '#DFD6CC',
        'SteelLak®', 'Слоновая кость', '#E6DDD4',
        'муар «Слоновая кость»', '[{"type":"railing","model":"Corso","finish":null},{"type":"handle","model":"Flow","finish":"хром"}]', NULL, NULL
      ),
      (
        'avior-house', 'avior-house-v2', 2,
        'Bjork Panel', 'Эбен', '#805F3D',
        'SteelLak®', 'Снежный', '#E6E1DE',
        'муар «Черный» / «Снежный»', '[{"type":"railing","model":"Loft 40x1200 мм","finish":null},{"type":"handle","model":"Flow","finish":"черный"}]', NULL, NULL
      ),

      (
        'gelios-house', 'gelios-house-v1', 1,
        'SteelLak®', 'Нефрит', '#025952',
        'SteelLak®', 'Белый', '#DADADA',
        'муар «Черный»', '[]', 'Aqara N100', NULL
      ),
      (
        'gelios-house', 'gelios-house-v2', 2,
        'SteelLak®', NULL, '#38595D',
        'SteelLak®', 'Серый', '#CDC9C6',
        'муар «Черный»', '[{"type":"handle","model":"Squid","finish":"сатин"}]', NULL, NULL
      ),

      (
        'versache-house', 'versache-house-v1', 1,
        'SteelLak®', 'Белый', '#DEDEDE',
        'SteelTex®', 'Белый', '#DCDCDC',
        'муар «Белый»', '[{"type":"handle","model":"Apecs 08-60","finish":"хром"}]', NULL, NULL
      ),
      (
        'versache-house', 'versache-house-v2', 2,
        'SteelLak®', NULL, '#8C491D',
        'SteelLak®', 'Белый', '#DCDCDC',
        'муар «Черный» / «Белый»', '[{"type":"handle","model":"Palazzio","finish":null},{"type":"handle","model":"Armadillo Pava","finish":"бронза"}]', NULL, NULL
      ),

      (
        'ontario-house', 'ontario-house-v1', 1,
        'SteelLak®', 'Белый', '#F4F4F4',
        'SteelTex®', 'Белый', '#D8D8D8',
        'муар «Белый»', '[{"type":"handle","model":"Apecs 08-60","finish":"хром"}]', NULL, 'L'
      ),
      (
        'ontario-house', 'ontario-house-v2', 2,
        'SteelLak®', 'Антрацит', '#383E42',
        'PVC', 'Бетон бежевый', '#A69D96',
        'муар «Черный»', '[{"type":"railing","model":"Loft 40x1200 мм","finish":"черный"},{"type":"handle","model":"Flow","finish":"черный"}]', NULL, 'L'
      ),
      (
        'ontario-house', 'ontario-house-v3', 3,
        'Bjork Panel', 'Калабрия', '#755544',
        'SteelLak®', 'Слоновая кость', '#E0D7CC',
        'муар «Черный»', '[{"type":"handle","model":"Flow","finish":"черный"}]', NULL, 'L'
      ),
      (
        'ontario-house', 'ontario-house-v4', 4,
        'SteelLak®', 'Черный', '#464346',
        'SteelLak®', 'Серый', '#BBB9B4',
        'муар «Черный»', '[{"type":"handle","model":"Flow","finish":"хром"}]', NULL, 'L'
      ),

      (
        'arktik-husky', 'arktik-husky-v1', 1,
        'муар', 'Гранат', '#512E2A',
        'муар', 'Слоновая кость', '#E3DCD2',
        'муар «Гранат» / муар «Слоновая кость»', '[{"type":"railing","model":"Loft 40х1200 мм","finish":"шлифованная н/ж"},{"type":"handle","model":"Fuaro Flow","finish":"хром"}]', NULL, NULL
      ),
      (
        'arktik-husky', 'arktik-husky-v2', 2,
        'муар', 'Антрацит', '#3D3E40',
        'муар', 'Белый', '#DCDCDC',
        'муар «Антрацит» / муар «Белый»', '[{"type":"handle","model":"Fuaro Flow","finish":"матовый хром"}]', NULL, NULL
      ),

      (
        'skagen-husky', 'skagen-husky-v1', 1,
        'муар', 'Малахит', '#304936',
        'муар', 'Слоновая кость', '#E3DCD2',
        'муар «Малахит» / муар «Слоновая кость»', '[]', 'Morgan Secret SN-K8LW', NULL
      ),
      (
        'skagen-husky', 'skagen-husky-v2', 2,
        'муар', 'Антрацит', '#434343',
        'муар', 'Слоновая кость', '#E3DCD2',
        'муар «Антрацит» / муар «Слоновая кость»', '[{"type":"handle","model":"Fuaro Flow","finish":"черный"}]', NULL, NULL
      ),
      (
        'skagen-husky', 'skagen-husky-v3', 3,
        'ламинированное покрытие', 'Дуб золотой', '#643E17',
        'ламинированное покрытие', 'Дуб золотой', '#643E17',
        'ламинированное покрытие «Дуб золотой»', '[{"type":"railing","model":"Loft 60х1500 мм","finish":"ламинированное покрытие «Дуб золотой», с системой Electro-Latch Basic (управление кнопкой)"},{"type":"handle","model":"Fuaro Flow","finish":"черный"}]', NULL, NULL
      ),
      (
        'skagen-husky', 'skagen-husky-v4', 4,
        'муар', 'Коричневый', '#3C3431',
        'муар', 'Слоновая кость', '#E3DCD2',
        'муар «Коричневый» / муар «Слоновая кость»', '[{"type":"handle","model":"Fuaro Flow","finish":"матовый хром"}]', NULL, NULL
      ),

      (
        'avenida-husky', 'avenida-husky-v1', 1,
        'муар', 'Белый', '#D2D2D2',
        'муар', 'Белый', '#DBDBDB',
        'муар «Белый»', '[{"type":"railing","model":"Loft 40х1200 мм","finish":"черный"},{"type":"handle","model":"Fuaro Flow","finish":"черный"}]', NULL, NULL
      ),
      (
        'avenida-husky', 'avenida-husky-v2', 2,
        'муар', 'Белый', '#DDDDDD',
        'муар', 'Белый', '#E5E5E5',
        'муар «Белый»', '[{"type":"railing","model":"Loft 40х1200 мм","finish":"хром"},{"type":"handle","model":"Fuaro Flow","finish":"хром"}]', NULL, NULL
      ),
      (
        'avenida-husky', 'avenida-husky-v3', 3,
        'муар', 'Гранат', '#56332E',
        'муар', 'Слоновая кость', '#E3DCD2',
        'муар «Гранат» / муар «Слоновая кость»', '[{"type":"handle","model":"Apecs Inox","finish":"шлифованная н/ж"}]', NULL, NULL
      ),
      (
        'avenida-husky', 'avenida-husky-v4', 4,
        'муар', 'Коричневый', '#4C3C32',
        'муар', 'Слоновая кость', '#E4DDD7',
        'муар «Коричневый» / муар «Слоновая кость»', '[]', 'Aqara N100', NULL
      ),

      (
        'alert-husky', 'alert-husky-v1', 1,
        'муар', 'Антрацит', '#454545',
        'муар', 'Белый', '#DCDCDC',
        'муар «Антрацит» / муар «Белый»', '[{"type":"handle","model":"Fuaro Flow","finish":"хром"}]', NULL, 'B, витраж В3, контур серебро'
      ),
      (
        'alert-husky', 'alert-husky-v2', 2,
        'муар', 'Гранат', '#512E2A',
        'муар', 'Слоновая кость', '#DDD5CC',
        'муар «Гранат» / муар «Слоновая кость»', '[{"type":"handle","model":"Apecs Inox","finish":"шлифованная н/ж"}]', NULL, 'B, витраж В2, контур серебро'
      ),
      (
        'alert-husky', 'alert-husky-v3', 3,
        'муар', 'Сапфир', '#2C353A',
        'муар', 'Белый', '#DEDEDE',
        'муар «Сапфир» / муар «Белый»', '[{"type":"handle","model":"Fuaro Flow","finish":"черный"}]', NULL, 'B, витраж B3, контур черный'
      ),
      (
        'alert-husky', 'alert-husky-v4', 4,
        'муар', 'Коричневый', '#5B4F4A',
        'муар', 'Слоновая кость', '#CDC6BD',
        'муар «Коричневый» / муар «Слоновая кость»', '[{"type":"handle","model":"Apecs Inox","finish":"шлифованная н/ж"}]', NULL, 'B'
      ),

      (
        'kornuell-husky', 'kornuell-husky-v1', 1,
        'муар', 'Гранат', '#502D29',
        'муар', 'Белый', '#DFDFDF',
        'муар «Гранат» / муар «Белый»', '[{"type":"handle","model":"Fuaro Flow","finish":"хром"}]', NULL, 'К'
      ),
      (
        'kornuell-husky', 'kornuell-husky-v2', 2,
        'муар', 'Белый', '#E7E7E8',
        'муар', 'Белый', '#EDEDED',
        'муар «Белый»', '[{"type":"handle","model":"Apecs Inox","finish":"шлифованная н/ж"}]', NULL, 'К'
      ),
      (
        'kornuell-husky', 'kornuell-husky-v3', 3,
        'муар', 'Малахит', '#183327',
        'муар', 'Слоновая кость', '#E3DCD6',
        'муар «Малахит» / муар «Слоновая кость»', '[{"type":"handle","model":"Fuaro Flow","finish":"черный"}]', NULL, 'К'
      ),
      (
        'kornuell-husky', 'kornuell-husky-v4', 4,
        'муар', 'Коричневый', '#2B1F1A',
        'муар', 'Слоновая кость', '#E3DCD6',
        'муар «Коричневый» / муар «Слоновая кость»', '[{"type":"handle","model":"Fuaro Flow","finish":"хром"}]', NULL, 'К'
      )
    ) AS catalog(
      door_slug, code, sort_order,
      outside_material, outside_color, outside_swatch_hex,
      inside_material, inside_color, inside_swatch_hex,
      frame_finish, handles, smart_lock, glazing
    )
    LEFT JOIN doors AS door ON door.slug = catalog.door_slug AND door.kind = 'entrance';
  `);
};

export const down = (pgm) => {
  pgm.dropTable('door_variants');
};
