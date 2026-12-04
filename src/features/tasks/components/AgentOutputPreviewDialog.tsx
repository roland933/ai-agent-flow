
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
                backgroundColor: "#F4F0E5",
                onclone: (clonedDocument) => {
                    clonedDocument.querySelectorAll("*").forEach((element) => {
                        const htmlElement = element as HTMLElement;

                        htmlElement.style.color = "#334155";
                        htmlElement.style.backgroundColor = "transparent";
                        htmlElement.style.borderColor = "#e2e8f0";
                    });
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
                      text-[#26382D]
                    "
                >
                    <ReactMarkdown
                        components={{
                            h1: ({ children }) => (
                                <h1 className="mb-6 mt-8 border-b-2 border-[#B99445] pb-4 text-3xl font-bold text-[#244B35]">
                                    {children}
                                </h1>
                            ),

                            h2: ({ children }) => (
                                <h2 className="mb-5 mt-8 border-b border-[#D8C9A3] pb-3 text-2xl font-bold text-[#244B35]">
                                    {children}
                                </h2>
                            ),

                            h3: ({ children }) => (
                                <h3 className="mb-4 mt-8 border-b border-[#D8C9A3] pb-3 text-xl font-semibold text-[#315B40]">
                                    {children}
                                </h3>
                            ),

                            h4: ({ children }) => (
                                <h4 className="mb-3 mt-6 text-lg font-semibold text-[#80612E]">
                                    {children}
                                </h4>
                            ),

                            p: ({ children }) => (
                                <p className="my-3 text-sm leading-7 text-[#46564A]">
                                    {children}
                                </p>
                            ),

                            strong: ({ children }) => (
                                <strong className="font-semibold text-[#244B35]">
                                    {children}
                                </strong>
                            ),

                            ul: ({ children }) => (
                                <ul className="my-4 list-disc space-y-2 pl-6 text-[#46564A] marker:text-[#B99445]">
                                    {children}
                                </ul>
                            ),

                            ol: ({ children }) => (
                                <ol className="my-4 list-decimal space-y-2 pl-6 text-[#46564A] marker:font-semibold marker:text-[#B99445]">
                                    {children}
                                </ol>
                            ),

                            li: ({ children }) => (
                                <li className="pl-1 text-sm leading-6">
                                    {children}
                                </li>
                            ),

                            blockquote: ({ children }) => (
                                <blockquote className="my-5 border-l-4 border-[#B99445] bg-[#EAE4D3] px-5 py-3 italic text-[#526653]">
                                    {children}
                                </blockquote>
                            ),

                            table: ({ children }) => (
                                <div className="my-6 w-full overflow-x-auto rounded-lg border border-[#D8C9A3] bg-white">
                                    <table className="w-full border-collapse text-sm">
                                        {children}
                                    </table>
                                </div>
                            ),

                            thead: ({ children }) => (
                                <thead className="bg-[#244B35] text-[#F4F0E5]">
                                    {children}
                                </thead>
                            ),

                            th: ({ children }) => (
                                <th className="border-b border-[#B99445]/40 px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide">
                                    {children}
                                </th>
                            ),

                            tbody: ({ children }) => (
                                <tbody className="divide-y divide-[#E5DDC9]">
                                    {children}
                                </tbody>
                            ),

                            tr: ({ children }) => (
                                <tr className="transition-colors hover:bg-[#F4F0E5]">
                                    {children}
                                </tr>
                            ),

                            td: ({ children }) => (
                                <td className="px-4 py-3 align-top text-[#46564A]">
                                    {children}
                                </td>
                            ),

                            hr: () => (
                                <hr className="my-8 border-[#B99445]/50" />
                            ),

                            a: ({ children, href }) => (
                                <a
                                    href={href}
                                    className="font-medium text-[#94702F] underline decoration-[#B99445]/50 underline-offset-4"
                                >
                                    {children}
                                </a>
                            ),

                            code: ({ children }) => (
                                <code className="rounded bg-[#EAE4D3] px-1.5 py-0.5 text-sm text-[#315B40]">
                                    {children}
                                </code>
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
