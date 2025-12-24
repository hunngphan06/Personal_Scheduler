/**
 * Utility functions for handling recurring schedules
 */

/**
 * Generate recurring schedule instances based on parent schedule
 * @param {Object} parentSchedule - The parent schedule with recurring information
 * @returns {Array} Array of schedule instances
 */
export const generateRecurringInstances = (parentSchedule) => {
  const instances = [];
  
  if (!parentSchedule.isRecurring) {
    return instances;
  }

  const startDate = new Date(parentSchedule.startTime);
  const endDate = new Date(parentSchedule.endTime);
  const duration = endDate - startDate; // Duration in milliseconds
  
  // Determine the end date for recurring
  const recurringEndDate = parentSchedule.recurringEndDate 
    ? new Date(parentSchedule.recurringEndDate)
    : new Date(startDate.getTime() + 365 * 24 * 60 * 60 * 1000); // Default 1 year

  let currentDate = new Date(startDate);
  
  // Skip the first occurrence (already created as parent)
  currentDate = getNextOccurrence(currentDate, parentSchedule.recurringType);
  
  // Generate instances up to 100 occurrences or recurringEndDate
  let count = 0;
  const maxOccurrences = 100;
  
  while (currentDate <= recurringEndDate && count < maxOccurrences) {
    const instanceStartTime = new Date(currentDate);
    const instanceEndTime = new Date(currentDate.getTime() + duration);
    
    instances.push({
      user: parentSchedule.user,
      title: parentSchedule.title,
      description: parentSchedule.description,
      startTime: instanceStartTime,
      endTime: instanceEndTime,
      priority: parentSchedule.priority,
      status: 'Chưa hoàn thành', // Reset status for future instances
      category: parentSchedule.category,
      tags: parentSchedule.tags,
      isRecurring: true,
      recurringType: parentSchedule.recurringType,
      recurringEndDate: parentSchedule.recurringEndDate,
      parentScheduleId: parentSchedule._id
    });
    
    currentDate = getNextOccurrence(currentDate, parentSchedule.recurringType);
    count++;
  }
  
  return instances;
};

/**
 * Get the next occurrence date based on recurring type
 * @param {Date} currentDate - Current date
 * @param {String} recurringType - Type of recurrence (daily, weekly, monthly)
 * @returns {Date} Next occurrence date
 */
const getNextOccurrence = (currentDate, recurringType) => {
  const nextDate = new Date(currentDate);
  
  switch (recurringType) {
    case 'daily':
      nextDate.setDate(nextDate.getDate() + 1);
      break;
    case 'weekly':
      nextDate.setDate(nextDate.getDate() + 7);
      break;
    case 'monthly':
      nextDate.setMonth(nextDate.getMonth() + 1);
      break;
    default:
      nextDate.setDate(nextDate.getDate() + 1);
  }
  
  return nextDate;
};

/**
 * Delete all recurring instances of a parent schedule
 * @param {String} parentScheduleId - ID of the parent schedule
 * @param {Object} Schedule - Mongoose Schedule model
 */
export const deleteRecurringInstances = async (parentScheduleId, Schedule) => {
  try {
    const result = await Schedule.deleteMany({
      parentScheduleId: parentScheduleId
    });
    return result;
  } catch (error) {
    throw error;
  }
};

/**
 * Update all recurring instances of a parent schedule
 * @param {String} parentScheduleId - ID of the parent schedule
 * @param {Object} updateData - Data to update
 * @param {Object} Schedule - Mongoose Schedule model
 */
export const updateRecurringInstances = async (parentScheduleId, updateData, Schedule) => {
  try {
    // Only update certain fields for recurring instances
    const allowedUpdates = {
      title: updateData.title,
      description: updateData.description,
      priority: updateData.priority,
      category: updateData.category,
      tags: updateData.tags
    };
    
    // Remove undefined values
    Object.keys(allowedUpdates).forEach(key => {
      if (allowedUpdates[key] === undefined) {
        delete allowedUpdates[key];
      }
    });
    
    const result = await Schedule.updateMany(
      { parentScheduleId: parentScheduleId, startTime: { $gt: new Date() } }, // Only update future instances
      { $set: allowedUpdates }
    );
    
    return result;
  } catch (error) {
    throw error;
  }
};
