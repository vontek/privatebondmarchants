import { NextResponse } from 'next/server';

export async function POST(request: Request) {
    try {
        const body = await request.json();
        const { amount, currency, receiver, idempotency_key } = body;

        // Simulate validation and processing delay
        await new Promise(resolve => setTimeout(resolve, 1500));

        if (!amount || amount <= 0) {
            return NextResponse.json({ error: 'Invalid amount' }, { status: 400 });
        }

        if (!receiver || !receiver.routing || !receiver.account) {
            return NextResponse.json({ error: 'Incomplete receiver information' }, { status: 400 });
        }

        return NextResponse.json({
            status: 'pending',
            tx_id: `wire_${Math.random().toString(36).substr(2, 9)}`,
            amount,
            currency,
            receiver,
            estimated_settlement: new URLSearchParams(request.url).get('test') === 'slow' ? '24h' : '42s',
            timestamp: new Date().toISOString()
        }, { status: 202 });

    } catch (error) {
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}
