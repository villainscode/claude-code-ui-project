export interface ComponentData {
  id: string;
  name: string;
  category: string;
  description: string;
  variants: ComponentVariant[];
}

export interface ComponentVariant {
  id: string;
  name: string;
  description?: string;
  code: {
    html?: string;
    css?: string;
    javascript?: string;
    react?: string;
  };
}

export const componentsData: ComponentData[] = [
  {
    id: "button",
    name: "Button",
    category: "buttons",
    description: "Interactive button components with various styles and states",
    variants: [
      {
        id: "primary",
        name: "Primary Button",
        description: "Main call-to-action button",
        code: {
          html: `<button class="btn-primary">
  Primary Button
</button>`,
          css: `.btn-primary {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: 40px;
  padding: 0 16px;
  background-color: #0064FF;
  color: white;
  font-weight: 600;
  border-radius: 8px;
  border: none;
  cursor: pointer;
  transition: all 0.2s;
}

.btn-primary:hover {
  background-color: #0055DD;
}

.btn-primary:active {
  background-color: #0047BB;
}`,
          react: `import Button from "@/components/ui/Button";

export default function Example() {
  return (
    <Button variant="primary">
      Primary Button
    </Button>
  );
}`,
        },
      },
      {
        id: "secondary",
        name: "Secondary Button",
        description: "Secondary action button",
        code: {
          html: `<button class="btn-secondary">
  Secondary Button
</button>`,
          css: `.btn-secondary {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: 40px;
  padding: 0 16px;
  background-color: #F2F4F6;
  color: #191919;
  font-weight: 600;
  border-radius: 8px;
  border: none;
  cursor: pointer;
  transition: all 0.2s;
}

.btn-secondary:hover {
  background-color: #E5E8EB;
}`,
          react: `import Button from "@/components/ui/Button";

export default function Example() {
  return (
    <Button variant="secondary">
      Secondary Button
    </Button>
  );
}`,
        },
      },
      {
        id: "sizes",
        name: "Button Sizes",
        description: "Different button sizes",
        code: {
          html: `<button class="btn-sm">Small</button>
<button class="btn-md">Medium</button>
<button class="btn-lg">Large</button>`,
          css: `.btn-sm {
  height: 32px;
  padding: 0 12px;
  font-size: 14px;
}

.btn-md {
  height: 40px;
  padding: 0 16px;
  font-size: 16px;
}

.btn-lg {
  height: 48px;
  padding: 0 24px;
  font-size: 18px;
}`,
          react: `import Button from "@/components/ui/Button";

export default function Example() {
  return (
    <>
      <Button size="sm">Small</Button>
      <Button size="md">Medium</Button>
      <Button size="lg">Large</Button>
    </>
  );
}`,
        },
      },
    ],
  },
  {
    id: "card",
    name: "Card",
    category: "cards",
    description: "Container components for grouping related content",
    variants: [
      {
        id: "basic",
        name: "Basic Card",
        description: "Simple card with content",
        code: {
          html: `<div class="card">
  <div class="card-header">
    <h3 class="card-title">Card Title</h3>
    <p class="card-description">Card description</p>
  </div>
  <div class="card-content">
    <p>Card content goes here.</p>
  </div>
</div>`,
          css: `.card {
  background: white;
  border-radius: 12px;
  padding: 24px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
}

.card-header {
  margin-bottom: 16px;
}

.card-title {
  font-size: 20px;
  font-weight: 700;
  color: #191919;
  margin: 0;
}

.card-description {
  font-size: 14px;
  color: #6B7684;
  margin: 4px 0 0 0;
}`,
          react: `import Card, { CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/Card";

export default function Example() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Card Title</CardTitle>
        <CardDescription>Card description</CardDescription>
      </CardHeader>
      <CardContent>
        <p>Card content goes here.</p>
      </CardContent>
    </Card>
  );
}`,
        },
      },
    ],
  },
  {
    id: "input",
    name: "Input",
    category: "inputs",
    description: "Form input fields with various states",
    variants: [
      {
        id: "basic",
        name: "Basic Input",
        description: "Standard text input field",
        code: {
          html: `<div class="input-wrapper">
  <label class="input-label">Email</label>
  <input
    type="email"
    class="input-field"
    placeholder="name@example.com"
  />
</div>`,
          css: `.input-wrapper {
  width: 100%;
}

.input-label {
  display: block;
  margin-bottom: 8px;
  font-size: 14px;
  font-weight: 500;
  color: #333D4B;
}

.input-field {
  width: 100%;
  height: 44px;
  padding: 0 16px;
  border: 1px solid #E5E8EB;
  border-radius: 8px;
  font-size: 16px;
  transition: all 0.2s;
}

.input-field:focus {
  outline: none;
  border-color: #0064FF;
  box-shadow: 0 0 0 4px rgba(0, 100, 255, 0.1);
}`,
          react: `import Input from "@/components/ui/Input";

export default function Example() {
  return (
    <Input
      label="Email"
      type="email"
      placeholder="name@example.com"
    />
  );
}`,
        },
      },
    ],
  },
  {
    id: "modal",
    name: "Modal",
    category: "modals",
    description: "Dialog overlays for focused interactions",
    variants: [
      {
        id: "basic",
        name: "Basic Modal",
        description: "Simple modal dialog",
        code: {
          react: `import { useState } from "react";
import Modal, { ModalHeader, ModalTitle, ModalBody, ModalFooter } from "@/components/ui/Modal";
import Button from "@/components/ui/Button";

export default function Example() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <Button onClick={() => setIsOpen(true)}>
        Open Modal
      </Button>

      <Modal isOpen={isOpen} onClose={() => setIsOpen(false)}>
        <ModalHeader onClose={() => setIsOpen(false)}>
          <ModalTitle>Modal Title</ModalTitle>
        </ModalHeader>
        <ModalBody>
          <p>Modal content goes here.</p>
        </ModalBody>
        <ModalFooter>
          <Button variant="secondary" onClick={() => setIsOpen(false)}>
            Cancel
          </Button>
          <Button onClick={() => setIsOpen(false)}>
            Confirm
          </Button>
        </ModalFooter>
      </Modal>
    </>
  );
}`,
        },
      },
    ],
  },
  {
    id: "tabs",
    name: "Tabs",
    category: "navigation",
    description: "Organize content into switchable panels",
    variants: [
      {
        id: "basic",
        name: "Basic Tabs",
        description: "Simple tabbed interface",
        code: {
          react: `import Tabs, { TabsList, TabsTrigger, TabsContent } from "@/components/ui/Tabs";

export default function Example() {
  return (
    <Tabs defaultValue="tab1">
      <TabsList>
        <TabsTrigger value="tab1">Tab 1</TabsTrigger>
        <TabsTrigger value="tab2">Tab 2</TabsTrigger>
        <TabsTrigger value="tab3">Tab 3</TabsTrigger>
      </TabsList>
      <TabsContent value="tab1">
        Content for Tab 1
      </TabsContent>
      <TabsContent value="tab2">
        Content for Tab 2
      </TabsContent>
      <TabsContent value="tab3">
        Content for Tab 3
      </TabsContent>
    </Tabs>
  );
}`,
        },
      },
    ],
  },
];

export function getComponentById(id: string): ComponentData | undefined {
  return componentsData.find((comp) => comp.id === id);
}

export function getComponentsByCategory(category: string): ComponentData[] {
  return componentsData.filter((comp) => comp.category === category);
}

export function getAllCategories(): string[] {
  return Array.from(new Set(componentsData.map((comp) => comp.category)));
}
