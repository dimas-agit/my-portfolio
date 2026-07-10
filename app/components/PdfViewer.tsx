"use client";

import { useState } from "react";
import { Document, Page, pdfjs } from "react-pdf";

import "react-pdf/dist/Page/AnnotationLayer.css";
import "react-pdf/dist/Page/TextLayer.css";



pdfjs.GlobalWorkerOptions.workerSrc = new URL(
    "pdfjs-dist/build/pdf.worker.min.mjs",
    import.meta.url
).toString();

interface PdfViewerProps {
    file: string;
}

export default function PdfViewer({ file }: PdfViewerProps) {
    const [numPages, setNumPages] = useState(0);
    const [pageNumber, setPageNumber] = useState(1);
    const [scale, setScale] = useState(1.2);

    return (
        <div className="flex flex-col gap-4">
            {/* Toolbar */}
            <div className="flex items-center justify-between border-b pb-3">

                <div className="flex gap-2">
                    <button
                        onClick={() => setScale((s) => Math.max(s - 0.2, 0.6))}
                        className="px-3 py-1 rounded bg-gray-700 text-white"
                    >
                        -
                    </button>

                    <button
                        onClick={() => setScale((s) => Math.min(s + 0.2, 3))}
                        className="px-3 py-1 rounded bg-gray-700 text-white"
                    >
                        +
                    </button>
                </div>

                <div className="flex gap-2">

                    <button
                        disabled={pageNumber <= 1}
                        onClick={() => setPageNumber((p) => p - 1)}
                        className="px-3 py-1 rounded bg-retroPurple text-white disabled:opacity-50"
                    >
                        Prev
                    </button>

                    <span className="text-white">
                        {pageNumber} / {numPages}
                    </span>

                    <button
                        disabled={pageNumber >= numPages}
                        onClick={() => setPageNumber((p) => p + 1)}
                        className="px-3 py-1 rounded bg-retroPurple text-white disabled:opacity-50"
                    >
                        Next
                    </button>

                </div>

                <a
                    href={file}
                    target="_blank"
                    className="px-3 py-1 rounded bg-blue-600 text-white"
                >
                    Download
                </a>

            </div>

            {/* PDF */}

            <div className="overflow-auto h-[75vh] flex justify-center">

                <Document
                    file={file}
                    onLoadSuccess={({ numPages }) => {
                        setNumPages(numPages);
                        setPageNumber(1);
                    }}
                    loading={<p className="text-white">Loading PDF...</p>}
                >
                    <Page
                        pageNumber={pageNumber}
                        scale={scale}
                    />
                </Document>

            </div>
        </div>
    );
}