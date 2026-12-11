



const getQueueDateForTimezone = (timeZone, now = new Date()) => {
  const dateParts = new Intl.DateTimeFormat('en-US', {
    timeZone,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit'
  }).formatToParts(now)
  const getPart = (type) => Number(dateParts.find((part) => part.type === type).value)

  return new Date(Date.UTC(getPart('year'), getPart('month') - 1, getPart('day')))
}

module.exports = {getQueueDateForTimezone}