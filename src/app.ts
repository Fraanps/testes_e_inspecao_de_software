import * as express from 'express';
import Factory from './factoty';
import Middlewares from './middlewares';


const app = express();
app.use(express.json());

app.use('/user', Factory.userRouter);

app.use(Middlewares.error);

export default app;




