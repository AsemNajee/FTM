"use client"
import { FaInfoCircle } from "react-icons/fa"; 
import { AiFillQuestionCircle } from "react-icons/ai"; 
// import { AiOutlineQuestion } from "react-icons/ai"; 

import Button from "../ui/Button";
import Nav from "../ui/Nav";
import Container from "./Container";

export default function Header() {
    return (
        <header className="bg-blue-600 fixed top-0 w-full z-20">
            <Container className="flex gap-1  p-2 justify-between items-center">
                <Button pathToGo={'register'} text={"سجل الان"} />
                <Nav />
                <Button pathToGo={"questions"} >
                    <AiFillQuestionCircle />
                </Button>
                <Button pathToGo={"info"} >
                    <FaInfoCircle />
                </Button>
            </Container>
            {/* <AiOutlineQuestion /> */}
        </header>
    );
}