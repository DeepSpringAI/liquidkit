import { useState } from 'react'
import {
  Badge,
  Avatar,
  AvatarGroup,
  Progress,
  Tooltip,
  ChartCard,
  StatTile,
  PricingCard,
  Button,
  IconButton,
  List,
  ListRow,
  Switch,
  CodeBlock,
  Table,
  Tile,
  HeartIcon,
  GlobeIcon,
  BellIcon,
  MoonIcon,
  SparkleIcon,
  SendIcon,
  EmptyState,
  Journey,
  Timeline,
  ChoiceTiles,
  StackedBar,
  SuccessMark,
} from '@hamidrezazargham/liquidkit'
import type { TableSort } from '@hamidrezazargham/liquidkit'
import type { ComponentDoc } from '../types'

/* ----------------------------------------------------------------- Badge */

export const badgeDoc: ComponentDoc = {
  slug: 'badge',
  name: 'Badge',
  category: 'Data Display',
  summary: 'Small status pills in glass and semantic colors, with an optional leading dot.',
  importLine: "import { Badge } from '@hamidrezazargham/liquidkit'",
  examples: [
    {
      title: 'Variants',
      demo: (
        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', alignItems: 'center' }}>
          <Badge dot variant="accent">
            Live
          </Badge>
          <Badge dot variant="success">
            Active
          </Badge>
          <Badge variant="warning">Beta</Badge>
          <Badge dot variant="danger">
            Down
          </Badge>
          <Badge variant="neutral">v0.2</Badge>
          <Badge variant="glass">Glass</Badge>
        </div>
      ),
      code: `<Badge dot variant="accent">Live</Badge>
<Badge dot variant="success">Active</Badge>
<Badge variant="warning">Beta</Badge>
<Badge dot variant="danger">Down</Badge>
<Badge variant="neutral">v0.2</Badge>`,
    },
  ],
  props: [
    {
      name: 'variant',
      type: "'glass' | 'neutral' | 'accent' | 'success' | 'warning' | 'danger'",
      default: "'glass'",
      description: 'Color.',
    },
    { name: 'size', type: "'sm' | 'md'", default: "'md'", description: 'Pill size.' },
    { name: 'dot', type: 'boolean', default: 'false', description: 'Leading status dot.' },
  ],
}

/* ---------------------------------------------------------------- Avatar */

export const avatarDoc: ComponentDoc = {
  slug: 'avatar',
  name: 'Avatar',
  category: 'Data Display',
  summary:
    'A user image with initials fallback, status dot, glass ring — and an AvatarGroup for stacks.',
  importLine: "import { Avatar, AvatarGroup } from '@hamidrezazargham/liquidkit'",
  examples: [
    {
      title: 'Single avatars',
      demo: (
        <div style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
          <Avatar name="Hamidreza Zargham" status="online" />
          <Avatar name="Ada Lovelace" status="busy" ring />
          <Avatar name="Grace Hopper" size={56} status="away" />
        </div>
      ),
      code: `<Avatar name="Hamidreza Zargham" status="online" />
<Avatar name="Ada Lovelace" status="busy" ring />
<Avatar name="Grace Hopper" size={56} status="away" />`,
    },
    {
      title: 'Avatar group',
      description: 'Stacks avatars and collapses the overflow into a +N chip.',
      demo: (
        <AvatarGroup max={3}>
          <Avatar name="Ada Byron" />
          <Avatar name="Carl Sagan" />
          <Avatar name="Edsger Dijkstra" />
          <Avatar name="Grace Hopper" />
          <Avatar name="Alan Turing" />
        </AvatarGroup>
      ),
      code: `<AvatarGroup max={3}>
  <Avatar name="Ada Byron" />
  <Avatar name="Carl Sagan" />
  <Avatar name="Edsger Dijkstra" />
  <Avatar name="Grace Hopper" />
  <Avatar name="Alan Turing" />
</AvatarGroup>`,
    },
  ],
  props: [
    { name: 'src', type: 'string', description: 'Image URL.' },
    {
      name: 'name',
      type: 'string',
      description: 'Used for initials fallback when there is no image.',
    },
    { name: 'alt', type: 'string', description: 'Image alt text.' },
    { name: 'size', type: 'number', default: '44', description: 'Diameter in px.' },
    { name: 'status', type: "'online' | 'offline' | 'busy' | 'away'", description: 'Status dot.' },
    {
      name: 'ring',
      type: 'boolean',
      default: 'false',
      description: 'Glass ring around the avatar.',
    },
  ],
  extraProps: [
    {
      title: 'AvatarGroup',
      props: [
        { name: 'max', type: 'number', description: 'Max avatars to show before a +N chip.' },
        {
          name: 'size',
          type: 'number',
          default: '44',
          description: 'Diameter applied to the overflow chip.',
        },
        { name: 'children', type: 'ReactNode', required: true, description: 'Avatar elements.' },
      ],
    },
  ],
}

/* -------------------------------------------------------------- Progress */

export const progressDoc: ComponentDoc = {
  slug: 'progress',
  name: 'Progress',
  category: 'Data Display',
  summary: 'A bar or ring progress indicator with an optional chromatic glow.',
  importLine: "import { Progress } from '@hamidrezazargham/liquidkit'",
  examples: [
    {
      title: 'Bar & ring',
      demo: (
        <div style={{ display: 'flex', gap: 40, alignItems: 'center', flexWrap: 'wrap' }}>
          <div style={{ width: 240, display: 'flex', flexDirection: 'column', gap: 14 }}>
            <Progress value={72} aria-label="Loading" />
            <Progress value={40} glow aria-label="Loading with glow" />
          </div>
          <Progress variant="ring" value={60} showValue glow aria-label="Complete" />
        </div>
      ),
      code: `<Progress value={72} />
<Progress value={40} glow />
<Progress variant="ring" value={60} showValue glow />`,
    },
    {
      title: 'Indeterminate',
      description:
        'Work whose end is not known: the bar sweeps a segment across the track and the ring spins an arc. Neither reports a percentage — `aria-valuenow` is left off entirely, which is what tells a screen reader there is none. Under reduced motion they slow to a pulse rather than stopping, because a frozen progress indicator is a lie about whether anything is still happening.',
      demo: (
        <div style={{ display: 'flex', gap: 40, alignItems: 'center', flexWrap: 'wrap' }}>
          <div style={{ width: 240 }}>
            <Progress indeterminate aria-label="Working" />
          </div>
          <Progress variant="ring" indeterminate size={28} thickness={3} aria-label="Working" />
        </div>
      ),
      code: `<Progress indeterminate aria-label="Working" />
<Progress variant="ring" indeterminate size={28} thickness={3} aria-label="Working" />`,
    },
  ],
  props: [
    { name: 'value', type: 'number', default: '0', description: 'Current value.' },
    { name: 'max', type: 'number', default: '100', description: 'Maximum value.' },
    {
      name: 'indeterminate',
      type: 'boolean',
      default: 'false',
      description:
        'Work whose end is not known. The bar sweeps and the ring spins instead of filling, and no percentage is reported.',
    },
    { name: 'variant', type: "'bar' | 'ring'", default: "'bar'", description: 'Shape.' },
    { name: 'size', type: 'number', description: 'Bar height or ring diameter in px.' },
    {
      name: 'thickness',
      type: 'number',
      default: '8',
      description: 'Ring stroke thickness in px.',
    },
    {
      name: 'showValue',
      type: 'boolean',
      default: 'false',
      description: 'Render the percentage (ring).',
    },
    { name: 'accent', type: 'string', description: 'Override the fill color.' },
    { name: 'glow', type: 'boolean', default: 'false', description: 'Chromatic glow.' },
  ],
}

/* --------------------------------------------------------------- Tooltip */

export const tooltipDoc: ComponentDoc = {
  slug: 'tooltip',
  name: 'Tooltip',
  category: 'Data Display',
  summary: 'A frosted-glass tooltip shown on hover or focus. Wraps any single element.',
  importLine: "import { Tooltip } from '@hamidrezazargham/liquidkit'",
  examples: [
    {
      title: 'Sides',
      description: 'Hover or focus the buttons.',
      demo: (
        <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
          <Tooltip content="Tooltip on top" side="top">
            <Button>Top</Button>
          </Tooltip>
          <Tooltip content="Tooltip on bottom" side="bottom">
            <Button>Bottom</Button>
          </Tooltip>
          <Tooltip content="Tooltip on the left" side="left">
            <Button>Left</Button>
          </Tooltip>
          <Tooltip content="Tooltip on the right" side="right">
            <Button>Right</Button>
          </Tooltip>
        </div>
      ),
      code: `<Tooltip content="Tooltip on top" side="top">
  <Button>Top</Button>
</Tooltip>`,
    },
  ],
  props: [
    { name: 'content', type: 'ReactNode', required: true, description: 'Tooltip body.' },
    { name: 'children', type: 'ReactElement', required: true, description: 'The trigger element.' },
    {
      name: 'side',
      type: "'top' | 'bottom' | 'left' | 'right'",
      default: "'top'",
      description: 'Placement.',
    },
  ],
}

/* ------------------------------------------------------------- ChartCard */

export const chartCardDoc: ComponentDoc = {
  slug: 'chart-card',
  name: 'ChartCard',
  category: 'Data Display',
  summary: 'A glass card with a smooth, glowing area line chart drawn from a number array.',
  importLine: "import { ChartCard } from '@hamidrezazargham/liquidkit'",
  examples: [
    {
      title: 'Trend chart',
      demo: (
        <ChartCard
          title="Post views"
          value="2,670 views"
          data={[12, 18, 9, 22, 16, 28, 21, 34, 30, 42]}
          labels={['8am', '10am', '12pm', '2pm', '4pm', '6pm']}
          action={
            <IconButton aria-label="Like">
              <HeartIcon size={18} />
            </IconButton>
          }
          style={{ maxWidth: 420 }}
        />
      ),
      code: `<ChartCard
  title="Post views"
  value="2,670 views"
  data={[12, 18, 9, 22, 16, 28, 21, 34, 30, 42]}
  labels={['8am', '10am', '12pm', '2pm', '4pm', '6pm']}
  action={<IconButton aria-label="Like"><HeartIcon /></IconButton>}
/>`,
    },
    {
      title: 'Many columns with long names',
      demo: (
        <ChartCard
          title="Monthly revenue"
          value="$1.2M"
          data={[12, 18, 9, 22, 16, 28, 21, 34, 30, 42, 38, 47]}
          labels={[
            'January',
            'February',
            'March',
            'April',
            'May',
            'June',
            'July',
            'August',
            'September',
            'October',
            'November',
            'December',
          ]}
          style={{ maxWidth: 420 }}
        />
      ),
      code: `<ChartCard
  title="Monthly revenue"
  value="$1.2M"
  data={[12, 18, 9, 22, 16, 28, 21, 34, 30, 42, 38, 47]}
  // 12 columns — each label truncates and shows its full name on hover.
  labels={['January', 'February', 'March', 'April', /* … */ 'December']}
/>`,
    },
  ],
  props: [
    { name: 'title', type: 'ReactNode', description: 'Small heading.' },
    { name: 'value', type: 'ReactNode', description: 'Large headline value.' },
    {
      name: 'data',
      type: 'number[]',
      required: true,
      description: 'Y values, drawn as a smooth glowing line.',
    },
    { name: 'labels', type: 'string[]', description: 'X-axis tick labels.' },
    {
      name: 'colors',
      type: '[string, string]',
      default: "['#ff9d4d', '#ff4d6d']",
      description: 'Line gradient [from, to].',
    },
    { name: 'action', type: 'ReactNode', description: 'Top-right slot.' },
    {
      name: 'area',
      type: 'boolean',
      default: 'true',
      description: 'Fill the area under the line.',
    },
    { name: 'height', type: 'number', default: '180', description: 'Chart height in px.' },
  ],
}

/* -------------------------------------------------------------- StatTile */

export const statTileDoc: ComponentDoc = {
  slug: 'stat-tile',
  name: 'StatTile',
  category: 'Data Display',
  summary: 'A square metric tile with a strong colored glow and a delta indicator.',
  importLine: "import { StatTile } from '@hamidrezazargham/liquidkit'",
  examples: [
    {
      title: 'Metric tiles',
      demo: (
        <div style={{ display: 'flex', gap: 18, flexWrap: 'wrap' }}>
          <StatTile
            label="AMZN"
            value="$1.8B vol"
            delta="2.4%"
            direction="up"
            glow
            accent="var(--lk-accent)"
            size={170}
          />
          <StatTile
            label="GOOG"
            value="$2.9B vol"
            delta="1.1%"
            direction="down"
            glow
            accent="color-mix(in srgb, var(--lk-accent) 60%, var(--lk-fg))"
            size={170}
          />
        </div>
      ),
      code: `<StatTile label="AMZN" value="$1.8B vol" delta="2.4%" direction="up" glow accent="#3b82f6" />
<StatTile label="GOOG" value="$2.9B vol" delta="1.1%" direction="down" glow accent="#a855f7" />`,
    },
  ],
  props: [
    { name: 'value', type: 'ReactNode', required: true, description: 'Headline value.' },
    { name: 'label', type: 'ReactNode', description: 'Caption.' },
    { name: 'delta', type: 'ReactNode', description: 'Change indicator text.' },
    {
      name: 'direction',
      type: "'up' | 'down'",
      default: "'up'",
      description: 'Delta direction / color.',
    },
    { name: 'glow', type: 'boolean', default: 'false', description: 'Strong colored glow.' },
    { name: 'accent', type: 'string', default: "'#3b82f6'", description: 'Glow / accent color.' },
    { name: 'size', type: 'number', default: '180', description: 'Square tile size in px.' },
  ],
}

/* ------------------------------------------------------------ PricingCard */

export const pricingCardDoc: ComponentDoc = {
  slug: 'pricing-card',
  name: 'PricingCard',
  category: 'Data Display',
  summary: 'A glass pricing tier with a feature list, optional “popular” highlight and a CTA.',
  importLine: "import { PricingCard } from '@hamidrezazargham/liquidkit'",
  examples: [
    {
      title: 'Pricing tiers',
      demo: (
        <div style={{ display: 'flex', gap: 18, flexWrap: 'wrap' }}>
          <PricingCard
            name="Starter"
            price="$0"
            period="/mo"
            features={['Up to 3 projects', 'Community support', '1 GB storage']}
            ctaLabel="Get started"
          />
          <PricingCard
            name="Pro"
            price="$19"
            period="/mo"
            popular
            badgeLabel="Popular"
            features={['Unlimited projects', 'Priority support', '100 GB storage', 'Custom themes']}
            ctaLabel="Upgrade"
          />
        </div>
      ),
      code: `<PricingCard
  name="Pro"
  price="$19"
  period="/mo"
  popular
  badgeLabel="Popular"
  features={['Unlimited projects', 'Priority support', '100 GB storage']}
  ctaLabel="Upgrade"
/>`,
    },
  ],
  props: [
    { name: 'name', type: 'ReactNode', required: true, description: 'Tier name.' },
    { name: 'price', type: 'ReactNode', required: true, description: 'Price.' },
    { name: 'period', type: 'ReactNode', description: 'e.g. "/mo".' },
    { name: 'description', type: 'ReactNode', description: 'Sub-line under the price.' },
    {
      name: 'features',
      type: 'Array<string | PricingFeature>',
      required: true,
      description: 'Feature list; { text, included? } to strike items.',
    },
    { name: 'ctaLabel', type: 'ReactNode', description: 'CTA button label.' },
    { name: 'onSelect', type: '() => void', description: 'CTA click handler.' },
    {
      name: 'popular',
      type: 'boolean',
      default: 'false',
      description: 'Highlight as the featured tier.',
    },
    { name: 'badgeLabel', type: 'ReactNode', description: 'Badge shown when popular.' },
  ],
}

/* ------------------------------------------------------------------ List */

function SettingsListDemo() {
  const [airplane, setAirplane] = useState(false)
  return (
    <div style={{ width: '100%', maxWidth: 440, margin: '0 auto' }}>
      <List header="Settings">
        <ListRow
          leading={<SparkleIcon />}
          leadingFill="var(--lk-system-orange)"
          title="Airplane Mode"
          trailing={<Switch size="sm" checked={airplane} onChange={setAirplane} />}
        />
        <ListRow
          leading={<GlobeIcon />}
          leadingFill="var(--lk-system-blue)"
          title="Wi-Fi"
          detail="GlassNet"
          href="#/components/list"
        />
        <ListRow
          leading={<BellIcon />}
          leadingFill="var(--lk-system-red)"
          title="Notifications"
          subtitle="Banners, Sounds, Badges"
          href="#/components/list"
        />
        <ListRow
          leading={<MoonIcon />}
          leadingFill="var(--lk-system-indigo)"
          title="Focus"
          href="#/components/list"
        />
      </List>
    </div>
  )
}

export const listDoc: ComponentDoc = {
  slug: 'list',
  name: 'List',
  category: 'Data Display',
  summary:
    'The iOS grouped, inset list — the Settings surface. Rows carry a colored leading tile, title/subtitle, trailing detail or a control, and a disclosure chevron.',
  importLine: "import { List, ListRow } from '@hamidrezazargham/liquidkit'",
  examples: [
    {
      title: 'Settings group',
      wide: true,
      demo: <SettingsListDemo />,
      code: `<List header="Settings">
  <ListRow
    leading={<SparkleIcon />}
    leadingFill="var(--lk-system-orange)"
    title="Airplane Mode"
    trailing={<Switch size="sm" checked={on} onChange={setOn} />}
  />
  <ListRow
    leading={<GlobeIcon />}
    leadingFill="var(--lk-system-blue)"
    title="Wi-Fi"
    detail="GlassNet"
    href="/wifi"
  />
  <ListRow
    leading={<BellIcon />}
    leadingFill="var(--lk-system-red)"
    title="Notifications"
    subtitle="Banners, Sounds, Badges"
    href="/notifications"
  />
</List>`,
    },
    {
      title: 'Plain inset (no leading tiles)',
      wide: true,
      demo: (
        <div style={{ width: '100%', maxWidth: 440, margin: '0 auto' }}>
          <List header="Account" footer="Manage the devices signed in to your account.">
            <ListRow title="Apple Account" detail="Hamid" href="#/components/list" />
            <ListRow title="iCloud" detail="50 GB" href="#/components/list" />
            <ListRow title="Sign Out" href="#/components/list" chevron={false} />
          </List>
        </div>
      ),
      code: `<List header="Account" footer="Manage the devices signed in to your account.">
  <ListRow title="Apple Account" detail="Hamid" href="/account" />
  <ListRow title="iCloud" detail="50 GB" href="/icloud" />
  <ListRow title="Sign Out" href="/signout" chevron={false} />
</List>`,
    },
  ],
  props: [
    { name: 'header', type: 'ReactNode', description: 'Uppercase section header above the group.' },
    { name: 'footer', type: 'ReactNode', description: 'Caption below the group.' },
    {
      name: 'inset',
      type: 'boolean',
      default: 'true',
      description: 'Rounded inset card with side margins.',
    },
    { name: 'tint', type: 'GlassTint', default: "'auto'", description: 'Surface tint.' },
    { name: 'elevation', type: '0 | 1 | 2 | 3', default: '1', description: 'Drop-shadow depth.' },
    {
      name: 'glass',
      type: 'boolean',
      default: 'true',
      description: 'Glass surface; false for an opaque grouped background.',
    },
  ],
  extraProps: [
    {
      title: 'ListRow',
      props: [
        { name: 'title', type: 'ReactNode', description: 'Primary label.' },
        { name: 'subtitle', type: 'ReactNode', description: 'Secondary line under the title.' },
        { name: 'leading', type: 'ReactNode', description: 'Leading element, usually an icon.' },
        { name: 'leadingFill', type: 'string', description: 'Color of the rounded leading tile.' },
        { name: 'detail', type: 'ReactNode', description: 'Trailing value text.' },
        {
          name: 'trailing',
          type: 'ReactNode',
          description: 'Trailing element — a Switch, Badge, etc.',
        },
        {
          name: 'chevron',
          type: 'boolean',
          description: 'Disclosure chevron. Defaults on for interactive rows.',
        },
        {
          name: 'href / onClick',
          type: 'string / handler',
          description: 'Make the row a link or button.',
        },
        { name: 'as', type: 'ElementType', description: 'Override the rendered element.' },
      ],
    },
  ],
}

/* ----------------------------------------------------------------- Table */

interface Member {
  name: string
  role: string
  status: 'Active' | 'Away'
}
const TABLE_ROWS: Member[] = [
  { name: 'Aria Montgomery', role: 'Design', status: 'Active' },
  { name: 'Ben Carter', role: 'Engineering', status: 'Active' },
  { name: 'Chloe Diaz', role: 'Product', status: 'Away' },
]

interface Doc {
  id: string
  name: string
  kind: 'folder' | 'file'
  size: string
  modified: string
}
const GRID_ROWS: Doc[] = [
  { id: 'f-1', name: 'Contracts', kind: 'folder', size: '—', modified: '12 Aug 2026' },
  { id: 'f-2', name: 'Brand', kind: 'folder', size: '—', modified: '3 Aug 2026' },
  { id: 'd-1', name: 'Board pack.pdf', kind: 'file', size: '1.4 MB', modified: '21 Aug 2026' },
  { id: 'd-2', name: 'pricing.csv', kind: 'file', size: '2 KB', modified: '19 Aug 2026' },
  { id: 'd-3', name: 'Handbook.docx', kind: 'file', size: '318 KB', modified: '4 Aug 2026' },
]

function GridDemo() {
  const [sort, setSort] = useState<TableSort>({ key: 'name', direction: 'asc' })
  const [selected, setSelected] = useState<string | null>('d-1')

  // Folders first, then the column that was asked for — which is what keeps a
  // group to one run of rows.
  const rows = [...GRID_ROWS].sort((a, b) => {
    if (a.kind !== b.kind) return a.kind === 'folder' ? -1 : 1
    const way = sort.direction === 'asc' ? 1 : -1
    return (
      (sort.key === 'name' ? a.name.localeCompare(b.name) : a.modified.localeCompare(b.modified)) *
      way
    )
  })

  return (
    <div style={{ height: 264, width: '100%' }}>
      <Table
        columns={[
          { key: 'name', header: 'Name', sortKey: 'name', resizable: true, minWidth: 140 },
          {
            key: 'modified',
            header: 'Date Modified',
            sortKey: 'modified',
            resizable: true,
            width: 150,
          },
          { key: 'size', header: 'Size', align: 'right', width: 90 },
        ]}
        data={rows}
        rowKey={(row: Doc) => row.id}
        density="compact"
        glass={false}
        scroll
        stickyHeader
        striped
        sizedColumns
        radius={14}
        sort={sort}
        onSortChange={(key) =>
          setSort((current) => ({
            key,
            direction: current.key === key && current.direction === 'asc' ? 'desc' : 'asc',
          }))
        }
        groupOf={(row: Doc) => ({
          key: row.kind,
          label: row.kind === 'folder' ? 'Folders' : 'Documents',
        })}
        selectedKeys={selected ? [selected] : []}
        onRowClick={(row: Doc) => setSelected(row.id)}
      />
    </div>
  )
}

export const tableDoc: ComponentDoc = {
  slug: 'table',
  name: 'Table',
  category: 'Data Display',
  summary:
    'A data table on a glass surface, or a desktop data grid — custom cell renderers, two densities, sorting, resizable columns, selection, grouping and its own loading and empty states.',
  importLine: "import { Table } from '@hamidrezazargham/liquidkit'",
  examples: [
    {
      title: 'Team table',
      wide: true,
      demo: (
        <div style={{ width: '100%', maxWidth: 480, margin: '0 auto' }}>
          <Table
            data={TABLE_ROWS}
            columns={[
              { key: 'name', header: 'Name' },
              { key: 'role', header: 'Role' },
              {
                key: 'status',
                header: 'Status',
                align: 'right',
                render: (r: Member) => (
                  <Badge dot variant={r.status === 'Active' ? 'success' : 'warning'}>
                    {r.status}
                  </Badge>
                ),
              },
            ]}
          />
        </div>
      ),
      code: `<Table
  data={members}
  columns={[
    { key: 'name', header: 'Name' },
    { key: 'role', header: 'Role' },
    {
      key: 'status',
      header: 'Status',
      align: 'right',
      render: (r) => <Badge dot variant={r.status === 'Active' ? 'success' : 'warning'}>{r.status}</Badge>,
    },
  ]}
/>`,
    },
    {
      title: 'Desktop data grid',
      wide: true,
      stage: false,
      description:
        'The second half of the component: `density="compact"` at file-manager metrics, a sortable header, columns you can drag (or arrow-key) to width, grouped runs of rows with a count, and a selection that makes the table an ARIA grid — rows carry `aria-selected`, the whole grid is one tab stop, and Up/Down walk it.',
      demo: <GridDemo />,
      code: `<Table
  columns={columns}
  data={files}
  rowKey={(f) => f.id}
  density="compact"
  glass={false}
  scroll
  stickyHeader
  striped
  sizedColumns
  sort={sort}
  onSortChange={onSort}
  groupOf={(f) => ({ key: f.kind, label: f.kind === 'folder' ? 'Folders' : 'Documents' })}
  selectedKeys={selected ? [selected] : []}
  onRowClick={(f) => setSelected(f.id)}
  onRowActivate={(f) => open(f)}
  emptyState="Nothing here yet."
/>`,
    },
  ],
  props: [
    {
      name: 'columns',
      type: 'TableColumn<T>[]',
      required: true,
      description:
        '{ key, header, align?, width?, minWidth?, sortKey?, resizable?, render? }. A column with a `sortKey` gets a sort button; one with `resizable` gets a drag handle (needs `sizedColumns`).',
    },
    { name: 'data', type: 'T[]', required: true, description: 'Row objects.' },
    {
      name: 'rowKey',
      type: '(row, i) => string',
      description: 'Stable row key; defaults to the index.',
    },
    { name: 'striped', type: 'boolean', default: 'false', description: 'Zebra striping.' },
    {
      name: 'stickyHeader',
      type: 'boolean',
      default: 'false',
      description: 'Pin the header row to the top of whatever region scrolls the table.',
    },
    { name: 'hover', type: 'boolean', default: 'true', description: 'Highlight rows on hover.' },
    {
      name: 'density',
      type: "'comfortable' | 'compact'",
      default: "'comfortable'",
      description:
        'Row and cell metrics. `compact` is the desktop file-manager ladder: a 31 px header over 32 px rows, single-line and ellipsised.',
    },
    {
      name: 'scroll',
      type: 'boolean',
      default: 'false',
      description:
        'Let the table own its own scroll region, so it fills the space it is given instead of growing.',
    },
    { name: 'radius', type: 'number', default: '18', description: 'Panel corner radius in px.' },
    {
      name: 'glass',
      type: 'boolean',
      default: 'true',
      description:
        'Glass surface; false for the elevated surface, flat — for a table that is the stage rather than something floating over it.',
    },
    {
      name: 'sort',
      type: 'TableSort | null',
      description: 'Which column is ordering the rows, and which way. `{ key, direction }`.',
    },
    {
      name: 'onSortChange',
      type: '(key: string) => void',
      description: 'A sortable header was clicked. The ordering stays the caller’s.',
    },
    {
      name: 'sizedColumns',
      type: 'boolean',
      default: 'false',
      description:
        '`table-layout: fixed`, which is what makes a column width — and a drag — mean anything.',
    },
    {
      name: 'onColumnResize',
      type: '(key: string, width: number) => void',
      description: 'A column was dragged (or arrow-keyed) to a new width.',
    },
    {
      name: 'resizeLabel',
      type: 'string',
      default: "'Resize column'",
      description: 'Accessible name for a column’s drag handle.',
    },
    {
      name: 'selectedKeys',
      type: 'readonly string[]',
      description:
        'Row keys drawn as selected. Providing this — or any row handler — makes the table an ARIA grid.',
    },
    {
      name: 'onRowClick',
      type: '(row, i, event) => void',
      description: 'A row was clicked.',
    },
    {
      name: 'onRowActivate',
      type: '(row, i) => void',
      description: 'Double-click, or Enter on a focused row.',
    },
    {
      name: 'onRowContextMenu',
      type: '(row, i, event) => void',
      description: 'Right-click, with the point it happened at.',
    },
    {
      name: 'rowClassName',
      type: '(row, i) => string | undefined',
      description: 'One extra class per row, for a state only the caller knows about.',
    },
    {
      name: 'groupOf',
      type: '(row, i) => TableGroup | null',
      description:
        'The heading a row belongs under. A run of rows sharing a key gets one heading and a count.',
    },
    {
      name: 'groupCountLabel',
      type: '(count: number) => ReactNode',
      default: 'n => `${n} item(s)`',
      description: 'How the count beside a group heading is worded. The default counts in English.',
    },
    {
      name: 'loading',
      type: 'boolean',
      default: 'false',
      description:
        'Work in flight: an indeterminate bar rides the panel’s top edge. A first load also draws skeleton rows; a reload keeps the rows and reports over them.',
    },
    {
      name: 'busyLabel',
      type: 'ReactNode',
      description: 'Names the work, on a pill floating over the rows.',
    },
    {
      name: 'skeletonRows',
      type: 'number',
      default: '8',
      description: 'How much shape to draw while a first load has nothing to show.',
    },
    {
      name: 'emptyState',
      type: 'ReactNode',
      description: 'Shown in place of the rows when there are none and nothing is loading.',
    },
  ],
}

/* ------------------------------------------------------------------ Tile */

function TileDemo() {
  const [wifi, setWifi] = useState(true)
  const [bt, setBt] = useState(true)
  const [air, setAir] = useState(false)
  const [low, setLow] = useState(false)
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 120px)', gap: 14 }}>
      <Tile
        icon={<GlobeIcon />}
        label="Wi-Fi"
        detail={wifi ? 'GlassNet' : 'Off'}
        active={wifi}
        activeColor="var(--lk-system-blue)"
        onClick={() => setWifi((v) => !v)}
        size={120}
      />
      <Tile
        icon={<SparkleIcon />}
        label="Bluetooth"
        detail={bt ? 'On' : 'Off'}
        active={bt}
        activeColor="var(--lk-system-blue)"
        onClick={() => setBt((v) => !v)}
        size={120}
      />
      <Tile
        icon={<SendIcon />}
        label="Airplane"
        detail={air ? 'On' : 'Off'}
        active={air}
        activeColor="var(--lk-system-orange)"
        onClick={() => setAir((v) => !v)}
        size={120}
      />
      <Tile
        icon={<MoonIcon />}
        label="Low Power"
        detail={low ? 'On' : 'Off'}
        active={low}
        activeColor="var(--lk-system-yellow)"
        onClick={() => setLow((v) => !v)}
        size={120}
      />
    </div>
  )
}

export const tileDoc: ComponentDoc = {
  slug: 'tile',
  name: 'Tile',
  category: 'Data Display',
  summary:
    'The iOS Control Center tile — a glass square with an icon badge and label that toggles on/off, the badge filling with a system color when active.',
  importLine: "import { Tile } from '@hamidrezazargham/liquidkit'",
  examples: [
    {
      title: 'Control Center toggles',
      demo: <TileDemo />,
      code: `function Controls() {
  const [wifi, setWifi] = useState(true)
  return (
    <Tile
      icon={<GlobeIcon />}
      label="Wi-Fi"
      detail={wifi ? 'GlassNet' : 'Off'}
      active={wifi}
      activeColor="var(--lk-system-blue)"
      onClick={() => setWifi((v) => !v)}
      size={120}
    />
  )
}`,
    },
  ],
  props: [
    { name: 'icon', type: 'ReactNode', description: 'Icon shown in the badge.' },
    { name: 'label', type: 'ReactNode', description: 'Primary label.' },
    { name: 'detail', type: 'ReactNode', description: 'Secondary line under the label.' },
    {
      name: 'active',
      type: 'boolean',
      default: 'false',
      description: 'On state — fills the icon badge.',
    },
    {
      name: 'activeColor',
      type: 'string',
      default: 'var(--lk-accent)',
      description: 'Badge fill color when active.',
    },
    { name: 'onClick', type: '() => void', description: 'Makes the tile a toggle button.' },
    { name: 'size', type: 'number', description: 'Square size in px.' },
  ],
}

const CODE_TS = `import { CodeBlock } from '@hamidrezazargham/liquidkit'

export function Answer({ snippet }: { snippet: string }) {
  // Highlighting is dependency-free, so a transcript can mount dozens of these.
  return <CodeBlock code={snippet} language="tsx" maxLines={20} />
}`

const CODE_SH = `# rebuild and reinstall the theme layer
npm run build
cp dist/theme.css ../app/public/theme.css`

const CODE_SQL = `SELECT tenant_id, count(*) AS runs
FROM   workflow_runs
WHERE  created_at > now() - interval '7 days'
GROUP  BY tenant_id
ORDER  BY runs DESC
LIMIT  10;`

export const codeBlockDoc: ComponentDoc = {
  slug: 'code-block',
  name: 'CodeBlock',
  category: 'Data Display',
  summary:
    'A read-only source block with a language/filename header, copy button, optional line numbers and collapsing — with dependency-free highlighting that follows the active palette rather than a fixed syntax theme.',
  importLine: "import { CodeBlock } from '@hamidrezazargham/liquidkit'",
  examples: [
    {
      title: 'Default',
      description: 'Language label on the left, copy on the right.',
      demo: <CodeBlock code={CODE_TS} language="tsx" />,
      code: `<CodeBlock code={source} language="tsx" />`,
      wide: true,
    },
    {
      title: 'Filename, line numbers and wrapping',
      description: 'A `title` replaces the language label — use it for a path.',
      demo: (
        <CodeBlock code={CODE_SQL} language="sql" title="queries/top-tenants.sql" showLineNumbers />
      ),
      code: `<CodeBlock
  code={query}
  language="sql"
  title="queries/top-tenants.sql"
  showLineNumbers
/>`,
      wide: true,
    },
    {
      title: 'Collapsed',
      description:
        'Long blocks clip to `maxLines` behind a "Show all" toggle so one dump never buries the rest of a transcript.',
      demo: <CodeBlock code={`${CODE_SH}\n${CODE_SQL}`} language="bash" maxLines={4} />,
      code: `<CodeBlock code={log} language="bash" maxLines={4} />`,
      wide: true,
    },
    {
      title: 'Headerless',
      description: 'No bar; the copy button floats in on hover or keyboard focus.',
      demo: <CodeBlock code={CODE_SH} language="bash" hideHeader />,
      code: `<CodeBlock code={script} language="bash" hideHeader />`,
      wide: true,
    },
  ],
  props: [
    {
      name: 'code',
      type: 'string',
      required: true,
      description: 'Source to render. Trailing whitespace is trimmed.',
    },
    {
      name: 'language',
      type: 'string',
      description:
        'Fence language (`ts`, `python`, `sh`, `sql`, `json`, `go`, `rust`, `css`…). Drives highlighting and the header label; unknown values fall back to a curly-brace grammar, and `text` disables highlighting.',
    },
    {
      name: 'title',
      type: 'string',
      description: 'Shown in place of the language — a filename or caption.',
    },
    {
      name: 'copyable',
      type: 'boolean',
      default: 'true',
      description: 'Show the copy-to-clipboard button.',
    },
    {
      name: 'showLineNumbers',
      type: 'boolean',
      default: 'false',
      description: 'Render a line-number gutter.',
    },
    {
      name: 'wrap',
      type: 'boolean',
      default: 'false',
      description: 'Soft-wrap long lines instead of scrolling.',
    },
    {
      name: 'maxLines',
      type: 'number',
      description:
        'Collapse to this many lines behind a "Show all" toggle. Omit to always render in full.',
    },
    {
      name: 'hideHeader',
      type: 'boolean',
      default: 'false',
      description: 'Drop the header bar; the copy button then floats over the code on hover.',
    },
  ],
}

/* ------------------------------------------------------------ EmptyState */
const inboxArt = (
  <svg viewBox="0 0 84 84" fill="none">
    <rect x="12" y="22" width="60" height="44" rx="8" stroke="currentColor" strokeWidth="3" />
    <path
      d="M12 46h18l4 8h16l4-8h18"
      stroke="currentColor"
      strokeWidth="3"
      strokeLinejoin="round"
    />
    <circle cx="62" cy="22" r="9" fill="var(--lk-accent)" />
  </svg>
)

export const emptyStateDoc: ComponentDoc = {
  slug: 'empty-state',
  name: 'EmptyState',
  category: 'Data Display',
  summary:
    'A page or list with nothing to show yet: an illustration on a glass disc, what is missing, and what comes next.',
  importLine: "import { EmptyState } from '@hamidrezazargham/liquidkit'",
  examples: [
    {
      title: 'Empty page',
      demo: (
        <EmptyState
          illustration={inboxArt}
          title="No messages yet"
          description="New messages will appear here as soon as they arrive."
          actions={<Button variant="accent">Compose</Button>}
        />
      ),
      code: `<EmptyState
  illustration={<InboxArt />}
  title="No messages yet"
  description="New messages will appear here as soon as they arrive."
  actions={<Button variant="accent">Compose</Button>}
/>`,
    },
    {
      title: 'No results',
      demo: <EmptyState size="sm" title="No matches" description="Try a different word." />,
      code: `<EmptyState size="sm" title="No matches" description="Try a different word." />`,
    },
  ],
  props: [
    { name: 'title', type: 'ReactNode', description: 'What is missing, in a few words.' },
    {
      name: 'description',
      type: 'ReactNode',
      description: 'What will appear here, or what to do next.',
    },
    {
      name: 'illustration',
      type: 'ReactNode',
      description:
        'Artwork on a glass disc (size lg only). Draw it in currentColor and var(--lk-accent) so it follows the theme.',
    },
    { name: 'actions', type: 'ReactNode', description: 'Buttons under the description.' },
    {
      name: 'size',
      type: "'sm' | 'lg'",
      default: "'lg'",
      description: 'Whole page, or a quiet line for a list.',
    },
    {
      name: 'headingLevel',
      type: '2 | 3 | 4',
      default: '2',
      description: 'Heading level of the title.',
    },
  ],
}

/* ------------------------------------------------------------ Status pieces */
const routeSteps = [
  { label: 'Team lead', detail: 'Omar Said', hue: 'blue' as const },
  { label: 'Employee', detail: 'Huda Said', hue: 'amber' as const },
  { label: 'Service lead', detail: 'Salim Hassan', hue: 'purple' as const },
  { label: 'Complete', hue: 'teal' as const },
]

export const journeyDoc: ComponentDoc = {
  slug: 'journey',
  name: 'Journey',
  category: 'Data Display',
  summary:
    'Where something is in a fixed route of steps: done steps in their colour, the current one as a ring. Stacks vertically when narrow; a compact form fits in a row.',
  importLine: "import { Journey } from '@hamidrezazargham/liquidkit'",
  examples: [
    {
      title: 'A form on its way',
      demo: <Journey steps={routeSteps} current={1} />,
      code: `<Journey current={1} steps={[
  { label: 'Team lead', detail: 'Omar Said', hue: 'blue' },
  { label: 'Employee', detail: 'Huda Said', hue: 'amber' },
  { label: 'Service lead', detail: 'Salim Hassan', hue: 'purple' },
  { label: 'Complete', hue: 'teal' },
]} />`,
      wide: true,
    },
    {
      title: 'Compact, sent back',
      demo: (
        <Journey
          compact
          steps={routeSteps}
          current={0}
          currentHue="coral"
          aria-label="Changes asked"
        />
      ),
      code: `<Journey compact steps={steps} current={0} currentHue="coral" aria-label="Changes asked" />`,
    },
  ],
  props: [
    {
      name: 'steps',
      type: 'JourneyStep[]',
      required: true,
      description: 'Label, optional detail and hue of each step.',
    },
    {
      name: 'current',
      type: 'number',
      required: true,
      description: 'Index of the step in progress; steps.length when all are done.',
    },
    {
      name: 'currentHue',
      type: 'Hue',
      description: 'Colour of the current step instead of its own.',
    },
    {
      name: 'compact',
      type: 'boolean',
      default: 'false',
      description: 'Dots and lines only, for a row. Give it an aria-label.',
    },
    {
      name: 'orientation',
      type: "'auto' | 'horizontal' | 'vertical'",
      default: "'auto'",
      description: 'Auto stacks below 420px of width.',
    },
  ],
}

export const timelineDoc: ComponentDoc = {
  slug: 'timeline',
  name: 'Timeline',
  category: 'Data Display',
  summary:
    'Who did what, in order, with a coloured dot per event. Connected for one history, loose for a feed.',
  importLine: "import { Timeline } from '@hamidrezazargham/liquidkit'",
  examples: [
    {
      title: 'History',
      demo: (
        <Timeline
          items={[
            { title: 'Prepared from NetSuite', time: '5 Dec' },
            { title: 'Omar Said signed and sent it', time: '7 Dec, 09:19', hue: 'blue' },
            { title: 'Huda Said agreed and signed', time: '7 Dec, 11:02', hue: 'amber' },
          ]}
        />
      ),
      code: `<Timeline items={[
  { title: 'Prepared from NetSuite', time: '5 Dec' },
  { title: 'Omar Said signed and sent it', time: '7 Dec, 09:19', hue: 'blue' },
  { title: 'Huda Said agreed and signed', time: '7 Dec, 11:02', hue: 'amber' },
]} />`,
    },
  ],
  props: [
    {
      name: 'items',
      type: 'TimelineItem[]',
      required: true,
      description: 'Title, time and hue of each event.',
    },
    {
      name: 'connected',
      type: 'boolean',
      default: 'true',
      description: 'Join the dots with a line.',
    },
  ],
}

function ChoiceTilesDemo({ size }: { size?: 'md' | 'lg' }) {
  const [value, setValue] = useState<number>(3)
  return (
    <ChoiceTiles
      size={size}
      value={value}
      onChange={setValue}
      aria-label="Quality of work"
      options={[
        'Improvement needed',
        'Close to expectations',
        'Meets expectations',
        'Outstanding',
      ].map((detail, i) => ({ value: i + 1, label: String(i + 1), detail }))}
    />
  )
}

export const choiceTilesDoc: ComponentDoc = {
  slug: 'choice-tiles',
  name: 'ChoiceTiles',
  category: 'Inputs',
  summary:
    'One answer from a few as large tiles, on native radios: a rating scale or a choice of plan.',
  importLine: "import { ChoiceTiles } from '@hamidrezazargham/liquidkit'",
  examples: [
    {
      title: 'In a row',
      demo: <ChoiceTilesDemo />,
      code: `<ChoiceTiles value={value} onChange={setValue} options={scale} aria-label="Quality of work" />`,
      wide: true,
    },
    {
      title: 'Phone size',
      demo: <ChoiceTilesDemo size="lg" />,
      code: `<ChoiceTiles size="lg" value={value} onChange={setValue} options={scale} />`,
      wide: true,
    },
  ],
  props: [
    {
      name: 'options',
      type: 'ChoiceTile[]',
      required: true,
      description: 'Value, label and optional detail of each tile.',
    },
    { name: 'value', type: 'string | number', description: 'The chosen value.' },
    { name: 'onChange', type: '(value) => void', description: 'Called with the new value.' },
    {
      name: 'size',
      type: "'md' | 'lg'",
      default: "'md'",
      description: 'A row beside a question, or two to a row on a phone.',
    },
    { name: 'disabled', type: 'boolean', description: 'Read only.' },
  ],
}

export const stackedBarDoc: ComponentDoc = {
  slug: 'stacked-bar',
  name: 'StackedBar',
  category: 'Data Display',
  summary:
    'Parts of a whole in one bar, coloured by meaning. Segments can be buttons that filter a list.',
  importLine: "import { StackedBar } from '@hamidrezazargham/liquidkit'",
  examples: [
    {
      title: 'Forms by step',
      demo: (
        <StackedBar
          segments={[
            { key: 'tl', value: 120, hue: 'blue', label: 'With team leads' },
            { key: 'chg', value: 9, hue: 'coral', label: 'Changes asked' },
            { key: 'emp', value: 60, hue: 'amber', label: 'With employees' },
            { key: 'sl', value: 30, hue: 'purple', label: 'With service leads' },
            { key: 'done', value: 72, hue: 'teal', label: 'Complete' },
          ]}
        />
      ),
      code: `<StackedBar segments={[{ key: 'tl', value: 120, hue: 'blue', label: 'With team leads' }, …]} />`,
      wide: true,
    },
  ],
  props: [
    {
      name: 'segments',
      type: 'StackedBarSegment[]',
      required: true,
      description: 'Key, value, hue and label of each part.',
    },
    { name: 'onSelect', type: '(key) => void', description: 'Makes each part a button.' },
    { name: 'selected', type: 'string', description: 'The chosen part; the others dim.' },
    { name: 'size', type: 'number', default: '14', description: 'Height in px.' },
  ],
}

export const successMarkDoc: ComponentDoc = {
  slug: 'success-mark',
  name: 'SuccessMark',
  category: 'Feedback',
  summary:
    'A check mark that draws itself once when something is sent or signed. Decorative; say what happened beside it.',
  importLine: "import { SuccessMark } from '@hamidrezazargham/liquidkit'",
  examples: [{ title: 'Sent', demo: <SuccessMark />, code: `<SuccessMark />` }],
  props: [
    { name: 'size', type: 'number', default: '88', description: 'Diameter in px.' },
    { name: 'hue', type: 'Hue', default: "'teal'", description: 'Colour of the ring and check.' },
  ],
}
