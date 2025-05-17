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
import helmet from 'helmet'

dotenv.config();
const app = express();
app.use(express.json());
app.use(cookieParser());
app.use(cors(
  {origin:'http://localhost:3000',
    credentials:true
  }
));
app.use(
  helmet({
    contentSecurityPolicy: false,
  })
);
app.use('/record',[authAdmin,authorize(['office'])],recordRoute);
app.use('/status/admin',[authStaff,authorize(['HR'])],statusRoute);
app.use('/admin/request',[authAdmin,authorize(['Vice','dept','HR'])],request);
app.use('/status',authStaff,statusRoute);
app.use('/cleared',[authAdmin,authorize(['HR'])],clearedRoute);
app.use('/admin/vice',[authAdmin,authorize(['Vice']),adminRoute]);
app.use('/admin',adminRoute);
app.use('/staff',authStaff,staffRoute);
app.use('/',staffRoute);
const port = process.env.PORT || 3000;

app.listen(port,()=>{console.log(`connected successfully...on port ${port}`)})

