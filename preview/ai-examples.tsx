// Type-checked by tsc. The site extracts source text at build time, never rendering this module.
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui/accordion"
import { AlertDialog, AlertDialogTrigger, AlertDialogContent, AlertDialogHeader, AlertDialogTitle, AlertDialogDescription, AlertDialogFooter, AlertDialogCancel, AlertDialogAction } from "@/components/ui/alert-dialog"
import { Alert, AlertTitle, AlertDescription } from "@/components/ui/alert"
import { AspectRatio } from "@/components/ui/aspect-ratio"
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Breadcrumb, BreadcrumbList, BreadcrumbItem, BreadcrumbLink, BreadcrumbSeparator, BreadcrumbPage } from "@/components/ui/breadcrumb"
import { ButtonGroup } from "@/components/ui/button-group"
import { Button } from "@/components/ui/button"
import { Calendar } from "@/components/ui/calendar"
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card"
import { Carousel, CarouselContent, CarouselItem, CarouselPrevious, CarouselNext } from "@/components/ui/carousel"
import { ChartContainer } from "@/components/ui/chart"
import { Bar, BarChart } from "recharts"
import { Checkbox } from "@/components/ui/checkbox"
import { CodeBlock } from "@/components/ui/code-block"
import { Collapsible, CollapsibleTrigger, CollapsibleContent } from "@/components/ui/collapsible"
import { Combobox, ComboboxInput, ComboboxContent, ComboboxEmpty, ComboboxList, ComboboxItem } from "@/components/ui/combobox"
import { Command, CommandInput, CommandList, CommandEmpty, CommandItem } from "@/components/ui/command"
import { ContextMenu, ContextMenuTrigger, ContextMenuContent, ContextMenuItem } from "@/components/ui/context-menu"
import { Dialog, DialogTrigger, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogBody } from "@/components/ui/dialog"
import { Drawer, DrawerTrigger, DrawerContent, DrawerHeader, DrawerTitle, DrawerDescription } from "@/components/ui/drawer"
import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem } from "@/components/ui/dropdown-menu"
import { Empty, EmptyHeader, EmptyTitle, EmptyDescription } from "@/components/ui/empty"
import { Field, FieldLabel, FieldDescription } from "@/components/ui/field"
import { HoverCard, HoverCardTrigger, HoverCardContent } from "@/components/ui/hover-card"
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/input-group"
import { InputOTP, InputOTPGroup, InputOTPSlot } from "@/components/ui/input-otp"
import { Input } from "@/components/ui/input"
import { Item, ItemContent, ItemTitle, ItemDescription } from "@/components/ui/item"
import { KbdGroup, Kbd } from "@/components/ui/kbd"
import { Label } from "@/components/ui/label"
import { Marker, MarkerContent } from "@/components/ui/marker"
import { Menubar, MenubarMenu, MenubarTrigger, MenubarContent, MenubarItem } from "@/components/ui/menubar"
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select"
import { NavigationMenu, NavigationMenuList, NavigationMenuItem, NavigationMenuLink } from "@/components/ui/navigation-menu"
import { Pagination, PaginationContent, PaginationItem, PaginationLink } from "@/components/ui/pagination"
import { Popover, PopoverTrigger, PopoverContent, PopoverTitle, PopoverDescription } from "@/components/ui/popover"
import { Progress } from "@/components/ui/progress"
import { Questionnaire } from "@/components/ui/questionnaire"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { ResizablePanelGroup, ResizablePanel, ResizableHandle } from "@/components/ui/resizable"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "@/components/ui/select"
import { Separator } from "@/components/ui/separator"
import { Sheet, SheetTrigger, SheetContent, SheetHeader, SheetTitle, SheetDescription } from "@/components/ui/sheet"
import { SidebarProvider, Sidebar, SidebarContent, SidebarInset, SidebarTrigger } from "@/components/ui/sidebar"
import { Skeleton } from "@/components/ui/skeleton"
import { Slider } from "@/components/ui/slider"
import { Toaster } from "@/components/ui/sonner"
import { toast } from "sonner"
import { Spinner } from "@/components/ui/spinner"
import { Switch } from "@/components/ui/switch"
import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell } from "@/components/ui/table"
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs"
import { Textarea } from "@/components/ui/textarea"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { Toggle } from "@/components/ui/toggle"
import { TooltipProvider, Tooltip, TooltipTrigger, TooltipContent } from "@/components/ui/tooltip"
import { DooLesson } from "@/components/ui/doo-lesson"
import { Doo } from "@/components/ui/doo"
import { BrandLogo } from "@/components/ui/brand-logo"

export const examples = {
  "accordion": (
    <Accordion><AccordionItem value="help"><AccordionTrigger>Help</AccordionTrigger><AccordionContent>Contact support.</AccordionContent></AccordionItem></Accordion>
  ),
  "alert-dialog": (
    <AlertDialog>
      <AlertDialogTrigger>Remove</AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader><AlertDialogTitle>Remove item?</AlertDialogTitle><AlertDialogDescription>This cannot be undone.</AlertDialogDescription></AlertDialogHeader>
        <AlertDialogFooter><AlertDialogCancel>Cancel</AlertDialogCancel><AlertDialogAction>Remove</AlertDialogAction></AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  ),
  "alert": (
    <Alert><AlertTitle>Saved</AlertTitle><AlertDescription>Your changes are ready.</AlertDescription></Alert>
  ),
  "aspect-ratio": (
    <AspectRatio ratio={16 / 9}><div className="h-full bg-muted">Preview</div></AspectRatio>
  ),
  "avatar": (
    <Avatar><AvatarImage src="/avatar.png" alt="Duan" /><AvatarFallback>DU</AvatarFallback></Avatar>
  ),
  "badge": (
    <Badge variant="secondary">New</Badge>
  ),
  "breadcrumb": (
    <Breadcrumb><BreadcrumbList><BreadcrumbItem><BreadcrumbLink href="/">Home</BreadcrumbLink></BreadcrumbItem><BreadcrumbSeparator /><BreadcrumbItem><BreadcrumbPage>Settings</BreadcrumbPage></BreadcrumbItem></BreadcrumbList></Breadcrumb>
  ),
  "button-group": (
    <ButtonGroup aria-label="History"><button>Undo</button><button>Redo</button></ButtonGroup>
  ),
  "button": (
    <Button variant="secondary">Save changes</Button>
  ),
  "calendar": (
    <Calendar mode="single" />
  ),
  "card": (
    <Card>
      <CardHeader><CardTitle>Profile</CardTitle><CardDescription>Account details</CardDescription></CardHeader>
      <CardContent>Personal information</CardContent>
    </Card>
  ),
  "carousel": (
    <Carousel><CarouselContent><CarouselItem>First</CarouselItem><CarouselItem>Second</CarouselItem></CarouselContent><CarouselPrevious /><CarouselNext /></Carousel>
  ),
  "chart": (
    <ChartContainer config={{ visits: { label: "Visits", color: "var(--chart-1)" } }} className="h-48 w-full">
      <BarChart data={[{ visits: 8 }, { visits: 12 }]}><Bar dataKey="visits" fill="var(--color-visits)" /></BarChart>
    </ChartContainer>
  ),
  "checkbox": (
    <label><Checkbox name="updates" /> Email updates</label>
  ),
  "code-block": (
    <CodeBlock code="const ready = true" language="tsx" copy />
  ),
  "collapsible": (
    <Collapsible><CollapsibleTrigger>Show more</CollapsibleTrigger><CollapsibleContent>Details</CollapsibleContent></Collapsible>
  ),
  "combobox": (
    <Combobox items={["Paris", "Tokyo"]}>
      <ComboboxInput aria-label="City" />
      <ComboboxContent>
        <ComboboxEmpty>No matches</ComboboxEmpty>
        <ComboboxList>{(city: string) => <ComboboxItem key={city} value={city}>{city}</ComboboxItem>}</ComboboxList>
      </ComboboxContent>
    </Combobox>
  ),
  "command": (
    <Command><CommandInput placeholder="Search" /><CommandList><CommandEmpty>No results</CommandEmpty><CommandItem>Settings</CommandItem></CommandList></Command>
  ),
  "context-menu": (
    <ContextMenu><ContextMenuTrigger>Right-click here</ContextMenuTrigger><ContextMenuContent><ContextMenuItem>Copy</ContextMenuItem></ContextMenuContent></ContextMenu>
  ),
  "dialog": (
    <Dialog>
      <DialogTrigger>Open</DialogTrigger>
      <DialogContent>
        <DialogHeader><DialogTitle>Settings</DialogTitle><DialogDescription>Manage your profile.</DialogDescription></DialogHeader>
        <DialogBody>Profile</DialogBody>
      </DialogContent>
    </Dialog>
  ),
  "drawer": (
    <Drawer><DrawerTrigger>Open</DrawerTrigger><DrawerContent><DrawerHeader><DrawerTitle>Settings</DrawerTitle><DrawerDescription>Manage your profile.</DrawerDescription></DrawerHeader></DrawerContent></Drawer>
  ),
  "dropdown-menu": (
    <DropdownMenu><DropdownMenuTrigger>Actions</DropdownMenuTrigger><DropdownMenuContent><DropdownMenuItem>Rename</DropdownMenuItem></DropdownMenuContent></DropdownMenu>
  ),
  "empty": (
    <Empty><EmptyHeader><EmptyTitle>No results</EmptyTitle><EmptyDescription>Try another keyword.</EmptyDescription></EmptyHeader></Empty>
  ),
  "field": (
    <Field><FieldLabel htmlFor="email">Email</FieldLabel><input type="email" id="email" /><FieldDescription>Used for receipts.</FieldDescription></Field>
  ),
  "hover-card": (
    <HoverCard><HoverCardTrigger href="/profile">Profile</HoverCardTrigger><HoverCardContent>Account details</HoverCardContent></HoverCard>
  ),
  "input-group": (
    <InputGroup><InputGroupAddon>https://</InputGroupAddon><InputGroupInput aria-label="Domain" /></InputGroup>
  ),
  "input-otp": (
    <InputOTP maxLength={6} aria-label="Verification code">
      <InputOTPGroup>{Array.from({ length: 6 }, (_, i) => <InputOTPSlot index={i} key={i} />)}</InputOTPGroup>
    </InputOTP>
  ),
  "input": (
    <Input aria-label="Email" type="email" placeholder="you@example.com" />
  ),
  "item": (
    <Item><ItemContent><ItemTitle>Account</ItemTitle><ItemDescription>Personal details</ItemDescription></ItemContent></Item>
  ),
  "kbd": (
    <KbdGroup><Kbd>Ctrl</Kbd><Kbd>K</Kbd></KbdGroup>
  ),
  "label": (
    <Label>Email <input type="email" /></Label>
  ),
  "marker": (
    <Marker variant="separator"><MarkerContent>Today</MarkerContent></Marker>
  ),
  "menubar": (
    <Menubar><MenubarMenu><MenubarTrigger>File</MenubarTrigger><MenubarContent><MenubarItem>New</MenubarItem></MenubarContent></MenubarMenu></Menubar>
  ),
  "native-select": (
    <NativeSelect aria-label="Language"><NativeSelectOption value="en">English</NativeSelectOption><NativeSelectOption value="zh-CN">中文</NativeSelectOption></NativeSelect>
  ),
  "navigation-menu": (
    <NavigationMenu><NavigationMenuList><NavigationMenuItem><NavigationMenuLink href="/">Home</NavigationMenuLink></NavigationMenuItem></NavigationMenuList></NavigationMenu>
  ),
  "pagination": (
    <Pagination><PaginationContent><PaginationItem><PaginationLink href="?page=1" isActive>1</PaginationLink></PaginationItem><PaginationItem><PaginationLink href="?page=2">2</PaginationLink></PaginationItem></PaginationContent></Pagination>
  ),
  "popover": (
    <Popover><PopoverTrigger>Details</PopoverTrigger><PopoverContent><PopoverTitle>Details</PopoverTitle><PopoverDescription>Order status</PopoverDescription></PopoverContent></Popover>
  ),
  "progress": (
    <Progress value={2} max={3} aria-label="Lesson progress" />
  ),
  "questionnaire": (
    <Questionnaire questions={[{
      id: "pace", title: "Choose your pace",
      options: [{ value: "slow", label: "Slow" }, { value: "fast", label: "Fast" }]
    }]} onComplete={answers => console.log(answers)} />
  ),
  "radio-group": (
    <RadioGroup aria-label="Plan" defaultValue="free"><label><RadioGroupItem value="free" /> Free</label><label><RadioGroupItem value="pro" /> Pro</label></RadioGroup>
  ),
  "resizable": (
    <ResizablePanelGroup orientation="horizontal"><ResizablePanel>Left</ResizablePanel><ResizableHandle withHandle /><ResizablePanel>Right</ResizablePanel></ResizablePanelGroup>
  ),
  "scroll-area": (
    <ScrollArea className="h-48">{Array.from({ length: 30 }, (_, i) => <p key={i}>Row {i + 1}</p>)}</ScrollArea>
  ),
  "select": (
    <Select defaultValue="blue">
      <SelectTrigger aria-label="Color"><SelectValue /></SelectTrigger>
      <SelectContent><SelectItem value="blue">Blue</SelectItem><SelectItem value="green">Green</SelectItem></SelectContent>
    </Select>
  ),
  "separator": (
    <div>Before<Separator />After</div>
  ),
  "sheet": (
    <Sheet><SheetTrigger>Open</SheetTrigger><SheetContent><SheetHeader><SheetTitle>Settings</SheetTitle><SheetDescription>Manage your profile.</SheetDescription></SheetHeader></SheetContent></Sheet>
  ),
  "sidebar": (
    <SidebarProvider><Sidebar><SidebarContent>Navigation</SidebarContent></Sidebar><SidebarInset><SidebarTrigger /></SidebarInset></SidebarProvider>
  ),
  "skeleton": (
    <Skeleton className="h-5 w-40" />
  ),
  "slider": (
    <Slider aria-label="Volume" defaultValue={50} max={100} />
  ),
  "sonner": (
    <><Toaster /><button onClick={() => toast.success("Saved")}>Show toast</button></>
  ),
  "spinner": (
    <span role="status"><Spinner /> Loading</span>
  ),
  "switch": (
    <Switch aria-label="Notifications" defaultChecked />
  ),
  "table": (
    <Table>
      <TableHeader><TableRow><TableHead>Name</TableHead></TableRow></TableHeader>
      <TableBody><TableRow><TableCell>Doo</TableCell></TableRow></TableBody>
    </Table>
  ),
  "tabs": (
    <Tabs defaultValue="info">
      <TabsList><TabsTrigger value="info">Info</TabsTrigger><TabsTrigger value="notes">Notes</TabsTrigger></TabsList>
      <TabsContent value="info">Overview</TabsContent>
      <TabsContent value="notes">Your notes</TabsContent>
    </Tabs>
  ),
  "textarea": (
    <Textarea aria-label="Notes" placeholder="Add notes" />
  ),
  "toggle-group": (
    <ToggleGroup aria-label="Alignment"><ToggleGroupItem value="left">Left</ToggleGroupItem><ToggleGroupItem value="right">Right</ToggleGroupItem></ToggleGroup>
  ),
  "toggle": (
    <Toggle aria-label="Bold">B</Toggle>
  ),
  "tooltip": (
    <TooltipProvider><Tooltip><TooltipTrigger>Save</TooltipTrigger><TooltipContent>Save changes</TooltipContent></Tooltip></TooltipProvider>
  ),
  "doo-lesson": (
    <DooLesson state="correct" size={128} aria-label="Correct" />
  ),
  "doo": (
    <Doo pose="reading" size={160} animated interactive aria-label="Doo reading" />
  ),
  "brand-logo": (
    <BrandLogo variant="web" size={36} aria-label="Dolingo UI" />
  ),
};
