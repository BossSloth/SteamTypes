export interface AppRatingAuxData {
  descriptor_images?: RatingDescriptorImage[];

  descriptors?: string[];

  esrb_online_interactions_not_rated?: boolean;

  esrb_online_music_not_rated?: boolean;

  interactive_elements?: string[];

  official_id?: string;
}

export interface AppRating {
  agency_rating?: AgencyRating;

  aux_data?: AppRatingAuxData;

  banned?: boolean;

  rating?: string;

  rating_agency?: RatingAgency;

  required_age?: number;

  source?: AppRatingSource;

  use_age_gate?: boolean;
}

export enum RatingAgency {
  Invalid = 0,
  ESRB = 1,
  PEGI = 2,
  BBFC = 3,
  USK = 4,
  OFLC_AU = 5,
  OFLC_NZ = 6,
  CERO = 7,
  GRAC = 8,
  GMEDIA = 9,
  DEJUS = 10,
  IMDA = 11,
  FPB = 12,
  TESRI = 13,
  RARS = 14,
  AGCOM = 15,
  IGRS = 16,
  Steam_Germany = 17,
  Steam_Australia = 18,
  CADPA = 19,
}

export enum AppRatingSource {
  Invalid = 0,
  Official = 1,
  Generated = 2,
}

export enum RatingDescriptorImage {
  Invalid = 0,
  CERO_Love = 1,
  CERO_SexualContent = 2,
  CERO_Violence = 3,
  CERO_Horror = 4,
  CERO_DrinkingSmoking = 5,
  CERO_Gambling = 6,
  CERO_Crime = 7,
  CERO_Drugs = 8,
  CERO_Language = 9,
}

export enum AgencyRating {
  Invalid = 0,
  ESRB_RP = 1,
  ESRB_EC = 2,
  ESRB_E = 3,
  ESRB_E10 = 4,
  ESRB_T = 5,
  ESRB_M = 6,
  ESRB_AO = 7,
  ESRB_RPM = 8,
  PEGI_3 = 20,
  PEGI_4 = 21,
  PEGI_6 = 22,
  PEGI_7 = 23,
  PEGI_11 = 24,
  PEGI_12 = 25,
  PEGI_15 = 26,
  PEGI_16 = 27,
  PEGI_18 = 28,
  BBFC_U = 40,
  BBFC_UC = 41,
  BBFC_PG = 42,
  BBFC_12 = 43,
  BBFC_12A = 44,
  BBFC_15 = 45,
  BBFC_18 = 46,
  BBFC_R18 = 47,
  USK_0 = 60,
  USK_6 = 61,
  USK_12 = 62,
  USK_16 = 63,
  USK_18 = 64,
  OFLC_AU_G = 80,
  OFLC_AU_PG = 81,
  OFLC_AU_M = 82,
  OFLC_AU_MA15 = 83,
  OFLC_AU_R18 = 84,
  OFLC_AU_X18 = 85,
  OFLC_AU_CTC = 86,
  OFLC_NZ_G = 100,
  OFLC_NZ_PG = 101,
  OFLC_NZ_R13 = 102,
  OFLC_NZ_M = 103,
  OFLC_NZ_MA15 = 104,
  OFLC_NZ_R15 = 105,
  OFLC_NZ_R16 = 106,
  OFLC_NZ_R18 = 107,
  OFLC_NZ_X18 = 108,
  OFLC_NZ_CTC = 109,
  CERO_A = 120,
  CERO_B = 121,
  CERO_C = 122,
  CERO_D = 123,
  CERO_Z = 124,
  CERO_STATS = 125,
  CERO_SAMPLER = 126,
  CERO_RP = 127,
  GRAC_ALL = 140,
  GRAC_12 = 141,
  GRAC_15 = 142,
  GRAC_18 = 143,
  GRAC_19 = 144,
  GMEDIA_3 = 160,
  GMEDIA_7 = 161,
  GMEDIA_12 = 162,
  GMEDIA_16 = 163,
  GMEDIA_18 = 164,
  GMEDIA_21 = 165,
  GMEDIA_TBC = 166,
  DEJUS_L = 180,
  DEJUS_6 = 181,
  DEJUS_10 = 182,
  DEJUS_12 = 183,
  DEJUS_14 = 184,
  DEJUS_16 = 185,
  DEJUS_18 = 186,
  IMDA_AA16 = 200,
  IMDA_M18 = 201,
  FPB_A = 220,
  FPB_PG = 221,
  FPB_7_9PG = 222,
  FPB_10_12PG = 223,
  FPB_13 = 224,
  FPB_16 = 225,
  FPB_18 = 226,
  TESRI_G = 240,
  TESRI_P6 = 241,
  TESRI_C12 = 242,
  TESRI_C15 = 243,
  TESRI_R = 244,
  RARS_0 = 260,
  RARS_6 = 261,
  RARS_12 = 262,
  RARS_16 = 263,
  RARS_18 = 264,
  AGCOM_3 = 280,
  AGCOM_4 = 281,
  AGCOM_7 = 282,
  AGCOM_12 = 283,
  AGCOM_16 = 284,
  AGCOM_18 = 285,
  IGRS_3 = 300,
  IGRS_7 = 301,
  IGRS_13 = 302,
  IGRS_15 = 303,
  IGRS_18 = 304,
  Steam_Germany_0 = 320,
  Steam_Germany_6 = 321,
  Steam_Germany_10 = 322,
  Steam_Germany_12 = 323,
  Steam_Germany_13 = 324,
  Steam_Germany_14 = 325,
  Steam_Germany_15 = 326,
  Steam_Germany_16 = 327,
  Steam_Germany_17 = 328,
  Steam_Germany_18 = 329,
  Steam_Australia_0 = 340,
  Steam_Australia_PG = 341,
  Steam_Australia_M = 342,
  Steam_Australia_MA15 = 343,
  Steam_Australia_R18 = 344,
  CADPA_8 = 360,
  CADPA_12 = 361,
  CADPA_16 = 362,
}
