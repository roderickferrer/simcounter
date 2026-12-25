import type {Category} from "@/types/category"

type Props = {
  selectedCategory: Category
}

export default function CategoryStatistics ({ selectedCategory }: Props) {

  /* This week */
  // getting the current date ng device mo
  const currentDate = new Date()

  //monday
  const startOfWeek = new Date(currentDate)
  /* console.log("start of week: ", startOfWeek) */
  startOfWeek.setDate(
  startOfWeek.getDate() -  (startOfWeek.getDay() + 6) % 7 
  )
  startOfWeek.setHours(0, 0, 0, 0)
//sunday
 const endOfWeek = new Date(startOfWeek)

  endOfWeek.setDate(
    endOfWeek.getDate() + 6
  )
  endOfWeek.setHours(23, 59, 59.999)
  //this week is yung current week
  const thisWeek = selectedCategory.history.filter((records) => {
    const recordDate = new Date(records.date)

     console.log("Original date:", records.date)
  console.log("Converted date:", recordDate)
/*   console.log("Start of week:", startOfWeek)
  console.log("End of week:", endOfWeek) */

    if (recordDate >= startOfWeek && recordDate <= endOfWeek) {
        return true
    } else {
      return false
    }
  })
 
  const totalSum = thisWeek.reduce((total, record) => {
      return total + record.count
  }, 0)

  /* Daily average */
  const dailyAverage = totalSum / 7
  
  /* Best day */
  let bestDay;

  if (thisWeek.length === 0) {
      bestDay = null
  } else {
    bestDay =  thisWeek.reduce((highestRecord, currentRecord) => {
     return  currentRecord.count > highestRecord.count ? currentRecord : highestRecord
  }, thisWeek[0]);
  }

  let dayName;

  if (bestDay !== null) {
   dayName =  new Date(bestDay.date)
  } else {
      dayName = null
  }

  let bestDayName;
  
  if (dayName !== null) {
    bestDayName =  dayName.toLocaleDateString('en-US', { weekday: 'long'} );
  } else {
    bestDayName = "No records yet!"
  }
 

    return (
        <>
          <div className="flex flex-col rounded-md bg-amber-950 px-3 py-2">
                <span>This week</span>
                <span>{totalSum}</span>
              </div>
              <div className="flex flex-col rounded-md bg-amber-950 px-3 py-2">
                <span>Daily average</span>
                <span>{dailyAverage.toFixed(1)}</span>
              </div>
              <div className="flex flex-col rounded-md bg-amber-950 px-3 py-2">
                <span>Best day</span>
                <span>{bestDayName}</span>
              </div>
        </>
    )
}