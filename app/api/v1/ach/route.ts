import { NextResponse } from 'next/server';

export async function POST(request: Request) {
    try {
        const body = await request.json();

        // Simulate processing delay
        await new Promise(resolve => setTimeout(resolve, 800));

        return NextResponse.json({
            status: 'initiated',
            batch_id: `ach_${Math.random().toString(36).substr(2, 9)}`,
            processing_type: 'next_day',
            settlement_date: new Date(Date.now() + 86400000).toISOString().split('T')[0],
            amount: body.amount
        }, { status: 201 });

    } catch (error) {
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}

export async function GET() {
    return NextResponse.json({
        available_forms: ['W-9', '1099-INT', '1099-K'],
        status: 'operational'
    });
}
