"use client" 
import { HiOutlineLogin } from "react-icons/hi"; 
import { FaInfoCircle } from "react-icons/fa"; 
import { AiFillQuestionCircle } from "react-icons/ai"; 
// import { AiOutlineQuestion } from "react-icons/ai"; 

import Button from "../ui/Button";
import Nav from "../ui/Nav";
import Container from "./Container";

export default function Header() {
    return (
        <header className="bg-sky-600 fixed top-0 w-full z-20 h-16 flex items-center">
            <Container className="flex gap-1  p-2 justify-between items-center">
                <Button pathToGo={'register'} text={"سجل الان"} >
                    <HiOutlineLogin />
                </Button>
                <div className="grow"></div>
                {/* <Nav /> */}
                <Button pathToGo={"questions"} >
                    <AiFillQuestionCircle />
                </Button>
                <Button pathToGo={"info"} >
                    <FaInfoCircle />
                </Button>
            </Container>
        </header>
    );
}