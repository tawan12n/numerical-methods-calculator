import { ReactNode } from "react";
import { Card } from "@mui/material";
import Navbar from "./Navbar";

type Props = { title: string; message?: string; wide?: boolean; children: ReactNode };

/** Shared page frame: navbar, white card, title and an error message. */
export default function MethodCard({ title, message, wide = false, children }: Props) {
  return (
    <>
      <Navbar />
      <Card className={`${wide ? "w-10/12 max-w-full" : "w-11/12 max-w-xl"} mx-auto p-4 mt-6 mb-4 shadow-lg rounded-lg`}>
        <div className="p-4">
          <h1 className="text-2xl font-bold mb-4 text-center">{title}</h1>
          {children}
          {message ? <p role="alert" className="mt-4 text-red-600">{message}</p> : null}
        </div>
      </Card>
    </>
  );
}
