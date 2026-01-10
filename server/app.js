import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import staffRoute from './routes/staffRoutes.js';
import cookieParser from 'cookie-parser';
import {authAdmin, authStaff} from './middlewares/authenticate.js';
import adminRoute from './routes/adminRoute.js';
import { authorize } from './middlewares/authorize.js';
import recordRoute from './routes/recordRoute.js';
import statusRoute from './routes/statusRoute.js';
import clearedRoute from './routes/clearedStaffRoute.js';
import request from './routes/clearanceRequestRoute.js';
import helmet from 'helmet';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

dotenv.config();
app.use(express.json());
app.use(cookieParser());
app.use(express.urlencoded({extended:true}));

app.use(cors({
   origin:"https://staff-clearance-system.onrender.com",
  credentials:true
}));
app.use(
  helmet({
    contentSecurityPolicy: false,
  })
);
app.use('/record',[authAdmin,authorize(['office','HR','dept'])],recordRoute);
app.use('/status/admin',[authAdmin,authorize(['HR'])],statusRoute);
app.use('/request/admin',[authAdmin,authorize(['Vice','dept','HR'])],request);
app.use('/status',authStaff,statusRoute);
app.use('/cleared',[authAdmin,authorize(['HR'])],clearedRoute);
app.use('/admin/vice',[authAdmin,authorize(['Vice']),adminRoute]);
app.use('/admin',adminRoute);
app.use('/staff',authStaff,staffRoute);
app.use('/',staffRoute);
const port = process.env.PORT || 3000;

app.listen(port,()=>{console.log(`connected successfully...on port ${port}`)})

