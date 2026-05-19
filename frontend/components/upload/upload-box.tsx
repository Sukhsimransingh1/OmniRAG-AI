"use client";

import {
  Upload,
  FileText,
  CheckCircle2,
  Trash2,
} from "lucide-react";

import { useState } from "react";

interface UploadedFile {
  name: string;
  type: string;
}

export default function UploadBox() {

  const [uploadedFiles, setUploadedFiles] =
    useState<UploadedFile[]>([]);

  const [loading, setLoading] =
    useState(false);

  const [uploadSuccess, setUploadSuccess] =
    useState(false);

  const uploadFile = async (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {

    const file = e.target.files?.[0];

    if (!file) return;

    const formData = new FormData();

    formData.append("file", file);

    setLoading(true);

    try {

      console.log(
        "Uploading to:",
        `${process.env.NEXT_PUBLIC_API_URL}/upload/`
      );

      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/upload/`,
        {
          method: "POST",
          body: formData,
        }
      );

      if (!response.ok) {

        const errorText =
          await response.text();

        console.log(errorText);

        throw new Error(
          `Upload failed: ${errorText}`
        );
      }

      let detectedType = "GENERAL";

      if (
        file.name.toLowerCase().includes("contract")
      ) {
        detectedType = "LEGAL";
      } else if (
        file.name.toLowerCase().includes("research")
      ) {
        detectedType = "RESEARCH";
      } else if (
        file.name.toLowerCase().includes("resume")
      ) {
        detectedType = "TECHNICAL";
      }

      setUploadSuccess(true);

      setUploadedFiles((prev) => [
        ...prev,
        {
          name: file.name,
          type: detectedType,
        },
      ]);

    } catch (error) {

      console.error(error);

    } finally {

      setLoading(false);

    }
  };

  const removeFile = async (
    fileName: string
  ) => {

    try {

      await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/delete-document/${fileName}`,
        {
          method: "DELETE",
        }
      );

      setUploadedFiles((prev) =>
        prev.filter(
          (file) =>
            file.name !== fileName
        )
      );

    } catch (error) {

      console.error(error);

    }
  };

  return (

    <div className="glass-card border border-white/10 rounded-3xl p-10 relative overflow-hidden">

      {/* TOP GLOW */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-brand-emerald via-brand-cyan to-brand-blue opacity-70" />

      {/* HEADER */}
      <div className="mb-10">

        <div className="flex items-center gap-4 mb-3">

          <div className="w-14 h-14 rounded-2xl bg-brand-emerald/10 border border-brand-emerald/20 flex items-center justify-center shadow-lg shadow-brand-emerald/10">

            <Upload
              size={26}
              className="text-brand-emerald"
            />

          </div>

          <div>

            <h2 className="text-4xl font-black text-white">
              Upload Documents
            </h2>

            <p className="text-zinc-500 mt-2">
              Build your private AI knowledge base
            </p>

          </div>

        </div>

      </div>

      {/* FILE INPUT */}
      <div className="flex flex-col lg:flex-row gap-4">

        <label
          htmlFor="fileUpload"
          className="flex-1 flex items-center gap-4 px-6 py-5 rounded-2xl bg-white/[0.03] border border-white/10 cursor-pointer hover:border-brand-cyan/30 hover:bg-brand-cyan/[0.03] transition-all duration-300"
        >

          <FileText
            size={22}
            className="text-zinc-500"
          />

          <span className="text-zinc-500">
            Choose a PDF or text file...
          </span>

        </label>

        <input
          id="fileUpload"
          type="file"
          accept=".pdf,.txt"
          onChange={uploadFile}
          className="hidden"
        />

        <button
          onClick={() =>
            document
              .getElementById("fileUpload")
              ?.click()
          }
          disabled={loading}
          className="px-10 py-5 rounded-2xl bg-gradient-to-r from-brand-emerald to-brand-cyan text-brand-bg font-bold hover:scale-105 active:scale-95 transition-all duration-300 disabled:opacity-40 shadow-lg shadow-brand-emerald/20"
        >

          {loading
            ? "Uploading..."
            : "Upload"}

        </button>

      </div>

      {/* SUCCESS INFO */}
      {uploadSuccess && (

        <div className="mt-8 flex items-center gap-3 text-brand-emerald">

          <CheckCircle2 size={20} />

          <span className="font-medium">
            Document embedded and stored in ChromaDB
          </span>

        </div>

      )}

      {/* DOCUMENT LIST */}
      {uploadedFiles.length > 0 && (

        <div className="mt-10 pt-8 border-t border-white/5">

          <h3 className="text-xs font-bold text-zinc-600 uppercase tracking-[0.3em] mb-6">

            Indexed Documents

          </h3>

          <div className="flex flex-wrap gap-4">

            {uploadedFiles.map(
              (file, index) => (

                <div
                  key={index}
                  className="flex items-center gap-3 px-5 py-4 rounded-2xl bg-brand-emerald/5 border border-brand-emerald/10 hover:border-brand-emerald/20 transition-all"
                >

                  <FileText
                    size={18}
                    className="text-brand-emerald"
                  />

                  <span className="text-sm font-semibold text-brand-emerald">

                    {file.name}

                  </span>

                  <span className="px-2 py-1 rounded-lg bg-brand-emerald/10 text-[10px] font-bold text-brand-emerald uppercase">

                    {file.type}

                  </span>

                  <button
                    onClick={() =>
                      removeFile(file.name)
                    }
                    className="ml-2 p-1 rounded-md text-red-400 hover:bg-red-500/10 hover:text-red-300 transition-all"
                  >

                    <Trash2 size={16} />

                  </button>

                </div>

              )
            )}

          </div>

        </div>

      )}

    </div>
  );
}