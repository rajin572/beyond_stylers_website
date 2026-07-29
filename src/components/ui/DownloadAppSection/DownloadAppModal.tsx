"use client";
import React, { useState } from "react";
import { Button } from "antd";
import Image from "next/image";
import ComingSoonModal from "@/components/ui/ComingSoonModal";
import { AllIcons } from "../../../../public/assets/AllImages";

const DownloadAppModal = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const showModal = () => {
    setIsModalOpen(true);
  };
  const handleCancel = () => {
    setIsModalOpen(false);
  };
  return (
    <div>
      <div className="flex justify-start items-center gap-2">
        <Button
          onClick={() => {
            showModal();
          }}
          className="text-start gap-1 py-7! flex items-center justify-evenly bg-[#000000]! border-none rounded-xl"
        >
          <Image
            src={AllIcons.appleStore}
            alt="apple_store"
            width={1000}
            height={1000}
            fetchPriority='high'
            priority={true}
            sizes="100vw"
            className="size-6 sm:size-7 lg:size-8"
          />
          <div>
            <h4 className="text-xs text-primary-color mb-1">Download on the</h4>
            <p className="text-primary-color text-base">
              Apple Store
            </p>
          </div>
        </Button>
        <Button
          onClick={() => {
            showModal();
          }}
          className="text-start gap-1 py-7! flex items-center justify-evenly bg-[#000000]! border-none rounded-xl"
        >
          <Image
            src={AllIcons.playstore}
            alt="play_store"
            width={1000}
            height={1000}
            fetchPriority='high'
            priority={true}
            sizes="100vw"
            className="size-6 sm:size-7 lg:size-8"
          />
          <div>
            <p className="text-xs text-primary-color mb-1">Download on the</p>
            <h4 className="text-primary-color text-base">
              Google Play
            </h4>
          </div>
        </Button>
      </div>
      <ComingSoonModal
        isModalOpen={isModalOpen}
        handleCancel={handleCancel}
        message={"Our Apps Will Be Available Soon."}
      />
    </div>
  );
};

export default DownloadAppModal;
