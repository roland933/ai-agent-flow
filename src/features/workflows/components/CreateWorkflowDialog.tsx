
import { useState } from "react";

import { Dialog } from "@/features/ui/dialog/Dialog";
import { Button } from "@/features/ui/button/Button";
import FormField from "@/components/common/ui/form/FormField";

import {
    Tabs,
    TabsContent,
    TabsList,
    TabsTrigger,
} from "@/components/ui/tabs";
import type { CreateWorkflowData, WorkflowAssignmentFormData } from "../types/workflow";
import WorkflowAgentAssignmentForm from "./WorkflowAgentAssignmentForm";

type CreateWorkflowDialogProps = {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    onSubmit: (data: CreateWorkflowData) => void | Promise<void>;
    isSubmitting?: boolean;
    error?: string | null;
};

const outputFormats: {
    value: CreateWorkflowData["outputFormat"];
    label: string;
    description: string;
}[] = [
        {
            value: "markdown",
            label: "Markdown",
            description: "Formatted document",
        },
        {
            value: "json",
            label: "JSON",
            description: "Structured data",
        },
        {
            value: "text",
            label: "Plain text",
            description: "Simple text output",
        },
    ];

export default function CreateWorkflowDialog({
    open,
    onOpenChange,
    onSubmit,
    isSubmitting = false,
    error,
}: CreateWorkflowDialogProps) {
    const [activeTab, setActiveTab] = useState("general");

    const [name, setName] = useState("");
    const [description, setDescription] = useState("");

    const [taskTitle, setTaskTitle] = useState("");
    const [taskDescription, setTaskDescription] = useState("");

    const [outputName, setOutputName] = useState("");
    const [outputDescription, setOutputDescription] = useState("");
    const [outputFormat, setOutputFormat] = useState<CreateWorkflowData["outputFormat"]>("markdown");
    const [assignments, setAssignments] = useState<WorkflowAssignmentFormData[]>([]);
    const handleChangeName = (value: string) => {
        setName(value);
        setOutputName(value);
    }

    const handleSubmit = async () => {
        if (!name.trim() || !taskTitle.trim() || !outputName.trim() || isSubmitting) {
            return;
        }

        await onSubmit({
            name: name.trim(),
            description: description?.trim(),
            taskTitle: taskTitle.trim(),
            taskDescription: taskDescription?.trim(),
            outputName: outputName.trim(),
            outputDescription: outputDescription?.trim(),
            assignments: assignments,
            outputFormat,
        });
    };



    return (
        <Dialog
            open={open}
            onOpenChange={onOpenChange}
            title="Create workflow"
            size="7xl"
            footer={
                <Button
                    title={isSubmitting ? "Creating..." : "Create workflow"}
                    onClick={handleSubmit}
                    disabled={isSubmitting}
                />
            }
        >
            <Tabs
                value={activeTab}
                onValueChange={setActiveTab}
                className="w-full"
            >
                <TabsList className="mb-4 w-full">
                    <TabsTrigger value="general" className="hover:cursor-pointer">General</TabsTrigger>
                    <TabsTrigger value="agents" className="hover:cursor-pointer"> Workshop Crew</TabsTrigger>
                </TabsList>

                <TabsContent value="general">
                    <div className="space-y-8 py-3">

                        {/* GENERAL */}
                        <section className="space-y-4">
                            <div>
                                <h3 className="text-base font-semibold text-white">
                                    General
                                </h3>
                                <p className="mt-1 text-sm text-muted-foreground">
                                    Basic information about your workflow.
                                </p>
                            </div>

                            <FormField
                                label="Name"
                                value={name}
                                onChange={handleChangeName}
                                placeholder="e.g. Content research workflow"
                                required
                            />

                            <FormField
                                label="Description"
                                value={description}
                                onChange={setDescription}
                                placeholder="Describe what this workflow does..."
                                multiline
                                rows={3}
                            />
                        </section>

                        {error && (
                            <div className="rounded-lg border border-red-500/20 bg-red-500/10 px-4 py-3 text-sm text-red-400">
                                {error}
                            </div>
                        )}

                 <div className="border-t border-border" />

                        {/* TASK */}
                        <section className="space-y-4">
                            <div>
                                <h3 className="text-base font-semibold text-white">
                                    Task
                                </h3>
                                <p className="mt-1 text-sm  text-muted-foreground">
                                    Define the task shared by all assigned agents.
                                </p>
                            </div>

                            <FormField
                                label="Title"
                                value={taskTitle}
                                onChange={setTaskTitle}
                                placeholder="e.g. Research a topic"
                                required
                            />

                            <FormField
                                label="Description"
                                value={taskDescription}
                                onChange={setTaskDescription}
                                placeholder="Describe what the agents should accomplish..."
                                multiline
                                rows={4}
                            />
                        </section>

                       <div className="border-t border-border" />

                        {/* OUTPUT */}
                        <section className="space-y-4">
                            <div>
                                <h3 className="text-base font-semibold text-white">
                                    Output
                                </h3>
                                <p className="mt-1 text-sm text-muted-foreground">
                                    Configure the expected final result.
                                </p>
                            </div>

                            <FormField
                                label="Name"
                                value={outputName}
                                onChange={setOutputName}
                                placeholder="e.g. Research Report"
                                required
                            />

                            <FormField
                                label="Expected content"
                                value={outputDescription}
                                onChange={setOutputDescription}
                                placeholder="Describe the expected final output..."
                                multiline
                                rows={3}
                            />

                        
                              <div className="flex flex-col gap-3">
                <label className="text-sm font-medium text-foreground">
                  Delivery format
                </label>

                <div className="grid grid-cols-3 gap-3">
                  {outputFormats.map((format) => {
                    const isSelected = outputFormat === format.value;

                    return (
                      <button
                        key={format.value}
                        type="button"
                        onClick={() => setOutputFormat(format.value)}
                        className={`cursor-pointer rounded-xl border p-4 text-left transition-all ${isSelected
                            ? "border-primary bg-primary/10"
                            : "border-border bg-card hover:border-primary/50"
                          }`}
                      >
                        <div className="mb-3 flex items-center justify-between">
                          <span
                            className={`cursor-pointer rounded-xl border p-4 text-left transition-all ${isSelected
                                ? "border-primary bg-primary/10"
                                : "border-border bg-card hover:border-primary/50"
                              }`}
                          >
                            {format.label}
                          </span>

                          <span
                            className={`cursor-pointer rounded-xl border p-4 text-left transition-all ${isSelected
                                ? "border-primary bg-primary/10"
                                : "border-border bg-card hover:border-primary/50"
                              }`}
                          >
                            {isSelected && (
                              <span className="size-2 rounded-full bg-primary" />
                            )}
                          </span>
                        </div>

                        <p className="text-xs text-muted-foreground">
                          {format.description}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>
                        </section>
                    </div>
                </TabsContent>

                <TabsContent value="agents">
                    <div className="min-h-[300px] py-4">
                        <WorkflowAgentAssignmentForm
                            assignments={assignments}
                            onChange={setAssignments}
                        />
                    </div>
                </TabsContent>
            </Tabs>
        </Dialog>
    );
}
