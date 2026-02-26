import { NextResponse } from 'next/server';

export async function POST(request) {
    let data = await request.json();
    console.log(data);
    return NextResponse.json({ succeess: true, data});
}
//if 'OPTIONS' is not defined, next.js will automatically implement 'OPTIONS' and set the appropriate response 'allow' headers depending on the other methods defined is route handle