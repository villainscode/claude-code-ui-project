"use client";

import AppLayout from "@/components/layout/AppLayout";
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
import { useState } from "react";

export default function ComponentsPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <AppLayout>
      <div className="space-y-12">
        <div>
          <h1 className="text-3xl font-bold text-toss-gray-900 mb-2">
            UI Components
          </h1>
          <p className="text-toss-gray-600">
            Preview and test all available UI components
          </p>
        </div>

        {/* Buttons */}
        <section>
          <h2 className="text-2xl font-bold text-toss-gray-900 mb-6">
            Buttons
          </h2>
          <Card>
            <CardHeader>
              <CardTitle>Button Variants</CardTitle>
              <CardDescription>
                Different button styles for various use cases
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-3">
                <Button variant="primary">Primary Button</Button>
                <Button variant="secondary">Secondary Button</Button>
                <Button variant="ghost">Ghost Button</Button>
                <Button variant="danger">Danger Button</Button>
              </div>
              <div className="mt-6">
                <h4 className="text-sm font-semibold text-toss-gray-700 mb-3">
                  Button Sizes
                </h4>
                <div className="flex flex-wrap items-center gap-3">
                  <Button size="sm">Small</Button>
                  <Button size="md">Medium</Button>
                  <Button size="lg">Large</Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Cards */}
        <section>
          <h2 className="text-2xl font-bold text-toss-gray-900 mb-6">Cards</h2>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            <Card hover>
              <CardHeader>
                <CardTitle>Simple Card</CardTitle>
                <CardDescription>
                  This is a simple card with hover effect
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-toss-gray-600">
                  Cards are used to group related information together.
                </p>
              </CardContent>
            </Card>

            <Card hover>
              <CardHeader>
                <CardTitle>Card with Footer</CardTitle>
                <CardDescription>Card with action buttons</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-toss-gray-600">
                  This card includes a footer with actions.
                </p>
              </CardContent>
              <CardFooter>
                <Button size="sm" variant="secondary">
                  Cancel
                </Button>
                <Button size="sm">Confirm</Button>
              </CardFooter>
            </Card>

            <Card hover>
              <CardHeader>
                <CardTitle>Interactive Card</CardTitle>
                <CardDescription>Click to interact</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-toss-gray-600">
                  Cards can contain any content you need.
                </p>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Inputs */}
        <section>
          <h2 className="text-2xl font-bold text-toss-gray-900 mb-6">
            Input Fields
          </h2>
          <Card>
            <CardHeader>
              <CardTitle>Form Inputs</CardTitle>
              <CardDescription>
                Various input field states and configurations
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <Input
                  label="Name"
                  placeholder="Enter your name"
                  helperText="Your full name as it appears on your ID"
                />
                <Input
                  label="Email"
                  type="email"
                  placeholder="name@example.com"
                  required
                />
                <Input
                  label="Password"
                  type="password"
                  placeholder="••••••••"
                />
                <Input
                  label="Error State"
                  placeholder="This field has an error"
                  error="This field is required"
                />
                <Input
                  label="Disabled"
                  placeholder="This field is disabled"
                  disabled
                />
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Tabs */}
        <section>
          <h2 className="text-2xl font-bold text-toss-gray-900 mb-6">Tabs</h2>
          <Card>
            <CardHeader>
              <CardTitle>Tabbed Content</CardTitle>
              <CardDescription>
                Organize content into switchable tabs
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Tabs defaultValue="tab1">
                <TabsList>
                  <TabsTrigger value="tab1">Overview</TabsTrigger>
                  <TabsTrigger value="tab2">Features</TabsTrigger>
                  <TabsTrigger value="tab3">Documentation</TabsTrigger>
                </TabsList>
                <TabsContent value="tab1">
                  <div className="rounded-lg bg-toss-gray-50 p-4">
                    <h4 className="font-semibold text-toss-gray-900 mb-2">
                      Overview
                    </h4>
                    <p className="text-sm text-toss-gray-600">
                      This is the overview tab content. Use tabs to organize
                      related content into separate views.
                    </p>
                  </div>
                </TabsContent>
                <TabsContent value="tab2">
                  <div className="rounded-lg bg-toss-gray-50 p-4">
                    <h4 className="font-semibold text-toss-gray-900 mb-2">
                      Features
                    </h4>
                    <ul className="list-disc list-inside text-sm text-toss-gray-600 space-y-1">
                      <li>Smooth transitions</li>
                      <li>Keyboard navigation</li>
                      <li>Fully accessible</li>
                    </ul>
                  </div>
                </TabsContent>
                <TabsContent value="tab3">
                  <div className="rounded-lg bg-toss-gray-50 p-4">
                    <h4 className="font-semibold text-toss-gray-900 mb-2">
                      Documentation
                    </h4>
                    <p className="text-sm text-toss-gray-600">
                      Check out the documentation for usage examples and API
                      reference.
                    </p>
                  </div>
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>
        </section>

        {/* Modal */}
        <section>
          <h2 className="text-2xl font-bold text-toss-gray-900 mb-6">
            Modals
          </h2>
          <Card>
            <CardHeader>
              <CardTitle>Modal Dialog</CardTitle>
              <CardDescription>
                Click the button to open a modal dialog
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Button onClick={() => setIsModalOpen(true)}>Open Modal</Button>
            </CardContent>
          </Card>

          <Modal
            isOpen={isModalOpen}
            onClose={() => setIsModalOpen(false)}
            size="md"
          >
            <ModalHeader onClose={() => setIsModalOpen(false)}>
              <ModalTitle>Modal Title</ModalTitle>
            </ModalHeader>
            <ModalBody>
              <p className="text-toss-gray-600">
                This is a modal dialog. It can contain any content you need.
                Press ESC or click outside to close.
              </p>
              <div className="mt-4 space-y-3">
                <Input label="Name" placeholder="Enter your name" />
                <Input
                  label="Email"
                  type="email"
                  placeholder="name@example.com"
                />
              </div>
            </ModalBody>
            <ModalFooter>
              <Button
                variant="secondary"
                onClick={() => setIsModalOpen(false)}
              >
                Cancel
              </Button>
              <Button onClick={() => setIsModalOpen(false)}>
                Save Changes
              </Button>
            </ModalFooter>
          </Modal>
        </section>
      </div>
    </AppLayout>
  );
}
