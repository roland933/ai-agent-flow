
import { Dialog } from "@/features/ui/dialog/Dialog";
import ReactMarkdown from "react-markdown";
import html2pdf from "html2pdf.js";
import { useRef } from "react";
import { Download } from "lucide-react";
import { Button } from "@/features/ui/button/Button";


type AgentOutputPreviewDialogProps = {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    agentName: string;
    output: string;
};

export function AgentOutputPreviewDialog({
    open,
    onOpenChange,
    agentName,
    output,
}: AgentOutputPreviewDialogProps) {
    const contentRef = useRef<HTMLDivElement>(null);

    const handleDownloadPDF = async () => {

        if (!contentRef.current) return;
        const options = {
            margin: [15, 12, 15, 12],
            filename: `${agentName.replace(/\s+/g, "-")}.pdf`,
            image: { type: "jpeg", quality: 0.98 },
            html2canvas: {
                scale: 2,
                useCORS: true,
                backgroundColor: "#FFFFFF",
                onclone: (clonedDocument) => {

                    clonedDocument.querySelectorAll<HTMLElement>("*").forEach((element) => {
                        element.style.setProperty(
                            "background-color",
                            "transparent",
                            "important"
                        );

                        element.style.setProperty(
                            "background-image",
                            "none",
                            "important"
                        );

                        element.style.setProperty(
                            "color",
                            "#000000",
                            "important"
                        );

                        element.style.setProperty(
                            "border-color",
                            "#e2e8f0",
                            "important"
                        );

                        element.style.setProperty("outline", "none", "important");
                        element.style.setProperty("box-shadow", "none", "important");
                        element.style.setProperty("text-shadow", "none", "important");
                        element.style.setProperty("scrollbar-color", "auto", "important");
                    });

                    // Normalize the document root as well.
                    clonedDocument.documentElement.style.setProperty(
                        "background-color",
                        "transparent",
                        "important"
                    );

                    clonedDocument.body.style.setProperty(
                        "background-color",
                        "transparent",
                        "important"
                    );

                    // Disable pseudo-element decorations in the PDF clone.
                    const style = clonedDocument.createElement("style");

                    style.textContent = `
                        *::before,
                        *::after {
                            background: transparent !important;
                            color: #000000 !important;
                            box-shadow: none !important;
                            text-shadow: none !important;
                            content: none !important;
                        }
                    `;

                    clonedDocument.head.appendChild(style);
                },
            },
            jsPDF: {
                unit: "mm",
                format: "a4",
                orientation: "portrait",
            },
            pagebreak: {
                mode: ["css", "legacy"],
                avoid: ["h3", "h4"],
            },
        };

        await html2pdf()
            .set(options)
            .from(contentRef.current)
            .save();
    };
    return (

        <Dialog
            open={open}
            onOpenChange={onOpenChange}
            title={`Delivery Report`}
            size="xl"
        >
            <div className="flex justify-end">

                <Button
                    variant="secondary"
                    title="Download"
                    icon={<Download size={16} />}
                    onClick={handleDownloadPDF}
                />


            </div>
            <div className="max-h-[70vh] overflow-y-auto rounded-lg border border-[#B99445]/30 bg-[#F4F0E5] p-6 sm:p-10">
                <article
                    ref={contentRef}
                    className="
                        prose prose-slate
                        mx-auto max-w-4xl
                        text-slate-900
                       
                    "
                >
                    <ReactMarkdown
                        components={{
                            h3: ({ children }) => (
                                <h3 className="mb-5 mt-9 rounded-t-xl border border-amber-200 border-b-2 bg-emerald-900 px-5 py-4 text-lg font-bold text-amber-50">
                                    {children}
                                </h3>
                            ),

                            h2: ({ children }) => (
                                <h2 className="mb-6 mt-8 rounded-lg border border-amber-200 bg-amber-50 px-5 py-4 text-xl font-bold text-emerald-900">
                                    {children}
                                </h2>
                            ),

                           h4: ({ children }) => (
                                <h4 className="mb-3 mt-6 text-base font-bold text-emerald-800">
                                    {children}
                                </h4>
                            ),

                            p: ({ children }) => (
                                <p className="my-3 text-base leading-7 text-slate-700">
                                    {children}
                                </p>
                            ),

                            a: ({ children, href }) => (
                                <a
                                    href={href}
                                    className="font-medium text-emerald-800 underline  underline-offset-4 hover:text-amber-800"
                                >
                                    {children}
                                </a>
                            ),

                            strong: ({ children }) => (
                                <strong className="font-semibold text-emerald-900">
                                    {children}
                                </strong>
                            ),

                            ul: ({ children }) => (
                                <ul className="my-4 space-y-2 rounded-lg border border-amber-100 bg-amber-50/60 px-6 py-4 pl-10 text-sm text-slate-700 marker:text-amber-600">
                                    {children}
                                </ul>
                            ),

                            li: ({ children }) => (
                                <li className="pl-1 leading-7">
                                    {children}
                                </li>
                            ),

                            table: ({ children }) => (
                                <div className="my-6 w-full overflow-x-auto rounded-lg border border-slate-200">
                                    <table className="w-full border-collapse text-sm">
                                        {children}
                                    </table>
                                </div>


                            ),

                            thead: ({ children }) => (
                                <thead className="bg-slate-100 text-slate-700">
                                    {children}
                                </thead>
                            ),

                            th: ({ children }) => (
                                <th className="border-b border-slate-200 px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide">
                                    {children}
                                </th>
                            ),

                            tbody: ({ children }) => (
                                <tbody className="divide-y divide-slate-200">
                                    {children}
                                </tbody>
                            ),

                            tr: ({ children }) => (
                                <tr className="transition-colors hover:bg-slate-50">
                                    {children}
                                </tr>
                            ),

                            td: ({ children }) => (
                                <td className="px-4 py-3 align-top text-slate-700">
                                    {children}
                                </td>
                            ),



                        }}
                    >
                        {output}
                    </ReactMarkdown>
                </article>
            </div>
        </Dialog>
    );
}
