const columns = {
  purpose: { type: 'text' },
  outer_leaf_sheet: { type: 'text' },
  frame_sheet: { type: 'text' },
  inner_leaf_sheet: { type: 'text' },
  leaf_thickness_mm: { type: 'numeric', check: 'leaf_thickness_mm > 0' },
  frame_thickness_mm: { type: 'numeric', check: 'frame_thickness_mm > 0' },
  seal_contour_count: { type: 'integer', check: 'seal_contour_count >= 0' },
  seals: { type: 'text' },
  leaf_insulation: { type: 'text' },
  frame_insulation: { type: 'text' },
  thermal_break: { type: 'text' },
  sound_insulation_db: { type: 'integer', check: 'sound_insulation_db >= 0' },
  main_lock: { type: 'text' },
  additional_lock: { type: 'text' },
  night_latch: { type: 'text' },
  peephole: { type: 'text' },
  standard_sizes: { type: 'text' },
  custom_sizes: { type: 'text' },
};

export const up = (pgm) => {
  pgm.addColumns('series', columns);
};

export const down = (pgm) => {
  pgm.dropColumns('series', Object.keys(columns));
};
