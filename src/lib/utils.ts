import { supabase } from "./supabase";

export interface Field {
  id: number;
  name: string;
  created_at?: string;
}

export async function getFields(): Promise<Field[]> {
  const { data, error } = await supabase
    .from("Fields")
    .select(`
      id,
      name,
      area,
      created_at,
      roi,
      user_id,
      profile:profiles(*)
    `);

  if (error) {
    console.error("Error fetching fields:", error);
    return [];
  }

  return data as Field[];
}




export interface Profile {
  id: string;
  full_name: string;
  farm_size: number;
  avatar_url?: string | null;
  updated_at?: string | null;
}

// Fetch all profiles
export async function getProfiles(): Promise<Profile[]> {
  const { data, error } = await supabase
    .from("profiles")
    .select("*"); // you can also specify columns if needed

  if (error) {
    console.error("Error fetching profiles:", error);
    return [];
  }

  return data as Profile[];
}


export interface ROI {
  latitude: number;
  longitude: number;
}

export interface Profile {
  id: string;
  full_name: string;
  farm_size: number;
  avatar_url?: string | null;
  updated_at?: string | null;
}

export interface Field {
  id: number;
  name: string;
  area: number;
  created_at?: string;
  roi: ROI[];
  user_id: string;
  profile?: Profile;
}

export interface FieldFirstCoord {
  id: number;
  name: string;
  user_id: string;
  first_coord: ROI | null;
}

export async function getFieldsWithFirstCoord(): Promise<FieldFirstCoord[]> {
  const { data, error } = await supabase
    .from("Fields")
    .select(`
      id,
      name,
      area,
      created_at,
      roi,
      user_id,
      profile:profiles(*)
    `);

  if (error) {
    console.error("Error fetching fields:", error);
    return [];
  }

  const fields = data as Field[];

  const extracted: FieldFirstCoord[] = fields.map((field) => ({
    id: field.id,
    name: field.name,
    user_id: field.user_id,
    area:field.area,
    first_coord: field.roi.length > 0 ? field.roi[0] : null,
  }));

  return extracted;
}


export async function getProfilesCount(): Promise<number> {
  const { count, error } = await supabase
    .from("profiles")
    .select("*", { count: "exact", head: true }); 

  if (error) {
    console.error("Error fetching profiles count:", error);
    return 0;
  }

  return count || 0;
}


export async function getFieldsCount(): Promise<number> {
  const { count, error } = await supabase
    .from("Fields")
    .select("*", { count: "exact", head: true }); 

  if (error) {
    console.error("Error fetching profiles count:", error);
    return 0;
  }

  return count || 0;
}

// TOtal Area Calutoion

export async function getTotalArea(): Promise<number> {
  const { data, error } = await supabase
    .from("Fields")
    .select("area");

  if (error) {
    console.error("Error fetching areas:", error);
    return 0;
  }

  const totalArea = (data || []).reduce((sum, field) => sum + (field.area || 0), 0);

  return totalArea;
}


// Proivnce 
export async function getProvinceCounts(): Promise<Record<string, number>> {
  const { data, error } = await supabase
    .from("profiles")
    .select("Province");

  if (error) {
    console.error("Error fetching province list:", error);
    return {};
  }

  const counts: Record<string, number> = {};

  data.forEach(p => {
    const province = p.Province || "Unknown";
    counts[province] = (counts[province] || 0) + 1;
  });

  return counts;
}


// Usage

function convertTo12Months(data) {
  const months = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];

  // Create map: { "Nov": 17, "Dec": 9 }
  const monthTotals = {};

  data.forEach(item => {
    const sum =
      (item.yeildModel || 0) +
      (item.npkModal || 0) +
      (item.pestModal || 0) +
      (item.cropModal || 0);

    monthTotals[item.month] = sum;
  });

  // Build final 12-value array
  return months.map(m => monthTotals[m] || 0);
}


export async function getUsageByMonth() {
  const { data, error } = await supabase
  .from("usage")
  .select("*");

if (error) {
  console.error(error);
  return [];
}
  
  return convertTo12Months(data);
}

function convertToSeries(data) {
  const months = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];

  // Prepare empty arrays for 12 months
  const yieldArr = Array(12).fill(0);
  const npkArr = Array(12).fill(0);
  const pestArr = Array(12).fill(0);
  const cropArr = Array(12).fill(0);

  data.forEach(item => {
    const monthIndex = months.indexOf(item.month);
    if (monthIndex === -1) return; // skip if month doesn't match

    yieldArr[monthIndex] = item.yeildModel || 0;
    npkArr[monthIndex] = item.npkModal || 0;
    pestArr[monthIndex] = item.pestModal || 0;
    cropArr[monthIndex] = item.cropModal || 0;
  });

  return [
    { name: "Yield Model", data: yieldArr },
    { name: "NPK Model",   data: npkArr },
    { name: "Pest Model",  data: pestArr },
    { name: "Crop Model",  data: cropArr }
  ];
}



export async function getUsageByMonthSeries() {
  const { data, error } = await supabase
  .from("usage")
  .select("*");

if (error) {
  console.error(error);
  return [];
}
  
  return convertToSeries(data);
}