import { Button } from '@/components/ui/button'
import React from 'react'

const ManageCard = ({ batch }) => {
    return (
        <div className="flex flex-col bg-[#F3C623] rounded-2xl shadow-md p-4 w-80 gap-4">
            
            <div className="flex flex-col">
                <p className="text-lg font-bold text-gray-800">{batch.batchName}</p>
                <p className="text-sm text-gray-700">Year Graduated: {batch.endYear}</p>
            </div>
            
            <div className="flex justify-end gap-2">
                <Button variant="outline" className="rounded-lg cursor-pointer">Add Student</Button>
                <Button className="bg-gray-800 text-white rounded-lg cursor-pointer hover:bg-gray-700">
                    Archive
                </Button>
            </div>
        </div>
    )
}


export default ManageCard