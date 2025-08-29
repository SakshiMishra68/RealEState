import propertyService from "./service.js";
import { createPropertySchema, updatePropertySchema } from "./validation.js";
import sendResponse from "../../utils/responseHandler.js";
import commonMessage from "../../utils/message.js";

const createProperty = async (req, res, next) => {
    try {
        req.body.userId = parseInt(req.user.id);
        req.body.price = parseFloat(req.body.price);
        req.body.bedrooms = parseInt(req.body.bedrooms);
        req.body.bathrooms = parseInt(req.body.bathrooms);
        req.body.area = parseFloat(req.body.area);

        const { error } = createPropertySchema.validate(req.body);
        if (error) return sendResponse(res, "fail", 400, error.details[0].message);

        // Attach uploaded images
        const images = req.propertyImages ? req.propertyImages : [];
        if (images.length === 0) {
            return sendResponse(res, "fail", 400, "At least one property image is required");
        }

        const property = await propertyService.createProperty(
            {
                ...req.body,
                views: 0
            },
            images,
        );

        return sendResponse(res, "success", 201, commonMessage.CREATION, property);
    } catch (err) {
        next(err);
    }
};

const getProperties = async (req, res, next) => {
    try {
        const { page = 1, limit = 10, search = "" } = req.query;
        const result = await propertyService.getProperties(Number(page), Number(limit), search);

        return sendResponse(res, "success", 200, commonMessage.FETCH, result);
    } catch (err) {
        next(err);
    }
};

const getPropertyById = async (req, res, next) => {
    try {
        const property = await propertyService.getPropertyById(Number(req.params.id));

        if (!property) {
            return sendResponse(res, "fail", 404, commonMessage.NOT_FOUND);
        }

        return sendResponse(res, "success", 200, commonMessage.FETCH, property);
    } catch (err) {
        next(err);
    }
};

const updateProperty = async (req, res, next) => {
    try {
        const { error } = updatePropertySchema.validate(req.body);
        if (error) return sendResponse(res, "fail", 400, error.details[0].message);

        const { id, ...updateData } = req.body;

        if (req.files && req.files.length > 0) {
            updateData.images = JSON.stringify(req.files.map(file => file.filename));
        }

        const updatedProperty = await propertyService.updateProperty(id, updateData);

        return sendResponse(res, "success", 200, commonMessage.UPDATE, updatedProperty);
    } catch (err) {
        next(err);
    }
};

const deleteProperty = async (req, res, next) => {
    try {
        const id = parseInt(req.params.id);
        const property = await propertyService.getPropertyById(id);
        if (!property) return sendResponse(res, "fail", 404, commonMessage.NOT_FOUND);

        await propertyService.deleteProperty(id);

        return sendResponse(res, "success", 200, commonMessage.DELETE);
    } catch (err) {
        next(err);
    }
};

export default { createProperty, getProperties, getPropertyById, updateProperty, deleteProperty };
