export interface SubZone {
  id: string;
  name: string;
  pincodes: string[];
  lat: number;
  lng: number;
}

export interface Zone {
  id: string;
  name: string;
  subZones: SubZone[];
}

export const DELIVERY_ZONES: Zone[] = [
  {
    id: "nellore",
    name: "Nellore",
    subZones: [
      {
        id: "nellore-east",
        name: "Haranathapuram & Mini Bypass Area",
        pincodes: ["524003", "524004"],
        lat: 14.4426,
        lng: 79.9865,
      },
      {
        id: "nellore-south",
        name: "Dargamitta & Vedayapalem",
        pincodes: ["524004"],
        lat: 14.4285,
        lng: 79.9754,
      },
      {
        id: "nellore-central",
        name: "VRC Center & Trunk Road",
        pincodes: ["524001"],
        lat: 14.4475,
        lng: 79.9856,
      },
      {
        id: "nellore-west",
        name: "Balaji Nagar & Stonehousepet",
        pincodes: ["524002"],
        lat: 14.4552,
        lng: 79.9701,
      },
    ],
  },
  {
    id: "kavali",
    name: "Kavali",
    subZones: [
      {
        id: "kavali-central",
        name: "GNT Road & Janathapet",
        pincodes: ["524201"],
        lat: 14.9126,
        lng: 79.9925,
      },
      {
        id: "kavali-north",
        name: "RTC Bus Stand & Vaddipalem",
        pincodes: ["524201", "524202"],
        lat: 14.9212,
        lng: 79.9885,
      },
      {
        id: "kavali-south",
        name: "Trunk Road & Cooperative Colony",
        pincodes: ["524203"],
        lat: 14.9035,
        lng: 79.9962,
      },
    ],
  },
];

export function getZoneByPincode(pincode: string): { zone: string; subZone: string } {
  const cleanPin = pincode.trim();
  for (const zone of DELIVERY_ZONES) {
    for (const subZone of zone.subZones) {
      if (subZone.pincodes.includes(cleanPin)) {
        return { zone: zone.id, subZone: subZone.id };
      }
    }
  }
  
  // Fallbacks by prefix
  if (cleanPin.startsWith("5242")) {
    return { zone: "kavali", subZone: "kavali-central" };
  }
  return { zone: "nellore", subZone: "nellore-east" };
}
