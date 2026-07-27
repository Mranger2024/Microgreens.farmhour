export interface Stop {
  orderId: string;
  lat: number;
  lng: number;
  address: string;
}

// Origin is the hydroponics farm location in Nellore/Kavali
export const FARM_ORIGIN = {
  lat: parseFloat(process.env.NEXT_PUBLIC_FARM_ORIGIN_LAT || "14.4426"),
  lng: parseFloat(process.env.NEXT_PUBLIC_FARM_ORIGIN_LNG || "79.9865"),
  address: "FarmHour Hydroponics Hub, Nellore",
};

// Haversine distance between two sets of coordinates (in km)
export function haversineDistance(lat1: number, lon1: number, lat2: number, lon2: number): number {
  const R = 6371; // Earth's radius in km
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

function buildDistanceMatrix(stops: Stop[], originLat: number, originLng: number): number[][] {
  const points = [{ lat: originLat, lng: originLng, orderId: "origin", address: "" }, ...stops];
  const matrix: number[][] = [];
  
  for (let i = 0; i < points.length; i++) {
    matrix[i] = [];
    for (let j = 0; j < points.length; j++) {
      matrix[i][j] = haversineDistance(
        points[i].lat,
        points[i].lng,
        points[j].lat,
        points[j].lng
      );
    }
  }
  
  return matrix;
}

// Greedy Nearest-Neighbor Tour construction
function nearestNeighborTour(stops: Stop[], originLat: number, originLng: number): Stop[] {
  const unvisited = [...stops];
  const tour: Stop[] = [];
  let currentLat = originLat;
  let currentLng = originLng;

  while (unvisited.length > 0) {
    let nearestIndex = 0;
    let minDistance = Infinity;

    for (let i = 0; i < unvisited.length; i++) {
      const dist = haversineDistance(
        currentLat,
        currentLng,
        unvisited[i].lat,
        unvisited[i].lng
      );
      if (dist < minDistance) {
        minDistance = dist;
        nearestIndex = i;
      }
    }

    const nextStop = unvisited[nearestIndex];
    tour.push(nextStop);
    unvisited.splice(nearestIndex, 1);
    currentLat = nextStop.lat;
    currentLng = nextStop.lng;
  }

  return tour;
}

// 2-opt refinement to eliminate path crossing/intersections
function twoOpt(tour: Stop[], matrix: number[][]): Stop[] {
  let improved = true;
  const n = tour.length;
  // We offset the matrix indices by +1 because index 0 in matrix is the farm origin
  // tour stops are indices 1..n in the matrix

  while (improved) {
    improved = false;
    for (let i = 1; i < n - 1; i++) {
      for (let j = i + 1; j < n; j++) {
        // Distance of current edges: (i-1 -> i) and (j -> j+1)
        const currentDist =
          matrix[i - 1][i] + matrix[j][j + 1 <= n ? j + 1 : 0];

        // Distance if we swap: (i-1 -> j) and (i -> j+1)
        const newDist =
          matrix[i - 1][j] + matrix[i][j + 1 <= n ? j + 1 : 0];

        if (newDist < currentDist - 1e-9) {
          // Reverse tour slice from i to j
          const sub = tour.slice(i, j + 1).reverse();
          tour.splice(i, j - i + 1, ...sub);
          improved = true;
        }
      }
    }
  }

  return tour;
}

/**
 * Optimizes a list of delivery stops starting from farm origin,
 * returning the optimized sequence, total travel distance, and estimated duration.
 */
export function getOptimizedRoute(
  stops: Stop[],
  originLat: number = FARM_ORIGIN.lat,
  originLng: number = FARM_ORIGIN.lng
): {
  orderedStops: Stop[];
  totalDistanceKm: number;
  estimatedMinutes: number;
} {
  if (stops.length === 0) {
    return { orderedStops: [], totalDistanceKm: 0, estimatedMinutes: 0 };
  }

  // Generate initial greedy tour
  let optimizedTour = nearestNeighborTour(stops, originLat, originLng);
  
  // Build distance matrix including the origin at index 0
  const matrix = buildDistanceMatrix(optimizedTour, originLat, originLng);
  
  // Refine using 2-opt swaps
  optimizedTour = twoOpt(optimizedTour, matrix);

  // Calculate final total distance
  let totalKm = haversineDistance(originLat, originLng, optimizedTour[0].lat, optimizedTour[0].lng);
  for (let i = 0; i < optimizedTour.length - 1; i++) {
    totalKm += haversineDistance(
      optimizedTour[i].lat,
      optimizedTour[i].lng,
      optimizedTour[i + 1].lat,
      optimizedTour[i + 1].lng
    );
  }

  // Assuming average urban traffic speed in India for a delivery rider is ~25 km/h
  // Add 4 minutes service time per delivery stop
  const SPEED_KMH = 22; 
  const travelDurationMin = (totalKm / SPEED_KMH) * 60;
  const serviceDurationMin = stops.length * 4;
  const totalDurationMin = Math.ceil(travelDurationMin + serviceDurationMin);

  return {
    orderedStops: optimizedTour,
    totalDistanceKm: parseFloat(totalKm.toFixed(2)),
    estimatedMinutes: totalDurationMin,
  };
}
