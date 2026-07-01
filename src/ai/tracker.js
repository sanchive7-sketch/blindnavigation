/**
 * Object Tracker using Centroid Tracking Algorithm
 * Assigns unique IDs to detected persons and maintains their positions across frames
 */

let nextId = 1;
const MAX_DISAPPEARED_FRAMES = 10;
const trackedObjects = new Map();

/**
 * Reset tracker state
 */
export function resetTracker() {
  nextId = 1;
  trackedObjects.clear();
}

/**
 * Calculate Euclidean distance between two points
 */
function euclideanDistance(p1, p2) {
  return Math.sqrt(Math.pow(p1.x - p2.x, 2) + Math.pow(p1.y - p2.y, 2));
}

/**
 * Calculate centroid of a bounding box
 */
function getCentroid(box) {
  const [x1, y1, x2, y2] = box;
  return {
    x: (x1 + x2) / 2,
    y: (y1 + y2) / 2
  };
}

/**
 * Assign positions to horizontal zones (left, center, right)
 */
function getHorizontalZone(x, frameWidth) {
  const third = frameWidth / 3;
  
  if (x < third) return 'left';
  if (x < 2 * third) return 'center';
  return 'right';
}

/**
 * Track detected persons across frames using centroid tracking
 * @param {Array} detections - Array of detection objects from YOLO
 * @param {number} frameWidth - Width of the frame
 * @param {number} frameHeight - Height of the frame
 * @returns {Array} Array of tracked objects with IDs
 */
export function trackPersons(detections, frameWidth, frameHeight) {
  // Filter only person detections
  const persons = detections.filter(d => d.className === 'person');
  
  // If no persons, mark all tracked objects as disappeared
  if (persons.length === 0) {
    trackedObjects.forEach((obj, id) => {
      obj.disappearedFrames++;
    });
    return [];
  }
  
  // Calculate centroids of current detections
  const currentCentroids = persons.map(person => ({
    centroid: getCentroid(person.box),
    detection: person,
    zone: getHorizontalZone(getCentroid(person.box).x, frameWidth)
  }));
  
  // Match existing tracked objects to new detections
  const matchedIds = new Set();
  const tracked = [];
  
  // For each existing tracked object, find the closest centroid
  trackedObjects.forEach((trackedObj, id) => {
    if (matchedIds.has(id)) return;
    
    let minDistance = Infinity;
    let bestMatch = null;
    
    currentCentroids.forEach((current, idx) => {
      if (matchedIds.has(`new-${idx}`)) return;
      
      const distance = euclideanDistance(
        { x: trackedObj.centroid.x, y: trackedObj.centroid.y },
        current.centroid
      );
      
      if (distance < minDistance) {
        minDistance = distance;
        bestMatch = { ...current, id: idx };
      }
    });
    
    // If found a match within threshold
    if (bestMatch && minDistance < 100) {
      matchedIds.add(`new-${bestMatch.id}`);
      matchedIds.add(id);
      
      const updatedObj = {
        id,
        centroid: bestMatch.centroid,
        zone: bestMatch.zone,
        previousCentroid: trackedObj.centroid,
        previousZone: trackedObj.zone,
        detection: bestMatch.detection,
        disappearedFrames: 0,
        firstSeen: trackedObj.firstSeen,
        lastSeen: Date.now()
      };
      
      trackedObjects.set(id, updatedObj);
      tracked.push(updatedObj);
    } else {
      trackedObj.disappearedFrames++;
    }
  });
  
  // Create new tracks for unmatched detections
  currentCentroids.forEach((current, idx) => {
    if (!matchedIds.has(`new-${idx}`)) {
      const newId = nextId++;
      const newObj = {
        id: newId,
        centroid: current.centroid,
        zone: current.zone,
        previousCentroid: null,
        previousZone: null,
        detection: current.detection,
        disappearedFrames: 0,
        firstSeen: Date.now(),
        lastSeen: Date.now()
      };
      
      trackedObjects.set(newId, newObj);
      tracked.push(newObj);
    }
  });
  
  // Remove objects that have been disappeared for too long
  const toRemove = [];
  trackedObjects.forEach((obj, id) => {
    if (obj.disappearedFrames > MAX_DISAPPEARED_FRAMES) {
      toRemove.push(id);
    }
  });
  toRemove.forEach(id => trackedObjects.delete(id));
  
  return tracked;
}

/**
 * Get all tracked persons
 */
export function getTrackedPersons() {
  return Array.from(trackedObjects.values());
}

/**
 * Get horizontal position description
 */
export function getPositionDescription(zone) {
  const descriptions = {
    left: 'on left',
    center: 'in center',
    right: 'on right'
  };
  return descriptions[zone] || '';
}
