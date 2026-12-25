import { useParams } from "react-router-dom"
import { Settings2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Dialog, DialogTrigger } from "@/components/ui/dialog"
import { CategorySettingsDialog } from "../components/category/CategorySettingsDialog"
import CategoryCounter from "@/components/category/CategoryCounter"
import CategoryStatistics from "@/components/category/CategoryStatistics"
import CategoryChart from "@/components/category/CategoryChart"
import { useState, useEffect } from "react"
import type {Category} from "@/types/category"

export default function CategoryPage() {
  const { id } = useParams()
  // Type annotation para sabihin kay TypeScript
  // na ang categories state ay array ng Category objects.
  const [categories, setCategories] = useState<Category[]>(() => {
    const savedCategories = localStorage.getItem("categories")
    return savedCategories ? JSON.parse(savedCategories) : []
  })

  // .find() - naghahanap ng isang category na may matching ID.
  // Ibinabalik nito ang Category object kapag may nahanap,
  // pero undefined kapag walang matching category.
  //Important: Tandaan na ang .find() ay nagbabalik ng isang matching object, hindi array.
  const selectedCategory = categories.find((category) => category.id === id)

  const handleUpdateTitle = (newTitle: string) => {
    console.log("title saved: " + newTitle)
    // Guard clause: chine-check kung existing ang selectedCategory.
    // Kapag undefined, ihihinto ang function para maiwasan
    // ang error kapag ina-access ang properties nito.
    if (!selectedCategory) {
      return
    }

    const updatedCategory = {
      ...selectedCategory,
      title: newTitle,
    }
    const updatedCategories = categories.map((category) => {
      if (category.id === id) {
        return updatedCategory
      }
      return category
    })

    setCategories(updatedCategories)
  }

  const handleUpdateCounter = (count: number) => {
    if (!selectedCategory) {
      return
    }

    const date = new Date().toDateString()

    const existingHistory = selectedCategory.history.find((record) => {
      return new Date(record.date).toDateString() === date
    })

    const updatedHistory = {
      ...existingHistory,
      date: date,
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

    const finalHistory = existingHistory
      ? updatedExistingHistory
      : [...selectedCategory.history, { date, count }]

    const updatedCategory = {
      /* spread operator- ginagamit para kopyahin ang existing properties ng isang object */
      ...selectedCategory,
      count: count,
      history: finalHistory,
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
                {selectedCategory && (
                  <CategorySettingsDialog
                    onUpdate={handleUpdateTitle}
                    selectedCategory={selectedCategory}
                  />
                )}
                {/* passing props from parent to child */}
              </Dialog>
            </div>

            <div className="mt-5 flex flex-col rounded-2xl bg-amber-700 px-10 py-5">
              {selectedCategory && (
                <CategoryCounter
                  onUpdateCount={handleUpdateCounter}
                  selectedCategory={selectedCategory}
                />
              )}
            </div>

            <div className="mt-5 grid grid-cols-3 gap-3">
              {selectedCategory && (
                <CategoryStatistics selectedCategory={selectedCategory} />
              )}
            </div>

            <div>
              {selectedCategory && (
                <CategoryChart selectedCategory={selectedCategory} />
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
