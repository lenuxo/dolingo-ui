import { useId, useState } from "react";
import {
  Check, ChevronDown, CircleHelp, Eye, EyeOff, Globe, Info, Mail,
  Search, X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { ButtonGroup, ButtonGroupText } from "@/components/ui/button-group";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Field, FieldDescription, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput, InputGroupText, InputGroupTextarea } from "@/components/ui/input-group";
import { Kbd } from "@/components/ui/kbd";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Spinner } from "@/components/ui/spinner";
import { Textarea } from "@/components/ui/textarea";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { useText } from "@/hooks/use-dolingo-locale";
import { InputExample } from "./input";

function InputGroupStates() {
  const t = useText();
  const invalidId = useId();
  return (
    <InputExample title={t("基础状态", "Basic and states")}>
      <Input aria-label={t("独立输入框", "Standalone input")} placeholder={t("独立输入框", "Standalone input")} />
      <InputGroup>
        <InputGroupInput aria-label={t("组合输入框", "Grouped input")} placeholder={t("组合输入框", "Grouped input")} />
      </InputGroup>
      <InputGroup>
        <InputGroupAddon><Mail aria-hidden="true" /></InputGroupAddon>
        <InputGroupInput aria-label={t("已禁用的邮箱", "Disabled email")} placeholder={t("无法编辑", "Unavailable")} disabled />
      </InputGroup>
      <Field>
        <InputGroup>
          <InputGroupInput aria-label={t("无效域名", "Invalid domain")} aria-invalid="true" aria-describedby={invalidId} defaultValue="example" />
        </InputGroup>
        <FieldError id={invalidId}>{t("请输入完整的域名。", "Enter a complete domain.")}</FieldError>
      </Field>
    </InputExample>
  );
}

function InputGroupAddons() {
  const t = useText();
  const labelId = useId();
  const [note, setNote] = useState("");
  return (
    <InputExample title={t("附加区的位置", "Addon placement")}>
      <InputGroup>
        <InputGroupAddon><Search aria-hidden="true" /></InputGroupAddon>
        <InputGroupInput type="search" aria-label={t("前置图标", "Leading icon")} placeholder={t("前置图标", "Leading icon")} />
      </InputGroup>
      <InputGroup>
        <InputGroupInput aria-label={t("后置单位", "Trailing unit")} placeholder="0" inputMode="decimal" />
        <InputGroupAddon align="inline-end"><InputGroupText>kg</InputGroupText></InputGroupAddon>
      </InputGroup>
      <InputGroup>
        <InputGroupAddon><InputGroupText>https://</InputGroupText></InputGroupAddon>
        <InputGroupInput aria-label={t("带前后缀的域名", "Domain with prefix and suffix")} placeholder="example" />
        <InputGroupAddon align="inline-end"><InputGroupText>.com</InputGroupText></InputGroupAddon>
      </InputGroup>
      <InputGroup>
        <InputGroupAddon align="block-start">
          <FieldLabel htmlFor={labelId}>{t("项目名称", "Project name")}</FieldLabel>
        </InputGroupAddon>
        <InputGroupInput id={labelId} placeholder={t("顶部标签", "Top label")} />
      </InputGroup>
      <InputGroup>
        <InputGroupInput
          aria-label={t("备注", "Note")}
          value={note}
          onChange={(event) => setNote(event.target.value)}
          maxLength={40}
          placeholder={t("底部字数统计", "Bottom character count")}
        />
        <InputGroupAddon align="block-end"><InputGroupText>{note.length}/40</InputGroupText></InputGroupAddon>
      </InputGroup>
    </InputExample>
  );
}

function InputGroupActions() {
  const t = useText();
  const [visible, setVisible] = useState(false);
  const [query, setQuery] = useState("");
  const [countryCode, setCountryCode] = useState("+86");
  const togglePassword = t(visible ? "隐藏密码" : "显示密码", visible ? "Hide password" : "Show password");
  return (
    <>
      <InputExample title={t("按钮与快捷键", "Buttons and shortcuts")}>
        <InputGroup>
          <InputGroupInput
            aria-label={t("示例密码", "Sample password")}
            defaultValue="sample-123"
            type={visible ? "text" : "password"}
          />
          <InputGroupAddon align="inline-end">
            <InputGroupButton size="icon-xs" aria-label={togglePassword} onClick={() => setVisible((value) => !value)}>
              {visible ? <EyeOff aria-hidden="true" /> : <Eye aria-hidden="true" />}
            </InputGroupButton>
          </InputGroupAddon>
        </InputGroup>
        <InputGroup>
          <InputGroupAddon><Search aria-hidden="true" /></InputGroupAddon>
          <InputGroupInput
            aria-label={t("搜索文件", "Search files")}
            placeholder={t("搜索文件", "Search files")}
            aria-keyshortcuts="Escape"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            onKeyDown={(event) => { if (event.key === "Escape") setQuery(""); }}
          />
          <InputGroupAddon align="inline-end">
            <InputGroupButton size="icon-xs" aria-label={t("清空搜索", "Clear search")} onClick={() => setQuery("")}>
              <X aria-hidden="true" />
            </InputGroupButton>
            <Kbd>Esc</Kbd>
          </InputGroupAddon>
        </InputGroup>
        <InputGroup data-disabled="true">
          <InputGroupInput aria-label={t("正在检查用户名", "Checking username")} defaultValue="studio" disabled />
          <InputGroupAddon align="inline-end"><Spinner className="motion-reduce:animate-none" /></InputGroupAddon>
        </InputGroup>
      </InputExample>
      <InputExample title={t("提示、菜单和弹层", "Tooltip, dropdown, and popover")}>
        <InputGroup>
          <InputGroupInput aria-label={t("工作区网址", "Workspace URL")} placeholder="https://example.com" />
          <InputGroupAddon align="inline-end">
            <Tooltip>
              <TooltipTrigger render={<InputGroupButton size="icon-xs" aria-label={t("关于网址", "About this URL")} />}>
                <Info aria-hidden="true" />
              </TooltipTrigger>
              <TooltipContent>{t("请输入完整的网址。", "Enter the full URL.")}</TooltipContent>
            </Tooltip>
          </InputGroupAddon>
        </InputGroup>
        <InputGroup>
          <InputGroupAddon>
            <DropdownMenu>
              <DropdownMenuTrigger render={<InputGroupButton size="xs" variant="outline" aria-label={t(`电话区号 ${countryCode}`, `Dialing code ${countryCode}`)} />}>
                {countryCode} <ChevronDown aria-hidden="true" />
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start">
                {["+86", "+1", "+44"].map((code) => (
                  <DropdownMenuItem key={code} onClick={() => setCountryCode(code)}>{code}</DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
          </InputGroupAddon>
          <InputGroupInput type="tel" aria-label={t("电话号码", "Phone number")} placeholder="555 010 0100" />
        </InputGroup>
        <ButtonGroup className="w-full [&>[data-slot=input-group]]:min-w-0">
          <ButtonGroupText>https://</ButtonGroupText>
          <InputGroup>
            <InputGroupInput aria-label={t("子域名", "Subdomain")} placeholder="studio" />
            <InputGroupAddon align="inline-end" className="pe-2">
              <Popover>
                <PopoverTrigger render={<InputGroupButton size="icon-xs" aria-label={t("子域名帮助", "Subdomain help")} />}>
                  <CircleHelp aria-hidden="true" />
                </PopoverTrigger>
                <PopoverContent>{t("子域名是网址的第一部分，例如 studio。", "A subdomain is the first part of a URL, such as studio.")}</PopoverContent>
              </Popover>
            </InputGroupAddon>
          </InputGroup>
          <ButtonGroupText>.com</ButtonGroupText>
        </ButtonGroup>
      </InputExample>
    </>
  );
}

function GroupedTextarea() {
  const t = useText();
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);
  const [code, setCode] = useState('console.log("Hello!");');
  return (
    <InputExample title={t("多行输入", "Textarea")}>
      <Textarea aria-label={t("独立文本域", "Standalone textarea")} placeholder={t("独立文本域", "Standalone textarea")} />
      <InputGroup>
        <InputGroupTextarea disabled aria-label={t("已禁用的留言", "Disabled message")} placeholder={t("无法编辑留言", "Message unavailable")} />
      </InputGroup>
      <InputGroup>
        <InputGroupTextarea aria-invalid="true" aria-label={t("无效留言", "Invalid message")} placeholder={t("请补充留言内容", "Enter a message")} />
      </InputGroup>
      <form className="grid gap-2" onSubmit={(event) => {
        event.preventDefault();
        setMessage("");
        setSent(true);
      }}>
        <InputGroup>
          <InputGroupAddon align="block-start"><InputGroupText>{t("留言", "Message")}</InputGroupText></InputGroupAddon>
          <InputGroupTextarea
            aria-label={t("撰写留言", "Write a message")}
            value={message}
            onChange={(event) => { setMessage(event.target.value); setSent(false); }}
            maxLength={280}
            required
          />
          <InputGroupAddon align="block-end" className="justify-between">
            <InputGroupText>{message.length}/280</InputGroupText>
            <InputGroupButton type="submit" disabled={!message.trim()} variant="default">
              {t("发送", "Send")}
            </InputGroupButton>
          </InputGroupAddon>
        </InputGroup>
        <p role="status" className="text-sm font-bold empty:hidden">{sent && t("留言已发送", "Message sent")}</p>
      </form>
      <InputGroup>
        <InputGroupAddon align="block-start" className="justify-between border-b border-border">
          <InputGroupText>script.js</InputGroupText>
          <InputGroupButton onClick={() => setCode('console.log("Hello!");')}>{t("重置", "Reset")}</InputGroupButton>
        </InputGroupAddon>
        <InputGroupTextarea aria-label={t("代码编辑器", "Code editor")} value={code} onChange={(event) => setCode(event.target.value)} className="min-h-24 font-mono" />
        <InputGroupAddon align="block-end" className="justify-between border-t border-border">
          <InputGroupText>{t(`${code.split("\n").length} 行`, `${code.split("\n").length} lines`)}</InputGroupText>
          <InputGroupText>JavaScript</InputGroupText>
        </InputGroupAddon>
      </InputGroup>
    </InputExample>
  );
}

function InputGroupCard() {
  const t = useText();
  const [applied, setApplied] = useState(false);
  const id = useId();
  return (
    <InputExample title={t("放在卡片中", "In a card")}>
      <Card size="sm">
        <CardHeader>
          <CardTitle>{t("更新联系方式", "Update contact details")}</CardTitle>
          <CardDescription>{t("填写工作邮箱和网址。", "Enter your work email and website.")}</CardDescription>
        </CardHeader>
        <CardContent>
          <form className="grid gap-3" onSubmit={(event) => { event.preventDefault(); setApplied(true); }} onReset={() => setApplied(false)}>
            <Field>
              <FieldLabel htmlFor={id}>{t("工作邮箱", "Work email")}</FieldLabel>
              <InputGroup>
                <InputGroupAddon><Mail aria-hidden="true" /></InputGroupAddon>
                <InputGroupInput id={id} type="email" placeholder="name@example.com" required />
              </InputGroup>
            </Field>
            <Field>
              <FieldLabel htmlFor={id + "-website"}>{t("网站", "Website")}</FieldLabel>
              <InputGroup>
                <InputGroupAddon><Globe aria-hidden="true" /></InputGroupAddon>
                <InputGroupInput id={id + "-website"} type="url" placeholder="https://example.com" />
              </InputGroup>
            </Field>
            <div className="flex flex-wrap items-center gap-2">
              <Button size="xs" type="reset" variant="outline">{t("重置", "Reset")}</Button>
              <Button size="xs" type="submit">{t("保存", "Save")}</Button>
            </div>
            <p role="status" className="flex items-center gap-1 text-sm font-bold empty:hidden">
              {applied && <><Check className="size-4" aria-hidden="true" /> {t("已保存", "Saved")}</>}
            </p>
          </form>
        </CardContent>
      </Card>
    </InputExample>
  );
}

export function DemoInputGroup() {
  return (
    <div className="grid w-full grid-cols-1 gap-6 lg:grid-cols-3">
      <div className="grid min-w-0 content-start gap-5">
        <InputGroupStates />
        <InputGroupAddons />
      </div>
      <div className="grid min-w-0 content-start gap-5">
        <InputGroupActions />
        <InputGroupCard />
      </div>
      <GroupedTextarea />
    </div>
  );
}
