import express from 'express'
import cors from 'cors'
import {catalogResponse} from './catalog'
import type {ProductFilters} from '../types'
export const app=express()
app.use(cors({origin:true}));app.use(express.json())
app.get('/api/health',(_req,res)=>res.json({data:{status:'ok'}}))
app.get('/api/*path',(req,res)=>{const path=req.path.slice(5);const query=Object.fromEntries(Object.entries(req.query).filter(([,v])=>typeof v==='string')) as ProductFilters;const result=catalogResponse(path,query);res.status(result.status).json(result.body)})
app.use((_req,res)=>res.status(404).json({data:null,message:'API yolu bulunamadı.'}))
