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

type Props = {
  onSave: (category: string) => void
}

export function NewCategoryDialog({ onSave }: Props) {
  const [category, setCategory] = useState("")

  const saveCategory = () => {
    console.log("CHILD saved: " + category)
    onSave(category)
    setCategory("")
  }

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
