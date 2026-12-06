import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { inquirySchema } from '@/lib/validations/inquiry'

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const validated = inquirySchema.parse(body)
    
    const inquiry = await prisma.inquiry.create({
      data: validated,
    })

    return NextResponse.json(inquiry, { status: 201 })
  } catch (error) {
    return NextResponse.json({ error: 'Failed to submit inquiry' }, { status: 500 })
  }
}

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const status = searchParams.get('status')

    const inquiries = await prisma.inquiry.findMany({
      where: status ? { status: status as any } : {},
      orderBy: { createdAt: 'desc' },
    })

    return NextResponse.json(inquiries)
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch inquiries' }, { status: 500 })
  }
}