import { Button } from "@/components/ui/button"
import {
  DialogClose,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Field, FieldGroup } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useState } from "react"

export function NewCategoryDialog({ onSave }) {
  //tatangapin natin yung props na galing sa parent.
  const [category, setCategory] = useState("")

  /* ibig sabihin dito is isave mo yung form input sa category
    bale ipapasa mo sa onSave yung nafill up tapos ipapasa niya sa parent
  */
  const saveCategory = () => {
    console.log("CHILD saved: " + category)

    onSave(category)
    setCategory("")
  }
  /*  localStorage.setItem("title", JSON.stringify(category)); */

  return (
    <form
      className="hidden"
      onSubmit={(e) => {
        e.preventDefault()
        saveCategory()
      }}
    >
      <DialogContent className="sm:max-w-sm">
        <DialogHeader>
          <DialogTitle>New Category</DialogTitle>
        </DialogHeader>
        <FieldGroup>
          <Field>
            <Label htmlFor="title">Title</Label>
            <Input
              id="title"
              name="title"
              onChange={(e) => setCategory(e.target.value)}
              placeholder="e.g Water"
            />
          </Field>
        </FieldGroup>
        <DialogFooter className="bg-[oklch(0.269 0 0)] -mx-4 -mb-4 flex flex-col-reverse gap-2 rounded-b-xl border-none p-4 sm:flex-row sm:justify-end">
          <DialogClose
            render={
              <Button variant="outline" className="cursor-pointer">
                Cancel
              </Button>
            }
          />
          <DialogClose
            render={
              <Button
                onClick={saveCategory}
                type="submit"
                className="cursor-pointer"
              >
                Create Category
              </Button>
            }
          />
        </DialogFooter>
      </DialogContent>
    </form>
  )
}
