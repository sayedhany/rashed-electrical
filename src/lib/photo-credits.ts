export type PhotoCredit = {
  author: string;
  license: string;
  source: string;
};

/** Third-party reference photos (Wikimedia Commons). CC BY / BY-SA require visible attribution. */
export const photoCredits: Record<string, PhotoCredit> = {
  "/products/bms.jpg": {
    author: "iSys.PL",
    license: "Attribution",
    source:
      "https://commons.wikimedia.org/wiki/File:EHouse_PRO_Building_Management_System_for_Central-switchboard.jpg",
  },
  "/products/fire-alarm.jpg": {
    author: "Valenzuela400",
    license: "CC BY-SA 4.0",
    source: "https://commons.wikimedia.org/wiki/File:Fire_alarm_control_panelB.jpg",
  },
  "/products/fire-alarm-2.jpg": {
    author: "Connor C.",
    license: "CC0",
    source:
      "https://commons.wikimedia.org/wiki/File:SMS_Senator_Fire_Alarm_Control_Panel.jpg",
  },
  "/products/firefighting.jpg": {
    author: "Kgbo",
    license: "CC BY-SA 4.0",
    source: "https://commons.wikimedia.org/wiki/File:Fire_Pump_Room,_Brisbane,_2021.jpg",
  },
  "/products/pfc.jpg": {
    author: "Diegopd",
    license: "Public domain",
    source: "https://commons.wikimedia.org/wiki/File:Quadrorifasamento.JPG",
  },
  "/products/pfc-cabinet.jpg": {
    author: "SirDauwe",
    license: "CC BY-SA 4.0",
    source: "https://commons.wikimedia.org/wiki/File:Cos_Phi_Verbetering.jpg",
  },
  "/products/pfc-regulator.jpg": {
    author: "Nazmul.t2",
    license: "CC BY-SA 4.0",
    source: "https://commons.wikimedia.org/wiki/File:Power_factor_regulator.jpg",
  },
};

export function getPhotoCredit(src: string): PhotoCredit | undefined {
  return photoCredits[src];
}
