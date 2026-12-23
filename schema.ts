import {
  boolean,
  index,
  integer,
  pgEnum,
  pgTable,
  serial,
  text,
  timestamp,
  uniqueIndex,
} from "drizzle-orm/pg-core";

export const orderStatusEnum = pgEnum("order_status", [
  "pending",
  "reviewing",
  "completed",
  "cancelled",
]);

export const packages = pgTable(
  "packages",
  {
    id: serial("id").primaryKey(),
    diamonds: integer("diamonds").notNull(),
    title: text("title").notNull(),
    price: integer("price").notNull(),
    tag: text("tag"),
    sortOrder: integer("sort_order").notNull().default(0),
    active: boolean("active").notNull().default(true),
    createdAt: timestamp("created_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
  },
  (table) => ({
    diamondsUnique: uniqueIndex("packages_diamonds_unique").on(table.diamonds),
  }),
);

export const orders = pgTable(
  "orders",
  {
    id: serial("id").primaryKey(),
    orderCode: text("order_code").notNull(),
    playerUid: text("player_uid").notNull(),
    packageId: integer("package_id").references(() => packages.id, {
      onDelete: "set null",
    }),
    diamonds: integer("diamonds").notNull(),
    price: integer("price").notNull(),
    paymentMethod: text("payment_method").notNull(),
    trxId: text("trx_id").notNull(),
    phone: text("phone").notNull(),
    status: orderStatusEnum("status").notNull().default("pending"),
    adminNote: text("admin_note"),
    createdAt: timestamp("created_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
  },
  (table) => ({
    orderCodeUnique: uniqueIndex("orders_order_code_unique").on(table.orderCode),
    trxIdUnique: uniqueIndex("orders_trx_id_unique").on(table.trxId),
    statusIdx: index("orders_status_idx").on(table.status),
    createdIdx: index("orders_created_idx").on(table.createdAt),
  }),
);

export const orderEvents = pgTable(
  "order_events",
  {
    id: serial("id").primaryKey(),
    orderId: integer("order_id")
      .notNull()
      .references(() => orders.id, { onDelete: "cascade" }),
    status: orderStatusEnum("status").notNull(),
    note: text("note"),
    createdAt: timestamp("created_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
  },
  (table) => ({
    orderIdx: index("order_events_order_idx").on(table.orderId),
  }),
);

export type PackageRow = typeof packages.$inferSelect;
export type OrderRow = typeof orders.$inferSelect;
export type OrderEventRow = typeof orderEvents.$inferSelect;
export type OrderStatus = OrderRow["status"];
