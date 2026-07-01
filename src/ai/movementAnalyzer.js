/**
 * Movement Analyzer
 * Analyzes person movement between frames to determine if stationary or moving
 */

const MOVEMENT_THRESHOLD = 15;

/**
 * Calculate the displacement between current and previous centroid positions
 */
export function calculateDisplacement(currentCentroid, previousCentroid) {
  if (!previousCentroid) return 0;
  
  return Math.sqrt(
    Math.pow(currentCentroid.x - previousCentroid.x, 2) +
    Math.pow(currentCentroid.y - previousCentroid.y, 2)
  );
}

/**
 * Determine if a person is moving based on centroid displacement
 */
export function isMoving(displacement) {
  return displacement > MOVEMENT_THRESHOLD;
}

/**
 * Get movement description based on displacement
 */
export function getMovementDescription(displacement) {
  return isMoving(displacement) ? 'moving' : 'standing';
}

/**
 * Analyze all tracked persons and return their movement status
 */
export function analyzeMovements(trackedPersons) {
  return trackedPersons.map(person => {
    const displacement = calculateDisplacement(
      person.centroid,
      person.previousCentroid
    );
    
    const movement = isMoving(displacement) ? 'moving' : 'standing';
    const direction = getDirection(person.centroid, person.previousCentroid);
    
    return {
      id: person.id,
      zone: person.zone,
      movement,
      direction,
      displacement,
      detection: person.detection
    };
  });
}

/**
 * Get direction of movement based on centroid change
 */
function getDirection(current, previous) {
  if (!previous) return 'unknown';
  
  const dx = current.x - previous.x;
  const dy = current.y - previous.y;
  
  if (Math.abs(dx) > Math.abs(dy)) {
    return dx > 0 ? 'right' : 'left';
  } else {
    return dy > 0 ? 'down' : 'up';
  }
}

/**
 * Format alert message for a person
 */
export function formatPersonAlert(personInfo) {
  const movementText = personInfo.movement === 'moving' ? 'moving' : 'standing';
  const zoneText = personInfo.zone || '';
  
  if (zoneText) {
    return `Person ${movementText} ${zoneText}`;
  }
  return `Person ${movementText}`;
}

/**
 * Check if wall is too close based on bounding box width
 */
export function isWallTooClose(wallDetection, frameWidth) {
  if (!wallDetection) return false;
  
  const [x1, , x2] = wallDetection.box;
  const boxWidth = x2 - x1;
  const widthPercentage = (boxWidth / frameWidth) * 100;
  
  return widthPercentage > 40;
}

/**
 * Get wall proximity description
 */
export function getWallProximityDescription(widthPercentage) {
  if (widthPercentage > 60) {
    return 'extremely close';
  } else if (widthPercentage > 50) {
    return 'very close';
  } else if (widthPercentage > 40) {
    return 'close';
  }
  return 'detected';
}
