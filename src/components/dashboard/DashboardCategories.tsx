import { Trash } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Dialog, DialogTrigger } from "@/components/ui/dialog"
import { NewCategoryDialog } from "../category/NewCategoryDialog"

import { AlertDialog, AlertDialogTrigger } from "@/components/ui/alert-dialog"
import DeleteConfirmDialog from "../shared/DeleteConfirmDialog"
import { useNavigate } from "react-router-dom"
import type { Dispatch, SetStateAction } from "react"
import type {Category} from "@/types/category"


type Props = {
  categories: Category[],
  setCategories: Dispatch<SetStateAction<Category[]>>
}

export default function DashboardCategories({categories, setCategories}: Props) {

  //Add Category
  const handleAddCategory = (title: string) => {
    console.log("PARENT saved: " + title)
    const newCategory = {
      id: crypto.randomUUID(),
      title: title,
      count: 0,
      timeFrame: "today",
      history: [
        {
          date: new Date().toDateString(),
          count: 0
        }
      ],
    }
    setCategories((prev) => [...prev, newCategory])
  }

  //Delete Category
  const handleDeleteCategory = (id: string) => {
    const updatedCategoryItem = categories.filter(
      (category) => category.id !== id
    )
    setCategories(updatedCategoryItem)
  }

  const nav = useNavigate()

  return (
    <>
      <div className="w-full">
        <div className="flex items-end justify-between">
          <h2>Categories</h2>
          <Dialog>
            <DialogTrigger
              render={
                <Button variant="outline" className="cursor-pointer">
                  + New Category
                </Button>
              }
            />
            {/*   onSave ay prop na may lamang function */}
            <NewCategoryDialog onSave={handleAddCategory} />
          </Dialog>
        </div>
        <div className="mt-5 grid grid-cols-4 gap-5">
          {categories.map((category) => (
            <div key={category.id} className="rounded-2xl bg-gray-700 p-5">
              <div className="flex justify-between gap-10">
                <h2>{category.title}</h2>
                {/*   <Button className="cursor-pointer">
                  <Trash />
                </Button> */}
                <AlertDialog>
                  <AlertDialogTrigger
                    render={
                      <Button
                        /*  onClick={() => handleDeleteCategory(category.id)} */
                        variant="destructive"
                        className="cursor-pointer"
                      >
                        {" "}
                        <Trash />
                      </Button>
                    }
                  />
                  <DeleteConfirmDialog
                    id={category.id}
                    title={category.title}
                    onDelete={handleDeleteCategory}
                  />
                </AlertDialog>
              </div>
              <div className="mt-5">
                <span className="mr-5 text-5xl">{category.count}</span>
                <span>{category.timeFrame}</span>
              </div>
              <div className="mt-5">
                <button
                  className="w-full cursor-pointer rounded-2xl bg-amber-300 px-5 py-2"
                  onClick={() => nav(`/category/${category.id}`)}
                >
                  Count
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  )
}
