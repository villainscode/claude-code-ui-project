"use client";

import { useParams } from "next/navigation";
import { useState } from "react";
import AppLayout from "@/components/layout/AppLayout";
import ComponentPreview from "@/components/preview/ComponentPreview";
import CodePreview from "@/components/preview/CodePreview";

// Import all UI components
import Button from "@/components/ui/Button";
import Card, { CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/Card";
import Input from "@/components/ui/Input";
import Checkbox from "@/components/ui/Checkbox";
import Radio from "@/components/ui/Radio";
import Toggle from "@/components/ui/Toggle";
import Dropdown, { DropdownItem, DropdownDivider } from "@/components/ui/Dropdown";
import Modal, { ModalHeader, ModalTitle, ModalBody, ModalFooter } from "@/components/ui/Modal";
import Tabs, { TabsList, TabsTrigger, TabsContent } from "@/components/ui/Tabs";
import Breadcrumb, { BreadcrumbItem, BreadcrumbSeparator } from "@/components/ui/Breadcrumb";
import Pagination from "@/components/ui/Pagination";
import Alert from "@/components/ui/Alert";
import Badge from "@/components/ui/Badge";
import ProgressBar from "@/components/ui/ProgressBar";
import Tooltip from "@/components/ui/Tooltip";
import Accordion, { AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui/Accordion";

import { getComponentById } from "@/data/components";

export default function ComponentDetailPage() {
  const params = useParams();
  const componentId = params.component as string;
  const componentData = getComponentById(componentId);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);

  if (!componentData) {
    return (
      <AppLayout>
        <div className="flex h-full items-center justify-center">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-toss-gray-900 mb-2">
              Component not found
            </h1>
            <p className="text-toss-gray-600">
              The component you're looking for doesn't exist.
            </p>
          </div>
        </div>
      </AppLayout>
    );
  }

  const renderPreview = (variantId: string) => {
    switch (componentId) {
      // BUTTON
      case "button":
        if (variantId === "variants") {
          return (
            <div className="flex gap-3">
              <Button variant="primary">Primary</Button>
              <Button variant="secondary">Secondary</Button>
              <Button variant="ghost">Ghost</Button>
              <Button variant="danger">Danger</Button>
            </div>
          );
        } else if (variantId === "sizes") {
          return (
            <div className="flex items-center gap-3">
              <Button size="sm">Small</Button>
              <Button size="md">Medium</Button>
              <Button size="lg">Large</Button>
            </div>
          );
        }
        break;

      // INPUT
      case "input":
        return (
          <div className="max-w-md space-y-4">
            <Input label="Email" type="email" placeholder="name@example.com" />
            <Input label="Password" type="password" placeholder="••••••••" />
            <Input label="With Helper" helperText="This is a helper text" />
            <Input label="Error State" error="This field is required" />
          </div>
        );

      // CHECKBOX
      case "checkbox":
        return (
          <div className="space-y-3">
            <Checkbox label="Accept terms and conditions" />
            <Checkbox label="Subscribe to newsletter" />
            <Checkbox label="Enable notifications" defaultChecked />
            <Checkbox label="Disabled option" disabled />
          </div>
        );

      // RADIO
      case "radio":
        return (
          <div className="space-y-3">
            <Radio name="plan" label="Free Plan" value="free" />
            <Radio name="plan" label="Pro Plan" value="pro" defaultChecked />
            <Radio name="plan" label="Enterprise Plan" value="enterprise" />
          </div>
        );

      // TOGGLE
      case "toggle":
        return (
          <div className="space-y-4">
            <Toggle label="Enable notifications" />
            <Toggle label="Dark mode" size="lg" />
            <Toggle label="Small toggle" size="sm" />
          </div>
        );

      // DROPDOWN
      case "dropdown":
        return (
          <Dropdown trigger={<Button>Open Menu</Button>}>
            <DropdownItem>Profile</DropdownItem>
            <DropdownItem>Settings</DropdownItem>
            <DropdownDivider />
            <DropdownItem>Logout</DropdownItem>
          </Dropdown>
        );

      // CARD
      case "card":
        return (
          <Card hover>
            <CardHeader>
              <CardTitle>Card Title</CardTitle>
              <CardDescription>Card description goes here</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-toss-gray-600">This is the card content area.</p>
            </CardContent>
            <CardFooter>
              <Button size="sm" variant="secondary">Cancel</Button>
              <Button size="sm">Confirm</Button>
            </CardFooter>
          </Card>
        );

      // MODAL
      case "modal":
        return (
          <>
            <Button onClick={() => setIsModalOpen(true)}>Open Modal</Button>
            <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} size="md">
              <ModalHeader onClose={() => setIsModalOpen(false)}>
                <ModalTitle>Modal Title</ModalTitle>
              </ModalHeader>
              <ModalBody>
                <p className="text-toss-gray-600">Modal content goes here.</p>
              </ModalBody>
              <ModalFooter>
                <Button variant="secondary" onClick={() => setIsModalOpen(false)}>
                  Cancel
                </Button>
                <Button onClick={() => setIsModalOpen(false)}>Confirm</Button>
              </ModalFooter>
            </Modal>
          </>
        );

      // TABS
      case "tabs":
        return (
          <Tabs defaultValue="tab1">
            <TabsList>
              <TabsTrigger value="tab1">Tab 1</TabsTrigger>
              <TabsTrigger value="tab2">Tab 2</TabsTrigger>
              <TabsTrigger value="tab3">Tab 3</TabsTrigger>
            </TabsList>
            <TabsContent value="tab1">
              <div className="rounded-lg bg-toss-gray-50 p-4">
                <p className="text-toss-gray-600">Content for Tab 1</p>
              </div>
            </TabsContent>
            <TabsContent value="tab2">
              <div className="rounded-lg bg-toss-gray-50 p-4">
                <p className="text-toss-gray-600">Content for Tab 2</p>
              </div>
            </TabsContent>
            <TabsContent value="tab3">
              <div className="rounded-lg bg-toss-gray-50 p-4">
                <p className="text-toss-gray-600">Content for Tab 3</p>
              </div>
            </TabsContent>
          </Tabs>
        );

      // BREADCRUMB
      case "breadcrumb":
        return (
          <Breadcrumb>
            <BreadcrumbItem href="/">Home</BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem href="/components">Components</BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem isCurrentPage>Breadcrumb</BreadcrumbItem>
          </Breadcrumb>
        );

      // PAGINATION
      case "pagination":
        return (
          <Pagination
            currentPage={currentPage}
            totalPages={10}
            onPageChange={setCurrentPage}
          />
        );

      // ALERT
      case "alert":
        return (
          <div className="space-y-4">
            <Alert variant="info" title="Info Alert">
              This is an informational message.
            </Alert>
            <Alert variant="success" title="Success">
              Operation completed successfully!
            </Alert>
            <Alert variant="warning" title="Warning">
              Please review this information.
            </Alert>
            <Alert variant="error" title="Error">
              An error has occurred.
            </Alert>
          </div>
        );

      // BADGE
      case "badge":
        return (
          <div className="flex flex-wrap gap-2">
            <Badge>Default</Badge>
            <Badge variant="success">Success</Badge>
            <Badge variant="warning">Warning</Badge>
            <Badge variant="error">Error</Badge>
            <Badge variant="info">Info</Badge>
          </div>
        );

      // PROGRESS BAR
      case "progress":
        return (
          <div className="space-y-6">
            <ProgressBar value={30} showLabel />
            <ProgressBar value={60} variant="success" />
            <ProgressBar value={80} variant="warning" />
            <ProgressBar value={100} variant="error" />
          </div>
        );

      // TOOLTIP
      case "tooltip":
        return (
          <div className="flex gap-4">
            <Tooltip content="Top tooltip" position="top">
              <Button>Top</Button>
            </Tooltip>
            <Tooltip content="Right tooltip" position="right">
              <Button>Right</Button>
            </Tooltip>
            <Tooltip content="Bottom tooltip" position="bottom">
              <Button>Bottom</Button>
            </Tooltip>
            <Tooltip content="Left tooltip" position="left">
              <Button>Left</Button>
            </Tooltip>
          </div>
        );

      // ACCORDION
      case "accordion":
        return (
          <Accordion type="single" defaultValue="item-1">
            <AccordionItem value="item-1">
              <AccordionTrigger value="item-1">
                What is UIXBase?
              </AccordionTrigger>
              <AccordionContent value="item-1">
                UIXBase is a universal UI component library platform.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-2">
              <AccordionTrigger value="item-2">
                How to use components?
              </AccordionTrigger>
              <AccordionContent value="item-2">
                Simply copy the code and paste it into your project.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-3">
              <AccordionTrigger value="item-3">
                Is it free to use?
              </AccordionTrigger>
              <AccordionContent value="item-3">
                Yes, all components are free and open source.
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        );

      default:
        return <div className="text-toss-gray-600">Preview not available</div>;
    }
  };

  return (
    <AppLayout>
      <div className="space-y-8">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold text-toss-gray-900 mb-2">
            {componentData.name}
          </h1>
          <p className="text-lg text-toss-gray-600">
            {componentData.description}
          </p>
        </div>

        {/* Variants */}
        {componentData.variants.map((variant) => (
          <div key={variant.id} className="space-y-6">
            <div className="rounded-xl bg-white p-8 shadow-card">
              <h2 className="text-2xl font-bold text-toss-gray-900 mb-2">
                {variant.name}
              </h2>
              {variant.description && (
                <p className="text-toss-gray-600 mb-6">{variant.description}</p>
              )}

              {/* Live Preview */}
              <ComponentPreview
                title="Live Preview"
                description="Interactive component demonstration"
              >
                {renderPreview(variant.id)}
              </ComponentPreview>

              {/* Code */}
              <div className="mt-8">
                <h3 className="text-lg font-semibold text-toss-gray-900 mb-4">
                  Code
                </h3>
                <CodePreview
                  html={variant.code.html}
                  css={variant.code.css}
                  javascript={variant.code.javascript}
                  react={variant.code.react}
                />
              </div>
            </div>
          </div>
        ))}
      </div>
    </AppLayout>
  );
}
