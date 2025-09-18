"use client"
import { getAllStudents, updateStudentApproval } from '@/actions/batches-action'
import React, { useState, useEffect } from 'react'
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from "@/components/ui/card"
import { Button } from '@/components/ui/button'
const Adminproval = () => {
    const [students, setStudents] = useState([])
    useEffect(() => {
        const fetchStudents = async () => {
            const data = await getAllStudents()
            setStudents(data)
        }
        fetchStudents()
    }, [])

    const handleApproval = async (id, approved) => {
        await updateStudentApproval(id, approved)
        setStudents((prev) =>
            prev.map((student) =>
                student.id === id ? { ...student, approvedByAdmin: approved } : student
            )
        )
    }
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-6">
            {students.map((student) => (
                <Card key={student.id} className="border shadow-md">
                    <CardHeader>
                        <CardTitle>{student.name}</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-2 text-sm">
                        <p><strong>Email:</strong> {student.email}</p>
                        <p><strong>Mobile:</strong> {student.mobile}</p>
                        <p><strong>Department:</strong> {student.department}</p>
                        <p><strong>USN:</strong> {student.usn}</p>
                        <p>
                            <strong>Status:</strong>{" "}
                            {student.approvedByAdmin ? (
                                <span className="text-green-600 font-semibold">✅ Approved</span>
                            ) : (
                                <span className="text-yellow-600 font-semibold">⏳ Pending</span>
                            )}
                        </p>
                    </CardContent>
                    <CardFooter className="flex gap-2">
                        {!student.approvedByAdmin && (
                            <>
                                <Button
                                    onClick={() => handleApproval(student.id, true)}
                                    className="bg-green-600 hover:bg-green-700"
                                >
                                    Approve
                                </Button>
                                <Button
                                    variant="destructive"
                                    onClick={() => handleApproval(student.id, false)}
                                >
                                    Reject
                                </Button>
                            </>
                        )}
                    </CardFooter>
                </Card>
            ))}
        </div>
    )
}

export default Adminproval