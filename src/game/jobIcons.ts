/**
 * Unique, BitLife-style emoji icon per job ID.
 * No two jobs within the same sector share an icon.
 */
export const JOB_UNIQUE_EMOJI: Record<string, string> = {
  // 1. Teen & Youth (7)
  sell_sweets: '🍬',
  wash_cars: '🧽',
  help_spaza: '🏪',
  work_kfc: '🍗',
  work_shoprite: '🛒',
  taxi_assistant: '🗣️',
  delivery_youth: '🛵',

  // 2. Entertainment (10)
  bg_extra: '🧍',
  theater_actor: '🎭',
  voice_artist: '🎙️',
  stunt_double: '💥',
  soap_actor: '🎬',
  tv_presenter: '📺',
  film_lead: '🌟',
  scriptwriter: '📝',
  fashion_model: '📸',
  film_director: '🎥',

  // 3. Music (8)
  backing_vocalist: '🎤',
  club_dj: '🎧',
  amapiano_artist: '🎹',
  sound_engineer: '🎚️',
  music_producer: '🎛️',
  gospel_singer: '🙏',
  tour_manager: '🚌',
  influencer: '🤳',

  // 4. Business, Banking & Finance (15)
  cashier: '🧾',
  spaza_worker: '🏪',
  bookkeeper_clerk: '🧮',
  call_centre: '🎧',
  bank_teller: '🏦',
  sales_exec: '🚘',
  estate_agent: '🏡',
  hr_officer: '👥',
  supply_planner: '📦',
  chartered_acct: '📊',
  financial_advisor: '💹',
  bank_manager: '💳',
  investment_banker: '📈',
  chief_economist: '🪙',
  corporate_ceo: '👔',

  // 5. Public Service & Law (13)
  security_guard: '🛡️',
  traffic_officer: '🚦',
  metro_police: '🚔',
  police_officer: '👮',
  municipal_clerk: '🗂️',
  court_clerk: '📄',
  saps_detective: '🕵️',
  hawks_investigator: '🦅',
  home_affairs_mgr: '🪪',
  prosecutor: '📁',
  lawyer: '⚖️',
  magistrate: '🔨',
  const_judge: '👨‍⚖️',

  // 6. Politics & Governance (6)
  ward_councillor: '🗳️',
  municipal_speaker: '🎙️',
  executive_mayor: '🏙️',
  mec_provincial: '🏛️',
  cabinet_minister: '💼',
  president_republic: '🇿🇦',

  // 7. Education (7)
  educator_assistant: '🍎',
  ecd_teacher: '🧸',
  private_tutor: '📚',
  teacher: '👩‍🏫',
  tvet_lecturer: '🧰',
  school_principal: '🏫',
  univ_professor: '🎓',

  // 8. Healthcare (11)
  clinic_receptionist: '📋',
  pharmacy_asst: '🧴',
  enrolled_nurse: '🩹',
  nurse: '🧑‍⚕️',
  paramedic: '🚑',
  clinical_psychologist: '🧠',
  physiotherapist: '🦵',
  pharmacist: '💊',
  dentist: '🦷',
  doctor: '🩺',
  surgeon: '🏥',

  // 9. Trades & Technical (12)
  cleaner: '🧹',
  car_wash_worker: '🚗',
  piece_job_worker: '🧱',
  construction_labourer: '👷',
  painter_handyman: '🖌️',
  mechanic: '🔧',
  panel_beater: '🎨',
  plumber: '🚿',
  electrician: '⚡',
  solar_installer: '☀️',
  welder: '🔥',
  building_contractor: '🏗️',

  // 10. Transport & Aviation (10)
  uber_driver: '🚕',
  taxi_driver: '🚐',
  rank_marshal: '📢',
  fleet_dispatcher: '📡',
  truck_driver: '🚛',
  train_driver: '🚆',
  drone_pilot: '🛸',
  racing_instructor: '🏎️',
  airline_pilot: '✈️',
  taxi_boss: '🚌',

  // 11. Sport (8)
  soccer_ref: '🟥',
  personal_trainer: '💪',
  youth_coach: '📋',
  sports_scientist: '🧬',
  marathon_runner: '🏃',
  rugby_player: '🏉',
  cricket_pro: '🏏',
  soccer_player: '⚽',

  // 12. Agriculture & Mining (9)
  farm_hand: '🌽',
  tractor_op: '🚜',
  poultry_mgr: '🐔',
  game_ranger: '🦏',
  winemaker: '🍷',
  agronomist: '🌱',
  farm_manager: '🌾',
  veterinarian: '🐾',
  mine_manager: '⛏️',

  // 13. Technology & Engineering (10)
  it_helpdesk: '🖥️',
  qa_tester: '🐛',
  ux_designer: '📐',
  data_analyst: '📊',
  software_dev: '💻',
  cyber_analyst: '🔐',
  engineer: '⚙️',
  grid_architect: '🔋',
  ai_scientist: '🤖',
  cto_exec: '🌐',

  // 14. Hospitality (6)
  barista_waiter: '🍽️',
  hotel_reception: '🛎️',
  sous_chef: '🥩',
  head_chef: '👨‍🍳',
  safari_guide: '🦁',
  lodge_manager: '🏨',

  // 15. Community (6)
  community_health: '❤️‍🩹',
  youth_mentor: '🤝',
  sangoma: '🪘',
  pastor_prophet: '⛪',
  social_worker: '🫶',
  ngo_director: '🌍',

  // 16. Criminal & Syndicate (15)
  street_hustler_boss: '🕶️',
  street_pickpocket: '👛',
  dealer: '🌿',
  weed_dealer: '🍃',
  car_thief: '🚗',
  house_robber: '🏠',
  tik_dealer: '💎',
  smuggler_runner: '📦',
  cocaine_dealer: '❄️',
  syndicate_enforcer: '👊',
  cartel_supplier: '🚢',
  hitman: '🎯',
  atm_bomber: '💣',
  heist_planner: '🗺️',
  gang_boss: '👑',
};

const SECTOR_FALLBACK_EMOJI: Record<string, string> = {
  'Teen & Youth': '🍬',
  Sport: '⚽',
  Music: '🎤',
  Entertainment: '🎭',
  Trades: '🔧',
  Business: '💼',
  Transport: '🚐',
  Agriculture: '🌽',
  Hospitality: '🍽️',
  Community: '🤝',
  Politics: '🏛️',
  Criminal: '🕶️',
  Healthcare: '🩺',
  Education: '📚',
  'Public Service': '🛡️',
  Technology: '💻',
};

export function getJobEmoji(jobId: string, sector?: string): string {
  const exact = JOB_UNIQUE_EMOJI[jobId];
  if (exact) return exact;
  if (sector && SECTOR_FALLBACK_EMOJI[sector]) return SECTOR_FALLBACK_EMOJI[sector];
  return '💼';
}
