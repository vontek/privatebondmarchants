import { NextResponse } from 'next/server';

export async function POST(request: Request) {
    try {
        const body = await request.json();

        // Simulate processing
        await new Promise(resolve => setTimeout(resolve, 2000));

        // Basic validation for the 'Apply' flow
        if (body.ein && body.legalName) {
            return NextResponse.json({
                message: 'Application submitted successfully',
                application_id: `app_${Math.random().toString(36).substr(2, 9)}`,
                status: 'under_review'
            }, { status: 201 });
        }

        // Basic validation for the 'Login' flow
        if (body.email) {
            return NextResponse.json({
                token: 'pb_session_test_token',
                user: {
                    email: body.email,
                    role: 'admin'
                }
            }, { status: 200 });
        }

        return NextResponse.json({ error: 'Invalid request' }, { status: 400 });

    } catch (error) {
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}
