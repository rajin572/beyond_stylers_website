"use client";
import Container from "./Container";
import { MdOutlineKeyboardBackspace } from "react-icons/md";

const BackToPreviousPage = () => {
    const onClick = () => {
        window.history.back();
    }
    return (
        <div onClick={onClick} className="flex w-fit justify-center items-center gap-2 cursor-pointer mb-10 bg-[#F2F2F4AA] rounded-xl min-w-12 text-center z-10">
            <Container>

                <MdOutlineKeyboardBackspace className="text-3xl text-secondary-color font-extrabold mx-auto" />
            </Container>
        </div>
    );
};

export default BackToPreviousPage;