import express from 'express';
import pg from 'pg';
import dotenv from 'dotenv';
import { createClient } from '@supabase/supabase-js';

const app = express();
dotenv.config();

const db = new pg.Client({

})