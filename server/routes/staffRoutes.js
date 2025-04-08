import { login , forgot_password, password_reset, registerUser, dashboared} from "../controllers/staffController.js";
import { authStaff } from "../middlewares/authenticate.js";
import { registerUserMiddleware } from "../middlewares/validation.js";
import express from 'express';
const router=express.Router();

router.post('/login', login);
router.post('/forgot_password', forgot_password);
router.post('/password_reset',password_reset);  
router.post('/register',registerUserMiddleware,registerUser);
router.get('/dashboared',authStaff,dashboared);
export default router;