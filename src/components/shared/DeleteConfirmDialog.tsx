import {
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import { Button } from "@base-ui/react"

export default function DeleteConfirmDialog({ id, title, onDelete }) {

   const deleteCategory = () => {
     onDelete(id)
   }
    return (
        <>
      <AlertDialogContent size="sm">
        <AlertDialogHeader className="place-items-start">
          <AlertDialogTitle >Delete "{title}"?</AlertDialogTitle>
          <AlertDialogDescription className="text-start">
            Are you sure you want to delete “{title}”? All of its history will be deleted too, and this can&apos;t be undone.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel variant="outline">Cancel</AlertDialogCancel>
          <AlertDialogAction  render={
              <Button
                onClick={deleteCategory}
                type="submit"
                className="cursor-pointer"
              >
                Delete
              </Button>
            } variant="destructive"></AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
        </>
    )
}