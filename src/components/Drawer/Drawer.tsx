"use client";
// react-dialog uses context. In next, import as a client-only file.
import React from "react";
import { Dialog, DialogProps } from "../Dialog/Dialog";

export type DrawerProps = DialogProps;

export function Drawer(props: DrawerProps) {
  return <Dialog {...props} />;
}

export default Drawer;
