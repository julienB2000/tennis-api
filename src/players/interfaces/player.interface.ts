export interface PlayerCountry {
  picture: string;
  code: string;
}

export interface PlayerData {
  rank: number;
  points: number;
  weight: number; // grams
  height: number; // cm
  age: number;
  last: number[]; // 1 = win, 0 = loss
}

export interface Player {
  id: number;
  firstname: string;
  lastname: string;
  shortname: string;
  sex: string;
  country: PlayerCountry;
  picture: string;
  data: PlayerData;
}
