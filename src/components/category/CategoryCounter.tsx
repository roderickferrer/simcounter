
import { Minus } from 'lucide-react';
import { Plus } from 'lucide-react';
import type {Category} from "@/types/category"

type Props = {
  selectedCategory: Category,
  onUpdateCount: (count: number) => void
}

export default function CategoryCounter ({ selectedCategory, onUpdateCount } : Props) {
    const counter = selectedCategory?.count;

    const handleMinus = () => {
         onUpdateCount(counter <= 0 ? 0 : counter - 1)
    }

    const handlePlus = () => {
        
        onUpdateCount(counter + 1)
        console.log("PLUS:" + counter)
    }

    const handleReset = () => {
         onUpdateCount(0)
    }

    return (
        <>
            <span>Today</span>
            <span className='text-5xl'>{selectedCategory?.count}</span>
            <div className='mt-5 flex gap-3 '>
                <button onClick={handleMinus} className="px-5 py-[2px] bg-blue-700 rounded-md cursor-pointer"><Minus /></button>
                <button onClick={handlePlus} className="px-5 py-[2px] bg-blue-700 rounded-md cursor-pointer"><Plus /></button>
                <button onClick={handleReset} className='cursor-pointer'>reset</button>
            </div>
        </>
    )
}