"use server"
import { db } from "@/db"
import { alumniBatches, students } from "@/db/schema"
import { eq } from "drizzle-orm"
export const getBatches = async () => {
    const data = await db.select().from(alumniBatches)
    return data
}

export async function addBatch(data) {
    const [insertedBatch] = await db.insert(alumniBatches)
        .values({
            batchName: data.batchName,
            startYear: String(data.startYear),
            endYear: String(data.endYear),
            department: data.department,
            totalStudents: String(data.totalStudents),
            notes: data.notes,
        })
        .returning();

    return insertedBatch;
}

export async function addstudentRequest(data) {
    const [requestDetails] = await db.insert(students)
        .values({
            name: data.name,
            email: data.email,
            mobile: data.mobile,
            department: data.department,
            usn: data.usn,
        }).returning()

    return requestDetails
}

export async function getStudentByEmail(email) {
    return await db
        .select()
        .from(students)
        .where(eq(students.email, email));
}

export async function getAllStudents() {
    return await db.select().from(students)
}

export async function updateStudentApproval(id, approved) {
    await db
        .update(students)
        .set({ approvedByAdmin: approved })
        .where(eq(students.id, id))
}