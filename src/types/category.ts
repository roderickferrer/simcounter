// Type definition ng isang Category object.
// Ginagamit ito bilang blueprint para sa structure ng category data.
type Category = {
      id: string,
      title: string,
      count: number,
      timeFrame: string,
      history: {
       date: string, count: number
      }[]
}

export type {Category};