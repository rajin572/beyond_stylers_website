/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import { cn } from "@/lib/utils";
import { Form, Input, Typography } from "antd";
import React from "react";

type TInputProps = {
  Typolevel?: 1 | 2 | 3 | 4 | 5;
  label?: React.ReactNode;
  name: string;
  rules?: any[] | undefined;
  type?: string;
  placeholder: string;
  disabled?: boolean;
  onChange?: (value: any) => void;
  value?: any;
  inputType?: "normal" | "password" | "textarea" | string;
  rows?: number;
  prefix?: React.ReactNode | null;
  suffix?: React.ReactNode | null;
  wrapperClassName?: string;
  labelClassName?: string;
  inputClassName?: string;
  formItemClassName?: string;
};

const ReuseInput = ({
  Typolevel = 5,
  label,
  name,
  rules = [],
  type = "text",
  placeholder,
  disabled,
  onChange,
  value,
  inputType = "normal",
  rows = 4,
  prefix,
  suffix,
  wrapperClassName,
  labelClassName,
  inputClassName,
  formItemClassName,
}: TInputProps) => {
  return (
    <div className={cn(wrapperClassName)}>
      {label && (
        <Typography.Title
          level={Typolevel}
          className={cn("!text-base-color !font-normal", labelClassName)}
        >
          {label}
        </Typography.Title>
      )}
      {/* <div className="self-stretch px-4 py-3 bg-white rounded-lg placeholder:text-base-color/50!  inline-flex justify-start items-center gap-2 overflow-hidden"> */}

      <Form.Item name={name} rules={rules} className={cn(formItemClassName)}>
        {inputType === "password" ? (
          <Input.Password
            prefix={prefix}
            suffix={suffix}
            value={value}
            onChange={onChange}
            className={cn(
              "!py-2 !px-4 !text-base shadow-[0px_1px_2px_0px_rgba(16,24,40,0.1)]! outline-1! outline-offset-[-1px]! outline-gray-300! !bg-white border !border-[#EFEFEF] outline-none !ring-0 !text-base-color rounded-lg placeholder:text-base-color/50!",
              inputClassName
            )}
            placeholder={placeholder}
            disabled={disabled}
          />
        ) : inputType === "textarea" ? (
          <Input.TextArea
            value={value}
            onChange={onChange}
            className={cn(
              "!py-2 !px-4 !text-base shadow-[0px_1px_2px_0px_rgba(16,24,40,0.1)]! outline-1! outline-offset-[-1px]! outline-gray-300! !bg-white border !border-[#EFEFEF] outline-none !ring-0 !text-base-color rounded-lg placeholder:text-base-color/50!",
              inputClassName
            )}
            rows={rows}
            placeholder={placeholder}
            disabled={disabled}
          />
        ) : (
          <Input
            prefix={prefix}
            suffix={suffix}
            value={value}
            onChange={onChange}
            className={cn(
              "!py-2 !px-4 !text-base shadow-[0px_1px_2px_0px_rgba(16,24,40,0.1)]! outline-1! outline-offset-[-1px]! outline-gray-300! !bg-white border !border-[#EFEFEF] outline-none !ring-0 !text-base-color rounded-lg placeholder:text-base-color/50!",
              inputClassName
            )}
            placeholder={placeholder}
            type={type}
            disabled={disabled}
          />
        )}
      </Form.Item>
    </div>
  );
};

export default ReuseInput;
