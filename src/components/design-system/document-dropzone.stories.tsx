import type { Meta, StoryObj } from "@storybook/react-vite";
import { useArgs } from "storybook/preview-api";
import { DocumentDropzone } from "./document-dropzone";

const meta = {
  title: "Components/Inputs/DocumentDropzone",
  component: DocumentDropzone,
  tags: ["autodocs"],
  args: {
    // render below always derives the real callback/value from args
    // itself -- onFileSelect here is only to satisfy the Story type's
    // required prop.
    onFileSelect: () => {},
    selectedFile: null,
  },
} satisfies Meta<typeof DocumentDropzone>;

export default meta;
type Story = StoryObj<typeof meta>;

// upload-document-dialog.tsx's own usage: a controlled selectedFile, so
// picking (or clearing) a real file in the live preview has somewhere to
// write back to -- same useArgs pattern as the other controlled-value
// components in this file (Combobox, Select, DatePicker).
function renderDropzone() {
  const [{ selectedFile, disabled }, updateArgs] = useArgs<{
    selectedFile: File | null;
    disabled?: boolean;
  }>();
  return (
    <DocumentDropzone
      selectedFile={selectedFile}
      disabled={disabled}
      onFileSelect={(file) => updateArgs({ selectedFile: file })}
    />
  );
}

export const Playground: Story = {
  render: renderDropzone,
};

export const Disabled: Story = {
  args: { ...meta.args, disabled: true },
  render: renderDropzone,
};
