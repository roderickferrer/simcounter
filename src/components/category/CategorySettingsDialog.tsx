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
import type {Category} from "@/types/category"

type Props = {
  selectedCategory: Category,
  onUpdate: (title: string) => void
}

export function CategorySettingsDialog({ selectedCategory, onUpdate }: Props) {
  /* accepting props sa CategoryPage */
  const [title, setTitle] = useState("")

  const updateTitle = () => {
    console.log("updated Title: " + title)
    onUpdate(title)
    setTitle("")
  }
  return (
    <form
      className="hidden"
      onSubmit={(e) => {
        e.preventDefault()
        updateTitle()
      }}
    >
      <DialogContent className="sm:max-w-sm">
        <DialogHeader>
          <DialogTitle>Settings</DialogTitle>
        </DialogHeader>
        <FieldGroup>
          <Field>
            <Label htmlFor="title">Title</Label>
            <Input
              id="title"
              name="title"
              onChange={(e) => setTitle(e.target.value)}
              defaultValue={selectedCategory?.title}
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
                onClick={updateTitle}
                type="submit"
                className="cursor-pointer"
              >
                Update Category
              </Button>
            }
          />
        </DialogFooter>
      </DialogContent>
    </form>
  )
}
