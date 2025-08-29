import express from 'express';
import userRoutes from '../controllers/user/router.js';
import contactRoutes from '../controllers/contact/router.js';
import propertyRoutes from '../controllers/property/router.js';

const router = express.Router();

router.use('/users', userRoutes);
router.use('/contacts', contactRoutes);
router.use('/properties', propertyRoutes);

export default router;
