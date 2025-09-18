"use client"
import React, { useEffect, useState } from 'react'
import ManageCard from '../_components/ManageCard'
import AddAlumni from '../_components/AddAlumni'
import { getBatches } from '@/actions/batches-action'

const ManageAlumini =  () => {
  const [batches, setBatches] = useState([])

  useEffect(() => {
    const fetchData = async () => {
      const data = await getBatches()
      setBatches(data)
    }
    fetchData()
  }, [])


  return (
    <div className="flex flex-col items-center w-full mt-2 gap-2">
      <AddAlumni onBatchAdded={(newBatch) => setBatches((prev) => [...prev, newBatch])} />

      <div className="grid w-full gap-4 grid-cols-[repeat(auto-fill,minmax(300px,1fr))] place-items-center">
        {batches.length > 0 ? (
          batches.map((batch) => (
            <ManageCard key={batch.id} batch={batch} />
          ))
        ) : (
          <p className="text-gray-500">No alumni batches found.</p>
        )}
      </div>
    </div>


  )
}

export default ManageAlumini