"use client";
/* eslint-disable @typescript-eslint/no-explicit-any */
import { cn } from "@/lib/utils";
import { Form, Select, Typography } from "antd";
import React from "react";

const { Option } = Select;

type TSelectProps = {
  Typolevel?: 1 | 2 | 3 | 4 | 5;
  label?: React.ReactNode;
  name: string;
  rules?: Array<Record<string, any>>;
  placeholder?: string;
  disabled?: boolean;
  options: any[];
  value?: any;
  onChange?: (value: any) => void;
  allowClear?: boolean;
  showSearch?: boolean;
  mode?: "multiple" | undefined;
  wrapperClassName?: string;
  labelClassName?: string;
};

const ReuseSelect = ({
  Typolevel = 5,
  label,
  name,
  rules = [],
  placeholder,
  disabled,
  options,
  value,
  onChange,
  allowClear = false,
  showSearch = false,
  mode,
  wrapperClassName,
  labelClassName,
}: TSelectProps) => {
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
      <Form.Item name={name} rules={rules}>
        <Select
          showSearch={showSearch}
          mode={mode}
          className="h-11! bg-transparent! border-none! !outline-none! right-0! !text-base shadow-[0px_1px_2px_0.5px_rgba(16,24,40,0.1)]! outline-1! outline-offset-[-1px]! outline-gray-300! border !border-[#EFEFEF] outline-none !ring-0 !text-base-color rounded-lg! placeholder:text-base-color/50!"
          value={value}
          placeholder={placeholder}
          disabled={disabled}
          allowClear={allowClear}
          onChange={onChange}
        >
          {options.map((option) => (
            <Option key={option.value} value={option.value}>
              {option.label}
            </Option>
          ))}
        </Select>
      </Form.Item>
    </div>
  );
};

export default ReuseSelect;
