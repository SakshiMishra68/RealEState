import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

const createUser = async (data) => {
    return await prisma.user.create({ data });
};

const getUsers = async (page = 1, limit = 10, search = "") => {
    const skip = (page - 1) * limit;
    const users = await prisma.user.findMany({
        skip: Number(skip),
        take: Number(limit),
        where: {
            OR: [
                { name: { contains: search } },
                { email: { contains: search } },
            ],
        },
        orderBy: { createdAt: "desc" },
    });
    const total = await prisma.user.count();
    return { total, page: Number(page), limit: Number(limit), users };
};

const getUserById = async (id) => {
    return await prisma.user.findUnique({ where: { id: Number(id) } });
};

const updateUser = async (id, data) => {
    return await prisma.user.update({
        where: { id: Number(id) },
        data,
    });
};

const deleteUser = async (id) => {
    return await prisma.user.delete({ where: { id: Number(id) } });
};

const getUserByEmail = async (email) => {
    return await prisma.user.findUnique({ where: { email: email } });
}

export default { createUser, getUsers, getUserById, updateUser, deleteUser, getUserByEmail };
