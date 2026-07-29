/* eslint-disable @typescript-eslint/no-explicit-any */
import { useState, useEffect } from "react";
import { Form, Input, Tooltip, Upload } from "antd";
import { LuPaperclip } from "react-icons/lu";
import { FaFileAlt, FaTelegramPlane, FaTimes } from "react-icons/fa";
import { toast } from "sonner";
import { selectSelectedChatUser } from "../../redux/features/conversation/conversationSlice";
import { useAppSelector } from "../../redux/hooks";
import SpinLoader from "../ui/SpinLoader";
import tryCatchWrapper from "@/utils/tryCatchWrapper";
import Image from "next/image";
import { getServerUrl } from "@/helpers/config/envConfig";
import { AllImages } from "../../../public/assets/AllImages";
import { sendFiles } from "@/service/ConversationService/ConversationServiceApi";

const ConversationSendMessage = ({
  socket,
  room,
  onOptimistic,
}: {
  socket: any;
  room: string;
  // Append an optimistic (pending) bubble in the parent right when we emit.
  onOptimistic?: (m: { text?: string; file?: string[] }) => void;
}) => {
  const serverUrl = getServerUrl();
  const selectedConversation = useAppSelector(selectSelectedChatUser);
  const [form] = Form.useForm();
  const [isUploadLoading, setIsUploadLoading] = useState<boolean>(false);
  const [textValue, setTextValue] = useState<string | null>(null);
  const [uploadedImages, setUploadedImages] = useState<string[]>([]); // Use an array for uploaded image URLs

  // Reset on new conversation
  useEffect(() => {
    setUploadedImages([]);
    form.setFieldValue("message", "");
  }, [selectedConversation?._id, form]);

  // Handle image selection
  const handleImageChange = ({ fileList: newFileList }: any) => {
    const latestFile = newFileList?.[0];
    if (latestFile) uploadImage(latestFile);
  };

  const uploadImage = async (file: any) => {
    setIsUploadLoading(true);
    const formData = new FormData();
    formData.append("uploadChatDocument", file.originFileObj);

    const res = await tryCatchWrapper(
      sendFiles,
      { body: formData },
      {
        toastLoadingMessage: "Uploading...",
        toastSuccessMessage: "Uploaded successfully!",
        toastErrorMessage: "Something went wrong! Please try again.",
      }
    );
    // Upload response: data.documents is an array of stored file paths.
    const docs: string[] = res?.data?.documents ?? [];
    if (res?.success && docs.length > 0) {
      setUploadedImages((prev) => [...prev, ...docs]);
    }
    setIsUploadLoading(false);
  };

  const handleDeleteImage = (imageUrl: string) => {
    // Remove the image from the uploaded images list
    setUploadedImages((prev) => prev.filter((url) => url !== imageUrl));
    setIsUploadLoading(false);
  };

  const handleMessageSend = async (values: any) => {
    const text = values?.message?.trim();
    if (!text && uploadedImages.length === 0) return;
    if (!socket) {
      toast.error("Not connected. Please try again.");
      return;
    }

    const data: any = {
      chatId: room,
      ...(text?.length > 0 ? { text } : {}),
      ...(uploadedImages.length > 0 ? { file: uploadedImages } : {}),
    };

    try {
      socket.emit("sendMessage", data);
      // Show the bubble immediately (dimmed); the server's `receiveMessage`
      // echo will swap it for the confirmed message and drop the dim.
      onOptimistic?.({ text: text || "", file: uploadedImages });
      setUploadedImages([]);
      form.resetFields();
      setTextValue(null);
    } catch (error: any) {
      toast.error(
        error?.data?.message || error?.message || "Failed to send message",
        { duration: 2000 }
      );
    }
  };

  return (
    <div>
      <div className="w-full">
        {/* Uploaded-file preview chips */}
        {uploadedImages.length > 0 && (
          <div className="absolute bottom-16 left-4 flex items-center gap-2">
            {uploadedImages.map((fileUrl, index) => {
              const isImage = /\.(jpg|jpeg|png|gif|svg|webp)$/i.test(fileUrl);
              const fileName = fileUrl?.split("/").pop() || "file";

              return (
                <div
                  key={index}
                  className="flex items-center gap-2 bg-white border border-gray-200 rounded-lg py-1 pl-1 pr-2 shadow-sm relative"
                >
                  {isImage ? (
                    <Image
                      width={100}
                      height={100}
                      priority
                      fetchPriority="high"
                      src={
                        serverUrl + fileUrl
                          ? serverUrl + fileUrl
                          : AllImages?.dummyCover?.src
                      }
                      alt={fileName}
                      className="w-7 h-7 object-cover rounded"
                    />
                  ) : (
                    <div className="w-7 h-7 flex items-center justify-center bg-gray-100 rounded">
                      <FaFileAlt className="text-red-600" />
                    </div>
                  )}
                  <Tooltip title={fileName}>
                    <span className="text-xs text-secondary-color font-medium truncate max-w-[110px]">
                      {fileName}
                    </span>
                  </Tooltip>
                  <FaTimes
                    className="cursor-pointer text-gray-400 hover:text-red-600 shrink-0"
                    style={{ fontSize: "12px" }}
                    onClick={() => handleDeleteImage(fileUrl)}
                  />
                </div>
              );
            })}
          </div>
        )}

        <Form form={form} onFinish={handleMessageSend}>
          <div className="bg-white! absolute -bottom-0 flex justify-center items-center gap-2 w-full p-1">
            {/* Pill: attachment on the left, text field filling the rest */}
            <div className="w-full rounded-full bg-[#EFEFEF] px-4 py-2.5 flex items-center gap-3">
              <Form.Item className="!p-0 !m-0 flex items-center" name="image">
                <Upload
                  fileList={[]}
                  onChange={handleImageChange}
                  customRequest={(options) => {
                    setTimeout(() => {
                      if (options.onSuccess) {
                        options.onSuccess("ok");
                      }
                    }, 1000);
                  }}
                  maxCount={5}
                  accept="image/*"
                  beforeUpload={(file) => {
                    const validTypes = [
                      "image/png",
                      "image/jpg",
                      "image/webp",
                      "image/jpeg",
                    ];

                    if (!validTypes.includes(file.type)) {
                      toast.error(
                        "Invalid file type. Please upload a valid file."
                      );
                      return Upload.LIST_IGNORE;
                    }

                    return true;
                  }}
                  showUploadList={false}
                >
                  <LuPaperclip className="cursor-pointer text-xl text-secondary-color -rotate-45" />
                </Upload>
              </Form.Item>

              <Form.Item className="w-full !p-0 !m-0" name="message">
                <Input
                  onChange={(e) => setTextValue(e.target.value)}
                  placeholder="Send your message..."
                  className="!border-none !ring-0 !outline-none !bg-transparent text-black"
                />
              </Form.Item>
            </div>

            {/* Upload spinner sits just before the send button */}
            {isUploadLoading && <SpinLoader />}

            <button
              disabled={
                isUploadLoading ||
                (!textValue?.length && uploadedImages.length === 0)
              }
              className="disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer shrink-0"
              type="submit"
            >
              <FaTelegramPlane className="text-white bg-secondary-color rounded-full p-2.5 text-4xl" />
            </button>
          </div>
        </Form>
      </div>
    </div>
  );
};

export default ConversationSendMessage;
