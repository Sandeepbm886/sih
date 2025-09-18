"use client"
import React, { useState } from "react"
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
    DialogClose,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Plus } from "lucide-react"
import { toast } from "sonner"
import { addBatch } from "@/actions/batches-action"

const AddAlumni = ({ onBatchAdded }) => {
    const [batchName, setbatchName] = useState("")
    const [startYear, setstartyear] = useState(0)
    const [endYear, setendYear] = useState(0)
    const [department, setdepartment] = useState("")
    const [totalStudents, settotalStudents] = useState(0)
    const [notes, setnotes] = useState("")
    const [open, setOpen] = useState(false)

    const handleClick = async (e) => {
        e.preventDefault()
        try {
            const savedBatch = await addBatch({
                batchName,
                startYear,
                endYear,
                department,
                totalStudents,
                notes,
            })

            toast.success("Batch saved 🎉", {
                description: `${batchName} added.`,
                style: {
                    background: "#f9fafb",
                    color: "black",
                    borderBottom: "4px solid #16a34a",
                    borderRadius: "8px",
                    fontSize: "15px",
                    fontWeight: "600",
                },
            })

            setOpen(false)
            onBatchAdded(savedBatch)
        } catch (error) {
            toast.fail("Failed to save batch ", {
                description: error.message || "Something went wrong. Try again.",
                action: {
                    label: "Retry",
                    onClick: () => handleClick(e),
                },
            })
        }
    }

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
                <Button className={"bg-gray-800 cursor-pointer"}>
                    <Plus /> Add Alumni Batch
                </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-lg">
                <DialogHeader>
                    <DialogTitle>Add Alumni Batch</DialogTitle>
                    <DialogDescription>
                        Fill out the details below to add a new alumni batch record.
                    </DialogDescription>
                </DialogHeader>

                <form className="space-y-4">
                    <div className="grid gap-2">
                        <Label htmlFor="batch">Batch (e.g., 2020-2024)</Label>
                        <Input
                            id="batch"
                            placeholder="Enter batch years"
                            className="border border-solid border-gray-400"
                            onChange={(e) => setbatchName(e.target.value)}
                        />
                    </div>

                    <div className="grid gap-2">
                        <Label htmlFor="startYear">Start Year</Label>
                        <Input
                            id="startYear"
                            type="number"
                            placeholder="2020"
                            className="border border-solid border-gray-400"
                            onChange={(e) => setstartyear(e.target.value)}
                        />
                    </div>

                    <div className="grid gap-2">
                        <Label htmlFor="endYear">End Year</Label>
                        <Input
                            id="endYear"
                            type="number"
                            placeholder="2024"
                            className="border border-solid border-gray-400"
                            onChange={(e) => setendYear(e.target.value)}
                        />
                    </div>

                    <div className="grid gap-2">
                        <Label htmlFor="department">Department</Label>
                        <Input
                            id="department"
                            placeholder="Computer Science, Mechanical..."
                            className="border border-solid border-gray-400"
                            onChange={(e) => setdepartment(e.target.value)}
                        />
                    </div>

                    <div className="grid gap-2">
                        <Label htmlFor="students">Number of Students</Label>
                        <Input
                            id="students"
                            type="number"
                            placeholder="Enter total count"
                            className="border border-solid border-gray-400"
                            onChange={(e) => settotalStudents(e.target.value)}
                        />
                    </div>

                    <div className="grid gap-2">
                        <Label htmlFor="notes">Notes</Label>
                        <Textarea
                            id="notes"
                            placeholder="Any extra information..."
                            className="border border-solid border-gray-400"
                            onChange={(e) => setnotes(e.target.value)}
                        />
                    </div>

                    <div className="flex justify-end gap-2 pt-4">
                        <DialogClose asChild>
                            <Button variant="outline" type="button">
                                Cancel
                            </Button>
                        </DialogClose>

                        <Button type="submit" onClick={handleClick}>
                            Save Batch
                        </Button>
                    </div>
                </form>
            </DialogContent>
        </Dialog>
    )
}

export default AddAlumni
