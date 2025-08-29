import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

const createContact = async (data) => {
    return await prisma.contact.create({ data });
};

const getContacts = async (page = 1, limit = 10, search = "") => {
    const skip = (page - 1) * limit;
    const contacts = await prisma.contact.findMany({
        skip: Number(skip),
        take: Number(limit),
        where: {
            OR: [
                { name: { contains: search } },
                { email: { contains: search } },
                { subject: { contains: search } },
            ],
        },
        orderBy: { createdAt: "desc" },
    });
    const total = await prisma.contact.count();
    return { total, page: Number(page), limit: Number(limit), contacts };
};

const getContactById = async (id) => {
    return await prisma.contact.findUnique({ where: { id: Number(id) } });
};

const getContactByStatus = async (status) => {
    return await prisma.contact.findMany({ where: { status: status } });
};

const deleteContact = async (id) => {
    return await prisma.contact.delete({ where: { id: Number(id) } });
};

const updateContactStatus = async (id, status) => {
    return await prisma.contact.update({
        where: { id: Number(id) },
        data: { status },
    });
};

export default { createContact, getContacts, getContactById, deleteContact, getContactByStatus, updateContactStatus };
