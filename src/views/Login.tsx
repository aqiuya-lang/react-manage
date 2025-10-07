import React, { useEffect, useRef, useState } from 'react'
import type { FormProps } from "antd";
import { Button, Form, Input } from "antd";
import { useLatest } from 'ahooks';

type FieldType = {
  username?: string;
  password?: string;
  code?: number;
};

const onFinish: FormProps<FieldType>["onFinish"] = (values) => {
  console.log("Success:", values);
};

const onFinishFailed: FormProps<FieldType>["onFinishFailed"] = (errorInfo) => {
  console.log("Failed:", errorInfo);
};
export default function Login() {
  const [sendCode, setSendCode] = useState(false);
  const [number, setNumber] = useState(5)
  // const countlatest = useLatest(number)
  const getCode = () => {
    setSendCode(true);
    const timer = setInterval(() => {
      setNumber((pre) => {
        if (pre <= 0) {
          clearInterval(timer);
          setSendCode(false);
          return 5
        }
        return pre - 1
      });
    }, 1000);
  }
  return (
    <div>
      <Form
        name="basic"
        labelCol={{ span: 8 }}
        wrapperCol={{ span: 16 }}
        style={{ maxWidth: 600 }}
        onFinish={onFinish}
        onFinishFailed={onFinishFailed}
        autoComplete="off"
      >
        <Form.Item<FieldType>
          label="Username"
          name="username"
          rules={[{ required: true, message: "Please input your username!" }]}
        >
          <Input />
        </Form.Item>
        <Form.Item<FieldType>
          label="Password"
          name="password"
          rules={[{ required: true, message: "Please input your password!" }]}
        >
          <Input.Password />
        </Form.Item>
        <Form.Item<FieldType>
          label="验证码"
          name="code"
          rules={[{ required: true, message: "Please input your code!" }]}
        >
          <Input />
        </Form.Item>
        <Form.Item label={null}>
          {sendCode ? (
            <div>剩余{number}秒</div>
          ) : (
            <Button type="primary" onClick={getCode}>
              获取验证码
            </Button>
          )}
        </Form.Item>
        <Form.Item label={null}>
          <Button type="primary" htmlType="submit">
            登录
          </Button>
        </Form.Item>
      </Form>
    </div>
  );
}
