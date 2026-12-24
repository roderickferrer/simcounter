import { useParams } from "react-router-dom"
import { Settings2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Dialog, DialogTrigger } from "@/components/ui/dialog"
import { CategorySettingsDialog } from "../components/category/CategorySettingsDialog"
import CategoryCounter from "@/components/category/CategoryCounter"
import CategoryStatistics from "@/components/category/CategoryStatistics"
import CategoryChart from "@/components/category/CategoryChart"
import { useState, useEffect } from "react"

export default function CategoryPage() {
  const { id } = useParams()
  const [categories, setCategories] = useState(() => {
    const savedCategories = localStorage.getItem("categories")
    return savedCategories ? JSON.parse(savedCategories) : []
  })
  /* const categories = JSON.parse(localStorage.getItem("categories")) || []; */

  /* Ito ay object (kapag may matching category) */
  const selectedCategory = categories.find((category) => category.id === id)

  const handleUpdateTitle = (newTitle) => {
    console.log("title saved: " + newTitle)
    const updatedCategory = {
      ...selectedCategory,
      /*    id: selectedCategory?.id, */
      title: newTitle,
      /*     count: 0,
      timeframe: "today", */
    }
    const updatedCategories = categories.map((category) => {
      if (category.id === id) {
        return updatedCategory
      }
      return category
    })

    setCategories(updatedCategories)
  }

  const handleUpdateCounter = (count) => {

    //getting a current date and store it in today
    const date = new Date().toDateString()

    //finding existing history if may record na same current date
    // .find() - naghahanap ng isang matching record at ibinabalik ang object na iyon.
    const existingHistory = selectedCategory.history.find((record) => {
      return new Date(record.date).toDateString() === date
    })

    const updatedHistory = {
      ...existingHistory,
      count: count,
    }

    console.log("UPDATED HISTORY:", updatedHistory)

    //finding the same array ng existingHistory
    //.map() - iniikot lahat ng records at gumagawa ng bagong array.
    const updatedExistingHistory = selectedCategory.history.map((history) => {
      if (history === existingHistory) {
        console.log("ORIGINAL HISTORY:", history)
        return updatedHistory
      }
      return history
    })

    const finalHistory = existingHistory ? updatedExistingHistory : [...selectedCategory.history, {date, count}];
    
    const updatedCategory = {
      /* spread operator- ginagamit para kopyahin ang existing properties ng isang object */
      ...selectedCategory,
      count: count,
      history: finalHistory
    }

    console.log("UPDATED CATEGORY:", updatedCategory)

    const updatedCategories = categories.map((category) => {
      if (category.id === id) {
        console.log("ORIGINAL CATEGORY:", category)
        return updatedCategory
      }
      return category
    })

   
    setCategories(updatedCategories)
   
  }

  useEffect(() => {
    localStorage.setItem("categories", JSON.stringify(categories))
  }, [categories])
  // Kapag nagbago ang categories state, tatakbo ulit ang useEffect para i-save ang latest categories sa localStorage.

  return (
    <>
      <div className="w-full p-10">
        <div className="m-auto max-w-[800px]">
          <a href="/">Back to categories</a>
          <div className="pt-10">
            <span>Category</span>
            <div className="flex justify-between">
              <h1 className="text-3xl">{selectedCategory?.title}</h1>
              <Dialog>
                <DialogTrigger
                  render={
                    <Button variant="outline" className="cursor-pointer">
                      <Settings2 />
                    </Button>
                  }
                />
                <CategorySettingsDialog
                  onUpdate={handleUpdateTitle}
                  selectedCategory={selectedCategory}
                />
                {/* passing props from parent to child */}
              </Dialog>
            </div>

            <div className="mt-5 flex flex-col rounded-2xl bg-amber-700 px-10 py-5">
              <CategoryCounter
                onUpdateCount={handleUpdateCounter}
                selectedCategory={selectedCategory}
              />
            </div>

            <div className="mt-5 grid grid-cols-3 gap-3">
              <CategoryStatistics selectedCategory={selectedCategory} />
            </div>

            <div>
              <CategoryChart selectedCategory={selectedCategory}/>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
