"use client";

import { useParams } from "next/navigation";
import AppLayout from "@/components/layout/AppLayout";
import ComponentPreview from "@/components/preview/ComponentPreview";
import CodePreview from "@/components/preview/CodePreview";
import Button from "@/components/ui/Button";
import Card, {
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from "@/components/ui/Card";
import Input from "@/components/ui/Input";
import Modal, {
  ModalHeader,
  ModalTitle,
  ModalBody,
  ModalFooter,
} from "@/components/ui/Modal";
import Tabs, { TabsList, TabsTrigger, TabsContent } from "@/components/ui/Tabs";
import { getComponentById } from "@/data/components";
import { useState } from "react";

export default function ComponentDetailPage() {
  const params = useParams();
  const componentId = params.component as string;
  const componentData = getComponentById(componentId);
  const [isModalOpen, setIsModalOpen] = useState(false);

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
      case "button":
        if (variantId === "primary") {
          return <Button variant="primary">Primary Button</Button>;
        } else if (variantId === "secondary") {
          return <Button variant="secondary">Secondary Button</Button>;
        } else if (variantId === "sizes") {
          return (
            <div className="flex gap-3">
              <Button size="sm">Small</Button>
              <Button size="md">Medium</Button>
              <Button size="lg">Large</Button>
            </div>
          );
        }
        break;
      case "card":
        return (
          <Card hover>
            <CardHeader>
              <CardTitle>Card Title</CardTitle>
              <CardDescription>Card description</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-toss-gray-600">Card content goes here.</p>
            </CardContent>
            <CardFooter>
              <Button size="sm" variant="secondary">
                Cancel
              </Button>
              <Button size="sm">Confirm</Button>
            </CardFooter>
          </Card>
        );
      case "input":
        return (
          <div className="max-w-md space-y-4">
            <Input label="Email" type="email" placeholder="name@example.com" />
            <Input
              label="Password"
              type="password"
              placeholder="Enter password"
            />
          </div>
        );
      case "modal":
        return (
          <>
            <Button onClick={() => setIsModalOpen(true)}>Open Modal</Button>
            <Modal
              isOpen={isModalOpen}
              onClose={() => setIsModalOpen(false)}
              size="md"
            >
              <ModalHeader onClose={() => setIsModalOpen(false)}>
                <ModalTitle>Modal Title</ModalTitle>
              </ModalHeader>
              <ModalBody>
                <p className="text-toss-gray-600">Modal content goes here.</p>
              </ModalBody>
              <ModalFooter>
                <Button
                  variant="secondary"
                  onClick={() => setIsModalOpen(false)}
                >
                  Cancel
                </Button>
                <Button onClick={() => setIsModalOpen(false)}>Confirm</Button>
              </ModalFooter>
            </Modal>
          </>
        );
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
      default:
        return <div>Preview not available</div>;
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
