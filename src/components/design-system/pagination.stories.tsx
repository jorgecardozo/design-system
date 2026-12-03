import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { Pagination } from "./pagination";

function ControlledPagination() {
  const [pageIndex, setPageIndex] = useState(0);
  const [pageSize, setPageSize] = useState(10);
  const pageCount = 5;
  return (
    <Pagination
      pageIndex={pageIndex}
      pageCount={pageCount}
      pageSize={pageSize}
      onPageIndexChange={setPageIndex}
      onPageSizeChange={setPageSize}
      canPreviousPage={pageIndex > 0}
      canNextPage={pageIndex < pageCount - 1}
    />
  );
}

const meta = {
  title: "Components/Data Display/Pagination",
  component: Pagination,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "DataTable's own pagination bar, as its own component -- plain pageIndex/pageSize props and callbacks, no react-table or URL-state knowledge, so anything that ever needs to page through a list can reuse it.",
      },
    },
  },
} satisfies Meta<typeof Pagination>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  args: {
    pageIndex: 0,
    pageCount: 5,
    pageSize: 10,
    canPreviousPage: false,
    canNextPage: true,
    onPageIndexChange: () => {},
    onPageSizeChange: () => {},
  },
  render: () => <ControlledPagination />,
};

export const FirstPage: Story = {
  args: {
    pageIndex: 0,
    pageCount: 5,
    pageSize: 10,
    canPreviousPage: false,
    canNextPage: true,
    onPageIndexChange: () => {},
    onPageSizeChange: () => {},
  },
};

export const LastPage: Story = {
  args: {
    pageIndex: 4,
    pageCount: 5,
    pageSize: 10,
    canPreviousPage: true,
    canNextPage: false,
    onPageIndexChange: () => {},
    onPageSizeChange: () => {},
  },
};

export const SinglePage: Story = {
  args: {
    pageIndex: 0,
    pageCount: 1,
    pageSize: 10,
    canPreviousPage: false,
    canNextPage: false,
    onPageIndexChange: () => {},
    onPageSizeChange: () => {},
  },
};
