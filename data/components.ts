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
  // BUTTONS CATEGORY
  {
    id: "button",
    name: "Button",
    category: "buttons",
    description: "Interactive button components with various styles and states",
    variants: [
      {
        id: "variants",
        name: "Button Variants",
        description: "Different button styles",
        code: {
          react: `import Button from "@/components/ui/Button";

export default function Example() {
  return (
    <div className="flex gap-3">
      <Button variant="primary">Primary</Button>
      <Button variant="secondary">Secondary</Button>
      <Button variant="ghost">Ghost</Button>
      <Button variant="danger">Danger</Button>
    </div>
  );
}`,
        },
      },
      {
        id: "sizes",
        name: "Button Sizes",
        description: "Different button sizes",
        code: {
          react: `import Button from "@/components/ui/Button";

export default function Example() {
  return (
    <div className="flex items-center gap-3">
      <Button size="sm">Small</Button>
      <Button size="md">Medium</Button>
      <Button size="lg">Large</Button>
    </div>
  );
}`,
        },
      },
    ],
  },

  // INPUTS CATEGORY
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
          react: `import Input from "@/components/ui/Input";

export default function Example() {
  return (
    <div className="max-w-md space-y-4">
      <Input label="Email" type="email" placeholder="name@example.com" />
      <Input label="Password" type="password" placeholder="••••••••" />
      <Input label="With Helper" helperText="This is a helper text" />
      <Input label="Error State" error="This field is required" />
    </div>
  );
}`,
        },
      },
    ],
  },
  {
    id: "checkbox",
    name: "Checkbox",
    category: "inputs",
    description: "Checkbox for multiple selections",
    variants: [
      {
        id: "basic",
        name: "Checkbox Examples",
        code: {
          react: `import Checkbox from "@/components/ui/Checkbox";

export default function Example() {
  return (
    <div className="space-y-3">
      <Checkbox label="Accept terms and conditions" />
      <Checkbox label="Subscribe to newsletter" />
      <Checkbox label="Enable notifications" defaultChecked />
      <Checkbox label="Disabled option" disabled />
    </div>
  );
}`,
        },
      },
    ],
  },
  {
    id: "radio",
    name: "Radio",
    category: "inputs",
    description: "Radio buttons for single selection",
    variants: [
      {
        id: "basic",
        name: "Radio Examples",
        code: {
          react: `import Radio from "@/components/ui/Radio";

export default function Example() {
  return (
    <div className="space-y-3">
      <Radio name="plan" label="Free Plan" value="free" />
      <Radio name="plan" label="Pro Plan" value="pro" defaultChecked />
      <Radio name="plan" label="Enterprise Plan" value="enterprise" />
    </div>
  );
}`,
        },
      },
    ],
  },
  {
    id: "toggle",
    name: "Toggle",
    category: "inputs",
    description: "Toggle switch for on/off states",
    variants: [
      {
        id: "basic",
        name: "Toggle Examples",
        code: {
          react: `import Toggle from "@/components/ui/Toggle";

export default function Example() {
  return (
    <div className="space-y-4">
      <Toggle label="Enable notifications" />
      <Toggle label="Dark mode" size="lg" />
      <Toggle label="Small toggle" size="sm" />
    </div>
  );
}`,
        },
      },
    ],
  },
  {
    id: "dropdown",
    name: "Dropdown",
    category: "inputs",
    description: "Dropdown menu for selecting options",
    variants: [
      {
        id: "basic",
        name: "Dropdown Menu",
        code: {
          react: `import Dropdown, { DropdownItem, DropdownDivider } from "@/components/ui/Dropdown";
import Button from "@/components/ui/Button";

export default function Example() {
  return (
    <Dropdown trigger={<Button>Open Menu</Button>}>
      <DropdownItem>Profile</DropdownItem>
      <DropdownItem>Settings</DropdownItem>
      <DropdownDivider />
      <DropdownItem>Logout</DropdownItem>
    </Dropdown>
  );
}`,
        },
      },
    ],
  },

  // CARDS CATEGORY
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
          react: `import Card, { CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/Card";
import Button from "@/components/ui/Button";

export default function Example() {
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
}`,
        },
      },
    ],
  },

  // MODALS CATEGORY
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
      <Button onClick={() => setIsOpen(true)}>Open Modal</Button>
      <Modal isOpen={isOpen} onClose={() => setIsOpen(false)}>
        <ModalHeader onClose={() => setIsOpen(false)}>
          <ModalTitle>Modal Title</ModalTitle>
        </ModalHeader>
        <ModalBody>
          <p>Modal content goes here.</p>
        </ModalBody>
        <ModalFooter>
          <Button variant="secondary" onClick={() => setIsOpen(false)}>Cancel</Button>
          <Button onClick={() => setIsOpen(false)}>Confirm</Button>
        </ModalFooter>
      </Modal>
    </>
  );
}`,
        },
      },
    ],
  },

  // NAVIGATION CATEGORY
  {
    id: "tabs",
    name: "Tabs",
    category: "navigation",
    description: "Organize content into switchable panels",
    variants: [
      {
        id: "basic",
        name: "Basic Tabs",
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
      <TabsContent value="tab1">Content 1</TabsContent>
      <TabsContent value="tab2">Content 2</TabsContent>
      <TabsContent value="tab3">Content 3</TabsContent>
    </Tabs>
  );
}`,
        },
      },
    ],
  },
  {
    id: "breadcrumb",
    name: "Breadcrumb",
    category: "navigation",
    description: "Navigation path indicator",
    variants: [
      {
        id: "basic",
        name: "Breadcrumb Navigation",
        code: {
          react: `import Breadcrumb, { BreadcrumbItem, BreadcrumbSeparator } from "@/components/ui/Breadcrumb";

export default function Example() {
  return (
    <Breadcrumb>
      <BreadcrumbItem href="/">Home</BreadcrumbItem>
      <BreadcrumbSeparator />
      <BreadcrumbItem href="/components">Components</BreadcrumbItem>
      <BreadcrumbSeparator />
      <BreadcrumbItem isCurrentPage>Breadcrumb</BreadcrumbItem>
    </Breadcrumb>
  );
}`,
        },
      },
    ],
  },
  {
    id: "pagination",
    name: "Pagination",
    category: "navigation",
    description: "Page navigation controls",
    variants: [
      {
        id: "basic",
        name: "Pagination Controls",
        code: {
          react: `import { useState } from "react";
import Pagination from "@/components/ui/Pagination";

export default function Example() {
  const [currentPage, setCurrentPage] = useState(1);

  return (
    <Pagination
      currentPage={currentPage}
      totalPages={10}
      onPageChange={setCurrentPage}
    />
  );
}`,
        },
      },
    ],
  },

  // FEEDBACK CATEGORY
  {
    id: "alert",
    name: "Alert",
    category: "feedback",
    description: "Alert messages for user feedback",
    variants: [
      {
        id: "variants",
        name: "Alert Variants",
        code: {
          react: `import Alert from "@/components/ui/Alert";

export default function Example() {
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
}`,
        },
      },
    ],
  },
  {
    id: "badge",
    name: "Badge",
    category: "feedback",
    description: "Small status indicators",
    variants: [
      {
        id: "variants",
        name: "Badge Variants",
        code: {
          react: `import Badge from "@/components/ui/Badge";

export default function Example() {
  return (
    <div className="flex flex-wrap gap-2">
      <Badge>Default</Badge>
      <Badge variant="success">Success</Badge>
      <Badge variant="warning">Warning</Badge>
      <Badge variant="error">Error</Badge>
      <Badge variant="info">Info</Badge>
    </div>
  );
}`,
        },
      },
    ],
  },
  {
    id: "progress",
    name: "Progress Bar",
    category: "feedback",
    description: "Progress indicators",
    variants: [
      {
        id: "basic",
        name: "Progress Bar Examples",
        code: {
          react: `import ProgressBar from "@/components/ui/ProgressBar";

export default function Example() {
  return (
    <div className="space-y-6">
      <ProgressBar value={30} showLabel />
      <ProgressBar value={60} variant="success" />
      <ProgressBar value={80} variant="warning" />
      <ProgressBar value={100} variant="error" />
    </div>
  );
}`,
        },
      },
    ],
  },
  {
    id: "tooltip",
    name: "Tooltip",
    category: "feedback",
    description: "Contextual information on hover",
    variants: [
      {
        id: "basic",
        name: "Tooltip Examples",
        code: {
          react: `import Tooltip from "@/components/ui/Tooltip";
import Button from "@/components/ui/Button";

export default function Example() {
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
}`,
        },
      },
    ],
  },

  // LAYOUT CATEGORY
  {
    id: "accordion",
    name: "Accordion",
    category: "layout",
    description: "Collapsible content panels",
    variants: [
      {
        id: "basic",
        name: "Accordion Example",
        code: {
          react: `import Accordion, { AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui/Accordion";

export default function Example() {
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
    </Accordion>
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
