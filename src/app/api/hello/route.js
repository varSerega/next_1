import {NextResponse} from "next/server";
import {getHelloMessage, createHello} from "@/lib/hello";

export async function GET(){
	const data = await getHelloMessage();
	return NextResponse.json(data);
}

export async function POST(req){
	const {name} = await req.json();
	const greeting  = createHello(name);
	return NextResponse.json(greeting);
}
