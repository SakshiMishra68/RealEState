import contactService from "./service.js";
import { createContactSchema } from "./validation.js";
import sendResponse from "../../utils/responseHandler.js";
import commonMessage from "../../utils/message.js";

const createContact = async (req, res, next) => {
    try {
        const { error } = createContactSchema.validate(req.body);
        if (error) return sendResponse(res, "fail", 400, error.details[0].message);

        const contact = await contactService.createContact(req.body);

        return sendResponse(res, "success", 201, commonMessage.CREATION, contact);
    } catch (err) {
        next(err);
    }
};

const getContacts = async (req, res, next) => {
    try {
        const { page = 1, limit = 100, search = "" } = req.query;
        const result = await contactService.getContacts(page, limit, search);

        return sendResponse(res, "success", 200, commonMessage.FETCH, result);
    } catch (err) {
        next(err);
    }
};

const getContactById = async (req, res, next) => {
    try {
        const contact = await contactService.getContactById(req.params.id);
        if (!contact) return sendResponse(res, "fail", 404, commonMessage.NOT_FOUND);

        return sendResponse(res, "success", 200, commonMessage.FETCH, contact);
    } catch (err) {
        next(err);
    }
};

const getContactByStatus = async (req, res, next) => {
    try {
        let contact = [];
        if (req.params.status == "all") {
            const { page = 1, limit = 100, search = "" } = req.query;
            contact = await contactService.getContacts(page, limit, search);
        } else {
            contact = await contactService.getContactByStatus(req.params.status);
        }

        if (!contact) return sendResponse(res, "fail", 404, commonMessage.NOT_FOUND);

        return sendResponse(res, "success", 200, commonMessage.FETCH, contact);
    } catch (err) {
        next(err);
    }
};

const deleteContact = async (req, res, next) => {
    try {
        const contact = await contactService.getContactById(req.params.id);
        if (!contact) return sendResponse(res, "fail", 404, commonMessage.NOT_FOUND);

        await contactService.deleteContact(req.params.id);

        return sendResponse(res, "success", 200, commonMessage.DELETE);
    } catch (err) {
        next(err);
    }
};

const updateContactStatus = async (req, res, next) => {
    try {
        const { status } = req.body;
        const { id } = req.params;

        // Only allow valid statuses
        const validStatuses = ["new", "contacted", "resolved"];
        if (!validStatuses.includes(status)) {
            return sendResponse(res, "fail", 400, "Invalid status value");
        }

        const contact = await contactService.getContactById(id);
        if (!contact) return sendResponse(res, "fail", 404, commonMessage.NOT_FOUND);

        const updatedContact = await contactService.updateContactStatus(id, status);

        return sendResponse(res, "success", 200, commonMessage.UPDATE, updatedContact);
    } catch (err) {
        next(err);
    }
};

export default { createContact, getContacts, getContactById, deleteContact, getContactByStatus,updateContactStatus };
