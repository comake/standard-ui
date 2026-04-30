'use client';
import { FC } from 'react';
import { ToastContainer as RTToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import './index.css';

export interface ToastContainerProps {}

const ToastContainer: FC<ToastContainerProps> = () => {
  return (
    <RTToastContainer autoClose={3000} hideProgressBar={true} position="top-right" />
  );
};

export default ToastContainer;
