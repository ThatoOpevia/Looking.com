import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function POST(req: Request){
  try{
    const data = await req.json()
    const lead = await prisma.lead.create({ data })
    return NextResponse.json({ ok:true, id: lead.id }, { status: 201 })
  }catch(e:any){
    console.error(e)
    return NextResponse.json({ ok:false, error: e.message }, { status: 500 })
  }
}
