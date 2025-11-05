import {Router} from 'express';
import routes from './troopers.js';
const routes = new Router();
routes.use('/troopers', trooperRoutes);
export default routes;