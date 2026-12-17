// Point d'entrée public de @etic-insa/ui : tout ce qu'une application peut importer.
export { cn } from "./lib/utils"
export { MOBILE_MEDIA_QUERY, useIsMobile } from "./hooks/use-mobile"

// Utilitaires et hooks : textes chiffrés en français, dates ISO du
// DatePicker, recherche locale, champs sans remplissage automatique.
export {
  accorde,
  type AncienneteOptions,
  capitaliser,
  compte,
  formaterAnciennete,
  formaterDate,
  formaterDateHeure,
  formaterDateHeureLongue,
  formaterDuree,
  formaterDureeArrondie,
  formaterDureePrecise,
  formaterHeure,
  formaterHorodatage,
  formaterMontant,
  formaterNombre,
  formaterOctets,
  formaterPourcentage,
  initiales,
  lireNombre,
  nombreFr,
  participe,
  type Unite,
  uniteAccordee,
} from "./lib/format"
export { ecrireDateIso, lireDateIso } from "./lib/dates"
export { getEmptyValue, setEmptyValue } from "./lib/valeur-absente"
export {
  comparerFr,
  correspondance,
  normaliser,
  normaliserRecherche,
} from "./lib/normalize"
export { NO_AUTOFILL } from "./lib/autofill"
export { type Groupe, grouperPar } from "./lib/grouper"
export { useDebouncedValue } from "./hooks/use-debounced-value"
export {
  useDebouncedSearch,
  type UseDebouncedSearchOptions,
} from "./hooks/use-debounced-search"
export { type FreshDialogEtat, useFreshDialog } from "./hooks/use-fresh-dialog"
export { type LectureAOuverture, useLoadOnOpen } from "./hooks/use-load-on-open"
export { type SaveByKeyEtat, useSaveByKey } from "./hooks/use-save-by-key"
export { useDocumentTitle } from "./hooks/use-document-title"

// Composants shadcn (components/ui), tels quels ou presque.
export {
  Alert,
  AlertAction,
  AlertDescription,
  AlertTitle,
} from "./components/ui/alert"
export {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogMedia,
  AlertDialogOverlay,
  AlertDialogPortal,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "./components/ui/alert-dialog"
export {
  Avatar,
  AvatarBadge,
  AvatarFallback,
  AvatarGroup,
  AvatarGroupCount,
  AvatarImage,
} from "./components/ui/avatar"
export { Badge, badgeVariants } from "./components/ui/badge"
export {
  Breadcrumb,
  BreadcrumbEllipsis,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "./components/ui/breadcrumb"
export { Button, buttonVariants } from "./components/ui/button"
export {
  ButtonGroup,
  ButtonGroupSeparator,
  ButtonGroupText,
  buttonGroupVariants,
} from "./components/ui/button-group"
export { Calendar, CalendarDayButton } from "./components/ui/calendar"
export {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "./components/ui/card"
export { Checkbox } from "./components/ui/checkbox"
export {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "./components/ui/collapsible"
export {
  Combobox,
  ComboboxChip,
  ComboboxChips,
  ComboboxChipsInput,
  ComboboxCollection,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxGroup,
  ComboboxInput,
  ComboboxItem,
  ComboboxLabel,
  ComboboxList,
  ComboboxSeparator,
  ComboboxTrigger,
  ComboboxValue,
  useComboboxAnchor,
} from "./components/ui/combobox"
export {
  Dialog,
  DialogBody,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogOverlay,
  DialogPortal,
  DialogTitle,
  DialogTrigger,
} from "./components/ui/dialog"
export {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuPortal,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from "./components/ui/dropdown-menu"
export {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "./components/ui/empty"
export {
  Field,
  FieldContent,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSeparator,
  FieldSet,
  FieldTitle,
} from "./components/ui/field"
export { Input } from "./components/ui/input"
export {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
  InputGroupText,
  InputGroupTextarea,
} from "./components/ui/input-group"
export {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemFooter,
  ItemGroup,
  ItemHeader,
  ItemMedia,
  ItemSeparator,
  ItemTitle,
} from "./components/ui/item"
export { Kbd, KbdGroup } from "./components/ui/kbd"
export { Label } from "./components/ui/label"
export {
  NativeSelect,
  NativeSelectOptGroup,
  NativeSelectOption,
} from "./components/ui/native-select"
export {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "./components/ui/pagination"
export {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from "./components/ui/popover"
export {
  Progress,
  type ProgressProps,
  ProgressIndicator,
  ProgressLabel,
  ProgressTrack,
  ProgressValue,
} from "./components/ui/progress"
export { RadioGroup, RadioGroupItem } from "./components/ui/radio-group"
export { ScrollArea, ScrollBar } from "./components/ui/scroll-area"
export {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectScrollDownButton,
  SelectScrollUpButton,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
} from "./components/ui/select"
export { Separator } from "./components/ui/separator"
export {
  Sheet,
  SheetBody,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  type SheetTaille,
  SheetTitle,
  SheetTrigger,
} from "./components/ui/sheet"
export {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupAction,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInput,
  SidebarInset,
  SidebarMenu,
  SidebarMenuAction,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSkeleton,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  SidebarProvider,
  SidebarRail,
  SidebarSeparator,
  SidebarTrigger,
  useSidebar,
} from "./components/ui/sidebar"
export { Skeleton } from "./components/ui/skeleton"
export { Slider } from "./components/ui/slider"
export { Spinner, SpinnerDecoratif } from "./components/ui/spinner"
export { Switch } from "./components/ui/switch"
export {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "./components/ui/table"
export {
  Tabs,
  TabsContent,
  TabsList,
  tabsListVariants,
  TabsTrigger,
} from "./components/ui/tabs"
export { Textarea } from "./components/ui/textarea"
export { Toggle, toggleVariants } from "./components/ui/toggle"
export { ToggleGroup, ToggleGroupItem } from "./components/ui/toggle-group"
export {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "./components/ui/tooltip"

// Enveloppes ETIC (components/etic) : composants shadcn assemblés.
export {
  AppShell,
  type AppShellCompte,
  type AppShellAutreCompte,
  type AppShellEntreeCompte,
  type AppShellLien,
  type AppShellLienComposant,
  type AppShellProps,
  type AppShellSection,
} from "./components/etic/app-shell"
export {
  NavTabs,
  type NavTabsLien,
  type NavTabsProps,
} from "./components/etic/nav-tabs"
export {
  creerLienRouteur,
  type LienComposant,
  LienProvider,
  type LienProviderProps,
  type LienRouteurSource,
  useLien,
} from "./components/etic/lien"
export { ThemeMenu, type ThemeMenuProps } from "./components/etic/theme-menu"
// Application du thème : classe `dark` sur <html>, préférence système suivie
// (le script de démarrage est @etic-insa/ui/theme-boot.js).
export { appliquerTheme, useThemeApplique } from "./theme"
export type { ThemePreference } from "./theme"

// Retours et mise en page : dialogues, en-têtes, états d'une page (erreur,
// vide, chargement), statistiques, boutons d'action.
export type { ActionDialogue } from "./components/etic/action"
export { fermerSaufEnCours } from "./components/etic/action"
export {
  AuthAvatar,
  type AuthAvatarProps,
  AuthImage,
  type AuthImageCharger,
  type AuthImageProps,
  type AuthObjectUrlEtat,
  useAuthObjectUrl,
  useAuthObjectUrlEtat,
} from "./components/etic/auth-image"
export { ButtonLink, type ButtonLinkProps } from "./components/etic/button-link"
export {
  DropdownMenuExternalLink,
  type DropdownMenuExternalLinkProps,
  ExternalLink,
  type ExternalLinkProps,
  MarqueExterne,
  NOUVEL_ONGLET,
} from "./components/etic/external-link"
export {
  CenteredScreen,
  type CenteredScreenProps,
  MessageScreen,
  type MessageScreenProps,
} from "./components/etic/centered-screen"
export {
  ConfirmDialog,
  type ConfirmDialogProps,
  type ConfirmDialogSaisie,
  type ConfirmDialogTaille,
  type DialogFinalFocus,
} from "./components/etic/confirm-dialog"
export { CopyButton, type CopyButtonProps } from "./components/etic/copy-button"
export {
  DeleteButton,
  type DeleteButtonProps,
} from "./components/etic/delete-button"
export {
  DetailItem,
  type DetailItemProps,
  DetailList,
  type DetailListProps,
  type DetailListDisposition,
} from "./components/etic/detail-list"
export {
  DetailSheet,
  type DetailSheetIntrouvable,
  type DetailSheetProps,
} from "./components/etic/detail-sheet"
export {
  useDetailSheet,
  type UseDetailSheetOptions,
  type UseDetailSheetResultat,
} from "./components/etic/use-detail-sheet"
export {
  Disclosure,
  type DisclosureProps,
  type DisclosureTaille,
  DisclosureTrigger,
  type DisclosureTriggerProps,
  type DisclosureVariante,
} from "./components/etic/disclosure"
export {
  DropdownMenuAction,
  type DropdownMenuActionProps,
} from "./components/etic/dropdown-menu-action"
export {
  DraftResumeDialog,
  type DraftResumeDialogProps,
} from "./components/etic/draft-resume-dialog"
export { EmptyValue, type EmptyValueProps } from "./components/etic/empty-value"
export {
  EmptyState,
  type EmptyStateProps,
  FilteredEmptyState,
  type FilteredEmptyStateProps,
} from "./components/etic/empty-state"
export {
  BoutonReessayer,
  type BoutonReessayerProps,
  decrireErreur,
  DetailTechnique,
  type ErreurDecrite,
  ErrorBanner,
  type ErrorBannerProps,
  ErrorBannerProvider,
  type ErrorBannerProviderProps,
} from "./components/etic/error-banner"
export {
  ErrorBoundary,
  type ErrorBoundaryProps,
} from "./components/etic/error-boundary"
export {
  FormDialog,
  type FormDialogActionSecondaire,
  type FormDialogProps,
  type FormDialogTaille,
} from "./components/etic/form-dialog"
export { IconToggle, type IconToggleProps } from "./components/etic/icon-toggle"
export {
  Loading,
  type LoadingProps,
  SkeletonCard,
  type SkeletonCardProps,
  SkeletonPage,
  type SkeletonPageProps,
  SkeletonTable,
  type SkeletonTableProps,
} from "./components/etic/loading"
export {
  DetailHeader,
  type DetailHeaderActionSecondaire,
  type DetailHeaderEtape,
  type DetailHeaderProps,
  PageHeader,
  type PageHeaderProps,
} from "./components/etic/page-header"
export {
  DetailMeta,
  DetailMetaLink,
  type DetailMetaLinkProps,
  type DetailMetaProps,
} from "./components/etic/detail-meta"
export {
  PageContainer,
  type PageContainerLargeur,
  type PageContainerProps,
} from "./components/etic/page-container"
export {
  QueryBoundary,
  type QueryBoundaryProps,
  type QueryBoundaryRequete,
  QueryErrorBanner,
  type QueryErrorBannerProps,
} from "./components/etic/query-boundary"
export {
  SectionCard,
  type SectionCardProps,
} from "./components/etic/section-card"
export { SubSection, type SubSectionProps } from "./components/etic/sub-section"
export { CodeBlock, type CodeBlockProps } from "./components/etic/code-block"
export { StatTile, type StatTileProps } from "./components/etic/stat-tile"
export {
  ProgressRing,
  type ProgressRingProps,
} from "./components/etic/progress-ring"
export {
  VerdictPanel,
  type VerdictPanelProps,
} from "./components/etic/verdict-panel"
export {
  type LongueurCss,
  StatGrid,
  type StatGridProps,
} from "./components/etic/stat-grid"
export {
  StatusBadge,
  type StatusBadgeProps,
  type StatusTon,
} from "./components/etic/status-badge"
export {
  RemovableBadge,
  type RemovableBadgeProps,
} from "./components/etic/removable-badge"
export {
  ExplainedBadge,
  type ExplainedBadgeProps,
} from "./components/etic/explained-badge"
export { Toggletip, type ToggletipProps } from "./components/etic/toggletip"
export {
  retablirDefautsMasque,
  SaveBar,
  type SaveBarProps,
} from "./components/etic/save-bar"
export {
  ResetButton,
  type ResetButtonProps,
} from "./components/etic/reset-button"
export {
  TooltipButton,
  type TooltipButtonProps,
} from "./components/etic/tooltip-button"
export {
  type UnsavedChangesBlocage,
  UnsavedChangesDialog,
  type UnsavedChangesDialogProps,
} from "./components/etic/unsaved-changes"
export { useUnsavedChangesWarning } from "./components/etic/use-unsaved-changes-warning"
export {
  type EmplacementRouteur,
  type NavigationDemandee,
  useUnsavedChangesGuard,
} from "./components/etic/use-unsaved-changes-guard"

// Formulaires (components/etic) : champs, sélecteurs, fichiers, brouillon.
export {
  FormField,
  type FormFieldControleProps,
  type FormFieldProps,
  FormSection,
  type FormSectionProps,
  RequiredMark,
} from "./components/etic/form-field"
export {
  type FormFieldContexte,
  useFormField,
} from "./components/etic/form-field-context"
export {
  DatePicker,
  type DatePickerDetails,
  type DatePickerProps,
} from "./components/etic/date-picker"
export {
  type CountryCode,
  formaterTelephone,
  PhoneInput,
  type PhoneInputDetails,
  type PhoneInputProps,
} from "./components/etic/phone-input"
export {
  FileDropZone,
  type FileDropZoneProps,
  type FileUploadAccept,
  FileUploadButton,
  type FileUploadButtonProps,
  type FileUploadOptions,
  SelectedFile,
  type SelectedFileProps,
} from "./components/etic/file-upload"
export {
  SelectField,
  type SelectFieldOption,
  type SelectFieldProps,
} from "./components/etic/select-field"
export {
  SegmentedControl,
  type SegmentedControlOption,
  type SegmentedControlProps,
} from "./components/etic/segmented-control"
export {
  CheckboxList,
  type CheckboxListOption,
  type CheckboxListProps,
} from "./components/etic/checkbox-list"
export {
  type DraftAutosave,
  type DraftAutosaveOptions,
  useDraftAutosave,
} from "./components/etic/use-draft-autosave"
export {
  SearchSelect,
  type SearchSelectProps,
} from "./components/etic/search-select"
export { UnitInput, type UnitInputProps } from "./components/etic/unit-input"

// Tableau de données (components/etic/data-table*) : TanStack Table v9 et la
// Table de shadcn, sur le modèle du guide Data Table de shadcn.
export {
  createDataTableColumnHelper,
  DataTable,
  DataTableColumnHeader,
  dataTableExpandColumn,
  dataTableFeatures,
  DataTableRowActions,
  dataTableSelectionColumn,
  useDataTable,
  type DataTableColumnDef,
  type DataTableColumnHeaderProps,
  type DataTableColumnMeta,
  type DataTableExpandColumnOptions,
  type DataTableFeatures,
  type DataTableInstance,
  type DataTableMeta,
  type DataTableProps,
  type DataTableRowActionsProps,
  type DataTableSelectionColumnOptions,
  type UseDataTableOptions,
  dataTableActionsColumn,
  DataTableCellLink,
  type DataTableActionsColumnOptions,
  type DataTableCellButtonProps,
  type DataTableCellLinkProps,
  type DataTableRequete,
} from "./components/etic/data-table"
export { focaliserTableau } from "./components/etic/data-table-focus"
export type { DataTableUnite } from "./components/etic/data-table-format"
export {
  DataTableBulkActions,
  type DataTableBulkActionsProps,
  type DataTableBulkActionsSelectionProps,
  type DataTableBulkActionsTableProps,
} from "./components/etic/data-table-bulk-actions"
export {
  DataTablePagination,
  LIMITES_PAGINATION,
  type DataTablePaginationProps,
  type DataTablePaginationDecalageProps,
  type DataTablePaginationTableProps,
} from "./components/etic/data-table-pagination"
export {
  DataTableCount,
  DataTableSelectFilter,
  DataTableToolbar,
  type DataTableCountProps,
  type DataTableSelectFilterOption,
  type DataTableSelectFilterProps,
  type DataTableToolbarProps,
  type DataTableCountNombresProps,
  type DataTableCountTableProps,
  type DataTableRechercheAttributs,
} from "./components/etic/data-table-toolbar"
export {
  DataTableViewOptions,
  type DataTableViewOptionsProps,
  type DataTableViewOptionsColonne,
  type DataTableViewOptionsColonnesProps,
  type DataTableViewOptionsTableProps,
} from "./components/etic/data-table-view-options"
export {
  PorteeStockageLocal,
  usePersistedState,
  type PorteeStockageLocalProps,
  type UsePersistedStateOptions,
} from "./hooks/use-persisted-state"
export {
  useColumnPrefs,
  type ColumnPrefs,
  type ColumnPrefsOptionsTableau,
  type ColumnPrefsResultat,
  type UseColumnPrefsOptions,
} from "./hooks/use-column-prefs"
export {
  type ServerPageRequete,
  useServerPagination,
  type UseServerPaginationOptions,
  type UseServerPaginationResultat,
} from "./components/etic/use-server-pagination"
export {
  type SensTri,
  useServerSorting,
  type UseServerSortingOptions,
  type UseServerSortingResultat,
} from "./components/etic/use-server-sorting"
export {
  creerEtatListeRouteur,
  type ListUrlPagination,
  type ListUrlTiroir,
  useListUrlState,
  type UseListUrlStateOptions,
  type UseListUrlStateResultat,
  type UseListUrlStateRouteurOptions,
  type UseListUrlStateRouteurResultat,
  type UseSearchParamsRouteur,
} from "./hooks/use-list-url-state"
export type {
  ColumnOrderState,
  ColumnVisibilityState,
  ExpandedStateList,
  OnChangeFn,
  RowSelectionState,
  SortingState,
  ColumnFiltersState,
  PaginationState,
} from "@tanstack/react-table"
