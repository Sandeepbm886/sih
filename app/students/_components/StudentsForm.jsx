"use client"
import React, { useState, useEffect } from "react"
import {
    Dialog,
    DialogClose,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { useUser } from "@clerk/nextjs"
import { addstudentRequest, getStudentByEmail } from "@/actions/batches-action"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

const StudentsForm = () => {
    const { isLoaded, isSignedIn, user } = useUser()
    const [name, setname] = useState("")
    const [mobile, setmobile] = useState("")
    const [usn, setusn] = useState("")
    const [department, setdepartment] = useState("")
    const [open, setOpen] = useState(false)
    const [studentRecord, setStudentRecord] = useState(null)
    const email = user?.primaryEmailAddress?.emailAddress

    useEffect(() => {
        if (email) {
            (async () => {
                const record = await getStudentByEmail(email)
                if (record?.length > 0) {
                    setStudentRecord(record[0]) // 👈 store first object instead of whole array
                }
            })()
        }
    }, [email])


    const handleClick = async (e) => {
        e.preventDefault()
        try {
            await addstudentRequest({
                name,
                email,
                mobile,
                usn,
                department,
            })

            setOpen(false)

            const record = await getStudentByEmail(email)
            if (record?.length > 0) {
                setStudentRecord(record[0])
            }
            } catch (error) {
                console.log(error)
            }
        }


    return (
            <>
                {!studentRecord && (
                    <Dialog open={open} onOpenChange={setOpen}>
                        <form>
                            <DialogTrigger asChild>
                                <Button variant="outline">Open Dialog</Button>
                            </DialogTrigger>
                            <DialogContent className="sm:max-w-[425px]">
                                <DialogHeader>
                                    <DialogTitle>Enter Your Details</DialogTitle>
                                    <DialogDescription>
                                        Click send request when you&apos;re done.
                                    </DialogDescription>
                                </DialogHeader>
                                <div className="grid gap-4">
                                    <div className="grid gap-3">
                                        <Label htmlFor="name-1">Name</Label>
                                        <Input
                                            id="name-1"
                                            name="name"
                                            onChange={(e) => setname(e.target.value)}
                                        />
                                    </div>
                                    <div className="grid gap-3">
                                        <Label htmlFor="username-1">USN/Roll No./Reg No.</Label>
                                        <Input
                                            id="username-1"
                                            name="username"
                                            onChange={(e) => setusn(e.target.value)}
                                        />
                                    </div>
                                    <div className="grid gap-3">
                                        <Label htmlFor="email-id">Email</Label>
                                        <Input
                                            id="email-id"
                                            name="email"
                                            value={email || ""}
                                            readOnly
                                            className="cursor-not-allowed"
                                        />
                                    </div>
                                    <div className="grid gap-3">
                                        <Label htmlFor="mobileno">Contact Number</Label>
                                        <Input
                                            id="mobileno"
                                            name="mobile"
                                            onChange={(e) => setmobile(e.target.value)}
                                        />
                                    </div>
                                    <div className="grid gap-3">
                                        <Label htmlFor="department">Department</Label>
                                        <Input
                                            id="department"
                                            name="dept"
                                            onChange={(e) => setdepartment(e.target.value)}
                                        />
                                    </div>
                                </div>
                                <DialogFooter>
                                    <DialogClose asChild>
                                        <Button variant="outline">Cancel</Button>
                                    </DialogClose>
                                    <DialogClose asChild>
                                        <Button type="submit" onClick={handleClick}>
                                            Save changes
                                        </Button>
                                    </DialogClose>
                                </DialogFooter>
                            </DialogContent>
                        </form>
                    </Dialog>
                )}

                {studentRecord && (
                    <Card className="mt-4 border-2">
                        <CardHeader>
                            <CardTitle>Request Status</CardTitle>
                        </CardHeader>
                        <CardContent>
                            {studentRecord.approvedByAdmin ? (
                                <p className="text-green-600 font-semibold">
                                    ✅ Your request has been approved by Admin
                                </p>
                            ) : (
                                <p className="text-yellow-600 font-semibold">
                                    ⏳ Your request has been submitted. Please wait until Admin
                                    approves.
                                </p>
                            )}
                        </CardContent>
                    </Card>
                )}
            </>
        )
    }

    export default StudentsForm
