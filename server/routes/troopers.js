import {Router} from 'express';
import controller from '../controller/Stormtrooper.js';

// Rotas para stormtroopers
const troopersRouter = Router();

// Rotas para listar e buscar stormtroopers por ID
troopersRouter.get('/', controller.list);
troopersRouter.get('/:id', controller.byId);
troopersRouter.post('/', controller.create);
troopersRouter.put('/:id', controller.updateById);
troopersRouter.delete('/:id', controller.deleteById);

export default troopersRouter;
