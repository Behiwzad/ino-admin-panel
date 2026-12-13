/* Ino icon set — Hugeicons (stroke, 1.5) as used in the Figma design system.
 * Components keep the names the app already uses, so call-sites stay readable. */
import { HugeiconsIcon, type HugeiconsProps } from "@hugeicons/react";
import {
  Add01Icon,
  Alert02Icon,
  Apple01Icon,
  ArrowDataTransferVerticalIcon,
  ArrowDown01Icon,
  ArrowDownLeft01Icon,
  ArrowLeft01Icon,
  ArrowLeft02Icon,
  ArrowRight01Icon,
  ArrowRight02Icon,
  ArrowRightDoubleIcon,
  ArrowTurnBackwardIcon,
  ArrowUpRight01Icon,
  Attachment01Icon,
  Award01Icon,
  BankIcon,
  Bathtub01Icon,
  Briefcase01Icon,
  Calculator01Icon,
  Calendar02Icon,
  Calendar03Icon,
  Calendar04Icon,
  CalendarCheckIn01Icon,
  CalendarRemove01Icon,
  Call02Icon,
  Cancel01Icon,
  CancelCircleIcon,
  ChartDecreaseIcon,
  ChartHistogramIcon,
  ChartIncreaseIcon,
  CheckmarkCircle02Icon,
  Clock01Icon,
  Clock03Icon,
  Coins01Icon,
  Comment01Icon,
  ComputerIcon,
  Copy01Icon,
  CreditCardIcon,
  CrownIcon,
  CustomerSupportIcon,
  DashboardSquare02Icon,
  Delete02Icon,
  DiscountIcon,
  Download04Icon,
  Dumbbell01Icon,
  File02Icon,
  FileVerifiedIcon,
  Flag02Icon,
  FlashIcon,
  FloppyDiskIcon,
  Flower01Icon,
  Globe02Icon,
  GridViewIcon,
  HealtcareIcon,
  InformationCircleIcon,
  Invoice03Icon,
  Key01Icon,
  Loading03Icon,
  Location01Icon,
  Logout03Icon,
  Menu02Icon,
  Message01Icon,
  MessageNotification01Icon,
  Money03Icon,
  Moon02Icon,
  MoreHorizontalIcon,
  Note01Icon,
  Notification03Icon,
  PaintBrush04Icon,
  PauseIcon,
  PawPrintIcon,
  PencilEdit01Icon,
  PencilEdit02Icon,
  PercentCircleIcon,
  PiggyBankIcon,
  PlayIcon,
  Scissor01Icon,
  Search01Icon,
  SecurityCheckIcon,
  Sent02Icon,
  SentIcon,
  Settings01Icon,
  Settings02Icon,
  Shield01Icon,
  SmartPhone01Icon,
  SmileIcon,
  SparklesIcon,
  SquareLock02Icon,
  SquareUnlock02Icon,
  StarIcon,
  Store01Icon,
  Sun03Icon,
  Tag01Icon,
  Tick02Icon,
  Ticket01Icon,
  Touch01Icon,
  UnavailableIcon,
  UserAdd01Icon,
  UserGroupIcon,
  UserIcon,
  UserRemove01Icon,
  ViewIcon,
  ViewOffSlashIcon,
  Wallet01Icon,
  InstagramIcon,
  TelegramIcon,
  Linkedin01Icon,
  Image01Icon,
  QuoteDownIcon,
  Navigation03Icon,
  RepeatIcon,
  Rocket01Icon,
  HairDryerIcon,
  Mail01Icon,
  Building03Icon,
  UserLove01Icon,
} from "@hugeicons/core-free-icons";

type IconSvg = Parameters<typeof HugeiconsIcon>[0]["icon"];
export type IconProps = Omit<HugeiconsProps, "icon" | "ref">;
export type IconType = (props: IconProps) => React.ReactElement;

function make(icon: IconSvg, name: string): IconType {
  const C = (props: IconProps) => <HugeiconsIcon icon={icon} strokeWidth={1.5} aria-hidden {...props} />;
  C.displayName = name;
  return C;
}

export const Apple = make(Apple01Icon, "Apple");
export const ArrowDownLeft = make(ArrowDownLeft01Icon, "ArrowDownLeft");
export const ArrowDownUp = make(ArrowDataTransferVerticalIcon, "ArrowDownUp");
export const ArrowLeft = make(ArrowLeft02Icon, "ArrowLeft");
export const ArrowRight = make(ArrowRight02Icon, "ArrowRight");
export const ArrowUpRight = make(ArrowUpRight01Icon, "ArrowUpRight");
export const Award = make(Award01Icon, "Award");
export const BadgePercent = make(DiscountIcon, "BadgePercent");
export const Ban = make(UnavailableIcon, "Ban");
export const Banknote = make(Money03Icon, "Banknote");
export const BarChart3 = make(ChartHistogramIcon, "BarChart3");
export const Bath = make(Bathtub01Icon, "Bath");
export const Bell = make(Notification03Icon, "Bell");
export const Briefcase = make(Briefcase01Icon, "Briefcase");
export const Brush = make(PaintBrush04Icon, "Brush");
export const Calculator = make(Calculator01Icon, "Calculator");
export const CalendarCheck2 = make(CalendarCheckIn01Icon, "CalendarCheck2");
export const CalendarClock = make(Calendar04Icon, "CalendarClock");
export const CalendarDays = make(Calendar03Icon, "CalendarDays");
export const CalendarRange = make(Calendar02Icon, "CalendarRange");
export const CalendarX2 = make(CalendarRemove01Icon, "CalendarX2");
export const Check = make(Tick02Icon, "Check");
export const CheckCircle2 = make(CheckmarkCircle02Icon, "CheckCircle2");
export const ChevronDown = make(ArrowDown01Icon, "ChevronDown");
export const ChevronLeft = make(ArrowLeft01Icon, "ChevronLeft");
export const ChevronRight = make(ArrowRight01Icon, "ChevronRight");
export const ChevronsRight = make(ArrowRightDoubleIcon, "ChevronsRight");
export const Clock = make(Clock01Icon, "Clock");
export const Clock3 = make(Clock03Icon, "Clock3");
export const Coins = make(Coins01Icon, "Coins");
export const Copy = make(Copy01Icon, "Copy");
export const CornerDownLeft = make(ArrowTurnBackwardIcon, "CornerDownLeft");
export const CreditCard = make(CreditCardIcon, "CreditCard");
export const Crown = make(CrownIcon, "Crown");
export const Dog = make(PawPrintIcon, "Dog");
export const Download = make(Download04Icon, "Download");
export const Dumbbell = make(Dumbbell01Icon, "Dumbbell");
export const Edit3 = make(PencilEdit02Icon, "Edit3");
export const Eye = make(ViewIcon, "Eye");
export const EyeOff = make(ViewOffSlashIcon, "EyeOff");
export const FileCheck2 = make(FileVerifiedIcon, "FileCheck2");
export const FileText = make(File02Icon, "FileText");
export const Flag = make(Flag02Icon, "Flag");
export const Flower2 = make(Flower01Icon, "Flower2");
export const Globe = make(Globe02Icon, "Globe");
export const Hand = make(Touch01Icon, "Hand");
export const Headset = make(CustomerSupportIcon, "Headset");
export const HeartPulse = make(HealtcareIcon, "HeartPulse");
export const Info = make(InformationCircleIcon, "Info");
export const KeyRound = make(Key01Icon, "KeyRound");
export const Landmark = make(BankIcon, "Landmark");
export const LayoutDashboard = make(DashboardSquare02Icon, "LayoutDashboard");
export const LayoutGrid = make(GridViewIcon, "LayoutGrid");
export const Loader2 = make(Loading03Icon, "Loader2");
export const Lock = make(SquareLock02Icon, "Lock");
export const LogOut = make(Logout03Icon, "LogOut");
export const MapPin = make(Location01Icon, "MapPin");
export const Menu = make(Menu02Icon, "Menu");
export const MessageSquare = make(Message01Icon, "MessageSquare");
export const MessageSquareText = make(Comment01Icon, "MessageSquareText");
export const MessageSquareWarning = make(MessageNotification01Icon, "MessageSquareWarning");
export const Monitor = make(ComputerIcon, "Monitor");
export const Moon = make(Moon02Icon, "Moon");
export const MoreHorizontal = make(MoreHorizontalIcon, "MoreHorizontal");
export const Paperclip = make(Attachment01Icon, "Paperclip");
export const Pause = make(PauseIcon, "Pause");
export const Pencil = make(PencilEdit01Icon, "Pencil");
export const Percent = make(PercentCircleIcon, "Percent");
export const Phone = make(Call02Icon, "Phone");
export const PiggyBank = make(PiggyBankIcon, "PiggyBank");
export const Play = make(PlayIcon, "Play");
export const Plus = make(Add01Icon, "Plus");
export const Receipt = make(Invoice03Icon, "Receipt");
export const RotateCcw = make(ArrowTurnBackwardIcon, "RotateCcw");
export const Save = make(FloppyDiskIcon, "Save");
export const Scissors = make(Scissor01Icon, "Scissors");
export const ScrollText = make(Note01Icon, "ScrollText");
export const Search = make(Search01Icon, "Search");
export const Send = make(SentIcon, "Send");
export const SendHorizontal = make(Sent02Icon, "SendHorizontal");
export const Settings = make(Settings02Icon, "Settings");
export const Settings2 = make(Settings01Icon, "Settings2");
export const Shield = make(Shield01Icon, "Shield");
export const ShieldCheck = make(SecurityCheckIcon, "ShieldCheck");
export const Smartphone = make(SmartPhone01Icon, "Smartphone");
export const Smile = make(SmileIcon, "Smile");
export const Sparkles = make(SparklesIcon, "Sparkles");
export const Star = make(StarIcon, "Star");
export const Store = make(Store01Icon, "Store");
export const Sun = make(Sun03Icon, "Sun");
export const Tag = make(Tag01Icon, "Tag");
export const Ticket = make(Ticket01Icon, "Ticket");
export const Trash2 = make(Delete02Icon, "Trash2");
export const TrendingDown = make(ChartDecreaseIcon, "TrendingDown");
export const TrendingUp = make(ChartIncreaseIcon, "TrendingUp");
export const TriangleAlert = make(Alert02Icon, "TriangleAlert");
export const Unlock = make(SquareUnlock02Icon, "Unlock");
export const UserPlus = make(UserAdd01Icon, "UserPlus");
export const UserRound = make(UserIcon, "UserRound");
export const UserX = make(UserRemove01Icon, "UserX");
export const Users = make(UserGroupIcon, "Users");
export const Wallet = make(Wallet01Icon, "Wallet");
export const X = make(Cancel01Icon, "X");
export const XCircle = make(CancelCircleIcon, "XCircle");
export const Zap = make(FlashIcon, "Zap");
export const Instagram = make(InstagramIcon, "Instagram");
export const Telegram = make(TelegramIcon, "Telegram");
export const Linkedin = make(Linkedin01Icon, "Linkedin");
export const ImageIcon = make(Image01Icon, "ImageIcon");
export const Quote = make(QuoteDownIcon, "Quote");
export const Navigation = make(Navigation03Icon, "Navigation");
export const Repeat = make(RepeatIcon, "Repeat");
export const Rocket = make(Rocket01Icon, "Rocket");
export const HairDryer = make(HairDryerIcon, "HairDryer");
export const Mail = make(Mail01Icon, "Mail");
export const Building = make(Building03Icon, "Building");
export const UserLove = make(UserLove01Icon, "UserLove");
