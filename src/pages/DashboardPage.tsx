import { useState, useEffect } from "react"
import DashboardCharts from "../components/dashboard/DashboardCharts"
import DashboardCategories from "../components/dashboard/DashboardCategories"

export default function DashboardPage() {
    /*   const storedCategories = JSON.parse(localStorage.getItem('categories')) */

    //si parent dapat ang mag manage ng pag add ng categories
    // [categories, setCategories] - ito ay array destructuring
    const [categories, setCategories] = useState(() => {
      const savedCategories = localStorage.getItem("categories")
      return savedCategories ? JSON.parse(savedCategories) : []
    })

     useEffect(() => {
    localStorage.setItem("categories", JSON.stringify(categories))
  }, [categories])

  console.log(categories)
  return (
    <div className="flex min-h-svh w-full flex-col items-center justify-center p-6">
      <div className="">
        <h1 className="text-center text-4xl">SimCounter</h1>
        <DashboardCharts categories={categories} />
        <DashboardCategories categories={categories} setCategories={setCategories} />
      </div>
    </div>
  )
}
