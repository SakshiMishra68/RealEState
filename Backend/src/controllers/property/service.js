import { PrismaClient } from "@prisma/client";
import fs from "fs";
import path from "path";
const prisma = new PrismaClient();

const createProperty = async (data, images) => {
    const property = await prisma.property.create({ data });

    // Save images linked to property
    if (images && images.length > 0) {
        await prisma.images.createMany({
            data: images.map((img) => ({
                linkId: property.id,
                imageUrl: img,
                type: "property",
            })),
        });
    }

    return property;
};

export const getProperties = async (page, limit, search) => {
    const skip = (page - 1) * limit;

    // Fetch properties
    const [properties, total] = await Promise.all([
        prisma.property.findMany({
            where: {
                OR: [
                    { title: { contains: search } },
                    { location: { contains: search } },
                    { agent: { contains: search } },
                ],
            },
            skip,
            take: limit,
            orderBy: { createdAt: "desc" },
        }),
        prisma.property.count({
            where: {
                OR: [
                    { title: { contains: search } },
                    { location: { contains: search } },
                    { agent: { contains: search } },
                ],
            },
        }),
    ]);

    // Get all property IDs
    const propertyIds = properties.map((p) => p.id);

    // Fetch images manually
    const images = await prisma.images.findMany({
        where: {
            linkId: { in: propertyIds },
            type: "property",
        },
        select: { id: true, linkId: true, imageUrl: true },
    });

    // Merge images into properties
    const merged = properties.map((p) => ({
        ...p,
        images: images.filter((img) => img.linkId === p.id),
    }));

    return {
        data: merged,
        meta: {
            total,
            page,
            limit,
            totalPages: Math.ceil(total / limit),
        },
    };
};

export const getPropertyById = async (id) => {
    const property = await prisma.property.findUnique({
        where: { id },
    });

    if (!property) return null;

    const images = await prisma.images.findMany({
        where: { linkId: id, type: "property" },
        select: { id: true, linkId: true, imageUrl: true },
    });

    return { ...property, images };
};

const updateProperty = async (id, data) => {
    return await prisma.property.update({
        where: { id: Number(id) },
        data,
    });
};

// const deleteProperty = async (id) => {
//     return await prisma.property.delete({ where: { id: Number(id) } });
// };

export const deleteProperty = async (id) => {
    const images = await prisma.images.findMany({
        where: { linkId: Number(id), type: "property" },
    });

    // Delete files physically
    images.forEach((img) => {
        const fileName = img.imageUrl.split("/").pop();
        const filePath = path.join(process.cwd(), "public/properties", fileName);
        if (fs.existsSync(filePath)) {
            fs.unlinkSync(filePath);
        }
    });

    // Remove from DB
    await prisma.images.deleteMany({ where: { linkId: Number(id), type: "property" } });

    // Remove property
    return await prisma.property.delete({ where: { id } });
};

export default { createProperty, getProperties, getPropertyById, updateProperty, deleteProperty };
