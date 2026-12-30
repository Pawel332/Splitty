import { config } from "dotenv";
import { DataSource } from 'typeorm';
import {buildDataSourceOptions} from './data-source.options.js';

config({path: ['.env', '../../.env'], quiet: true});

export default new DataSource(buildDataSourceOptions());
