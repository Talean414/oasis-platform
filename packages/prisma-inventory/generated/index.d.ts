
/**
 * Client
**/

import * as runtime from './runtime/client.js';
import $Types = runtime.Types // general types
import $Public = runtime.Types.Public
import $Utils = runtime.Types.Utils
import $Extensions = runtime.Types.Extensions
import $Result = runtime.Types.Result

export type PrismaPromise<T> = $Public.PrismaPromise<T>


/**
 * Model Product
 * 
 */
export type Product = $Result.DefaultSelection<Prisma.$ProductPayload>
/**
 * Model ProductVariant
 * 
 */
export type ProductVariant = $Result.DefaultSelection<Prisma.$ProductVariantPayload>
/**
 * Model PackagingUnit
 * 
 */
export type PackagingUnit = $Result.DefaultSelection<Prisma.$PackagingUnitPayload>
/**
 * Model StockLocation
 * 
 */
export type StockLocation = $Result.DefaultSelection<Prisma.$StockLocationPayload>
/**
 * Model PackagedStock
 * 
 */
export type PackagedStock = $Result.DefaultSelection<Prisma.$PackagedStockPayload>
/**
 * Model ShelfStock
 * 
 */
export type ShelfStock = $Result.DefaultSelection<Prisma.$ShelfStockPayload>
/**
 * Model BoutiqueColorCount
 * 
 */
export type BoutiqueColorCount = $Result.DefaultSelection<Prisma.$BoutiqueColorCountPayload>
/**
 * Model Shipment
 * 
 */
export type Shipment = $Result.DefaultSelection<Prisma.$ShipmentPayload>
/**
 * Model ShipmentLine
 * 
 */
export type ShipmentLine = $Result.DefaultSelection<Prisma.$ShipmentLinePayload>
/**
 * Model InventoryMovement
 * 
 */
export type InventoryMovement = $Result.DefaultSelection<Prisma.$InventoryMovementPayload>
/**
 * Model InventoryReservation
 * 
 */
export type InventoryReservation = $Result.DefaultSelection<Prisma.$InventoryReservationPayload>

/**
 * Enums
 */
export namespace $Enums {
  export const ProductStatus: {
  ACTIVE: 'ACTIVE',
  DISCONTINUED: 'DISCONTINUED'
};

export type ProductStatus = (typeof ProductStatus)[keyof typeof ProductStatus]


export const ProductCategory: {
  SHOES: 'SHOES',
  ACCESSORIES: 'ACCESSORIES',
  CLOTHING: 'CLOTHING'
};

export type ProductCategory = (typeof ProductCategory)[keyof typeof ProductCategory]


export const LeniencyScope: {
  PER_MIRROR_PAIR: 'PER_MIRROR_PAIR',
  WHOLE_RUN: 'WHOLE_RUN'
};

export type LeniencyScope = (typeof LeniencyScope)[keyof typeof LeniencyScope]


export const LocationType: {
  WAREHOUSE: 'WAREHOUSE',
  BACK_STORE: 'BACK_STORE',
  SHELF: 'SHELF'
};

export type LocationType = (typeof LocationType)[keyof typeof LocationType]


export const PackagingUnitType: {
  SACK: 'SACK',
  BOX: 'BOX',
  DOZEN: 'DOZEN',
  CARTON: 'CARTON',
  PACK: 'PACK',
  BUNDLE: 'BUNDLE'
};

export type PackagingUnitType = (typeof PackagingUnitType)[keyof typeof PackagingUnitType]


export const MovementType: {
  PURCHASE: 'PURCHASE',
  WAREHOUSE_TO_BRANCH: 'WAREHOUSE_TO_BRANCH',
  BRANCH_TO_BRANCH: 'BRANCH_TO_BRANCH',
  CRACK_OPEN: 'CRACK_OPEN',
  SALE_RETAIL: 'SALE_RETAIL',
  SALE_WHOLESALE: 'SALE_WHOLESALE',
  SALE_WHOLESALE_SOLO: 'SALE_WHOLESALE_SOLO',
  RETURN: 'RETURN',
  ADJUSTMENT: 'ADJUSTMENT',
  DAMAGE: 'DAMAGE',
  TRANSFER_OUT: 'TRANSFER_OUT',
  TRANSFER_IN: 'TRANSFER_IN'
};

export type MovementType = (typeof MovementType)[keyof typeof MovementType]


export const ReservationStatus: {
  ACTIVE: 'ACTIVE',
  RELEASED: 'RELEASED',
  COMPLETED: 'COMPLETED',
  EXPIRED: 'EXPIRED'
};

export type ReservationStatus = (typeof ReservationStatus)[keyof typeof ReservationStatus]


export const ShipmentStatus: {
  PENDING: 'PENDING',
  RECEIVED: 'RECEIVED',
  CANCELLED: 'CANCELLED'
};

export type ShipmentStatus = (typeof ShipmentStatus)[keyof typeof ShipmentStatus]

}

export type ProductStatus = $Enums.ProductStatus

export const ProductStatus: typeof $Enums.ProductStatus

export type ProductCategory = $Enums.ProductCategory

export const ProductCategory: typeof $Enums.ProductCategory

export type LeniencyScope = $Enums.LeniencyScope

export const LeniencyScope: typeof $Enums.LeniencyScope

export type LocationType = $Enums.LocationType

export const LocationType: typeof $Enums.LocationType

export type PackagingUnitType = $Enums.PackagingUnitType

export const PackagingUnitType: typeof $Enums.PackagingUnitType

export type MovementType = $Enums.MovementType

export const MovementType: typeof $Enums.MovementType

export type ReservationStatus = $Enums.ReservationStatus

export const ReservationStatus: typeof $Enums.ReservationStatus

export type ShipmentStatus = $Enums.ShipmentStatus

export const ShipmentStatus: typeof $Enums.ShipmentStatus

/**
 * ##  Prisma Client ʲˢ
 *
 * Type-safe database client for TypeScript & Node.js
 * @example
 * ```
 * const prisma = new PrismaClient({
 *   adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL })
 * })
 * // Fetch zero or more Products
 * const products = await prisma.product.findMany()
 * ```
 *
 *
 * Read more in our [docs](https://pris.ly/d/client).
 */
export class PrismaClient<
  ClientOptions extends Prisma.PrismaClientOptions = Prisma.PrismaClientOptions,
  const U = 'log' extends keyof ClientOptions ? ClientOptions['log'] extends Array<Prisma.LogLevel | Prisma.LogDefinition> ? Prisma.GetEvents<ClientOptions['log']> : never : never,
  ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs
> {
  [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['other'] }

    /**
   * ##  Prisma Client ʲˢ
   *
   * Type-safe database client for TypeScript & Node.js
   * @example
   * ```
   * const prisma = new PrismaClient({
   *   adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL })
   * })
   * // Fetch zero or more Products
   * const products = await prisma.product.findMany()
   * ```
   *
   *
   * Read more in our [docs](https://pris.ly/d/client).
   */

  constructor(optionsArg ?: Prisma.Subset<ClientOptions, Prisma.PrismaClientOptions>);
  $on<V extends U>(eventType: V, callback: (event: V extends 'query' ? Prisma.QueryEvent : Prisma.LogEvent) => void): PrismaClient;

  /**
   * Connect with the database
   */
  $connect(): $Utils.JsPromise<void>;

  /**
   * Disconnect from the database
   */
  $disconnect(): $Utils.JsPromise<void>;

/**
   * Executes a prepared raw query and returns the number of affected rows.
   * @example
   * ```
   * const result = await prisma.$executeRaw`UPDATE User SET cool = ${true} WHERE email = ${'user@email.com'};`
   * ```
   *
   * Read more in our [docs](https://pris.ly/d/raw-queries).
   */
  $executeRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Executes a raw query and returns the number of affected rows.
   * Susceptible to SQL injections, see documentation.
   * @example
   * ```
   * const result = await prisma.$executeRawUnsafe('UPDATE User SET cool = $1 WHERE email = $2 ;', true, 'user@email.com')
   * ```
   *
   * Read more in our [docs](https://pris.ly/d/raw-queries).
   */
  $executeRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Performs a prepared raw query and returns the `SELECT` data.
   * @example
   * ```
   * const result = await prisma.$queryRaw`SELECT * FROM User WHERE id = ${1} OR email = ${'user@email.com'};`
   * ```
   *
   * Read more in our [docs](https://pris.ly/d/raw-queries).
   */
  $queryRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<T>;

  /**
   * Performs a raw query and returns the `SELECT` data.
   * Susceptible to SQL injections, see documentation.
   * @example
   * ```
   * const result = await prisma.$queryRawUnsafe('SELECT * FROM User WHERE id = $1 OR email = $2;', 1, 'user@email.com')
   * ```
   *
   * Read more in our [docs](https://pris.ly/d/raw-queries).
   */
  $queryRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<T>;


  /**
   * Allows the running of a sequence of read/write operations that are guaranteed to either succeed or fail as a whole.
   * @example
   * ```
   * const [george, bob, alice] = await prisma.$transaction([
   *   prisma.user.create({ data: { name: 'George' } }),
   *   prisma.user.create({ data: { name: 'Bob' } }),
   *   prisma.user.create({ data: { name: 'Alice' } }),
   * ])
   * ```
   * 
   * Read more in our [docs](https://www.prisma.io/docs/orm/prisma-client/queries/transactions).
   */
  $transaction<P extends Prisma.PrismaPromise<any>[]>(arg: [...P], options?: { maxWait?: number, timeout?: number, isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<runtime.Types.Utils.UnwrapTuple<P>>

  $transaction<R>(fn: (prisma: Omit<PrismaClient, runtime.ITXClientDenyList>) => $Utils.JsPromise<R>, options?: { maxWait?: number, timeout?: number, isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<R>

  $extends: $Extensions.ExtendsHook<"extends", Prisma.TypeMapCb<ClientOptions>, ExtArgs, $Utils.Call<Prisma.TypeMapCb<ClientOptions>, {
    extArgs: ExtArgs
  }>>

      /**
   * `prisma.product`: Exposes CRUD operations for the **Product** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Products
    * const products = await prisma.product.findMany()
    * ```
    */
  get product(): Prisma.ProductDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.productVariant`: Exposes CRUD operations for the **ProductVariant** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more ProductVariants
    * const productVariants = await prisma.productVariant.findMany()
    * ```
    */
  get productVariant(): Prisma.ProductVariantDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.packagingUnit`: Exposes CRUD operations for the **PackagingUnit** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more PackagingUnits
    * const packagingUnits = await prisma.packagingUnit.findMany()
    * ```
    */
  get packagingUnit(): Prisma.PackagingUnitDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.stockLocation`: Exposes CRUD operations for the **StockLocation** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more StockLocations
    * const stockLocations = await prisma.stockLocation.findMany()
    * ```
    */
  get stockLocation(): Prisma.StockLocationDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.packagedStock`: Exposes CRUD operations for the **PackagedStock** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more PackagedStocks
    * const packagedStocks = await prisma.packagedStock.findMany()
    * ```
    */
  get packagedStock(): Prisma.PackagedStockDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.shelfStock`: Exposes CRUD operations for the **ShelfStock** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more ShelfStocks
    * const shelfStocks = await prisma.shelfStock.findMany()
    * ```
    */
  get shelfStock(): Prisma.ShelfStockDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.boutiqueColorCount`: Exposes CRUD operations for the **BoutiqueColorCount** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more BoutiqueColorCounts
    * const boutiqueColorCounts = await prisma.boutiqueColorCount.findMany()
    * ```
    */
  get boutiqueColorCount(): Prisma.BoutiqueColorCountDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.shipment`: Exposes CRUD operations for the **Shipment** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Shipments
    * const shipments = await prisma.shipment.findMany()
    * ```
    */
  get shipment(): Prisma.ShipmentDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.shipmentLine`: Exposes CRUD operations for the **ShipmentLine** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more ShipmentLines
    * const shipmentLines = await prisma.shipmentLine.findMany()
    * ```
    */
  get shipmentLine(): Prisma.ShipmentLineDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.inventoryMovement`: Exposes CRUD operations for the **InventoryMovement** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more InventoryMovements
    * const inventoryMovements = await prisma.inventoryMovement.findMany()
    * ```
    */
  get inventoryMovement(): Prisma.InventoryMovementDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.inventoryReservation`: Exposes CRUD operations for the **InventoryReservation** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more InventoryReservations
    * const inventoryReservations = await prisma.inventoryReservation.findMany()
    * ```
    */
  get inventoryReservation(): Prisma.InventoryReservationDelegate<ExtArgs, ClientOptions>;
}

export namespace Prisma {
  export import DMMF = runtime.DMMF

  export type PrismaPromise<T> = $Public.PrismaPromise<T>

  /**
   * Validator
   */
  export import validator = runtime.Public.validator

  /**
   * Prisma Errors
   */
  export import PrismaClientKnownRequestError = runtime.PrismaClientKnownRequestError
  export import PrismaClientUnknownRequestError = runtime.PrismaClientUnknownRequestError
  export import PrismaClientRustPanicError = runtime.PrismaClientRustPanicError
  export import PrismaClientInitializationError = runtime.PrismaClientInitializationError
  export import PrismaClientValidationError = runtime.PrismaClientValidationError

  /**
   * Re-export of sql-template-tag
   */
  export import sql = runtime.sqltag
  export import empty = runtime.empty
  export import join = runtime.join
  export import raw = runtime.raw
  export import Sql = runtime.Sql



  /**
   * Decimal.js
   */
  export import Decimal = runtime.Decimal

  export type DecimalJsLike = runtime.DecimalJsLike

  /**
  * Extensions
  */
  export import Extension = $Extensions.UserArgs
  export import getExtensionContext = runtime.Extensions.getExtensionContext
  export import Args = $Public.Args
  export import Payload = $Public.Payload
  export import Result = $Public.Result
  export import Exact = $Public.Exact

  /**
   * Prisma Client JS version: 7.8.0
   * Query Engine version: 3c6e192761c0362d496ed980de936e2f3cebcd3a
   */
  export type PrismaVersion = {
    client: string
    engine: string
  }

  export const prismaVersion: PrismaVersion

  /**
   * Utility Types
   */


  export import Bytes = runtime.Bytes
  export import JsonObject = runtime.JsonObject
  export import JsonArray = runtime.JsonArray
  export import JsonValue = runtime.JsonValue
  export import InputJsonObject = runtime.InputJsonObject
  export import InputJsonArray = runtime.InputJsonArray
  export import InputJsonValue = runtime.InputJsonValue

  /**
   * Types of the values used to represent different kinds of `null` values when working with JSON fields.
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  namespace NullTypes {
    /**
    * Type of `Prisma.DbNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.DbNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class DbNull {
      private DbNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.JsonNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.JsonNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class JsonNull {
      private JsonNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.AnyNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.AnyNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class AnyNull {
      private AnyNull: never
      private constructor()
    }
  }

  /**
   * Helper for filtering JSON entries that have `null` on the database (empty on the db)
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const DbNull: NullTypes.DbNull

  /**
   * Helper for filtering JSON entries that have JSON `null` values (not empty on the db)
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const JsonNull: NullTypes.JsonNull

  /**
   * Helper for filtering JSON entries that are `Prisma.DbNull` or `Prisma.JsonNull`
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const AnyNull: NullTypes.AnyNull

  type SelectAndInclude = {
    select: any
    include: any
  }

  type SelectAndOmit = {
    select: any
    omit: any
  }

  /**
   * Get the type of the value, that the Promise holds.
   */
  export type PromiseType<T extends PromiseLike<any>> = T extends PromiseLike<infer U> ? U : T;

  /**
   * Get the return type of a function which returns a Promise.
   */
  export type PromiseReturnType<T extends (...args: any) => $Utils.JsPromise<any>> = PromiseType<ReturnType<T>>

  /**
   * From T, pick a set of properties whose keys are in the union K
   */
  type Prisma__Pick<T, K extends keyof T> = {
      [P in K]: T[P];
  };


  export type Enumerable<T> = T | Array<T>;

  export type RequiredKeys<T> = {
    [K in keyof T]-?: {} extends Prisma__Pick<T, K> ? never : K
  }[keyof T]

  export type TruthyKeys<T> = keyof {
    [K in keyof T as T[K] extends false | undefined | null ? never : K]: K
  }

  export type TrueKeys<T> = TruthyKeys<Prisma__Pick<T, RequiredKeys<T>>>

  /**
   * Subset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection
   */
  export type Subset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never;
  };

  /**
   * SelectSubset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection.
   * Additionally, it validates, if both select and include are present. If the case, it errors.
   */
  export type SelectSubset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    (T extends SelectAndInclude
      ? 'Please either choose `select` or `include`.'
      : T extends SelectAndOmit
        ? 'Please either choose `select` or `omit`.'
        : {})

  /**
   * Subset + Intersection
   * @desc From `T` pick properties that exist in `U` and intersect `K`
   */
  export type SubsetIntersection<T, U, K> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    K

  type Without<T, U> = { [P in Exclude<keyof T, keyof U>]?: never };

  /**
   * XOR is needed to have a real mutually exclusive union type
   * https://stackoverflow.com/questions/42123407/does-typescript-support-mutually-exclusive-types
   */
  type XOR<T, U> =
    T extends object ?
    U extends object ?
      (Without<T, U> & U) | (Without<U, T> & T)
    : U : T


  /**
   * Is T a Record?
   */
  type IsObject<T extends any> = T extends Array<any>
  ? False
  : T extends Date
  ? False
  : T extends Uint8Array
  ? False
  : T extends BigInt
  ? False
  : T extends object
  ? True
  : False


  /**
   * If it's T[], return T
   */
  export type UnEnumerate<T extends unknown> = T extends Array<infer U> ? U : T

  /**
   * From ts-toolbelt
   */

  type __Either<O extends object, K extends Key> = Omit<O, K> &
    {
      // Merge all but K
      [P in K]: Prisma__Pick<O, P & keyof O> // With K possibilities
    }[K]

  type EitherStrict<O extends object, K extends Key> = Strict<__Either<O, K>>

  type EitherLoose<O extends object, K extends Key> = ComputeRaw<__Either<O, K>>

  type _Either<
    O extends object,
    K extends Key,
    strict extends Boolean
  > = {
    1: EitherStrict<O, K>
    0: EitherLoose<O, K>
  }[strict]

  type Either<
    O extends object,
    K extends Key,
    strict extends Boolean = 1
  > = O extends unknown ? _Either<O, K, strict> : never

  export type Union = any

  type PatchUndefined<O extends object, O1 extends object> = {
    [K in keyof O]: O[K] extends undefined ? At<O1, K> : O[K]
  } & {}

  /** Helper Types for "Merge" **/
  export type IntersectOf<U extends Union> = (
    U extends unknown ? (k: U) => void : never
  ) extends (k: infer I) => void
    ? I
    : never

  export type Overwrite<O extends object, O1 extends object> = {
      [K in keyof O]: K extends keyof O1 ? O1[K] : O[K];
  } & {};

  type _Merge<U extends object> = IntersectOf<Overwrite<U, {
      [K in keyof U]-?: At<U, K>;
  }>>;

  type Key = string | number | symbol;
  type AtBasic<O extends object, K extends Key> = K extends keyof O ? O[K] : never;
  type AtStrict<O extends object, K extends Key> = O[K & keyof O];
  type AtLoose<O extends object, K extends Key> = O extends unknown ? AtStrict<O, K> : never;
  export type At<O extends object, K extends Key, strict extends Boolean = 1> = {
      1: AtStrict<O, K>;
      0: AtLoose<O, K>;
  }[strict];

  export type ComputeRaw<A extends any> = A extends Function ? A : {
    [K in keyof A]: A[K];
  } & {};

  export type OptionalFlat<O> = {
    [K in keyof O]?: O[K];
  } & {};

  type _Record<K extends keyof any, T> = {
    [P in K]: T;
  };

  // cause typescript not to expand types and preserve names
  type NoExpand<T> = T extends unknown ? T : never;

  // this type assumes the passed object is entirely optional
  type AtLeast<O extends object, K extends string> = NoExpand<
    O extends unknown
    ? | (K extends keyof O ? { [P in K]: O[P] } & O : O)
      | {[P in keyof O as P extends K ? P : never]-?: O[P]} & O
    : never>;

  type _Strict<U, _U = U> = U extends unknown ? U & OptionalFlat<_Record<Exclude<Keys<_U>, keyof U>, never>> : never;

  export type Strict<U extends object> = ComputeRaw<_Strict<U>>;
  /** End Helper Types for "Merge" **/

  export type Merge<U extends object> = ComputeRaw<_Merge<Strict<U>>>;

  /**
  A [[Boolean]]
  */
  export type Boolean = True | False

  // /**
  // 1
  // */
  export type True = 1

  /**
  0
  */
  export type False = 0

  export type Not<B extends Boolean> = {
    0: 1
    1: 0
  }[B]

  export type Extends<A1 extends any, A2 extends any> = [A1] extends [never]
    ? 0 // anything `never` is false
    : A1 extends A2
    ? 1
    : 0

  export type Has<U extends Union, U1 extends Union> = Not<
    Extends<Exclude<U1, U>, U1>
  >

  export type Or<B1 extends Boolean, B2 extends Boolean> = {
    0: {
      0: 0
      1: 1
    }
    1: {
      0: 1
      1: 1
    }
  }[B1][B2]

  export type Keys<U extends Union> = U extends unknown ? keyof U : never

  type Cast<A, B> = A extends B ? A : B;

  export const type: unique symbol;



  /**
   * Used by group by
   */

  export type GetScalarType<T, O> = O extends object ? {
    [P in keyof T]: P extends keyof O
      ? O[P]
      : never
  } : never

  type FieldPaths<
    T,
    U = Omit<T, '_avg' | '_sum' | '_count' | '_min' | '_max'>
  > = IsObject<T> extends True ? U : T

  type GetHavingFields<T> = {
    [K in keyof T]: Or<
      Or<Extends<'OR', K>, Extends<'AND', K>>,
      Extends<'NOT', K>
    > extends True
      ? // infer is only needed to not hit TS limit
        // based on the brilliant idea of Pierre-Antoine Mills
        // https://github.com/microsoft/TypeScript/issues/30188#issuecomment-478938437
        T[K] extends infer TK
        ? GetHavingFields<UnEnumerate<TK> extends object ? Merge<UnEnumerate<TK>> : never>
        : never
      : {} extends FieldPaths<T[K]>
      ? never
      : K
  }[keyof T]

  /**
   * Convert tuple to union
   */
  type _TupleToUnion<T> = T extends (infer E)[] ? E : never
  type TupleToUnion<K extends readonly any[]> = _TupleToUnion<K>
  type MaybeTupleToUnion<T> = T extends any[] ? TupleToUnion<T> : T

  /**
   * Like `Pick`, but additionally can also accept an array of keys
   */
  type PickEnumerable<T, K extends Enumerable<keyof T> | keyof T> = Prisma__Pick<T, MaybeTupleToUnion<K>>

  /**
   * Exclude all keys with underscores
   */
  type ExcludeUnderscoreKeys<T extends string> = T extends `_${string}` ? never : T


  export type FieldRef<Model, FieldType> = runtime.FieldRef<Model, FieldType>

  type FieldRefInputType<Model, FieldType> = Model extends never ? never : FieldRef<Model, FieldType>


  export const ModelName: {
    Product: 'Product',
    ProductVariant: 'ProductVariant',
    PackagingUnit: 'PackagingUnit',
    StockLocation: 'StockLocation',
    PackagedStock: 'PackagedStock',
    ShelfStock: 'ShelfStock',
    BoutiqueColorCount: 'BoutiqueColorCount',
    Shipment: 'Shipment',
    ShipmentLine: 'ShipmentLine',
    InventoryMovement: 'InventoryMovement',
    InventoryReservation: 'InventoryReservation'
  };

  export type ModelName = (typeof ModelName)[keyof typeof ModelName]



  interface TypeMapCb<ClientOptions = {}> extends $Utils.Fn<{extArgs: $Extensions.InternalArgs }, $Utils.Record<string, any>> {
    returns: Prisma.TypeMap<this['params']['extArgs'], ClientOptions extends { omit: infer OmitOptions } ? OmitOptions : {}>
  }

  export type TypeMap<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> = {
    globalOmitOptions: {
      omit: GlobalOmitOptions
    }
    meta: {
      modelProps: "product" | "productVariant" | "packagingUnit" | "stockLocation" | "packagedStock" | "shelfStock" | "boutiqueColorCount" | "shipment" | "shipmentLine" | "inventoryMovement" | "inventoryReservation"
      txIsolationLevel: Prisma.TransactionIsolationLevel
    }
    model: {
      Product: {
        payload: Prisma.$ProductPayload<ExtArgs>
        fields: Prisma.ProductFieldRefs
        operations: {
          findUnique: {
            args: Prisma.ProductFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProductPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.ProductFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProductPayload>
          }
          findFirst: {
            args: Prisma.ProductFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProductPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.ProductFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProductPayload>
          }
          findMany: {
            args: Prisma.ProductFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProductPayload>[]
          }
          create: {
            args: Prisma.ProductCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProductPayload>
          }
          createMany: {
            args: Prisma.ProductCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.ProductCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProductPayload>[]
          }
          delete: {
            args: Prisma.ProductDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProductPayload>
          }
          update: {
            args: Prisma.ProductUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProductPayload>
          }
          deleteMany: {
            args: Prisma.ProductDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.ProductUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.ProductUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProductPayload>[]
          }
          upsert: {
            args: Prisma.ProductUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProductPayload>
          }
          aggregate: {
            args: Prisma.ProductAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateProduct>
          }
          groupBy: {
            args: Prisma.ProductGroupByArgs<ExtArgs>
            result: $Utils.Optional<ProductGroupByOutputType>[]
          }
          count: {
            args: Prisma.ProductCountArgs<ExtArgs>
            result: $Utils.Optional<ProductCountAggregateOutputType> | number
          }
        }
      }
      ProductVariant: {
        payload: Prisma.$ProductVariantPayload<ExtArgs>
        fields: Prisma.ProductVariantFieldRefs
        operations: {
          findUnique: {
            args: Prisma.ProductVariantFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProductVariantPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.ProductVariantFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProductVariantPayload>
          }
          findFirst: {
            args: Prisma.ProductVariantFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProductVariantPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.ProductVariantFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProductVariantPayload>
          }
          findMany: {
            args: Prisma.ProductVariantFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProductVariantPayload>[]
          }
          create: {
            args: Prisma.ProductVariantCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProductVariantPayload>
          }
          createMany: {
            args: Prisma.ProductVariantCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.ProductVariantCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProductVariantPayload>[]
          }
          delete: {
            args: Prisma.ProductVariantDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProductVariantPayload>
          }
          update: {
            args: Prisma.ProductVariantUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProductVariantPayload>
          }
          deleteMany: {
            args: Prisma.ProductVariantDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.ProductVariantUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.ProductVariantUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProductVariantPayload>[]
          }
          upsert: {
            args: Prisma.ProductVariantUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProductVariantPayload>
          }
          aggregate: {
            args: Prisma.ProductVariantAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateProductVariant>
          }
          groupBy: {
            args: Prisma.ProductVariantGroupByArgs<ExtArgs>
            result: $Utils.Optional<ProductVariantGroupByOutputType>[]
          }
          count: {
            args: Prisma.ProductVariantCountArgs<ExtArgs>
            result: $Utils.Optional<ProductVariantCountAggregateOutputType> | number
          }
        }
      }
      PackagingUnit: {
        payload: Prisma.$PackagingUnitPayload<ExtArgs>
        fields: Prisma.PackagingUnitFieldRefs
        operations: {
          findUnique: {
            args: Prisma.PackagingUnitFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PackagingUnitPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.PackagingUnitFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PackagingUnitPayload>
          }
          findFirst: {
            args: Prisma.PackagingUnitFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PackagingUnitPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.PackagingUnitFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PackagingUnitPayload>
          }
          findMany: {
            args: Prisma.PackagingUnitFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PackagingUnitPayload>[]
          }
          create: {
            args: Prisma.PackagingUnitCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PackagingUnitPayload>
          }
          createMany: {
            args: Prisma.PackagingUnitCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.PackagingUnitCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PackagingUnitPayload>[]
          }
          delete: {
            args: Prisma.PackagingUnitDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PackagingUnitPayload>
          }
          update: {
            args: Prisma.PackagingUnitUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PackagingUnitPayload>
          }
          deleteMany: {
            args: Prisma.PackagingUnitDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.PackagingUnitUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.PackagingUnitUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PackagingUnitPayload>[]
          }
          upsert: {
            args: Prisma.PackagingUnitUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PackagingUnitPayload>
          }
          aggregate: {
            args: Prisma.PackagingUnitAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregatePackagingUnit>
          }
          groupBy: {
            args: Prisma.PackagingUnitGroupByArgs<ExtArgs>
            result: $Utils.Optional<PackagingUnitGroupByOutputType>[]
          }
          count: {
            args: Prisma.PackagingUnitCountArgs<ExtArgs>
            result: $Utils.Optional<PackagingUnitCountAggregateOutputType> | number
          }
        }
      }
      StockLocation: {
        payload: Prisma.$StockLocationPayload<ExtArgs>
        fields: Prisma.StockLocationFieldRefs
        operations: {
          findUnique: {
            args: Prisma.StockLocationFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$StockLocationPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.StockLocationFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$StockLocationPayload>
          }
          findFirst: {
            args: Prisma.StockLocationFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$StockLocationPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.StockLocationFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$StockLocationPayload>
          }
          findMany: {
            args: Prisma.StockLocationFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$StockLocationPayload>[]
          }
          create: {
            args: Prisma.StockLocationCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$StockLocationPayload>
          }
          createMany: {
            args: Prisma.StockLocationCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.StockLocationCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$StockLocationPayload>[]
          }
          delete: {
            args: Prisma.StockLocationDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$StockLocationPayload>
          }
          update: {
            args: Prisma.StockLocationUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$StockLocationPayload>
          }
          deleteMany: {
            args: Prisma.StockLocationDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.StockLocationUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.StockLocationUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$StockLocationPayload>[]
          }
          upsert: {
            args: Prisma.StockLocationUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$StockLocationPayload>
          }
          aggregate: {
            args: Prisma.StockLocationAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateStockLocation>
          }
          groupBy: {
            args: Prisma.StockLocationGroupByArgs<ExtArgs>
            result: $Utils.Optional<StockLocationGroupByOutputType>[]
          }
          count: {
            args: Prisma.StockLocationCountArgs<ExtArgs>
            result: $Utils.Optional<StockLocationCountAggregateOutputType> | number
          }
        }
      }
      PackagedStock: {
        payload: Prisma.$PackagedStockPayload<ExtArgs>
        fields: Prisma.PackagedStockFieldRefs
        operations: {
          findUnique: {
            args: Prisma.PackagedStockFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PackagedStockPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.PackagedStockFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PackagedStockPayload>
          }
          findFirst: {
            args: Prisma.PackagedStockFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PackagedStockPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.PackagedStockFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PackagedStockPayload>
          }
          findMany: {
            args: Prisma.PackagedStockFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PackagedStockPayload>[]
          }
          create: {
            args: Prisma.PackagedStockCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PackagedStockPayload>
          }
          createMany: {
            args: Prisma.PackagedStockCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.PackagedStockCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PackagedStockPayload>[]
          }
          delete: {
            args: Prisma.PackagedStockDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PackagedStockPayload>
          }
          update: {
            args: Prisma.PackagedStockUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PackagedStockPayload>
          }
          deleteMany: {
            args: Prisma.PackagedStockDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.PackagedStockUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.PackagedStockUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PackagedStockPayload>[]
          }
          upsert: {
            args: Prisma.PackagedStockUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PackagedStockPayload>
          }
          aggregate: {
            args: Prisma.PackagedStockAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregatePackagedStock>
          }
          groupBy: {
            args: Prisma.PackagedStockGroupByArgs<ExtArgs>
            result: $Utils.Optional<PackagedStockGroupByOutputType>[]
          }
          count: {
            args: Prisma.PackagedStockCountArgs<ExtArgs>
            result: $Utils.Optional<PackagedStockCountAggregateOutputType> | number
          }
        }
      }
      ShelfStock: {
        payload: Prisma.$ShelfStockPayload<ExtArgs>
        fields: Prisma.ShelfStockFieldRefs
        operations: {
          findUnique: {
            args: Prisma.ShelfStockFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ShelfStockPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.ShelfStockFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ShelfStockPayload>
          }
          findFirst: {
            args: Prisma.ShelfStockFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ShelfStockPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.ShelfStockFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ShelfStockPayload>
          }
          findMany: {
            args: Prisma.ShelfStockFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ShelfStockPayload>[]
          }
          create: {
            args: Prisma.ShelfStockCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ShelfStockPayload>
          }
          createMany: {
            args: Prisma.ShelfStockCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.ShelfStockCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ShelfStockPayload>[]
          }
          delete: {
            args: Prisma.ShelfStockDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ShelfStockPayload>
          }
          update: {
            args: Prisma.ShelfStockUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ShelfStockPayload>
          }
          deleteMany: {
            args: Prisma.ShelfStockDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.ShelfStockUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.ShelfStockUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ShelfStockPayload>[]
          }
          upsert: {
            args: Prisma.ShelfStockUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ShelfStockPayload>
          }
          aggregate: {
            args: Prisma.ShelfStockAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateShelfStock>
          }
          groupBy: {
            args: Prisma.ShelfStockGroupByArgs<ExtArgs>
            result: $Utils.Optional<ShelfStockGroupByOutputType>[]
          }
          count: {
            args: Prisma.ShelfStockCountArgs<ExtArgs>
            result: $Utils.Optional<ShelfStockCountAggregateOutputType> | number
          }
        }
      }
      BoutiqueColorCount: {
        payload: Prisma.$BoutiqueColorCountPayload<ExtArgs>
        fields: Prisma.BoutiqueColorCountFieldRefs
        operations: {
          findUnique: {
            args: Prisma.BoutiqueColorCountFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BoutiqueColorCountPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.BoutiqueColorCountFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BoutiqueColorCountPayload>
          }
          findFirst: {
            args: Prisma.BoutiqueColorCountFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BoutiqueColorCountPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.BoutiqueColorCountFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BoutiqueColorCountPayload>
          }
          findMany: {
            args: Prisma.BoutiqueColorCountFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BoutiqueColorCountPayload>[]
          }
          create: {
            args: Prisma.BoutiqueColorCountCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BoutiqueColorCountPayload>
          }
          createMany: {
            args: Prisma.BoutiqueColorCountCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.BoutiqueColorCountCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BoutiqueColorCountPayload>[]
          }
          delete: {
            args: Prisma.BoutiqueColorCountDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BoutiqueColorCountPayload>
          }
          update: {
            args: Prisma.BoutiqueColorCountUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BoutiqueColorCountPayload>
          }
          deleteMany: {
            args: Prisma.BoutiqueColorCountDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.BoutiqueColorCountUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.BoutiqueColorCountUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BoutiqueColorCountPayload>[]
          }
          upsert: {
            args: Prisma.BoutiqueColorCountUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BoutiqueColorCountPayload>
          }
          aggregate: {
            args: Prisma.BoutiqueColorCountAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateBoutiqueColorCount>
          }
          groupBy: {
            args: Prisma.BoutiqueColorCountGroupByArgs<ExtArgs>
            result: $Utils.Optional<BoutiqueColorCountGroupByOutputType>[]
          }
          count: {
            args: Prisma.BoutiqueColorCountCountArgs<ExtArgs>
            result: $Utils.Optional<BoutiqueColorCountCountAggregateOutputType> | number
          }
        }
      }
      Shipment: {
        payload: Prisma.$ShipmentPayload<ExtArgs>
        fields: Prisma.ShipmentFieldRefs
        operations: {
          findUnique: {
            args: Prisma.ShipmentFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ShipmentPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.ShipmentFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ShipmentPayload>
          }
          findFirst: {
            args: Prisma.ShipmentFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ShipmentPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.ShipmentFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ShipmentPayload>
          }
          findMany: {
            args: Prisma.ShipmentFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ShipmentPayload>[]
          }
          create: {
            args: Prisma.ShipmentCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ShipmentPayload>
          }
          createMany: {
            args: Prisma.ShipmentCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.ShipmentCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ShipmentPayload>[]
          }
          delete: {
            args: Prisma.ShipmentDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ShipmentPayload>
          }
          update: {
            args: Prisma.ShipmentUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ShipmentPayload>
          }
          deleteMany: {
            args: Prisma.ShipmentDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.ShipmentUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.ShipmentUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ShipmentPayload>[]
          }
          upsert: {
            args: Prisma.ShipmentUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ShipmentPayload>
          }
          aggregate: {
            args: Prisma.ShipmentAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateShipment>
          }
          groupBy: {
            args: Prisma.ShipmentGroupByArgs<ExtArgs>
            result: $Utils.Optional<ShipmentGroupByOutputType>[]
          }
          count: {
            args: Prisma.ShipmentCountArgs<ExtArgs>
            result: $Utils.Optional<ShipmentCountAggregateOutputType> | number
          }
        }
      }
      ShipmentLine: {
        payload: Prisma.$ShipmentLinePayload<ExtArgs>
        fields: Prisma.ShipmentLineFieldRefs
        operations: {
          findUnique: {
            args: Prisma.ShipmentLineFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ShipmentLinePayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.ShipmentLineFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ShipmentLinePayload>
          }
          findFirst: {
            args: Prisma.ShipmentLineFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ShipmentLinePayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.ShipmentLineFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ShipmentLinePayload>
          }
          findMany: {
            args: Prisma.ShipmentLineFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ShipmentLinePayload>[]
          }
          create: {
            args: Prisma.ShipmentLineCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ShipmentLinePayload>
          }
          createMany: {
            args: Prisma.ShipmentLineCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.ShipmentLineCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ShipmentLinePayload>[]
          }
          delete: {
            args: Prisma.ShipmentLineDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ShipmentLinePayload>
          }
          update: {
            args: Prisma.ShipmentLineUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ShipmentLinePayload>
          }
          deleteMany: {
            args: Prisma.ShipmentLineDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.ShipmentLineUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.ShipmentLineUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ShipmentLinePayload>[]
          }
          upsert: {
            args: Prisma.ShipmentLineUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ShipmentLinePayload>
          }
          aggregate: {
            args: Prisma.ShipmentLineAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateShipmentLine>
          }
          groupBy: {
            args: Prisma.ShipmentLineGroupByArgs<ExtArgs>
            result: $Utils.Optional<ShipmentLineGroupByOutputType>[]
          }
          count: {
            args: Prisma.ShipmentLineCountArgs<ExtArgs>
            result: $Utils.Optional<ShipmentLineCountAggregateOutputType> | number
          }
        }
      }
      InventoryMovement: {
        payload: Prisma.$InventoryMovementPayload<ExtArgs>
        fields: Prisma.InventoryMovementFieldRefs
        operations: {
          findUnique: {
            args: Prisma.InventoryMovementFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InventoryMovementPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.InventoryMovementFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InventoryMovementPayload>
          }
          findFirst: {
            args: Prisma.InventoryMovementFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InventoryMovementPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.InventoryMovementFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InventoryMovementPayload>
          }
          findMany: {
            args: Prisma.InventoryMovementFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InventoryMovementPayload>[]
          }
          create: {
            args: Prisma.InventoryMovementCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InventoryMovementPayload>
          }
          createMany: {
            args: Prisma.InventoryMovementCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.InventoryMovementCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InventoryMovementPayload>[]
          }
          delete: {
            args: Prisma.InventoryMovementDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InventoryMovementPayload>
          }
          update: {
            args: Prisma.InventoryMovementUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InventoryMovementPayload>
          }
          deleteMany: {
            args: Prisma.InventoryMovementDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.InventoryMovementUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.InventoryMovementUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InventoryMovementPayload>[]
          }
          upsert: {
            args: Prisma.InventoryMovementUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InventoryMovementPayload>
          }
          aggregate: {
            args: Prisma.InventoryMovementAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateInventoryMovement>
          }
          groupBy: {
            args: Prisma.InventoryMovementGroupByArgs<ExtArgs>
            result: $Utils.Optional<InventoryMovementGroupByOutputType>[]
          }
          count: {
            args: Prisma.InventoryMovementCountArgs<ExtArgs>
            result: $Utils.Optional<InventoryMovementCountAggregateOutputType> | number
          }
        }
      }
      InventoryReservation: {
        payload: Prisma.$InventoryReservationPayload<ExtArgs>
        fields: Prisma.InventoryReservationFieldRefs
        operations: {
          findUnique: {
            args: Prisma.InventoryReservationFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InventoryReservationPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.InventoryReservationFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InventoryReservationPayload>
          }
          findFirst: {
            args: Prisma.InventoryReservationFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InventoryReservationPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.InventoryReservationFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InventoryReservationPayload>
          }
          findMany: {
            args: Prisma.InventoryReservationFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InventoryReservationPayload>[]
          }
          create: {
            args: Prisma.InventoryReservationCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InventoryReservationPayload>
          }
          createMany: {
            args: Prisma.InventoryReservationCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.InventoryReservationCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InventoryReservationPayload>[]
          }
          delete: {
            args: Prisma.InventoryReservationDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InventoryReservationPayload>
          }
          update: {
            args: Prisma.InventoryReservationUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InventoryReservationPayload>
          }
          deleteMany: {
            args: Prisma.InventoryReservationDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.InventoryReservationUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.InventoryReservationUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InventoryReservationPayload>[]
          }
          upsert: {
            args: Prisma.InventoryReservationUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InventoryReservationPayload>
          }
          aggregate: {
            args: Prisma.InventoryReservationAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateInventoryReservation>
          }
          groupBy: {
            args: Prisma.InventoryReservationGroupByArgs<ExtArgs>
            result: $Utils.Optional<InventoryReservationGroupByOutputType>[]
          }
          count: {
            args: Prisma.InventoryReservationCountArgs<ExtArgs>
            result: $Utils.Optional<InventoryReservationCountAggregateOutputType> | number
          }
        }
      }
    }
  } & {
    other: {
      payload: any
      operations: {
        $executeRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]],
          result: any
        }
        $executeRawUnsafe: {
          args: [query: string, ...values: any[]],
          result: any
        }
        $queryRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]],
          result: any
        }
        $queryRawUnsafe: {
          args: [query: string, ...values: any[]],
          result: any
        }
      }
    }
  }
  export const defineExtension: $Extensions.ExtendsHook<"define", Prisma.TypeMapCb, $Extensions.DefaultArgs>
  export type DefaultPrismaClient = PrismaClient
  export type ErrorFormat = 'pretty' | 'colorless' | 'minimal'
  export interface PrismaClientOptions {
    /**
     * @default "colorless"
     */
    errorFormat?: ErrorFormat
    /**
     * @example
     * ```
     * // Shorthand for `emit: 'stdout'`
     * log: ['query', 'info', 'warn', 'error']
     * 
     * // Emit as events only
     * log: [
     *   { emit: 'event', level: 'query' },
     *   { emit: 'event', level: 'info' },
     *   { emit: 'event', level: 'warn' }
     *   { emit: 'event', level: 'error' }
     * ]
     * 
     * / Emit as events and log to stdout
     * og: [
     *  { emit: 'stdout', level: 'query' },
     *  { emit: 'stdout', level: 'info' },
     *  { emit: 'stdout', level: 'warn' }
     *  { emit: 'stdout', level: 'error' }
     * 
     * ```
     * Read more in our [docs](https://pris.ly/d/logging).
     */
    log?: (LogLevel | LogDefinition)[]
    /**
     * The default values for transactionOptions
     * maxWait ?= 2000
     * timeout ?= 5000
     */
    transactionOptions?: {
      maxWait?: number
      timeout?: number
      isolationLevel?: Prisma.TransactionIsolationLevel
    }
    /**
     * Instance of a Driver Adapter, e.g., like one provided by `@prisma/adapter-planetscale`
     */
    adapter?: runtime.SqlDriverAdapterFactory
    /**
     * Prisma Accelerate URL allowing the client to connect through Accelerate instead of a direct database.
     */
    accelerateUrl?: string
    /**
     * Global configuration for omitting model fields by default.
     * 
     * @example
     * ```
     * const prisma = new PrismaClient({
     *   omit: {
     *     user: {
     *       password: true
     *     }
     *   }
     * })
     * ```
     */
    omit?: Prisma.GlobalOmitConfig
    /**
     * SQL commenter plugins that add metadata to SQL queries as comments.
     * Comments follow the sqlcommenter format: https://google.github.io/sqlcommenter/
     * 
     * @example
     * ```
     * const prisma = new PrismaClient({
     *   adapter,
     *   comments: [
     *     traceContext(),
     *     queryInsights(),
     *   ],
     * })
     * ```
     */
    comments?: runtime.SqlCommenterPlugin[]
  }
  export type GlobalOmitConfig = {
    product?: ProductOmit
    productVariant?: ProductVariantOmit
    packagingUnit?: PackagingUnitOmit
    stockLocation?: StockLocationOmit
    packagedStock?: PackagedStockOmit
    shelfStock?: ShelfStockOmit
    boutiqueColorCount?: BoutiqueColorCountOmit
    shipment?: ShipmentOmit
    shipmentLine?: ShipmentLineOmit
    inventoryMovement?: InventoryMovementOmit
    inventoryReservation?: InventoryReservationOmit
  }

  /* Types for Logging */
  export type LogLevel = 'info' | 'query' | 'warn' | 'error'
  export type LogDefinition = {
    level: LogLevel
    emit: 'stdout' | 'event'
  }

  export type CheckIsLogLevel<T> = T extends LogLevel ? T : never;

  export type GetLogType<T> = CheckIsLogLevel<
    T extends LogDefinition ? T['level'] : T
  >;

  export type GetEvents<T extends any[]> = T extends Array<LogLevel | LogDefinition>
    ? GetLogType<T[number]>
    : never;

  export type QueryEvent = {
    timestamp: Date
    query: string
    params: string
    duration: number
    target: string
  }

  export type LogEvent = {
    timestamp: Date
    message: string
    target: string
  }
  /* End Types for Logging */


  export type PrismaAction =
    | 'findUnique'
    | 'findUniqueOrThrow'
    | 'findMany'
    | 'findFirst'
    | 'findFirstOrThrow'
    | 'create'
    | 'createMany'
    | 'createManyAndReturn'
    | 'update'
    | 'updateMany'
    | 'updateManyAndReturn'
    | 'upsert'
    | 'delete'
    | 'deleteMany'
    | 'executeRaw'
    | 'queryRaw'
    | 'aggregate'
    | 'count'
    | 'runCommandRaw'
    | 'findRaw'
    | 'groupBy'

  // tested in getLogLevel.test.ts
  export function getLogLevel(log: Array<LogLevel | LogDefinition>): LogLevel | undefined;

  /**
   * `PrismaClient` proxy available in interactive transactions.
   */
  export type TransactionClient = Omit<Prisma.DefaultPrismaClient, runtime.ITXClientDenyList>

  export type Datasource = {
    url?: string
  }

  /**
   * Count Types
   */


  /**
   * Count Type ProductCountOutputType
   */

  export type ProductCountOutputType = {
    variants: number
    packagingUnits: number
    shipments: number
  }

  export type ProductCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    variants?: boolean | ProductCountOutputTypeCountVariantsArgs
    packagingUnits?: boolean | ProductCountOutputTypeCountPackagingUnitsArgs
    shipments?: boolean | ProductCountOutputTypeCountShipmentsArgs
  }

  // Custom InputTypes
  /**
   * ProductCountOutputType without action
   */
  export type ProductCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProductCountOutputType
     */
    select?: ProductCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * ProductCountOutputType without action
   */
  export type ProductCountOutputTypeCountVariantsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ProductVariantWhereInput
  }

  /**
   * ProductCountOutputType without action
   */
  export type ProductCountOutputTypeCountPackagingUnitsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: PackagingUnitWhereInput
  }

  /**
   * ProductCountOutputType without action
   */
  export type ProductCountOutputTypeCountShipmentsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ShipmentWhereInput
  }


  /**
   * Count Type ProductVariantCountOutputType
   */

  export type ProductVariantCountOutputType = {
    shelfStock: number
    packagedStock: number
    shipmentLines: number
    movements: number
    reservations: number
  }

  export type ProductVariantCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    shelfStock?: boolean | ProductVariantCountOutputTypeCountShelfStockArgs
    packagedStock?: boolean | ProductVariantCountOutputTypeCountPackagedStockArgs
    shipmentLines?: boolean | ProductVariantCountOutputTypeCountShipmentLinesArgs
    movements?: boolean | ProductVariantCountOutputTypeCountMovementsArgs
    reservations?: boolean | ProductVariantCountOutputTypeCountReservationsArgs
  }

  // Custom InputTypes
  /**
   * ProductVariantCountOutputType without action
   */
  export type ProductVariantCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProductVariantCountOutputType
     */
    select?: ProductVariantCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * ProductVariantCountOutputType without action
   */
  export type ProductVariantCountOutputTypeCountShelfStockArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ShelfStockWhereInput
  }

  /**
   * ProductVariantCountOutputType without action
   */
  export type ProductVariantCountOutputTypeCountPackagedStockArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: PackagedStockWhereInput
  }

  /**
   * ProductVariantCountOutputType without action
   */
  export type ProductVariantCountOutputTypeCountShipmentLinesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ShipmentLineWhereInput
  }

  /**
   * ProductVariantCountOutputType without action
   */
  export type ProductVariantCountOutputTypeCountMovementsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: InventoryMovementWhereInput
  }

  /**
   * ProductVariantCountOutputType without action
   */
  export type ProductVariantCountOutputTypeCountReservationsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: InventoryReservationWhereInput
  }


  /**
   * Count Type PackagingUnitCountOutputType
   */

  export type PackagingUnitCountOutputType = {
    childUnits: number
    packagedStock: number
    shipments: number
  }

  export type PackagingUnitCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    childUnits?: boolean | PackagingUnitCountOutputTypeCountChildUnitsArgs
    packagedStock?: boolean | PackagingUnitCountOutputTypeCountPackagedStockArgs
    shipments?: boolean | PackagingUnitCountOutputTypeCountShipmentsArgs
  }

  // Custom InputTypes
  /**
   * PackagingUnitCountOutputType without action
   */
  export type PackagingUnitCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PackagingUnitCountOutputType
     */
    select?: PackagingUnitCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * PackagingUnitCountOutputType without action
   */
  export type PackagingUnitCountOutputTypeCountChildUnitsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: PackagingUnitWhereInput
  }

  /**
   * PackagingUnitCountOutputType without action
   */
  export type PackagingUnitCountOutputTypeCountPackagedStockArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: PackagedStockWhereInput
  }

  /**
   * PackagingUnitCountOutputType without action
   */
  export type PackagingUnitCountOutputTypeCountShipmentsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ShipmentWhereInput
  }


  /**
   * Count Type StockLocationCountOutputType
   */

  export type StockLocationCountOutputType = {
    packagedStock: number
    shelfStock: number
    shipmentsIn: number
  }

  export type StockLocationCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    packagedStock?: boolean | StockLocationCountOutputTypeCountPackagedStockArgs
    shelfStock?: boolean | StockLocationCountOutputTypeCountShelfStockArgs
    shipmentsIn?: boolean | StockLocationCountOutputTypeCountShipmentsInArgs
  }

  // Custom InputTypes
  /**
   * StockLocationCountOutputType without action
   */
  export type StockLocationCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the StockLocationCountOutputType
     */
    select?: StockLocationCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * StockLocationCountOutputType without action
   */
  export type StockLocationCountOutputTypeCountPackagedStockArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: PackagedStockWhereInput
  }

  /**
   * StockLocationCountOutputType without action
   */
  export type StockLocationCountOutputTypeCountShelfStockArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ShelfStockWhereInput
  }

  /**
   * StockLocationCountOutputType without action
   */
  export type StockLocationCountOutputTypeCountShipmentsInArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ShipmentWhereInput
  }


  /**
   * Count Type ShelfStockCountOutputType
   */

  export type ShelfStockCountOutputType = {
    colorCounts: number
  }

  export type ShelfStockCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    colorCounts?: boolean | ShelfStockCountOutputTypeCountColorCountsArgs
  }

  // Custom InputTypes
  /**
   * ShelfStockCountOutputType without action
   */
  export type ShelfStockCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ShelfStockCountOutputType
     */
    select?: ShelfStockCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * ShelfStockCountOutputType without action
   */
  export type ShelfStockCountOutputTypeCountColorCountsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: BoutiqueColorCountWhereInput
  }


  /**
   * Count Type ShipmentCountOutputType
   */

  export type ShipmentCountOutputType = {
    lines: number
  }

  export type ShipmentCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    lines?: boolean | ShipmentCountOutputTypeCountLinesArgs
  }

  // Custom InputTypes
  /**
   * ShipmentCountOutputType without action
   */
  export type ShipmentCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ShipmentCountOutputType
     */
    select?: ShipmentCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * ShipmentCountOutputType without action
   */
  export type ShipmentCountOutputTypeCountLinesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ShipmentLineWhereInput
  }


  /**
   * Models
   */

  /**
   * Model Product
   */

  export type AggregateProduct = {
    _count: ProductCountAggregateOutputType | null
    _avg: ProductAvgAggregateOutputType | null
    _sum: ProductSumAggregateOutputType | null
    _min: ProductMinAggregateOutputType | null
    _max: ProductMaxAggregateOutputType | null
  }

  export type ProductAvgAggregateOutputType = {
    sizeRunMin: number | null
    sizeRunMax: number | null
  }

  export type ProductSumAggregateOutputType = {
    sizeRunMin: number | null
    sizeRunMax: number | null
  }

  export type ProductMinAggregateOutputType = {
    id: string | null
    name: string | null
    description: string | null
    status: $Enums.ProductStatus | null
    category: $Enums.ProductCategory | null
    sizeRunMin: number | null
    sizeRunMax: number | null
    pairingRuleApplies: boolean | null
    pairingLeniencyEnabled: boolean | null
    leniencyScope: $Enums.LeniencyScope | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type ProductMaxAggregateOutputType = {
    id: string | null
    name: string | null
    description: string | null
    status: $Enums.ProductStatus | null
    category: $Enums.ProductCategory | null
    sizeRunMin: number | null
    sizeRunMax: number | null
    pairingRuleApplies: boolean | null
    pairingLeniencyEnabled: boolean | null
    leniencyScope: $Enums.LeniencyScope | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type ProductCountAggregateOutputType = {
    id: number
    name: number
    description: number
    status: number
    category: number
    sizeRunMin: number
    sizeRunMax: number
    pairingRuleApplies: number
    pairingLeniencyEnabled: number
    leniencyScope: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type ProductAvgAggregateInputType = {
    sizeRunMin?: true
    sizeRunMax?: true
  }

  export type ProductSumAggregateInputType = {
    sizeRunMin?: true
    sizeRunMax?: true
  }

  export type ProductMinAggregateInputType = {
    id?: true
    name?: true
    description?: true
    status?: true
    category?: true
    sizeRunMin?: true
    sizeRunMax?: true
    pairingRuleApplies?: true
    pairingLeniencyEnabled?: true
    leniencyScope?: true
    createdAt?: true
    updatedAt?: true
  }

  export type ProductMaxAggregateInputType = {
    id?: true
    name?: true
    description?: true
    status?: true
    category?: true
    sizeRunMin?: true
    sizeRunMax?: true
    pairingRuleApplies?: true
    pairingLeniencyEnabled?: true
    leniencyScope?: true
    createdAt?: true
    updatedAt?: true
  }

  export type ProductCountAggregateInputType = {
    id?: true
    name?: true
    description?: true
    status?: true
    category?: true
    sizeRunMin?: true
    sizeRunMax?: true
    pairingRuleApplies?: true
    pairingLeniencyEnabled?: true
    leniencyScope?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type ProductAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Product to aggregate.
     */
    where?: ProductWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Products to fetch.
     */
    orderBy?: ProductOrderByWithRelationInput | ProductOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: ProductWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Products from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Products.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Products
    **/
    _count?: true | ProductCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: ProductAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: ProductSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: ProductMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: ProductMaxAggregateInputType
  }

  export type GetProductAggregateType<T extends ProductAggregateArgs> = {
        [P in keyof T & keyof AggregateProduct]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateProduct[P]>
      : GetScalarType<T[P], AggregateProduct[P]>
  }




  export type ProductGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ProductWhereInput
    orderBy?: ProductOrderByWithAggregationInput | ProductOrderByWithAggregationInput[]
    by: ProductScalarFieldEnum[] | ProductScalarFieldEnum
    having?: ProductScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: ProductCountAggregateInputType | true
    _avg?: ProductAvgAggregateInputType
    _sum?: ProductSumAggregateInputType
    _min?: ProductMinAggregateInputType
    _max?: ProductMaxAggregateInputType
  }

  export type ProductGroupByOutputType = {
    id: string
    name: string
    description: string | null
    status: $Enums.ProductStatus
    category: $Enums.ProductCategory
    sizeRunMin: number | null
    sizeRunMax: number | null
    pairingRuleApplies: boolean
    pairingLeniencyEnabled: boolean
    leniencyScope: $Enums.LeniencyScope
    createdAt: Date
    updatedAt: Date
    _count: ProductCountAggregateOutputType | null
    _avg: ProductAvgAggregateOutputType | null
    _sum: ProductSumAggregateOutputType | null
    _min: ProductMinAggregateOutputType | null
    _max: ProductMaxAggregateOutputType | null
  }

  type GetProductGroupByPayload<T extends ProductGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<ProductGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof ProductGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], ProductGroupByOutputType[P]>
            : GetScalarType<T[P], ProductGroupByOutputType[P]>
        }
      >
    >


  export type ProductSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    description?: boolean
    status?: boolean
    category?: boolean
    sizeRunMin?: boolean
    sizeRunMax?: boolean
    pairingRuleApplies?: boolean
    pairingLeniencyEnabled?: boolean
    leniencyScope?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    variants?: boolean | Product$variantsArgs<ExtArgs>
    packagingUnits?: boolean | Product$packagingUnitsArgs<ExtArgs>
    shipments?: boolean | Product$shipmentsArgs<ExtArgs>
    _count?: boolean | ProductCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["product"]>

  export type ProductSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    description?: boolean
    status?: boolean
    category?: boolean
    sizeRunMin?: boolean
    sizeRunMax?: boolean
    pairingRuleApplies?: boolean
    pairingLeniencyEnabled?: boolean
    leniencyScope?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["product"]>

  export type ProductSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    description?: boolean
    status?: boolean
    category?: boolean
    sizeRunMin?: boolean
    sizeRunMax?: boolean
    pairingRuleApplies?: boolean
    pairingLeniencyEnabled?: boolean
    leniencyScope?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["product"]>

  export type ProductSelectScalar = {
    id?: boolean
    name?: boolean
    description?: boolean
    status?: boolean
    category?: boolean
    sizeRunMin?: boolean
    sizeRunMax?: boolean
    pairingRuleApplies?: boolean
    pairingLeniencyEnabled?: boolean
    leniencyScope?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type ProductOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "name" | "description" | "status" | "category" | "sizeRunMin" | "sizeRunMax" | "pairingRuleApplies" | "pairingLeniencyEnabled" | "leniencyScope" | "createdAt" | "updatedAt", ExtArgs["result"]["product"]>
  export type ProductInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    variants?: boolean | Product$variantsArgs<ExtArgs>
    packagingUnits?: boolean | Product$packagingUnitsArgs<ExtArgs>
    shipments?: boolean | Product$shipmentsArgs<ExtArgs>
    _count?: boolean | ProductCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type ProductIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}
  export type ProductIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $ProductPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Product"
    objects: {
      variants: Prisma.$ProductVariantPayload<ExtArgs>[]
      packagingUnits: Prisma.$PackagingUnitPayload<ExtArgs>[]
      shipments: Prisma.$ShipmentPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      name: string
      description: string | null
      status: $Enums.ProductStatus
      category: $Enums.ProductCategory
      sizeRunMin: number | null
      sizeRunMax: number | null
      pairingRuleApplies: boolean
      pairingLeniencyEnabled: boolean
      leniencyScope: $Enums.LeniencyScope
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["product"]>
    composites: {}
  }

  type ProductGetPayload<S extends boolean | null | undefined | ProductDefaultArgs> = $Result.GetResult<Prisma.$ProductPayload, S>

  type ProductCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<ProductFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: ProductCountAggregateInputType | true
    }

  export interface ProductDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Product'], meta: { name: 'Product' } }
    /**
     * Find zero or one Product that matches the filter.
     * @param {ProductFindUniqueArgs} args - Arguments to find a Product
     * @example
     * // Get one Product
     * const product = await prisma.product.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends ProductFindUniqueArgs>(args: SelectSubset<T, ProductFindUniqueArgs<ExtArgs>>): Prisma__ProductClient<$Result.GetResult<Prisma.$ProductPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Product that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {ProductFindUniqueOrThrowArgs} args - Arguments to find a Product
     * @example
     * // Get one Product
     * const product = await prisma.product.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends ProductFindUniqueOrThrowArgs>(args: SelectSubset<T, ProductFindUniqueOrThrowArgs<ExtArgs>>): Prisma__ProductClient<$Result.GetResult<Prisma.$ProductPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Product that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProductFindFirstArgs} args - Arguments to find a Product
     * @example
     * // Get one Product
     * const product = await prisma.product.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends ProductFindFirstArgs>(args?: SelectSubset<T, ProductFindFirstArgs<ExtArgs>>): Prisma__ProductClient<$Result.GetResult<Prisma.$ProductPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Product that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProductFindFirstOrThrowArgs} args - Arguments to find a Product
     * @example
     * // Get one Product
     * const product = await prisma.product.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends ProductFindFirstOrThrowArgs>(args?: SelectSubset<T, ProductFindFirstOrThrowArgs<ExtArgs>>): Prisma__ProductClient<$Result.GetResult<Prisma.$ProductPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Products that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProductFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Products
     * const products = await prisma.product.findMany()
     * 
     * // Get first 10 Products
     * const products = await prisma.product.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const productWithIdOnly = await prisma.product.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends ProductFindManyArgs>(args?: SelectSubset<T, ProductFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ProductPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Product.
     * @param {ProductCreateArgs} args - Arguments to create a Product.
     * @example
     * // Create one Product
     * const Product = await prisma.product.create({
     *   data: {
     *     // ... data to create a Product
     *   }
     * })
     * 
     */
    create<T extends ProductCreateArgs>(args: SelectSubset<T, ProductCreateArgs<ExtArgs>>): Prisma__ProductClient<$Result.GetResult<Prisma.$ProductPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Products.
     * @param {ProductCreateManyArgs} args - Arguments to create many Products.
     * @example
     * // Create many Products
     * const product = await prisma.product.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends ProductCreateManyArgs>(args?: SelectSubset<T, ProductCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Products and returns the data saved in the database.
     * @param {ProductCreateManyAndReturnArgs} args - Arguments to create many Products.
     * @example
     * // Create many Products
     * const product = await prisma.product.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Products and only return the `id`
     * const productWithIdOnly = await prisma.product.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends ProductCreateManyAndReturnArgs>(args?: SelectSubset<T, ProductCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ProductPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Product.
     * @param {ProductDeleteArgs} args - Arguments to delete one Product.
     * @example
     * // Delete one Product
     * const Product = await prisma.product.delete({
     *   where: {
     *     // ... filter to delete one Product
     *   }
     * })
     * 
     */
    delete<T extends ProductDeleteArgs>(args: SelectSubset<T, ProductDeleteArgs<ExtArgs>>): Prisma__ProductClient<$Result.GetResult<Prisma.$ProductPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Product.
     * @param {ProductUpdateArgs} args - Arguments to update one Product.
     * @example
     * // Update one Product
     * const product = await prisma.product.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends ProductUpdateArgs>(args: SelectSubset<T, ProductUpdateArgs<ExtArgs>>): Prisma__ProductClient<$Result.GetResult<Prisma.$ProductPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Products.
     * @param {ProductDeleteManyArgs} args - Arguments to filter Products to delete.
     * @example
     * // Delete a few Products
     * const { count } = await prisma.product.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends ProductDeleteManyArgs>(args?: SelectSubset<T, ProductDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Products.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProductUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Products
     * const product = await prisma.product.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends ProductUpdateManyArgs>(args: SelectSubset<T, ProductUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Products and returns the data updated in the database.
     * @param {ProductUpdateManyAndReturnArgs} args - Arguments to update many Products.
     * @example
     * // Update many Products
     * const product = await prisma.product.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Products and only return the `id`
     * const productWithIdOnly = await prisma.product.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends ProductUpdateManyAndReturnArgs>(args: SelectSubset<T, ProductUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ProductPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Product.
     * @param {ProductUpsertArgs} args - Arguments to update or create a Product.
     * @example
     * // Update or create a Product
     * const product = await prisma.product.upsert({
     *   create: {
     *     // ... data to create a Product
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Product we want to update
     *   }
     * })
     */
    upsert<T extends ProductUpsertArgs>(args: SelectSubset<T, ProductUpsertArgs<ExtArgs>>): Prisma__ProductClient<$Result.GetResult<Prisma.$ProductPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Products.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProductCountArgs} args - Arguments to filter Products to count.
     * @example
     * // Count the number of Products
     * const count = await prisma.product.count({
     *   where: {
     *     // ... the filter for the Products we want to count
     *   }
     * })
    **/
    count<T extends ProductCountArgs>(
      args?: Subset<T, ProductCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], ProductCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Product.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProductAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends ProductAggregateArgs>(args: Subset<T, ProductAggregateArgs>): Prisma.PrismaPromise<GetProductAggregateType<T>>

    /**
     * Group by Product.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProductGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends ProductGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: ProductGroupByArgs['orderBy'] }
        : { orderBy?: ProductGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, ProductGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetProductGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Product model
   */
  readonly fields: ProductFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Product.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__ProductClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    variants<T extends Product$variantsArgs<ExtArgs> = {}>(args?: Subset<T, Product$variantsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ProductVariantPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    packagingUnits<T extends Product$packagingUnitsArgs<ExtArgs> = {}>(args?: Subset<T, Product$packagingUnitsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PackagingUnitPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    shipments<T extends Product$shipmentsArgs<ExtArgs> = {}>(args?: Subset<T, Product$shipmentsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ShipmentPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Product model
   */
  interface ProductFieldRefs {
    readonly id: FieldRef<"Product", 'String'>
    readonly name: FieldRef<"Product", 'String'>
    readonly description: FieldRef<"Product", 'String'>
    readonly status: FieldRef<"Product", 'ProductStatus'>
    readonly category: FieldRef<"Product", 'ProductCategory'>
    readonly sizeRunMin: FieldRef<"Product", 'Int'>
    readonly sizeRunMax: FieldRef<"Product", 'Int'>
    readonly pairingRuleApplies: FieldRef<"Product", 'Boolean'>
    readonly pairingLeniencyEnabled: FieldRef<"Product", 'Boolean'>
    readonly leniencyScope: FieldRef<"Product", 'LeniencyScope'>
    readonly createdAt: FieldRef<"Product", 'DateTime'>
    readonly updatedAt: FieldRef<"Product", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * Product findUnique
   */
  export type ProductFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Product
     */
    select?: ProductSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Product
     */
    omit?: ProductOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProductInclude<ExtArgs> | null
    /**
     * Filter, which Product to fetch.
     */
    where: ProductWhereUniqueInput
  }

  /**
   * Product findUniqueOrThrow
   */
  export type ProductFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Product
     */
    select?: ProductSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Product
     */
    omit?: ProductOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProductInclude<ExtArgs> | null
    /**
     * Filter, which Product to fetch.
     */
    where: ProductWhereUniqueInput
  }

  /**
   * Product findFirst
   */
  export type ProductFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Product
     */
    select?: ProductSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Product
     */
    omit?: ProductOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProductInclude<ExtArgs> | null
    /**
     * Filter, which Product to fetch.
     */
    where?: ProductWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Products to fetch.
     */
    orderBy?: ProductOrderByWithRelationInput | ProductOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Products.
     */
    cursor?: ProductWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Products from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Products.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Products.
     */
    distinct?: ProductScalarFieldEnum | ProductScalarFieldEnum[]
  }

  /**
   * Product findFirstOrThrow
   */
  export type ProductFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Product
     */
    select?: ProductSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Product
     */
    omit?: ProductOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProductInclude<ExtArgs> | null
    /**
     * Filter, which Product to fetch.
     */
    where?: ProductWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Products to fetch.
     */
    orderBy?: ProductOrderByWithRelationInput | ProductOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Products.
     */
    cursor?: ProductWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Products from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Products.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Products.
     */
    distinct?: ProductScalarFieldEnum | ProductScalarFieldEnum[]
  }

  /**
   * Product findMany
   */
  export type ProductFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Product
     */
    select?: ProductSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Product
     */
    omit?: ProductOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProductInclude<ExtArgs> | null
    /**
     * Filter, which Products to fetch.
     */
    where?: ProductWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Products to fetch.
     */
    orderBy?: ProductOrderByWithRelationInput | ProductOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Products.
     */
    cursor?: ProductWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Products from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Products.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Products.
     */
    distinct?: ProductScalarFieldEnum | ProductScalarFieldEnum[]
  }

  /**
   * Product create
   */
  export type ProductCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Product
     */
    select?: ProductSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Product
     */
    omit?: ProductOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProductInclude<ExtArgs> | null
    /**
     * The data needed to create a Product.
     */
    data: XOR<ProductCreateInput, ProductUncheckedCreateInput>
  }

  /**
   * Product createMany
   */
  export type ProductCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Products.
     */
    data: ProductCreateManyInput | ProductCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Product createManyAndReturn
   */
  export type ProductCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Product
     */
    select?: ProductSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Product
     */
    omit?: ProductOmit<ExtArgs> | null
    /**
     * The data used to create many Products.
     */
    data: ProductCreateManyInput | ProductCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Product update
   */
  export type ProductUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Product
     */
    select?: ProductSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Product
     */
    omit?: ProductOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProductInclude<ExtArgs> | null
    /**
     * The data needed to update a Product.
     */
    data: XOR<ProductUpdateInput, ProductUncheckedUpdateInput>
    /**
     * Choose, which Product to update.
     */
    where: ProductWhereUniqueInput
  }

  /**
   * Product updateMany
   */
  export type ProductUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Products.
     */
    data: XOR<ProductUpdateManyMutationInput, ProductUncheckedUpdateManyInput>
    /**
     * Filter which Products to update
     */
    where?: ProductWhereInput
    /**
     * Limit how many Products to update.
     */
    limit?: number
  }

  /**
   * Product updateManyAndReturn
   */
  export type ProductUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Product
     */
    select?: ProductSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Product
     */
    omit?: ProductOmit<ExtArgs> | null
    /**
     * The data used to update Products.
     */
    data: XOR<ProductUpdateManyMutationInput, ProductUncheckedUpdateManyInput>
    /**
     * Filter which Products to update
     */
    where?: ProductWhereInput
    /**
     * Limit how many Products to update.
     */
    limit?: number
  }

  /**
   * Product upsert
   */
  export type ProductUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Product
     */
    select?: ProductSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Product
     */
    omit?: ProductOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProductInclude<ExtArgs> | null
    /**
     * The filter to search for the Product to update in case it exists.
     */
    where: ProductWhereUniqueInput
    /**
     * In case the Product found by the `where` argument doesn't exist, create a new Product with this data.
     */
    create: XOR<ProductCreateInput, ProductUncheckedCreateInput>
    /**
     * In case the Product was found with the provided `where` argument, update it with this data.
     */
    update: XOR<ProductUpdateInput, ProductUncheckedUpdateInput>
  }

  /**
   * Product delete
   */
  export type ProductDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Product
     */
    select?: ProductSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Product
     */
    omit?: ProductOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProductInclude<ExtArgs> | null
    /**
     * Filter which Product to delete.
     */
    where: ProductWhereUniqueInput
  }

  /**
   * Product deleteMany
   */
  export type ProductDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Products to delete
     */
    where?: ProductWhereInput
    /**
     * Limit how many Products to delete.
     */
    limit?: number
  }

  /**
   * Product.variants
   */
  export type Product$variantsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProductVariant
     */
    select?: ProductVariantSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProductVariant
     */
    omit?: ProductVariantOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProductVariantInclude<ExtArgs> | null
    where?: ProductVariantWhereInput
    orderBy?: ProductVariantOrderByWithRelationInput | ProductVariantOrderByWithRelationInput[]
    cursor?: ProductVariantWhereUniqueInput
    take?: number
    skip?: number
    distinct?: ProductVariantScalarFieldEnum | ProductVariantScalarFieldEnum[]
  }

  /**
   * Product.packagingUnits
   */
  export type Product$packagingUnitsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PackagingUnit
     */
    select?: PackagingUnitSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PackagingUnit
     */
    omit?: PackagingUnitOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PackagingUnitInclude<ExtArgs> | null
    where?: PackagingUnitWhereInput
    orderBy?: PackagingUnitOrderByWithRelationInput | PackagingUnitOrderByWithRelationInput[]
    cursor?: PackagingUnitWhereUniqueInput
    take?: number
    skip?: number
    distinct?: PackagingUnitScalarFieldEnum | PackagingUnitScalarFieldEnum[]
  }

  /**
   * Product.shipments
   */
  export type Product$shipmentsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Shipment
     */
    select?: ShipmentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Shipment
     */
    omit?: ShipmentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ShipmentInclude<ExtArgs> | null
    where?: ShipmentWhereInput
    orderBy?: ShipmentOrderByWithRelationInput | ShipmentOrderByWithRelationInput[]
    cursor?: ShipmentWhereUniqueInput
    take?: number
    skip?: number
    distinct?: ShipmentScalarFieldEnum | ShipmentScalarFieldEnum[]
  }

  /**
   * Product without action
   */
  export type ProductDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Product
     */
    select?: ProductSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Product
     */
    omit?: ProductOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProductInclude<ExtArgs> | null
  }


  /**
   * Model ProductVariant
   */

  export type AggregateProductVariant = {
    _count: ProductVariantCountAggregateOutputType | null
    _avg: ProductVariantAvgAggregateOutputType | null
    _sum: ProductVariantSumAggregateOutputType | null
    _min: ProductVariantMinAggregateOutputType | null
    _max: ProductVariantMaxAggregateOutputType | null
  }

  export type ProductVariantAvgAggregateOutputType = {
    price: Decimal | null
  }

  export type ProductVariantSumAggregateOutputType = {
    price: Decimal | null
  }

  export type ProductVariantMinAggregateOutputType = {
    id: string | null
    productId: string | null
    sku: string | null
    size: string | null
    price: Decimal | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type ProductVariantMaxAggregateOutputType = {
    id: string | null
    productId: string | null
    sku: string | null
    size: string | null
    price: Decimal | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type ProductVariantCountAggregateOutputType = {
    id: number
    productId: number
    sku: number
    size: number
    price: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type ProductVariantAvgAggregateInputType = {
    price?: true
  }

  export type ProductVariantSumAggregateInputType = {
    price?: true
  }

  export type ProductVariantMinAggregateInputType = {
    id?: true
    productId?: true
    sku?: true
    size?: true
    price?: true
    createdAt?: true
    updatedAt?: true
  }

  export type ProductVariantMaxAggregateInputType = {
    id?: true
    productId?: true
    sku?: true
    size?: true
    price?: true
    createdAt?: true
    updatedAt?: true
  }

  export type ProductVariantCountAggregateInputType = {
    id?: true
    productId?: true
    sku?: true
    size?: true
    price?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type ProductVariantAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which ProductVariant to aggregate.
     */
    where?: ProductVariantWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ProductVariants to fetch.
     */
    orderBy?: ProductVariantOrderByWithRelationInput | ProductVariantOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: ProductVariantWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ProductVariants from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ProductVariants.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned ProductVariants
    **/
    _count?: true | ProductVariantCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: ProductVariantAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: ProductVariantSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: ProductVariantMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: ProductVariantMaxAggregateInputType
  }

  export type GetProductVariantAggregateType<T extends ProductVariantAggregateArgs> = {
        [P in keyof T & keyof AggregateProductVariant]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateProductVariant[P]>
      : GetScalarType<T[P], AggregateProductVariant[P]>
  }




  export type ProductVariantGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ProductVariantWhereInput
    orderBy?: ProductVariantOrderByWithAggregationInput | ProductVariantOrderByWithAggregationInput[]
    by: ProductVariantScalarFieldEnum[] | ProductVariantScalarFieldEnum
    having?: ProductVariantScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: ProductVariantCountAggregateInputType | true
    _avg?: ProductVariantAvgAggregateInputType
    _sum?: ProductVariantSumAggregateInputType
    _min?: ProductVariantMinAggregateInputType
    _max?: ProductVariantMaxAggregateInputType
  }

  export type ProductVariantGroupByOutputType = {
    id: string
    productId: string
    sku: string
    size: string
    price: Decimal
    createdAt: Date
    updatedAt: Date
    _count: ProductVariantCountAggregateOutputType | null
    _avg: ProductVariantAvgAggregateOutputType | null
    _sum: ProductVariantSumAggregateOutputType | null
    _min: ProductVariantMinAggregateOutputType | null
    _max: ProductVariantMaxAggregateOutputType | null
  }

  type GetProductVariantGroupByPayload<T extends ProductVariantGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<ProductVariantGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof ProductVariantGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], ProductVariantGroupByOutputType[P]>
            : GetScalarType<T[P], ProductVariantGroupByOutputType[P]>
        }
      >
    >


  export type ProductVariantSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    productId?: boolean
    sku?: boolean
    size?: boolean
    price?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    product?: boolean | ProductDefaultArgs<ExtArgs>
    shelfStock?: boolean | ProductVariant$shelfStockArgs<ExtArgs>
    packagedStock?: boolean | ProductVariant$packagedStockArgs<ExtArgs>
    shipmentLines?: boolean | ProductVariant$shipmentLinesArgs<ExtArgs>
    movements?: boolean | ProductVariant$movementsArgs<ExtArgs>
    reservations?: boolean | ProductVariant$reservationsArgs<ExtArgs>
    _count?: boolean | ProductVariantCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["productVariant"]>

  export type ProductVariantSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    productId?: boolean
    sku?: boolean
    size?: boolean
    price?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    product?: boolean | ProductDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["productVariant"]>

  export type ProductVariantSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    productId?: boolean
    sku?: boolean
    size?: boolean
    price?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    product?: boolean | ProductDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["productVariant"]>

  export type ProductVariantSelectScalar = {
    id?: boolean
    productId?: boolean
    sku?: boolean
    size?: boolean
    price?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type ProductVariantOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "productId" | "sku" | "size" | "price" | "createdAt" | "updatedAt", ExtArgs["result"]["productVariant"]>
  export type ProductVariantInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    product?: boolean | ProductDefaultArgs<ExtArgs>
    shelfStock?: boolean | ProductVariant$shelfStockArgs<ExtArgs>
    packagedStock?: boolean | ProductVariant$packagedStockArgs<ExtArgs>
    shipmentLines?: boolean | ProductVariant$shipmentLinesArgs<ExtArgs>
    movements?: boolean | ProductVariant$movementsArgs<ExtArgs>
    reservations?: boolean | ProductVariant$reservationsArgs<ExtArgs>
    _count?: boolean | ProductVariantCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type ProductVariantIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    product?: boolean | ProductDefaultArgs<ExtArgs>
  }
  export type ProductVariantIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    product?: boolean | ProductDefaultArgs<ExtArgs>
  }

  export type $ProductVariantPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "ProductVariant"
    objects: {
      product: Prisma.$ProductPayload<ExtArgs>
      shelfStock: Prisma.$ShelfStockPayload<ExtArgs>[]
      packagedStock: Prisma.$PackagedStockPayload<ExtArgs>[]
      shipmentLines: Prisma.$ShipmentLinePayload<ExtArgs>[]
      movements: Prisma.$InventoryMovementPayload<ExtArgs>[]
      reservations: Prisma.$InventoryReservationPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      productId: string
      sku: string
      size: string
      price: Prisma.Decimal
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["productVariant"]>
    composites: {}
  }

  type ProductVariantGetPayload<S extends boolean | null | undefined | ProductVariantDefaultArgs> = $Result.GetResult<Prisma.$ProductVariantPayload, S>

  type ProductVariantCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<ProductVariantFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: ProductVariantCountAggregateInputType | true
    }

  export interface ProductVariantDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['ProductVariant'], meta: { name: 'ProductVariant' } }
    /**
     * Find zero or one ProductVariant that matches the filter.
     * @param {ProductVariantFindUniqueArgs} args - Arguments to find a ProductVariant
     * @example
     * // Get one ProductVariant
     * const productVariant = await prisma.productVariant.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends ProductVariantFindUniqueArgs>(args: SelectSubset<T, ProductVariantFindUniqueArgs<ExtArgs>>): Prisma__ProductVariantClient<$Result.GetResult<Prisma.$ProductVariantPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one ProductVariant that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {ProductVariantFindUniqueOrThrowArgs} args - Arguments to find a ProductVariant
     * @example
     * // Get one ProductVariant
     * const productVariant = await prisma.productVariant.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends ProductVariantFindUniqueOrThrowArgs>(args: SelectSubset<T, ProductVariantFindUniqueOrThrowArgs<ExtArgs>>): Prisma__ProductVariantClient<$Result.GetResult<Prisma.$ProductVariantPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first ProductVariant that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProductVariantFindFirstArgs} args - Arguments to find a ProductVariant
     * @example
     * // Get one ProductVariant
     * const productVariant = await prisma.productVariant.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends ProductVariantFindFirstArgs>(args?: SelectSubset<T, ProductVariantFindFirstArgs<ExtArgs>>): Prisma__ProductVariantClient<$Result.GetResult<Prisma.$ProductVariantPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first ProductVariant that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProductVariantFindFirstOrThrowArgs} args - Arguments to find a ProductVariant
     * @example
     * // Get one ProductVariant
     * const productVariant = await prisma.productVariant.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends ProductVariantFindFirstOrThrowArgs>(args?: SelectSubset<T, ProductVariantFindFirstOrThrowArgs<ExtArgs>>): Prisma__ProductVariantClient<$Result.GetResult<Prisma.$ProductVariantPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more ProductVariants that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProductVariantFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all ProductVariants
     * const productVariants = await prisma.productVariant.findMany()
     * 
     * // Get first 10 ProductVariants
     * const productVariants = await prisma.productVariant.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const productVariantWithIdOnly = await prisma.productVariant.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends ProductVariantFindManyArgs>(args?: SelectSubset<T, ProductVariantFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ProductVariantPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a ProductVariant.
     * @param {ProductVariantCreateArgs} args - Arguments to create a ProductVariant.
     * @example
     * // Create one ProductVariant
     * const ProductVariant = await prisma.productVariant.create({
     *   data: {
     *     // ... data to create a ProductVariant
     *   }
     * })
     * 
     */
    create<T extends ProductVariantCreateArgs>(args: SelectSubset<T, ProductVariantCreateArgs<ExtArgs>>): Prisma__ProductVariantClient<$Result.GetResult<Prisma.$ProductVariantPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many ProductVariants.
     * @param {ProductVariantCreateManyArgs} args - Arguments to create many ProductVariants.
     * @example
     * // Create many ProductVariants
     * const productVariant = await prisma.productVariant.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends ProductVariantCreateManyArgs>(args?: SelectSubset<T, ProductVariantCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many ProductVariants and returns the data saved in the database.
     * @param {ProductVariantCreateManyAndReturnArgs} args - Arguments to create many ProductVariants.
     * @example
     * // Create many ProductVariants
     * const productVariant = await prisma.productVariant.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many ProductVariants and only return the `id`
     * const productVariantWithIdOnly = await prisma.productVariant.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends ProductVariantCreateManyAndReturnArgs>(args?: SelectSubset<T, ProductVariantCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ProductVariantPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a ProductVariant.
     * @param {ProductVariantDeleteArgs} args - Arguments to delete one ProductVariant.
     * @example
     * // Delete one ProductVariant
     * const ProductVariant = await prisma.productVariant.delete({
     *   where: {
     *     // ... filter to delete one ProductVariant
     *   }
     * })
     * 
     */
    delete<T extends ProductVariantDeleteArgs>(args: SelectSubset<T, ProductVariantDeleteArgs<ExtArgs>>): Prisma__ProductVariantClient<$Result.GetResult<Prisma.$ProductVariantPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one ProductVariant.
     * @param {ProductVariantUpdateArgs} args - Arguments to update one ProductVariant.
     * @example
     * // Update one ProductVariant
     * const productVariant = await prisma.productVariant.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends ProductVariantUpdateArgs>(args: SelectSubset<T, ProductVariantUpdateArgs<ExtArgs>>): Prisma__ProductVariantClient<$Result.GetResult<Prisma.$ProductVariantPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more ProductVariants.
     * @param {ProductVariantDeleteManyArgs} args - Arguments to filter ProductVariants to delete.
     * @example
     * // Delete a few ProductVariants
     * const { count } = await prisma.productVariant.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends ProductVariantDeleteManyArgs>(args?: SelectSubset<T, ProductVariantDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more ProductVariants.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProductVariantUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many ProductVariants
     * const productVariant = await prisma.productVariant.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends ProductVariantUpdateManyArgs>(args: SelectSubset<T, ProductVariantUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more ProductVariants and returns the data updated in the database.
     * @param {ProductVariantUpdateManyAndReturnArgs} args - Arguments to update many ProductVariants.
     * @example
     * // Update many ProductVariants
     * const productVariant = await prisma.productVariant.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more ProductVariants and only return the `id`
     * const productVariantWithIdOnly = await prisma.productVariant.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends ProductVariantUpdateManyAndReturnArgs>(args: SelectSubset<T, ProductVariantUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ProductVariantPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one ProductVariant.
     * @param {ProductVariantUpsertArgs} args - Arguments to update or create a ProductVariant.
     * @example
     * // Update or create a ProductVariant
     * const productVariant = await prisma.productVariant.upsert({
     *   create: {
     *     // ... data to create a ProductVariant
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the ProductVariant we want to update
     *   }
     * })
     */
    upsert<T extends ProductVariantUpsertArgs>(args: SelectSubset<T, ProductVariantUpsertArgs<ExtArgs>>): Prisma__ProductVariantClient<$Result.GetResult<Prisma.$ProductVariantPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of ProductVariants.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProductVariantCountArgs} args - Arguments to filter ProductVariants to count.
     * @example
     * // Count the number of ProductVariants
     * const count = await prisma.productVariant.count({
     *   where: {
     *     // ... the filter for the ProductVariants we want to count
     *   }
     * })
    **/
    count<T extends ProductVariantCountArgs>(
      args?: Subset<T, ProductVariantCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], ProductVariantCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a ProductVariant.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProductVariantAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends ProductVariantAggregateArgs>(args: Subset<T, ProductVariantAggregateArgs>): Prisma.PrismaPromise<GetProductVariantAggregateType<T>>

    /**
     * Group by ProductVariant.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProductVariantGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends ProductVariantGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: ProductVariantGroupByArgs['orderBy'] }
        : { orderBy?: ProductVariantGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, ProductVariantGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetProductVariantGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the ProductVariant model
   */
  readonly fields: ProductVariantFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for ProductVariant.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__ProductVariantClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    product<T extends ProductDefaultArgs<ExtArgs> = {}>(args?: Subset<T, ProductDefaultArgs<ExtArgs>>): Prisma__ProductClient<$Result.GetResult<Prisma.$ProductPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    shelfStock<T extends ProductVariant$shelfStockArgs<ExtArgs> = {}>(args?: Subset<T, ProductVariant$shelfStockArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ShelfStockPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    packagedStock<T extends ProductVariant$packagedStockArgs<ExtArgs> = {}>(args?: Subset<T, ProductVariant$packagedStockArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PackagedStockPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    shipmentLines<T extends ProductVariant$shipmentLinesArgs<ExtArgs> = {}>(args?: Subset<T, ProductVariant$shipmentLinesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ShipmentLinePayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    movements<T extends ProductVariant$movementsArgs<ExtArgs> = {}>(args?: Subset<T, ProductVariant$movementsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$InventoryMovementPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    reservations<T extends ProductVariant$reservationsArgs<ExtArgs> = {}>(args?: Subset<T, ProductVariant$reservationsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$InventoryReservationPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the ProductVariant model
   */
  interface ProductVariantFieldRefs {
    readonly id: FieldRef<"ProductVariant", 'String'>
    readonly productId: FieldRef<"ProductVariant", 'String'>
    readonly sku: FieldRef<"ProductVariant", 'String'>
    readonly size: FieldRef<"ProductVariant", 'String'>
    readonly price: FieldRef<"ProductVariant", 'Decimal'>
    readonly createdAt: FieldRef<"ProductVariant", 'DateTime'>
    readonly updatedAt: FieldRef<"ProductVariant", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * ProductVariant findUnique
   */
  export type ProductVariantFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProductVariant
     */
    select?: ProductVariantSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProductVariant
     */
    omit?: ProductVariantOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProductVariantInclude<ExtArgs> | null
    /**
     * Filter, which ProductVariant to fetch.
     */
    where: ProductVariantWhereUniqueInput
  }

  /**
   * ProductVariant findUniqueOrThrow
   */
  export type ProductVariantFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProductVariant
     */
    select?: ProductVariantSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProductVariant
     */
    omit?: ProductVariantOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProductVariantInclude<ExtArgs> | null
    /**
     * Filter, which ProductVariant to fetch.
     */
    where: ProductVariantWhereUniqueInput
  }

  /**
   * ProductVariant findFirst
   */
  export type ProductVariantFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProductVariant
     */
    select?: ProductVariantSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProductVariant
     */
    omit?: ProductVariantOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProductVariantInclude<ExtArgs> | null
    /**
     * Filter, which ProductVariant to fetch.
     */
    where?: ProductVariantWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ProductVariants to fetch.
     */
    orderBy?: ProductVariantOrderByWithRelationInput | ProductVariantOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for ProductVariants.
     */
    cursor?: ProductVariantWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ProductVariants from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ProductVariants.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ProductVariants.
     */
    distinct?: ProductVariantScalarFieldEnum | ProductVariantScalarFieldEnum[]
  }

  /**
   * ProductVariant findFirstOrThrow
   */
  export type ProductVariantFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProductVariant
     */
    select?: ProductVariantSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProductVariant
     */
    omit?: ProductVariantOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProductVariantInclude<ExtArgs> | null
    /**
     * Filter, which ProductVariant to fetch.
     */
    where?: ProductVariantWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ProductVariants to fetch.
     */
    orderBy?: ProductVariantOrderByWithRelationInput | ProductVariantOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for ProductVariants.
     */
    cursor?: ProductVariantWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ProductVariants from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ProductVariants.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ProductVariants.
     */
    distinct?: ProductVariantScalarFieldEnum | ProductVariantScalarFieldEnum[]
  }

  /**
   * ProductVariant findMany
   */
  export type ProductVariantFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProductVariant
     */
    select?: ProductVariantSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProductVariant
     */
    omit?: ProductVariantOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProductVariantInclude<ExtArgs> | null
    /**
     * Filter, which ProductVariants to fetch.
     */
    where?: ProductVariantWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ProductVariants to fetch.
     */
    orderBy?: ProductVariantOrderByWithRelationInput | ProductVariantOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing ProductVariants.
     */
    cursor?: ProductVariantWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ProductVariants from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ProductVariants.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ProductVariants.
     */
    distinct?: ProductVariantScalarFieldEnum | ProductVariantScalarFieldEnum[]
  }

  /**
   * ProductVariant create
   */
  export type ProductVariantCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProductVariant
     */
    select?: ProductVariantSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProductVariant
     */
    omit?: ProductVariantOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProductVariantInclude<ExtArgs> | null
    /**
     * The data needed to create a ProductVariant.
     */
    data: XOR<ProductVariantCreateInput, ProductVariantUncheckedCreateInput>
  }

  /**
   * ProductVariant createMany
   */
  export type ProductVariantCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many ProductVariants.
     */
    data: ProductVariantCreateManyInput | ProductVariantCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * ProductVariant createManyAndReturn
   */
  export type ProductVariantCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProductVariant
     */
    select?: ProductVariantSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the ProductVariant
     */
    omit?: ProductVariantOmit<ExtArgs> | null
    /**
     * The data used to create many ProductVariants.
     */
    data: ProductVariantCreateManyInput | ProductVariantCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProductVariantIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * ProductVariant update
   */
  export type ProductVariantUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProductVariant
     */
    select?: ProductVariantSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProductVariant
     */
    omit?: ProductVariantOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProductVariantInclude<ExtArgs> | null
    /**
     * The data needed to update a ProductVariant.
     */
    data: XOR<ProductVariantUpdateInput, ProductVariantUncheckedUpdateInput>
    /**
     * Choose, which ProductVariant to update.
     */
    where: ProductVariantWhereUniqueInput
  }

  /**
   * ProductVariant updateMany
   */
  export type ProductVariantUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update ProductVariants.
     */
    data: XOR<ProductVariantUpdateManyMutationInput, ProductVariantUncheckedUpdateManyInput>
    /**
     * Filter which ProductVariants to update
     */
    where?: ProductVariantWhereInput
    /**
     * Limit how many ProductVariants to update.
     */
    limit?: number
  }

  /**
   * ProductVariant updateManyAndReturn
   */
  export type ProductVariantUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProductVariant
     */
    select?: ProductVariantSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the ProductVariant
     */
    omit?: ProductVariantOmit<ExtArgs> | null
    /**
     * The data used to update ProductVariants.
     */
    data: XOR<ProductVariantUpdateManyMutationInput, ProductVariantUncheckedUpdateManyInput>
    /**
     * Filter which ProductVariants to update
     */
    where?: ProductVariantWhereInput
    /**
     * Limit how many ProductVariants to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProductVariantIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * ProductVariant upsert
   */
  export type ProductVariantUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProductVariant
     */
    select?: ProductVariantSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProductVariant
     */
    omit?: ProductVariantOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProductVariantInclude<ExtArgs> | null
    /**
     * The filter to search for the ProductVariant to update in case it exists.
     */
    where: ProductVariantWhereUniqueInput
    /**
     * In case the ProductVariant found by the `where` argument doesn't exist, create a new ProductVariant with this data.
     */
    create: XOR<ProductVariantCreateInput, ProductVariantUncheckedCreateInput>
    /**
     * In case the ProductVariant was found with the provided `where` argument, update it with this data.
     */
    update: XOR<ProductVariantUpdateInput, ProductVariantUncheckedUpdateInput>
  }

  /**
   * ProductVariant delete
   */
  export type ProductVariantDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProductVariant
     */
    select?: ProductVariantSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProductVariant
     */
    omit?: ProductVariantOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProductVariantInclude<ExtArgs> | null
    /**
     * Filter which ProductVariant to delete.
     */
    where: ProductVariantWhereUniqueInput
  }

  /**
   * ProductVariant deleteMany
   */
  export type ProductVariantDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which ProductVariants to delete
     */
    where?: ProductVariantWhereInput
    /**
     * Limit how many ProductVariants to delete.
     */
    limit?: number
  }

  /**
   * ProductVariant.shelfStock
   */
  export type ProductVariant$shelfStockArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ShelfStock
     */
    select?: ShelfStockSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ShelfStock
     */
    omit?: ShelfStockOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ShelfStockInclude<ExtArgs> | null
    where?: ShelfStockWhereInput
    orderBy?: ShelfStockOrderByWithRelationInput | ShelfStockOrderByWithRelationInput[]
    cursor?: ShelfStockWhereUniqueInput
    take?: number
    skip?: number
    distinct?: ShelfStockScalarFieldEnum | ShelfStockScalarFieldEnum[]
  }

  /**
   * ProductVariant.packagedStock
   */
  export type ProductVariant$packagedStockArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PackagedStock
     */
    select?: PackagedStockSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PackagedStock
     */
    omit?: PackagedStockOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PackagedStockInclude<ExtArgs> | null
    where?: PackagedStockWhereInput
    orderBy?: PackagedStockOrderByWithRelationInput | PackagedStockOrderByWithRelationInput[]
    cursor?: PackagedStockWhereUniqueInput
    take?: number
    skip?: number
    distinct?: PackagedStockScalarFieldEnum | PackagedStockScalarFieldEnum[]
  }

  /**
   * ProductVariant.shipmentLines
   */
  export type ProductVariant$shipmentLinesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ShipmentLine
     */
    select?: ShipmentLineSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ShipmentLine
     */
    omit?: ShipmentLineOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ShipmentLineInclude<ExtArgs> | null
    where?: ShipmentLineWhereInput
    orderBy?: ShipmentLineOrderByWithRelationInput | ShipmentLineOrderByWithRelationInput[]
    cursor?: ShipmentLineWhereUniqueInput
    take?: number
    skip?: number
    distinct?: ShipmentLineScalarFieldEnum | ShipmentLineScalarFieldEnum[]
  }

  /**
   * ProductVariant.movements
   */
  export type ProductVariant$movementsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the InventoryMovement
     */
    select?: InventoryMovementSelect<ExtArgs> | null
    /**
     * Omit specific fields from the InventoryMovement
     */
    omit?: InventoryMovementOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InventoryMovementInclude<ExtArgs> | null
    where?: InventoryMovementWhereInput
    orderBy?: InventoryMovementOrderByWithRelationInput | InventoryMovementOrderByWithRelationInput[]
    cursor?: InventoryMovementWhereUniqueInput
    take?: number
    skip?: number
    distinct?: InventoryMovementScalarFieldEnum | InventoryMovementScalarFieldEnum[]
  }

  /**
   * ProductVariant.reservations
   */
  export type ProductVariant$reservationsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the InventoryReservation
     */
    select?: InventoryReservationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the InventoryReservation
     */
    omit?: InventoryReservationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InventoryReservationInclude<ExtArgs> | null
    where?: InventoryReservationWhereInput
    orderBy?: InventoryReservationOrderByWithRelationInput | InventoryReservationOrderByWithRelationInput[]
    cursor?: InventoryReservationWhereUniqueInput
    take?: number
    skip?: number
    distinct?: InventoryReservationScalarFieldEnum | InventoryReservationScalarFieldEnum[]
  }

  /**
   * ProductVariant without action
   */
  export type ProductVariantDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProductVariant
     */
    select?: ProductVariantSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProductVariant
     */
    omit?: ProductVariantOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProductVariantInclude<ExtArgs> | null
  }


  /**
   * Model PackagingUnit
   */

  export type AggregatePackagingUnit = {
    _count: PackagingUnitCountAggregateOutputType | null
    _avg: PackagingUnitAvgAggregateOutputType | null
    _sum: PackagingUnitSumAggregateOutputType | null
    _min: PackagingUnitMinAggregateOutputType | null
    _max: PackagingUnitMaxAggregateOutputType | null
  }

  export type PackagingUnitAvgAggregateOutputType = {
    countOfChild: number | null
  }

  export type PackagingUnitSumAggregateOutputType = {
    countOfChild: number | null
  }

  export type PackagingUnitMinAggregateOutputType = {
    id: string | null
    productId: string | null
    unitType: $Enums.PackagingUnitType | null
    name: string | null
    containsUnitId: string | null
    countOfChild: number | null
    createdAt: Date | null
  }

  export type PackagingUnitMaxAggregateOutputType = {
    id: string | null
    productId: string | null
    unitType: $Enums.PackagingUnitType | null
    name: string | null
    containsUnitId: string | null
    countOfChild: number | null
    createdAt: Date | null
  }

  export type PackagingUnitCountAggregateOutputType = {
    id: number
    productId: number
    unitType: number
    name: number
    containsUnitId: number
    countOfChild: number
    createdAt: number
    _all: number
  }


  export type PackagingUnitAvgAggregateInputType = {
    countOfChild?: true
  }

  export type PackagingUnitSumAggregateInputType = {
    countOfChild?: true
  }

  export type PackagingUnitMinAggregateInputType = {
    id?: true
    productId?: true
    unitType?: true
    name?: true
    containsUnitId?: true
    countOfChild?: true
    createdAt?: true
  }

  export type PackagingUnitMaxAggregateInputType = {
    id?: true
    productId?: true
    unitType?: true
    name?: true
    containsUnitId?: true
    countOfChild?: true
    createdAt?: true
  }

  export type PackagingUnitCountAggregateInputType = {
    id?: true
    productId?: true
    unitType?: true
    name?: true
    containsUnitId?: true
    countOfChild?: true
    createdAt?: true
    _all?: true
  }

  export type PackagingUnitAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which PackagingUnit to aggregate.
     */
    where?: PackagingUnitWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of PackagingUnits to fetch.
     */
    orderBy?: PackagingUnitOrderByWithRelationInput | PackagingUnitOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: PackagingUnitWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` PackagingUnits from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` PackagingUnits.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned PackagingUnits
    **/
    _count?: true | PackagingUnitCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: PackagingUnitAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: PackagingUnitSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: PackagingUnitMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: PackagingUnitMaxAggregateInputType
  }

  export type GetPackagingUnitAggregateType<T extends PackagingUnitAggregateArgs> = {
        [P in keyof T & keyof AggregatePackagingUnit]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregatePackagingUnit[P]>
      : GetScalarType<T[P], AggregatePackagingUnit[P]>
  }




  export type PackagingUnitGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: PackagingUnitWhereInput
    orderBy?: PackagingUnitOrderByWithAggregationInput | PackagingUnitOrderByWithAggregationInput[]
    by: PackagingUnitScalarFieldEnum[] | PackagingUnitScalarFieldEnum
    having?: PackagingUnitScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: PackagingUnitCountAggregateInputType | true
    _avg?: PackagingUnitAvgAggregateInputType
    _sum?: PackagingUnitSumAggregateInputType
    _min?: PackagingUnitMinAggregateInputType
    _max?: PackagingUnitMaxAggregateInputType
  }

  export type PackagingUnitGroupByOutputType = {
    id: string
    productId: string
    unitType: $Enums.PackagingUnitType
    name: string
    containsUnitId: string | null
    countOfChild: number
    createdAt: Date
    _count: PackagingUnitCountAggregateOutputType | null
    _avg: PackagingUnitAvgAggregateOutputType | null
    _sum: PackagingUnitSumAggregateOutputType | null
    _min: PackagingUnitMinAggregateOutputType | null
    _max: PackagingUnitMaxAggregateOutputType | null
  }

  type GetPackagingUnitGroupByPayload<T extends PackagingUnitGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<PackagingUnitGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof PackagingUnitGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], PackagingUnitGroupByOutputType[P]>
            : GetScalarType<T[P], PackagingUnitGroupByOutputType[P]>
        }
      >
    >


  export type PackagingUnitSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    productId?: boolean
    unitType?: boolean
    name?: boolean
    containsUnitId?: boolean
    countOfChild?: boolean
    createdAt?: boolean
    product?: boolean | ProductDefaultArgs<ExtArgs>
    containsUnit?: boolean | PackagingUnit$containsUnitArgs<ExtArgs>
    childUnits?: boolean | PackagingUnit$childUnitsArgs<ExtArgs>
    packagedStock?: boolean | PackagingUnit$packagedStockArgs<ExtArgs>
    shipments?: boolean | PackagingUnit$shipmentsArgs<ExtArgs>
    _count?: boolean | PackagingUnitCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["packagingUnit"]>

  export type PackagingUnitSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    productId?: boolean
    unitType?: boolean
    name?: boolean
    containsUnitId?: boolean
    countOfChild?: boolean
    createdAt?: boolean
    product?: boolean | ProductDefaultArgs<ExtArgs>
    containsUnit?: boolean | PackagingUnit$containsUnitArgs<ExtArgs>
  }, ExtArgs["result"]["packagingUnit"]>

  export type PackagingUnitSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    productId?: boolean
    unitType?: boolean
    name?: boolean
    containsUnitId?: boolean
    countOfChild?: boolean
    createdAt?: boolean
    product?: boolean | ProductDefaultArgs<ExtArgs>
    containsUnit?: boolean | PackagingUnit$containsUnitArgs<ExtArgs>
  }, ExtArgs["result"]["packagingUnit"]>

  export type PackagingUnitSelectScalar = {
    id?: boolean
    productId?: boolean
    unitType?: boolean
    name?: boolean
    containsUnitId?: boolean
    countOfChild?: boolean
    createdAt?: boolean
  }

  export type PackagingUnitOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "productId" | "unitType" | "name" | "containsUnitId" | "countOfChild" | "createdAt", ExtArgs["result"]["packagingUnit"]>
  export type PackagingUnitInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    product?: boolean | ProductDefaultArgs<ExtArgs>
    containsUnit?: boolean | PackagingUnit$containsUnitArgs<ExtArgs>
    childUnits?: boolean | PackagingUnit$childUnitsArgs<ExtArgs>
    packagedStock?: boolean | PackagingUnit$packagedStockArgs<ExtArgs>
    shipments?: boolean | PackagingUnit$shipmentsArgs<ExtArgs>
    _count?: boolean | PackagingUnitCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type PackagingUnitIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    product?: boolean | ProductDefaultArgs<ExtArgs>
    containsUnit?: boolean | PackagingUnit$containsUnitArgs<ExtArgs>
  }
  export type PackagingUnitIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    product?: boolean | ProductDefaultArgs<ExtArgs>
    containsUnit?: boolean | PackagingUnit$containsUnitArgs<ExtArgs>
  }

  export type $PackagingUnitPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "PackagingUnit"
    objects: {
      product: Prisma.$ProductPayload<ExtArgs>
      containsUnit: Prisma.$PackagingUnitPayload<ExtArgs> | null
      childUnits: Prisma.$PackagingUnitPayload<ExtArgs>[]
      packagedStock: Prisma.$PackagedStockPayload<ExtArgs>[]
      shipments: Prisma.$ShipmentPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      productId: string
      unitType: $Enums.PackagingUnitType
      name: string
      containsUnitId: string | null
      countOfChild: number
      createdAt: Date
    }, ExtArgs["result"]["packagingUnit"]>
    composites: {}
  }

  type PackagingUnitGetPayload<S extends boolean | null | undefined | PackagingUnitDefaultArgs> = $Result.GetResult<Prisma.$PackagingUnitPayload, S>

  type PackagingUnitCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<PackagingUnitFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: PackagingUnitCountAggregateInputType | true
    }

  export interface PackagingUnitDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['PackagingUnit'], meta: { name: 'PackagingUnit' } }
    /**
     * Find zero or one PackagingUnit that matches the filter.
     * @param {PackagingUnitFindUniqueArgs} args - Arguments to find a PackagingUnit
     * @example
     * // Get one PackagingUnit
     * const packagingUnit = await prisma.packagingUnit.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends PackagingUnitFindUniqueArgs>(args: SelectSubset<T, PackagingUnitFindUniqueArgs<ExtArgs>>): Prisma__PackagingUnitClient<$Result.GetResult<Prisma.$PackagingUnitPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one PackagingUnit that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {PackagingUnitFindUniqueOrThrowArgs} args - Arguments to find a PackagingUnit
     * @example
     * // Get one PackagingUnit
     * const packagingUnit = await prisma.packagingUnit.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends PackagingUnitFindUniqueOrThrowArgs>(args: SelectSubset<T, PackagingUnitFindUniqueOrThrowArgs<ExtArgs>>): Prisma__PackagingUnitClient<$Result.GetResult<Prisma.$PackagingUnitPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first PackagingUnit that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PackagingUnitFindFirstArgs} args - Arguments to find a PackagingUnit
     * @example
     * // Get one PackagingUnit
     * const packagingUnit = await prisma.packagingUnit.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends PackagingUnitFindFirstArgs>(args?: SelectSubset<T, PackagingUnitFindFirstArgs<ExtArgs>>): Prisma__PackagingUnitClient<$Result.GetResult<Prisma.$PackagingUnitPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first PackagingUnit that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PackagingUnitFindFirstOrThrowArgs} args - Arguments to find a PackagingUnit
     * @example
     * // Get one PackagingUnit
     * const packagingUnit = await prisma.packagingUnit.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends PackagingUnitFindFirstOrThrowArgs>(args?: SelectSubset<T, PackagingUnitFindFirstOrThrowArgs<ExtArgs>>): Prisma__PackagingUnitClient<$Result.GetResult<Prisma.$PackagingUnitPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more PackagingUnits that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PackagingUnitFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all PackagingUnits
     * const packagingUnits = await prisma.packagingUnit.findMany()
     * 
     * // Get first 10 PackagingUnits
     * const packagingUnits = await prisma.packagingUnit.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const packagingUnitWithIdOnly = await prisma.packagingUnit.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends PackagingUnitFindManyArgs>(args?: SelectSubset<T, PackagingUnitFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PackagingUnitPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a PackagingUnit.
     * @param {PackagingUnitCreateArgs} args - Arguments to create a PackagingUnit.
     * @example
     * // Create one PackagingUnit
     * const PackagingUnit = await prisma.packagingUnit.create({
     *   data: {
     *     // ... data to create a PackagingUnit
     *   }
     * })
     * 
     */
    create<T extends PackagingUnitCreateArgs>(args: SelectSubset<T, PackagingUnitCreateArgs<ExtArgs>>): Prisma__PackagingUnitClient<$Result.GetResult<Prisma.$PackagingUnitPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many PackagingUnits.
     * @param {PackagingUnitCreateManyArgs} args - Arguments to create many PackagingUnits.
     * @example
     * // Create many PackagingUnits
     * const packagingUnit = await prisma.packagingUnit.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends PackagingUnitCreateManyArgs>(args?: SelectSubset<T, PackagingUnitCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many PackagingUnits and returns the data saved in the database.
     * @param {PackagingUnitCreateManyAndReturnArgs} args - Arguments to create many PackagingUnits.
     * @example
     * // Create many PackagingUnits
     * const packagingUnit = await prisma.packagingUnit.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many PackagingUnits and only return the `id`
     * const packagingUnitWithIdOnly = await prisma.packagingUnit.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends PackagingUnitCreateManyAndReturnArgs>(args?: SelectSubset<T, PackagingUnitCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PackagingUnitPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a PackagingUnit.
     * @param {PackagingUnitDeleteArgs} args - Arguments to delete one PackagingUnit.
     * @example
     * // Delete one PackagingUnit
     * const PackagingUnit = await prisma.packagingUnit.delete({
     *   where: {
     *     // ... filter to delete one PackagingUnit
     *   }
     * })
     * 
     */
    delete<T extends PackagingUnitDeleteArgs>(args: SelectSubset<T, PackagingUnitDeleteArgs<ExtArgs>>): Prisma__PackagingUnitClient<$Result.GetResult<Prisma.$PackagingUnitPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one PackagingUnit.
     * @param {PackagingUnitUpdateArgs} args - Arguments to update one PackagingUnit.
     * @example
     * // Update one PackagingUnit
     * const packagingUnit = await prisma.packagingUnit.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends PackagingUnitUpdateArgs>(args: SelectSubset<T, PackagingUnitUpdateArgs<ExtArgs>>): Prisma__PackagingUnitClient<$Result.GetResult<Prisma.$PackagingUnitPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more PackagingUnits.
     * @param {PackagingUnitDeleteManyArgs} args - Arguments to filter PackagingUnits to delete.
     * @example
     * // Delete a few PackagingUnits
     * const { count } = await prisma.packagingUnit.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends PackagingUnitDeleteManyArgs>(args?: SelectSubset<T, PackagingUnitDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more PackagingUnits.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PackagingUnitUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many PackagingUnits
     * const packagingUnit = await prisma.packagingUnit.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends PackagingUnitUpdateManyArgs>(args: SelectSubset<T, PackagingUnitUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more PackagingUnits and returns the data updated in the database.
     * @param {PackagingUnitUpdateManyAndReturnArgs} args - Arguments to update many PackagingUnits.
     * @example
     * // Update many PackagingUnits
     * const packagingUnit = await prisma.packagingUnit.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more PackagingUnits and only return the `id`
     * const packagingUnitWithIdOnly = await prisma.packagingUnit.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends PackagingUnitUpdateManyAndReturnArgs>(args: SelectSubset<T, PackagingUnitUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PackagingUnitPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one PackagingUnit.
     * @param {PackagingUnitUpsertArgs} args - Arguments to update or create a PackagingUnit.
     * @example
     * // Update or create a PackagingUnit
     * const packagingUnit = await prisma.packagingUnit.upsert({
     *   create: {
     *     // ... data to create a PackagingUnit
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the PackagingUnit we want to update
     *   }
     * })
     */
    upsert<T extends PackagingUnitUpsertArgs>(args: SelectSubset<T, PackagingUnitUpsertArgs<ExtArgs>>): Prisma__PackagingUnitClient<$Result.GetResult<Prisma.$PackagingUnitPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of PackagingUnits.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PackagingUnitCountArgs} args - Arguments to filter PackagingUnits to count.
     * @example
     * // Count the number of PackagingUnits
     * const count = await prisma.packagingUnit.count({
     *   where: {
     *     // ... the filter for the PackagingUnits we want to count
     *   }
     * })
    **/
    count<T extends PackagingUnitCountArgs>(
      args?: Subset<T, PackagingUnitCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], PackagingUnitCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a PackagingUnit.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PackagingUnitAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends PackagingUnitAggregateArgs>(args: Subset<T, PackagingUnitAggregateArgs>): Prisma.PrismaPromise<GetPackagingUnitAggregateType<T>>

    /**
     * Group by PackagingUnit.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PackagingUnitGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends PackagingUnitGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: PackagingUnitGroupByArgs['orderBy'] }
        : { orderBy?: PackagingUnitGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, PackagingUnitGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetPackagingUnitGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the PackagingUnit model
   */
  readonly fields: PackagingUnitFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for PackagingUnit.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__PackagingUnitClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    product<T extends ProductDefaultArgs<ExtArgs> = {}>(args?: Subset<T, ProductDefaultArgs<ExtArgs>>): Prisma__ProductClient<$Result.GetResult<Prisma.$ProductPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    containsUnit<T extends PackagingUnit$containsUnitArgs<ExtArgs> = {}>(args?: Subset<T, PackagingUnit$containsUnitArgs<ExtArgs>>): Prisma__PackagingUnitClient<$Result.GetResult<Prisma.$PackagingUnitPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
    childUnits<T extends PackagingUnit$childUnitsArgs<ExtArgs> = {}>(args?: Subset<T, PackagingUnit$childUnitsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PackagingUnitPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    packagedStock<T extends PackagingUnit$packagedStockArgs<ExtArgs> = {}>(args?: Subset<T, PackagingUnit$packagedStockArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PackagedStockPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    shipments<T extends PackagingUnit$shipmentsArgs<ExtArgs> = {}>(args?: Subset<T, PackagingUnit$shipmentsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ShipmentPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the PackagingUnit model
   */
  interface PackagingUnitFieldRefs {
    readonly id: FieldRef<"PackagingUnit", 'String'>
    readonly productId: FieldRef<"PackagingUnit", 'String'>
    readonly unitType: FieldRef<"PackagingUnit", 'PackagingUnitType'>
    readonly name: FieldRef<"PackagingUnit", 'String'>
    readonly containsUnitId: FieldRef<"PackagingUnit", 'String'>
    readonly countOfChild: FieldRef<"PackagingUnit", 'Int'>
    readonly createdAt: FieldRef<"PackagingUnit", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * PackagingUnit findUnique
   */
  export type PackagingUnitFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PackagingUnit
     */
    select?: PackagingUnitSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PackagingUnit
     */
    omit?: PackagingUnitOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PackagingUnitInclude<ExtArgs> | null
    /**
     * Filter, which PackagingUnit to fetch.
     */
    where: PackagingUnitWhereUniqueInput
  }

  /**
   * PackagingUnit findUniqueOrThrow
   */
  export type PackagingUnitFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PackagingUnit
     */
    select?: PackagingUnitSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PackagingUnit
     */
    omit?: PackagingUnitOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PackagingUnitInclude<ExtArgs> | null
    /**
     * Filter, which PackagingUnit to fetch.
     */
    where: PackagingUnitWhereUniqueInput
  }

  /**
   * PackagingUnit findFirst
   */
  export type PackagingUnitFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PackagingUnit
     */
    select?: PackagingUnitSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PackagingUnit
     */
    omit?: PackagingUnitOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PackagingUnitInclude<ExtArgs> | null
    /**
     * Filter, which PackagingUnit to fetch.
     */
    where?: PackagingUnitWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of PackagingUnits to fetch.
     */
    orderBy?: PackagingUnitOrderByWithRelationInput | PackagingUnitOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for PackagingUnits.
     */
    cursor?: PackagingUnitWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` PackagingUnits from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` PackagingUnits.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of PackagingUnits.
     */
    distinct?: PackagingUnitScalarFieldEnum | PackagingUnitScalarFieldEnum[]
  }

  /**
   * PackagingUnit findFirstOrThrow
   */
  export type PackagingUnitFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PackagingUnit
     */
    select?: PackagingUnitSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PackagingUnit
     */
    omit?: PackagingUnitOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PackagingUnitInclude<ExtArgs> | null
    /**
     * Filter, which PackagingUnit to fetch.
     */
    where?: PackagingUnitWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of PackagingUnits to fetch.
     */
    orderBy?: PackagingUnitOrderByWithRelationInput | PackagingUnitOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for PackagingUnits.
     */
    cursor?: PackagingUnitWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` PackagingUnits from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` PackagingUnits.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of PackagingUnits.
     */
    distinct?: PackagingUnitScalarFieldEnum | PackagingUnitScalarFieldEnum[]
  }

  /**
   * PackagingUnit findMany
   */
  export type PackagingUnitFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PackagingUnit
     */
    select?: PackagingUnitSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PackagingUnit
     */
    omit?: PackagingUnitOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PackagingUnitInclude<ExtArgs> | null
    /**
     * Filter, which PackagingUnits to fetch.
     */
    where?: PackagingUnitWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of PackagingUnits to fetch.
     */
    orderBy?: PackagingUnitOrderByWithRelationInput | PackagingUnitOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing PackagingUnits.
     */
    cursor?: PackagingUnitWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` PackagingUnits from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` PackagingUnits.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of PackagingUnits.
     */
    distinct?: PackagingUnitScalarFieldEnum | PackagingUnitScalarFieldEnum[]
  }

  /**
   * PackagingUnit create
   */
  export type PackagingUnitCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PackagingUnit
     */
    select?: PackagingUnitSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PackagingUnit
     */
    omit?: PackagingUnitOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PackagingUnitInclude<ExtArgs> | null
    /**
     * The data needed to create a PackagingUnit.
     */
    data: XOR<PackagingUnitCreateInput, PackagingUnitUncheckedCreateInput>
  }

  /**
   * PackagingUnit createMany
   */
  export type PackagingUnitCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many PackagingUnits.
     */
    data: PackagingUnitCreateManyInput | PackagingUnitCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * PackagingUnit createManyAndReturn
   */
  export type PackagingUnitCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PackagingUnit
     */
    select?: PackagingUnitSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the PackagingUnit
     */
    omit?: PackagingUnitOmit<ExtArgs> | null
    /**
     * The data used to create many PackagingUnits.
     */
    data: PackagingUnitCreateManyInput | PackagingUnitCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PackagingUnitIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * PackagingUnit update
   */
  export type PackagingUnitUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PackagingUnit
     */
    select?: PackagingUnitSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PackagingUnit
     */
    omit?: PackagingUnitOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PackagingUnitInclude<ExtArgs> | null
    /**
     * The data needed to update a PackagingUnit.
     */
    data: XOR<PackagingUnitUpdateInput, PackagingUnitUncheckedUpdateInput>
    /**
     * Choose, which PackagingUnit to update.
     */
    where: PackagingUnitWhereUniqueInput
  }

  /**
   * PackagingUnit updateMany
   */
  export type PackagingUnitUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update PackagingUnits.
     */
    data: XOR<PackagingUnitUpdateManyMutationInput, PackagingUnitUncheckedUpdateManyInput>
    /**
     * Filter which PackagingUnits to update
     */
    where?: PackagingUnitWhereInput
    /**
     * Limit how many PackagingUnits to update.
     */
    limit?: number
  }

  /**
   * PackagingUnit updateManyAndReturn
   */
  export type PackagingUnitUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PackagingUnit
     */
    select?: PackagingUnitSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the PackagingUnit
     */
    omit?: PackagingUnitOmit<ExtArgs> | null
    /**
     * The data used to update PackagingUnits.
     */
    data: XOR<PackagingUnitUpdateManyMutationInput, PackagingUnitUncheckedUpdateManyInput>
    /**
     * Filter which PackagingUnits to update
     */
    where?: PackagingUnitWhereInput
    /**
     * Limit how many PackagingUnits to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PackagingUnitIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * PackagingUnit upsert
   */
  export type PackagingUnitUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PackagingUnit
     */
    select?: PackagingUnitSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PackagingUnit
     */
    omit?: PackagingUnitOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PackagingUnitInclude<ExtArgs> | null
    /**
     * The filter to search for the PackagingUnit to update in case it exists.
     */
    where: PackagingUnitWhereUniqueInput
    /**
     * In case the PackagingUnit found by the `where` argument doesn't exist, create a new PackagingUnit with this data.
     */
    create: XOR<PackagingUnitCreateInput, PackagingUnitUncheckedCreateInput>
    /**
     * In case the PackagingUnit was found with the provided `where` argument, update it with this data.
     */
    update: XOR<PackagingUnitUpdateInput, PackagingUnitUncheckedUpdateInput>
  }

  /**
   * PackagingUnit delete
   */
  export type PackagingUnitDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PackagingUnit
     */
    select?: PackagingUnitSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PackagingUnit
     */
    omit?: PackagingUnitOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PackagingUnitInclude<ExtArgs> | null
    /**
     * Filter which PackagingUnit to delete.
     */
    where: PackagingUnitWhereUniqueInput
  }

  /**
   * PackagingUnit deleteMany
   */
  export type PackagingUnitDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which PackagingUnits to delete
     */
    where?: PackagingUnitWhereInput
    /**
     * Limit how many PackagingUnits to delete.
     */
    limit?: number
  }

  /**
   * PackagingUnit.containsUnit
   */
  export type PackagingUnit$containsUnitArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PackagingUnit
     */
    select?: PackagingUnitSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PackagingUnit
     */
    omit?: PackagingUnitOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PackagingUnitInclude<ExtArgs> | null
    where?: PackagingUnitWhereInput
  }

  /**
   * PackagingUnit.childUnits
   */
  export type PackagingUnit$childUnitsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PackagingUnit
     */
    select?: PackagingUnitSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PackagingUnit
     */
    omit?: PackagingUnitOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PackagingUnitInclude<ExtArgs> | null
    where?: PackagingUnitWhereInput
    orderBy?: PackagingUnitOrderByWithRelationInput | PackagingUnitOrderByWithRelationInput[]
    cursor?: PackagingUnitWhereUniqueInput
    take?: number
    skip?: number
    distinct?: PackagingUnitScalarFieldEnum | PackagingUnitScalarFieldEnum[]
  }

  /**
   * PackagingUnit.packagedStock
   */
  export type PackagingUnit$packagedStockArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PackagedStock
     */
    select?: PackagedStockSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PackagedStock
     */
    omit?: PackagedStockOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PackagedStockInclude<ExtArgs> | null
    where?: PackagedStockWhereInput
    orderBy?: PackagedStockOrderByWithRelationInput | PackagedStockOrderByWithRelationInput[]
    cursor?: PackagedStockWhereUniqueInput
    take?: number
    skip?: number
    distinct?: PackagedStockScalarFieldEnum | PackagedStockScalarFieldEnum[]
  }

  /**
   * PackagingUnit.shipments
   */
  export type PackagingUnit$shipmentsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Shipment
     */
    select?: ShipmentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Shipment
     */
    omit?: ShipmentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ShipmentInclude<ExtArgs> | null
    where?: ShipmentWhereInput
    orderBy?: ShipmentOrderByWithRelationInput | ShipmentOrderByWithRelationInput[]
    cursor?: ShipmentWhereUniqueInput
    take?: number
    skip?: number
    distinct?: ShipmentScalarFieldEnum | ShipmentScalarFieldEnum[]
  }

  /**
   * PackagingUnit without action
   */
  export type PackagingUnitDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PackagingUnit
     */
    select?: PackagingUnitSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PackagingUnit
     */
    omit?: PackagingUnitOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PackagingUnitInclude<ExtArgs> | null
  }


  /**
   * Model StockLocation
   */

  export type AggregateStockLocation = {
    _count: StockLocationCountAggregateOutputType | null
    _min: StockLocationMinAggregateOutputType | null
    _max: StockLocationMaxAggregateOutputType | null
  }

  export type StockLocationMinAggregateOutputType = {
    id: string | null
    branchId: string | null
    type: $Enums.LocationType | null
    isBoutique: boolean | null
    createdAt: Date | null
  }

  export type StockLocationMaxAggregateOutputType = {
    id: string | null
    branchId: string | null
    type: $Enums.LocationType | null
    isBoutique: boolean | null
    createdAt: Date | null
  }

  export type StockLocationCountAggregateOutputType = {
    id: number
    branchId: number
    type: number
    isBoutique: number
    createdAt: number
    _all: number
  }


  export type StockLocationMinAggregateInputType = {
    id?: true
    branchId?: true
    type?: true
    isBoutique?: true
    createdAt?: true
  }

  export type StockLocationMaxAggregateInputType = {
    id?: true
    branchId?: true
    type?: true
    isBoutique?: true
    createdAt?: true
  }

  export type StockLocationCountAggregateInputType = {
    id?: true
    branchId?: true
    type?: true
    isBoutique?: true
    createdAt?: true
    _all?: true
  }

  export type StockLocationAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which StockLocation to aggregate.
     */
    where?: StockLocationWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of StockLocations to fetch.
     */
    orderBy?: StockLocationOrderByWithRelationInput | StockLocationOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: StockLocationWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` StockLocations from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` StockLocations.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned StockLocations
    **/
    _count?: true | StockLocationCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: StockLocationMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: StockLocationMaxAggregateInputType
  }

  export type GetStockLocationAggregateType<T extends StockLocationAggregateArgs> = {
        [P in keyof T & keyof AggregateStockLocation]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateStockLocation[P]>
      : GetScalarType<T[P], AggregateStockLocation[P]>
  }




  export type StockLocationGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: StockLocationWhereInput
    orderBy?: StockLocationOrderByWithAggregationInput | StockLocationOrderByWithAggregationInput[]
    by: StockLocationScalarFieldEnum[] | StockLocationScalarFieldEnum
    having?: StockLocationScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: StockLocationCountAggregateInputType | true
    _min?: StockLocationMinAggregateInputType
    _max?: StockLocationMaxAggregateInputType
  }

  export type StockLocationGroupByOutputType = {
    id: string
    branchId: string
    type: $Enums.LocationType
    isBoutique: boolean
    createdAt: Date
    _count: StockLocationCountAggregateOutputType | null
    _min: StockLocationMinAggregateOutputType | null
    _max: StockLocationMaxAggregateOutputType | null
  }

  type GetStockLocationGroupByPayload<T extends StockLocationGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<StockLocationGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof StockLocationGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], StockLocationGroupByOutputType[P]>
            : GetScalarType<T[P], StockLocationGroupByOutputType[P]>
        }
      >
    >


  export type StockLocationSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    branchId?: boolean
    type?: boolean
    isBoutique?: boolean
    createdAt?: boolean
    packagedStock?: boolean | StockLocation$packagedStockArgs<ExtArgs>
    shelfStock?: boolean | StockLocation$shelfStockArgs<ExtArgs>
    shipmentsIn?: boolean | StockLocation$shipmentsInArgs<ExtArgs>
    _count?: boolean | StockLocationCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["stockLocation"]>

  export type StockLocationSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    branchId?: boolean
    type?: boolean
    isBoutique?: boolean
    createdAt?: boolean
  }, ExtArgs["result"]["stockLocation"]>

  export type StockLocationSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    branchId?: boolean
    type?: boolean
    isBoutique?: boolean
    createdAt?: boolean
  }, ExtArgs["result"]["stockLocation"]>

  export type StockLocationSelectScalar = {
    id?: boolean
    branchId?: boolean
    type?: boolean
    isBoutique?: boolean
    createdAt?: boolean
  }

  export type StockLocationOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "branchId" | "type" | "isBoutique" | "createdAt", ExtArgs["result"]["stockLocation"]>
  export type StockLocationInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    packagedStock?: boolean | StockLocation$packagedStockArgs<ExtArgs>
    shelfStock?: boolean | StockLocation$shelfStockArgs<ExtArgs>
    shipmentsIn?: boolean | StockLocation$shipmentsInArgs<ExtArgs>
    _count?: boolean | StockLocationCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type StockLocationIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}
  export type StockLocationIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $StockLocationPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "StockLocation"
    objects: {
      packagedStock: Prisma.$PackagedStockPayload<ExtArgs>[]
      shelfStock: Prisma.$ShelfStockPayload<ExtArgs>[]
      shipmentsIn: Prisma.$ShipmentPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      branchId: string
      type: $Enums.LocationType
      isBoutique: boolean
      createdAt: Date
    }, ExtArgs["result"]["stockLocation"]>
    composites: {}
  }

  type StockLocationGetPayload<S extends boolean | null | undefined | StockLocationDefaultArgs> = $Result.GetResult<Prisma.$StockLocationPayload, S>

  type StockLocationCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<StockLocationFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: StockLocationCountAggregateInputType | true
    }

  export interface StockLocationDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['StockLocation'], meta: { name: 'StockLocation' } }
    /**
     * Find zero or one StockLocation that matches the filter.
     * @param {StockLocationFindUniqueArgs} args - Arguments to find a StockLocation
     * @example
     * // Get one StockLocation
     * const stockLocation = await prisma.stockLocation.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends StockLocationFindUniqueArgs>(args: SelectSubset<T, StockLocationFindUniqueArgs<ExtArgs>>): Prisma__StockLocationClient<$Result.GetResult<Prisma.$StockLocationPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one StockLocation that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {StockLocationFindUniqueOrThrowArgs} args - Arguments to find a StockLocation
     * @example
     * // Get one StockLocation
     * const stockLocation = await prisma.stockLocation.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends StockLocationFindUniqueOrThrowArgs>(args: SelectSubset<T, StockLocationFindUniqueOrThrowArgs<ExtArgs>>): Prisma__StockLocationClient<$Result.GetResult<Prisma.$StockLocationPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first StockLocation that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {StockLocationFindFirstArgs} args - Arguments to find a StockLocation
     * @example
     * // Get one StockLocation
     * const stockLocation = await prisma.stockLocation.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends StockLocationFindFirstArgs>(args?: SelectSubset<T, StockLocationFindFirstArgs<ExtArgs>>): Prisma__StockLocationClient<$Result.GetResult<Prisma.$StockLocationPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first StockLocation that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {StockLocationFindFirstOrThrowArgs} args - Arguments to find a StockLocation
     * @example
     * // Get one StockLocation
     * const stockLocation = await prisma.stockLocation.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends StockLocationFindFirstOrThrowArgs>(args?: SelectSubset<T, StockLocationFindFirstOrThrowArgs<ExtArgs>>): Prisma__StockLocationClient<$Result.GetResult<Prisma.$StockLocationPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more StockLocations that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {StockLocationFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all StockLocations
     * const stockLocations = await prisma.stockLocation.findMany()
     * 
     * // Get first 10 StockLocations
     * const stockLocations = await prisma.stockLocation.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const stockLocationWithIdOnly = await prisma.stockLocation.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends StockLocationFindManyArgs>(args?: SelectSubset<T, StockLocationFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$StockLocationPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a StockLocation.
     * @param {StockLocationCreateArgs} args - Arguments to create a StockLocation.
     * @example
     * // Create one StockLocation
     * const StockLocation = await prisma.stockLocation.create({
     *   data: {
     *     // ... data to create a StockLocation
     *   }
     * })
     * 
     */
    create<T extends StockLocationCreateArgs>(args: SelectSubset<T, StockLocationCreateArgs<ExtArgs>>): Prisma__StockLocationClient<$Result.GetResult<Prisma.$StockLocationPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many StockLocations.
     * @param {StockLocationCreateManyArgs} args - Arguments to create many StockLocations.
     * @example
     * // Create many StockLocations
     * const stockLocation = await prisma.stockLocation.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends StockLocationCreateManyArgs>(args?: SelectSubset<T, StockLocationCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many StockLocations and returns the data saved in the database.
     * @param {StockLocationCreateManyAndReturnArgs} args - Arguments to create many StockLocations.
     * @example
     * // Create many StockLocations
     * const stockLocation = await prisma.stockLocation.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many StockLocations and only return the `id`
     * const stockLocationWithIdOnly = await prisma.stockLocation.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends StockLocationCreateManyAndReturnArgs>(args?: SelectSubset<T, StockLocationCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$StockLocationPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a StockLocation.
     * @param {StockLocationDeleteArgs} args - Arguments to delete one StockLocation.
     * @example
     * // Delete one StockLocation
     * const StockLocation = await prisma.stockLocation.delete({
     *   where: {
     *     // ... filter to delete one StockLocation
     *   }
     * })
     * 
     */
    delete<T extends StockLocationDeleteArgs>(args: SelectSubset<T, StockLocationDeleteArgs<ExtArgs>>): Prisma__StockLocationClient<$Result.GetResult<Prisma.$StockLocationPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one StockLocation.
     * @param {StockLocationUpdateArgs} args - Arguments to update one StockLocation.
     * @example
     * // Update one StockLocation
     * const stockLocation = await prisma.stockLocation.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends StockLocationUpdateArgs>(args: SelectSubset<T, StockLocationUpdateArgs<ExtArgs>>): Prisma__StockLocationClient<$Result.GetResult<Prisma.$StockLocationPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more StockLocations.
     * @param {StockLocationDeleteManyArgs} args - Arguments to filter StockLocations to delete.
     * @example
     * // Delete a few StockLocations
     * const { count } = await prisma.stockLocation.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends StockLocationDeleteManyArgs>(args?: SelectSubset<T, StockLocationDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more StockLocations.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {StockLocationUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many StockLocations
     * const stockLocation = await prisma.stockLocation.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends StockLocationUpdateManyArgs>(args: SelectSubset<T, StockLocationUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more StockLocations and returns the data updated in the database.
     * @param {StockLocationUpdateManyAndReturnArgs} args - Arguments to update many StockLocations.
     * @example
     * // Update many StockLocations
     * const stockLocation = await prisma.stockLocation.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more StockLocations and only return the `id`
     * const stockLocationWithIdOnly = await prisma.stockLocation.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends StockLocationUpdateManyAndReturnArgs>(args: SelectSubset<T, StockLocationUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$StockLocationPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one StockLocation.
     * @param {StockLocationUpsertArgs} args - Arguments to update or create a StockLocation.
     * @example
     * // Update or create a StockLocation
     * const stockLocation = await prisma.stockLocation.upsert({
     *   create: {
     *     // ... data to create a StockLocation
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the StockLocation we want to update
     *   }
     * })
     */
    upsert<T extends StockLocationUpsertArgs>(args: SelectSubset<T, StockLocationUpsertArgs<ExtArgs>>): Prisma__StockLocationClient<$Result.GetResult<Prisma.$StockLocationPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of StockLocations.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {StockLocationCountArgs} args - Arguments to filter StockLocations to count.
     * @example
     * // Count the number of StockLocations
     * const count = await prisma.stockLocation.count({
     *   where: {
     *     // ... the filter for the StockLocations we want to count
     *   }
     * })
    **/
    count<T extends StockLocationCountArgs>(
      args?: Subset<T, StockLocationCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], StockLocationCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a StockLocation.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {StockLocationAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends StockLocationAggregateArgs>(args: Subset<T, StockLocationAggregateArgs>): Prisma.PrismaPromise<GetStockLocationAggregateType<T>>

    /**
     * Group by StockLocation.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {StockLocationGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends StockLocationGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: StockLocationGroupByArgs['orderBy'] }
        : { orderBy?: StockLocationGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, StockLocationGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetStockLocationGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the StockLocation model
   */
  readonly fields: StockLocationFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for StockLocation.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__StockLocationClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    packagedStock<T extends StockLocation$packagedStockArgs<ExtArgs> = {}>(args?: Subset<T, StockLocation$packagedStockArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PackagedStockPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    shelfStock<T extends StockLocation$shelfStockArgs<ExtArgs> = {}>(args?: Subset<T, StockLocation$shelfStockArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ShelfStockPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    shipmentsIn<T extends StockLocation$shipmentsInArgs<ExtArgs> = {}>(args?: Subset<T, StockLocation$shipmentsInArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ShipmentPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the StockLocation model
   */
  interface StockLocationFieldRefs {
    readonly id: FieldRef<"StockLocation", 'String'>
    readonly branchId: FieldRef<"StockLocation", 'String'>
    readonly type: FieldRef<"StockLocation", 'LocationType'>
    readonly isBoutique: FieldRef<"StockLocation", 'Boolean'>
    readonly createdAt: FieldRef<"StockLocation", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * StockLocation findUnique
   */
  export type StockLocationFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the StockLocation
     */
    select?: StockLocationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the StockLocation
     */
    omit?: StockLocationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: StockLocationInclude<ExtArgs> | null
    /**
     * Filter, which StockLocation to fetch.
     */
    where: StockLocationWhereUniqueInput
  }

  /**
   * StockLocation findUniqueOrThrow
   */
  export type StockLocationFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the StockLocation
     */
    select?: StockLocationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the StockLocation
     */
    omit?: StockLocationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: StockLocationInclude<ExtArgs> | null
    /**
     * Filter, which StockLocation to fetch.
     */
    where: StockLocationWhereUniqueInput
  }

  /**
   * StockLocation findFirst
   */
  export type StockLocationFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the StockLocation
     */
    select?: StockLocationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the StockLocation
     */
    omit?: StockLocationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: StockLocationInclude<ExtArgs> | null
    /**
     * Filter, which StockLocation to fetch.
     */
    where?: StockLocationWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of StockLocations to fetch.
     */
    orderBy?: StockLocationOrderByWithRelationInput | StockLocationOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for StockLocations.
     */
    cursor?: StockLocationWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` StockLocations from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` StockLocations.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of StockLocations.
     */
    distinct?: StockLocationScalarFieldEnum | StockLocationScalarFieldEnum[]
  }

  /**
   * StockLocation findFirstOrThrow
   */
  export type StockLocationFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the StockLocation
     */
    select?: StockLocationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the StockLocation
     */
    omit?: StockLocationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: StockLocationInclude<ExtArgs> | null
    /**
     * Filter, which StockLocation to fetch.
     */
    where?: StockLocationWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of StockLocations to fetch.
     */
    orderBy?: StockLocationOrderByWithRelationInput | StockLocationOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for StockLocations.
     */
    cursor?: StockLocationWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` StockLocations from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` StockLocations.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of StockLocations.
     */
    distinct?: StockLocationScalarFieldEnum | StockLocationScalarFieldEnum[]
  }

  /**
   * StockLocation findMany
   */
  export type StockLocationFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the StockLocation
     */
    select?: StockLocationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the StockLocation
     */
    omit?: StockLocationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: StockLocationInclude<ExtArgs> | null
    /**
     * Filter, which StockLocations to fetch.
     */
    where?: StockLocationWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of StockLocations to fetch.
     */
    orderBy?: StockLocationOrderByWithRelationInput | StockLocationOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing StockLocations.
     */
    cursor?: StockLocationWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` StockLocations from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` StockLocations.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of StockLocations.
     */
    distinct?: StockLocationScalarFieldEnum | StockLocationScalarFieldEnum[]
  }

  /**
   * StockLocation create
   */
  export type StockLocationCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the StockLocation
     */
    select?: StockLocationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the StockLocation
     */
    omit?: StockLocationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: StockLocationInclude<ExtArgs> | null
    /**
     * The data needed to create a StockLocation.
     */
    data: XOR<StockLocationCreateInput, StockLocationUncheckedCreateInput>
  }

  /**
   * StockLocation createMany
   */
  export type StockLocationCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many StockLocations.
     */
    data: StockLocationCreateManyInput | StockLocationCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * StockLocation createManyAndReturn
   */
  export type StockLocationCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the StockLocation
     */
    select?: StockLocationSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the StockLocation
     */
    omit?: StockLocationOmit<ExtArgs> | null
    /**
     * The data used to create many StockLocations.
     */
    data: StockLocationCreateManyInput | StockLocationCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * StockLocation update
   */
  export type StockLocationUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the StockLocation
     */
    select?: StockLocationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the StockLocation
     */
    omit?: StockLocationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: StockLocationInclude<ExtArgs> | null
    /**
     * The data needed to update a StockLocation.
     */
    data: XOR<StockLocationUpdateInput, StockLocationUncheckedUpdateInput>
    /**
     * Choose, which StockLocation to update.
     */
    where: StockLocationWhereUniqueInput
  }

  /**
   * StockLocation updateMany
   */
  export type StockLocationUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update StockLocations.
     */
    data: XOR<StockLocationUpdateManyMutationInput, StockLocationUncheckedUpdateManyInput>
    /**
     * Filter which StockLocations to update
     */
    where?: StockLocationWhereInput
    /**
     * Limit how many StockLocations to update.
     */
    limit?: number
  }

  /**
   * StockLocation updateManyAndReturn
   */
  export type StockLocationUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the StockLocation
     */
    select?: StockLocationSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the StockLocation
     */
    omit?: StockLocationOmit<ExtArgs> | null
    /**
     * The data used to update StockLocations.
     */
    data: XOR<StockLocationUpdateManyMutationInput, StockLocationUncheckedUpdateManyInput>
    /**
     * Filter which StockLocations to update
     */
    where?: StockLocationWhereInput
    /**
     * Limit how many StockLocations to update.
     */
    limit?: number
  }

  /**
   * StockLocation upsert
   */
  export type StockLocationUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the StockLocation
     */
    select?: StockLocationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the StockLocation
     */
    omit?: StockLocationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: StockLocationInclude<ExtArgs> | null
    /**
     * The filter to search for the StockLocation to update in case it exists.
     */
    where: StockLocationWhereUniqueInput
    /**
     * In case the StockLocation found by the `where` argument doesn't exist, create a new StockLocation with this data.
     */
    create: XOR<StockLocationCreateInput, StockLocationUncheckedCreateInput>
    /**
     * In case the StockLocation was found with the provided `where` argument, update it with this data.
     */
    update: XOR<StockLocationUpdateInput, StockLocationUncheckedUpdateInput>
  }

  /**
   * StockLocation delete
   */
  export type StockLocationDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the StockLocation
     */
    select?: StockLocationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the StockLocation
     */
    omit?: StockLocationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: StockLocationInclude<ExtArgs> | null
    /**
     * Filter which StockLocation to delete.
     */
    where: StockLocationWhereUniqueInput
  }

  /**
   * StockLocation deleteMany
   */
  export type StockLocationDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which StockLocations to delete
     */
    where?: StockLocationWhereInput
    /**
     * Limit how many StockLocations to delete.
     */
    limit?: number
  }

  /**
   * StockLocation.packagedStock
   */
  export type StockLocation$packagedStockArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PackagedStock
     */
    select?: PackagedStockSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PackagedStock
     */
    omit?: PackagedStockOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PackagedStockInclude<ExtArgs> | null
    where?: PackagedStockWhereInput
    orderBy?: PackagedStockOrderByWithRelationInput | PackagedStockOrderByWithRelationInput[]
    cursor?: PackagedStockWhereUniqueInput
    take?: number
    skip?: number
    distinct?: PackagedStockScalarFieldEnum | PackagedStockScalarFieldEnum[]
  }

  /**
   * StockLocation.shelfStock
   */
  export type StockLocation$shelfStockArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ShelfStock
     */
    select?: ShelfStockSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ShelfStock
     */
    omit?: ShelfStockOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ShelfStockInclude<ExtArgs> | null
    where?: ShelfStockWhereInput
    orderBy?: ShelfStockOrderByWithRelationInput | ShelfStockOrderByWithRelationInput[]
    cursor?: ShelfStockWhereUniqueInput
    take?: number
    skip?: number
    distinct?: ShelfStockScalarFieldEnum | ShelfStockScalarFieldEnum[]
  }

  /**
   * StockLocation.shipmentsIn
   */
  export type StockLocation$shipmentsInArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Shipment
     */
    select?: ShipmentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Shipment
     */
    omit?: ShipmentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ShipmentInclude<ExtArgs> | null
    where?: ShipmentWhereInput
    orderBy?: ShipmentOrderByWithRelationInput | ShipmentOrderByWithRelationInput[]
    cursor?: ShipmentWhereUniqueInput
    take?: number
    skip?: number
    distinct?: ShipmentScalarFieldEnum | ShipmentScalarFieldEnum[]
  }

  /**
   * StockLocation without action
   */
  export type StockLocationDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the StockLocation
     */
    select?: StockLocationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the StockLocation
     */
    omit?: StockLocationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: StockLocationInclude<ExtArgs> | null
  }


  /**
   * Model PackagedStock
   */

  export type AggregatePackagedStock = {
    _count: PackagedStockCountAggregateOutputType | null
    _avg: PackagedStockAvgAggregateOutputType | null
    _sum: PackagedStockSumAggregateOutputType | null
    _min: PackagedStockMinAggregateOutputType | null
    _max: PackagedStockMaxAggregateOutputType | null
  }

  export type PackagedStockAvgAggregateOutputType = {
    unitCount: number | null
    reservedUnits: number | null
  }

  export type PackagedStockSumAggregateOutputType = {
    unitCount: number | null
    reservedUnits: number | null
  }

  export type PackagedStockMinAggregateOutputType = {
    id: string | null
    locationId: string | null
    variantId: string | null
    unitId: string | null
    unitCount: number | null
    reservedUnits: number | null
    updatedAt: Date | null
  }

  export type PackagedStockMaxAggregateOutputType = {
    id: string | null
    locationId: string | null
    variantId: string | null
    unitId: string | null
    unitCount: number | null
    reservedUnits: number | null
    updatedAt: Date | null
  }

  export type PackagedStockCountAggregateOutputType = {
    id: number
    locationId: number
    variantId: number
    unitId: number
    unitCount: number
    reservedUnits: number
    updatedAt: number
    _all: number
  }


  export type PackagedStockAvgAggregateInputType = {
    unitCount?: true
    reservedUnits?: true
  }

  export type PackagedStockSumAggregateInputType = {
    unitCount?: true
    reservedUnits?: true
  }

  export type PackagedStockMinAggregateInputType = {
    id?: true
    locationId?: true
    variantId?: true
    unitId?: true
    unitCount?: true
    reservedUnits?: true
    updatedAt?: true
  }

  export type PackagedStockMaxAggregateInputType = {
    id?: true
    locationId?: true
    variantId?: true
    unitId?: true
    unitCount?: true
    reservedUnits?: true
    updatedAt?: true
  }

  export type PackagedStockCountAggregateInputType = {
    id?: true
    locationId?: true
    variantId?: true
    unitId?: true
    unitCount?: true
    reservedUnits?: true
    updatedAt?: true
    _all?: true
  }

  export type PackagedStockAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which PackagedStock to aggregate.
     */
    where?: PackagedStockWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of PackagedStocks to fetch.
     */
    orderBy?: PackagedStockOrderByWithRelationInput | PackagedStockOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: PackagedStockWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` PackagedStocks from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` PackagedStocks.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned PackagedStocks
    **/
    _count?: true | PackagedStockCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: PackagedStockAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: PackagedStockSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: PackagedStockMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: PackagedStockMaxAggregateInputType
  }

  export type GetPackagedStockAggregateType<T extends PackagedStockAggregateArgs> = {
        [P in keyof T & keyof AggregatePackagedStock]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregatePackagedStock[P]>
      : GetScalarType<T[P], AggregatePackagedStock[P]>
  }




  export type PackagedStockGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: PackagedStockWhereInput
    orderBy?: PackagedStockOrderByWithAggregationInput | PackagedStockOrderByWithAggregationInput[]
    by: PackagedStockScalarFieldEnum[] | PackagedStockScalarFieldEnum
    having?: PackagedStockScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: PackagedStockCountAggregateInputType | true
    _avg?: PackagedStockAvgAggregateInputType
    _sum?: PackagedStockSumAggregateInputType
    _min?: PackagedStockMinAggregateInputType
    _max?: PackagedStockMaxAggregateInputType
  }

  export type PackagedStockGroupByOutputType = {
    id: string
    locationId: string
    variantId: string
    unitId: string
    unitCount: number
    reservedUnits: number
    updatedAt: Date
    _count: PackagedStockCountAggregateOutputType | null
    _avg: PackagedStockAvgAggregateOutputType | null
    _sum: PackagedStockSumAggregateOutputType | null
    _min: PackagedStockMinAggregateOutputType | null
    _max: PackagedStockMaxAggregateOutputType | null
  }

  type GetPackagedStockGroupByPayload<T extends PackagedStockGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<PackagedStockGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof PackagedStockGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], PackagedStockGroupByOutputType[P]>
            : GetScalarType<T[P], PackagedStockGroupByOutputType[P]>
        }
      >
    >


  export type PackagedStockSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    locationId?: boolean
    variantId?: boolean
    unitId?: boolean
    unitCount?: boolean
    reservedUnits?: boolean
    updatedAt?: boolean
    location?: boolean | StockLocationDefaultArgs<ExtArgs>
    variant?: boolean | ProductVariantDefaultArgs<ExtArgs>
    unit?: boolean | PackagingUnitDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["packagedStock"]>

  export type PackagedStockSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    locationId?: boolean
    variantId?: boolean
    unitId?: boolean
    unitCount?: boolean
    reservedUnits?: boolean
    updatedAt?: boolean
    location?: boolean | StockLocationDefaultArgs<ExtArgs>
    variant?: boolean | ProductVariantDefaultArgs<ExtArgs>
    unit?: boolean | PackagingUnitDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["packagedStock"]>

  export type PackagedStockSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    locationId?: boolean
    variantId?: boolean
    unitId?: boolean
    unitCount?: boolean
    reservedUnits?: boolean
    updatedAt?: boolean
    location?: boolean | StockLocationDefaultArgs<ExtArgs>
    variant?: boolean | ProductVariantDefaultArgs<ExtArgs>
    unit?: boolean | PackagingUnitDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["packagedStock"]>

  export type PackagedStockSelectScalar = {
    id?: boolean
    locationId?: boolean
    variantId?: boolean
    unitId?: boolean
    unitCount?: boolean
    reservedUnits?: boolean
    updatedAt?: boolean
  }

  export type PackagedStockOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "locationId" | "variantId" | "unitId" | "unitCount" | "reservedUnits" | "updatedAt", ExtArgs["result"]["packagedStock"]>
  export type PackagedStockInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    location?: boolean | StockLocationDefaultArgs<ExtArgs>
    variant?: boolean | ProductVariantDefaultArgs<ExtArgs>
    unit?: boolean | PackagingUnitDefaultArgs<ExtArgs>
  }
  export type PackagedStockIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    location?: boolean | StockLocationDefaultArgs<ExtArgs>
    variant?: boolean | ProductVariantDefaultArgs<ExtArgs>
    unit?: boolean | PackagingUnitDefaultArgs<ExtArgs>
  }
  export type PackagedStockIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    location?: boolean | StockLocationDefaultArgs<ExtArgs>
    variant?: boolean | ProductVariantDefaultArgs<ExtArgs>
    unit?: boolean | PackagingUnitDefaultArgs<ExtArgs>
  }

  export type $PackagedStockPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "PackagedStock"
    objects: {
      location: Prisma.$StockLocationPayload<ExtArgs>
      variant: Prisma.$ProductVariantPayload<ExtArgs>
      unit: Prisma.$PackagingUnitPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      locationId: string
      variantId: string
      unitId: string
      unitCount: number
      reservedUnits: number
      updatedAt: Date
    }, ExtArgs["result"]["packagedStock"]>
    composites: {}
  }

  type PackagedStockGetPayload<S extends boolean | null | undefined | PackagedStockDefaultArgs> = $Result.GetResult<Prisma.$PackagedStockPayload, S>

  type PackagedStockCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<PackagedStockFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: PackagedStockCountAggregateInputType | true
    }

  export interface PackagedStockDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['PackagedStock'], meta: { name: 'PackagedStock' } }
    /**
     * Find zero or one PackagedStock that matches the filter.
     * @param {PackagedStockFindUniqueArgs} args - Arguments to find a PackagedStock
     * @example
     * // Get one PackagedStock
     * const packagedStock = await prisma.packagedStock.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends PackagedStockFindUniqueArgs>(args: SelectSubset<T, PackagedStockFindUniqueArgs<ExtArgs>>): Prisma__PackagedStockClient<$Result.GetResult<Prisma.$PackagedStockPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one PackagedStock that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {PackagedStockFindUniqueOrThrowArgs} args - Arguments to find a PackagedStock
     * @example
     * // Get one PackagedStock
     * const packagedStock = await prisma.packagedStock.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends PackagedStockFindUniqueOrThrowArgs>(args: SelectSubset<T, PackagedStockFindUniqueOrThrowArgs<ExtArgs>>): Prisma__PackagedStockClient<$Result.GetResult<Prisma.$PackagedStockPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first PackagedStock that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PackagedStockFindFirstArgs} args - Arguments to find a PackagedStock
     * @example
     * // Get one PackagedStock
     * const packagedStock = await prisma.packagedStock.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends PackagedStockFindFirstArgs>(args?: SelectSubset<T, PackagedStockFindFirstArgs<ExtArgs>>): Prisma__PackagedStockClient<$Result.GetResult<Prisma.$PackagedStockPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first PackagedStock that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PackagedStockFindFirstOrThrowArgs} args - Arguments to find a PackagedStock
     * @example
     * // Get one PackagedStock
     * const packagedStock = await prisma.packagedStock.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends PackagedStockFindFirstOrThrowArgs>(args?: SelectSubset<T, PackagedStockFindFirstOrThrowArgs<ExtArgs>>): Prisma__PackagedStockClient<$Result.GetResult<Prisma.$PackagedStockPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more PackagedStocks that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PackagedStockFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all PackagedStocks
     * const packagedStocks = await prisma.packagedStock.findMany()
     * 
     * // Get first 10 PackagedStocks
     * const packagedStocks = await prisma.packagedStock.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const packagedStockWithIdOnly = await prisma.packagedStock.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends PackagedStockFindManyArgs>(args?: SelectSubset<T, PackagedStockFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PackagedStockPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a PackagedStock.
     * @param {PackagedStockCreateArgs} args - Arguments to create a PackagedStock.
     * @example
     * // Create one PackagedStock
     * const PackagedStock = await prisma.packagedStock.create({
     *   data: {
     *     // ... data to create a PackagedStock
     *   }
     * })
     * 
     */
    create<T extends PackagedStockCreateArgs>(args: SelectSubset<T, PackagedStockCreateArgs<ExtArgs>>): Prisma__PackagedStockClient<$Result.GetResult<Prisma.$PackagedStockPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many PackagedStocks.
     * @param {PackagedStockCreateManyArgs} args - Arguments to create many PackagedStocks.
     * @example
     * // Create many PackagedStocks
     * const packagedStock = await prisma.packagedStock.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends PackagedStockCreateManyArgs>(args?: SelectSubset<T, PackagedStockCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many PackagedStocks and returns the data saved in the database.
     * @param {PackagedStockCreateManyAndReturnArgs} args - Arguments to create many PackagedStocks.
     * @example
     * // Create many PackagedStocks
     * const packagedStock = await prisma.packagedStock.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many PackagedStocks and only return the `id`
     * const packagedStockWithIdOnly = await prisma.packagedStock.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends PackagedStockCreateManyAndReturnArgs>(args?: SelectSubset<T, PackagedStockCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PackagedStockPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a PackagedStock.
     * @param {PackagedStockDeleteArgs} args - Arguments to delete one PackagedStock.
     * @example
     * // Delete one PackagedStock
     * const PackagedStock = await prisma.packagedStock.delete({
     *   where: {
     *     // ... filter to delete one PackagedStock
     *   }
     * })
     * 
     */
    delete<T extends PackagedStockDeleteArgs>(args: SelectSubset<T, PackagedStockDeleteArgs<ExtArgs>>): Prisma__PackagedStockClient<$Result.GetResult<Prisma.$PackagedStockPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one PackagedStock.
     * @param {PackagedStockUpdateArgs} args - Arguments to update one PackagedStock.
     * @example
     * // Update one PackagedStock
     * const packagedStock = await prisma.packagedStock.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends PackagedStockUpdateArgs>(args: SelectSubset<T, PackagedStockUpdateArgs<ExtArgs>>): Prisma__PackagedStockClient<$Result.GetResult<Prisma.$PackagedStockPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more PackagedStocks.
     * @param {PackagedStockDeleteManyArgs} args - Arguments to filter PackagedStocks to delete.
     * @example
     * // Delete a few PackagedStocks
     * const { count } = await prisma.packagedStock.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends PackagedStockDeleteManyArgs>(args?: SelectSubset<T, PackagedStockDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more PackagedStocks.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PackagedStockUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many PackagedStocks
     * const packagedStock = await prisma.packagedStock.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends PackagedStockUpdateManyArgs>(args: SelectSubset<T, PackagedStockUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more PackagedStocks and returns the data updated in the database.
     * @param {PackagedStockUpdateManyAndReturnArgs} args - Arguments to update many PackagedStocks.
     * @example
     * // Update many PackagedStocks
     * const packagedStock = await prisma.packagedStock.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more PackagedStocks and only return the `id`
     * const packagedStockWithIdOnly = await prisma.packagedStock.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends PackagedStockUpdateManyAndReturnArgs>(args: SelectSubset<T, PackagedStockUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PackagedStockPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one PackagedStock.
     * @param {PackagedStockUpsertArgs} args - Arguments to update or create a PackagedStock.
     * @example
     * // Update or create a PackagedStock
     * const packagedStock = await prisma.packagedStock.upsert({
     *   create: {
     *     // ... data to create a PackagedStock
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the PackagedStock we want to update
     *   }
     * })
     */
    upsert<T extends PackagedStockUpsertArgs>(args: SelectSubset<T, PackagedStockUpsertArgs<ExtArgs>>): Prisma__PackagedStockClient<$Result.GetResult<Prisma.$PackagedStockPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of PackagedStocks.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PackagedStockCountArgs} args - Arguments to filter PackagedStocks to count.
     * @example
     * // Count the number of PackagedStocks
     * const count = await prisma.packagedStock.count({
     *   where: {
     *     // ... the filter for the PackagedStocks we want to count
     *   }
     * })
    **/
    count<T extends PackagedStockCountArgs>(
      args?: Subset<T, PackagedStockCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], PackagedStockCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a PackagedStock.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PackagedStockAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends PackagedStockAggregateArgs>(args: Subset<T, PackagedStockAggregateArgs>): Prisma.PrismaPromise<GetPackagedStockAggregateType<T>>

    /**
     * Group by PackagedStock.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PackagedStockGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends PackagedStockGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: PackagedStockGroupByArgs['orderBy'] }
        : { orderBy?: PackagedStockGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, PackagedStockGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetPackagedStockGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the PackagedStock model
   */
  readonly fields: PackagedStockFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for PackagedStock.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__PackagedStockClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    location<T extends StockLocationDefaultArgs<ExtArgs> = {}>(args?: Subset<T, StockLocationDefaultArgs<ExtArgs>>): Prisma__StockLocationClient<$Result.GetResult<Prisma.$StockLocationPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    variant<T extends ProductVariantDefaultArgs<ExtArgs> = {}>(args?: Subset<T, ProductVariantDefaultArgs<ExtArgs>>): Prisma__ProductVariantClient<$Result.GetResult<Prisma.$ProductVariantPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    unit<T extends PackagingUnitDefaultArgs<ExtArgs> = {}>(args?: Subset<T, PackagingUnitDefaultArgs<ExtArgs>>): Prisma__PackagingUnitClient<$Result.GetResult<Prisma.$PackagingUnitPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the PackagedStock model
   */
  interface PackagedStockFieldRefs {
    readonly id: FieldRef<"PackagedStock", 'String'>
    readonly locationId: FieldRef<"PackagedStock", 'String'>
    readonly variantId: FieldRef<"PackagedStock", 'String'>
    readonly unitId: FieldRef<"PackagedStock", 'String'>
    readonly unitCount: FieldRef<"PackagedStock", 'Int'>
    readonly reservedUnits: FieldRef<"PackagedStock", 'Int'>
    readonly updatedAt: FieldRef<"PackagedStock", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * PackagedStock findUnique
   */
  export type PackagedStockFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PackagedStock
     */
    select?: PackagedStockSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PackagedStock
     */
    omit?: PackagedStockOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PackagedStockInclude<ExtArgs> | null
    /**
     * Filter, which PackagedStock to fetch.
     */
    where: PackagedStockWhereUniqueInput
  }

  /**
   * PackagedStock findUniqueOrThrow
   */
  export type PackagedStockFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PackagedStock
     */
    select?: PackagedStockSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PackagedStock
     */
    omit?: PackagedStockOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PackagedStockInclude<ExtArgs> | null
    /**
     * Filter, which PackagedStock to fetch.
     */
    where: PackagedStockWhereUniqueInput
  }

  /**
   * PackagedStock findFirst
   */
  export type PackagedStockFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PackagedStock
     */
    select?: PackagedStockSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PackagedStock
     */
    omit?: PackagedStockOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PackagedStockInclude<ExtArgs> | null
    /**
     * Filter, which PackagedStock to fetch.
     */
    where?: PackagedStockWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of PackagedStocks to fetch.
     */
    orderBy?: PackagedStockOrderByWithRelationInput | PackagedStockOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for PackagedStocks.
     */
    cursor?: PackagedStockWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` PackagedStocks from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` PackagedStocks.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of PackagedStocks.
     */
    distinct?: PackagedStockScalarFieldEnum | PackagedStockScalarFieldEnum[]
  }

  /**
   * PackagedStock findFirstOrThrow
   */
  export type PackagedStockFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PackagedStock
     */
    select?: PackagedStockSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PackagedStock
     */
    omit?: PackagedStockOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PackagedStockInclude<ExtArgs> | null
    /**
     * Filter, which PackagedStock to fetch.
     */
    where?: PackagedStockWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of PackagedStocks to fetch.
     */
    orderBy?: PackagedStockOrderByWithRelationInput | PackagedStockOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for PackagedStocks.
     */
    cursor?: PackagedStockWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` PackagedStocks from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` PackagedStocks.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of PackagedStocks.
     */
    distinct?: PackagedStockScalarFieldEnum | PackagedStockScalarFieldEnum[]
  }

  /**
   * PackagedStock findMany
   */
  export type PackagedStockFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PackagedStock
     */
    select?: PackagedStockSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PackagedStock
     */
    omit?: PackagedStockOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PackagedStockInclude<ExtArgs> | null
    /**
     * Filter, which PackagedStocks to fetch.
     */
    where?: PackagedStockWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of PackagedStocks to fetch.
     */
    orderBy?: PackagedStockOrderByWithRelationInput | PackagedStockOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing PackagedStocks.
     */
    cursor?: PackagedStockWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` PackagedStocks from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` PackagedStocks.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of PackagedStocks.
     */
    distinct?: PackagedStockScalarFieldEnum | PackagedStockScalarFieldEnum[]
  }

  /**
   * PackagedStock create
   */
  export type PackagedStockCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PackagedStock
     */
    select?: PackagedStockSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PackagedStock
     */
    omit?: PackagedStockOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PackagedStockInclude<ExtArgs> | null
    /**
     * The data needed to create a PackagedStock.
     */
    data: XOR<PackagedStockCreateInput, PackagedStockUncheckedCreateInput>
  }

  /**
   * PackagedStock createMany
   */
  export type PackagedStockCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many PackagedStocks.
     */
    data: PackagedStockCreateManyInput | PackagedStockCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * PackagedStock createManyAndReturn
   */
  export type PackagedStockCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PackagedStock
     */
    select?: PackagedStockSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the PackagedStock
     */
    omit?: PackagedStockOmit<ExtArgs> | null
    /**
     * The data used to create many PackagedStocks.
     */
    data: PackagedStockCreateManyInput | PackagedStockCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PackagedStockIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * PackagedStock update
   */
  export type PackagedStockUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PackagedStock
     */
    select?: PackagedStockSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PackagedStock
     */
    omit?: PackagedStockOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PackagedStockInclude<ExtArgs> | null
    /**
     * The data needed to update a PackagedStock.
     */
    data: XOR<PackagedStockUpdateInput, PackagedStockUncheckedUpdateInput>
    /**
     * Choose, which PackagedStock to update.
     */
    where: PackagedStockWhereUniqueInput
  }

  /**
   * PackagedStock updateMany
   */
  export type PackagedStockUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update PackagedStocks.
     */
    data: XOR<PackagedStockUpdateManyMutationInput, PackagedStockUncheckedUpdateManyInput>
    /**
     * Filter which PackagedStocks to update
     */
    where?: PackagedStockWhereInput
    /**
     * Limit how many PackagedStocks to update.
     */
    limit?: number
  }

  /**
   * PackagedStock updateManyAndReturn
   */
  export type PackagedStockUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PackagedStock
     */
    select?: PackagedStockSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the PackagedStock
     */
    omit?: PackagedStockOmit<ExtArgs> | null
    /**
     * The data used to update PackagedStocks.
     */
    data: XOR<PackagedStockUpdateManyMutationInput, PackagedStockUncheckedUpdateManyInput>
    /**
     * Filter which PackagedStocks to update
     */
    where?: PackagedStockWhereInput
    /**
     * Limit how many PackagedStocks to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PackagedStockIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * PackagedStock upsert
   */
  export type PackagedStockUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PackagedStock
     */
    select?: PackagedStockSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PackagedStock
     */
    omit?: PackagedStockOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PackagedStockInclude<ExtArgs> | null
    /**
     * The filter to search for the PackagedStock to update in case it exists.
     */
    where: PackagedStockWhereUniqueInput
    /**
     * In case the PackagedStock found by the `where` argument doesn't exist, create a new PackagedStock with this data.
     */
    create: XOR<PackagedStockCreateInput, PackagedStockUncheckedCreateInput>
    /**
     * In case the PackagedStock was found with the provided `where` argument, update it with this data.
     */
    update: XOR<PackagedStockUpdateInput, PackagedStockUncheckedUpdateInput>
  }

  /**
   * PackagedStock delete
   */
  export type PackagedStockDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PackagedStock
     */
    select?: PackagedStockSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PackagedStock
     */
    omit?: PackagedStockOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PackagedStockInclude<ExtArgs> | null
    /**
     * Filter which PackagedStock to delete.
     */
    where: PackagedStockWhereUniqueInput
  }

  /**
   * PackagedStock deleteMany
   */
  export type PackagedStockDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which PackagedStocks to delete
     */
    where?: PackagedStockWhereInput
    /**
     * Limit how many PackagedStocks to delete.
     */
    limit?: number
  }

  /**
   * PackagedStock without action
   */
  export type PackagedStockDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PackagedStock
     */
    select?: PackagedStockSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PackagedStock
     */
    omit?: PackagedStockOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PackagedStockInclude<ExtArgs> | null
  }


  /**
   * Model ShelfStock
   */

  export type AggregateShelfStock = {
    _count: ShelfStockCountAggregateOutputType | null
    _avg: ShelfStockAvgAggregateOutputType | null
    _sum: ShelfStockSumAggregateOutputType | null
    _min: ShelfStockMinAggregateOutputType | null
    _max: ShelfStockMaxAggregateOutputType | null
  }

  export type ShelfStockAvgAggregateOutputType = {
    pairCount: number | null
    reservedPairs: number | null
    lowStockThreshold: number | null
  }

  export type ShelfStockSumAggregateOutputType = {
    pairCount: number | null
    reservedPairs: number | null
    lowStockThreshold: number | null
  }

  export type ShelfStockMinAggregateOutputType = {
    id: string | null
    locationId: string | null
    variantId: string | null
    pairCount: number | null
    reservedPairs: number | null
    lowStockThreshold: number | null
    updatedAt: Date | null
  }

  export type ShelfStockMaxAggregateOutputType = {
    id: string | null
    locationId: string | null
    variantId: string | null
    pairCount: number | null
    reservedPairs: number | null
    lowStockThreshold: number | null
    updatedAt: Date | null
  }

  export type ShelfStockCountAggregateOutputType = {
    id: number
    locationId: number
    variantId: number
    pairCount: number
    reservedPairs: number
    lowStockThreshold: number
    updatedAt: number
    _all: number
  }


  export type ShelfStockAvgAggregateInputType = {
    pairCount?: true
    reservedPairs?: true
    lowStockThreshold?: true
  }

  export type ShelfStockSumAggregateInputType = {
    pairCount?: true
    reservedPairs?: true
    lowStockThreshold?: true
  }

  export type ShelfStockMinAggregateInputType = {
    id?: true
    locationId?: true
    variantId?: true
    pairCount?: true
    reservedPairs?: true
    lowStockThreshold?: true
    updatedAt?: true
  }

  export type ShelfStockMaxAggregateInputType = {
    id?: true
    locationId?: true
    variantId?: true
    pairCount?: true
    reservedPairs?: true
    lowStockThreshold?: true
    updatedAt?: true
  }

  export type ShelfStockCountAggregateInputType = {
    id?: true
    locationId?: true
    variantId?: true
    pairCount?: true
    reservedPairs?: true
    lowStockThreshold?: true
    updatedAt?: true
    _all?: true
  }

  export type ShelfStockAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which ShelfStock to aggregate.
     */
    where?: ShelfStockWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ShelfStocks to fetch.
     */
    orderBy?: ShelfStockOrderByWithRelationInput | ShelfStockOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: ShelfStockWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ShelfStocks from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ShelfStocks.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned ShelfStocks
    **/
    _count?: true | ShelfStockCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: ShelfStockAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: ShelfStockSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: ShelfStockMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: ShelfStockMaxAggregateInputType
  }

  export type GetShelfStockAggregateType<T extends ShelfStockAggregateArgs> = {
        [P in keyof T & keyof AggregateShelfStock]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateShelfStock[P]>
      : GetScalarType<T[P], AggregateShelfStock[P]>
  }




  export type ShelfStockGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ShelfStockWhereInput
    orderBy?: ShelfStockOrderByWithAggregationInput | ShelfStockOrderByWithAggregationInput[]
    by: ShelfStockScalarFieldEnum[] | ShelfStockScalarFieldEnum
    having?: ShelfStockScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: ShelfStockCountAggregateInputType | true
    _avg?: ShelfStockAvgAggregateInputType
    _sum?: ShelfStockSumAggregateInputType
    _min?: ShelfStockMinAggregateInputType
    _max?: ShelfStockMaxAggregateInputType
  }

  export type ShelfStockGroupByOutputType = {
    id: string
    locationId: string
    variantId: string
    pairCount: number
    reservedPairs: number
    lowStockThreshold: number
    updatedAt: Date
    _count: ShelfStockCountAggregateOutputType | null
    _avg: ShelfStockAvgAggregateOutputType | null
    _sum: ShelfStockSumAggregateOutputType | null
    _min: ShelfStockMinAggregateOutputType | null
    _max: ShelfStockMaxAggregateOutputType | null
  }

  type GetShelfStockGroupByPayload<T extends ShelfStockGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<ShelfStockGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof ShelfStockGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], ShelfStockGroupByOutputType[P]>
            : GetScalarType<T[P], ShelfStockGroupByOutputType[P]>
        }
      >
    >


  export type ShelfStockSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    locationId?: boolean
    variantId?: boolean
    pairCount?: boolean
    reservedPairs?: boolean
    lowStockThreshold?: boolean
    updatedAt?: boolean
    location?: boolean | StockLocationDefaultArgs<ExtArgs>
    variant?: boolean | ProductVariantDefaultArgs<ExtArgs>
    colorCounts?: boolean | ShelfStock$colorCountsArgs<ExtArgs>
    _count?: boolean | ShelfStockCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["shelfStock"]>

  export type ShelfStockSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    locationId?: boolean
    variantId?: boolean
    pairCount?: boolean
    reservedPairs?: boolean
    lowStockThreshold?: boolean
    updatedAt?: boolean
    location?: boolean | StockLocationDefaultArgs<ExtArgs>
    variant?: boolean | ProductVariantDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["shelfStock"]>

  export type ShelfStockSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    locationId?: boolean
    variantId?: boolean
    pairCount?: boolean
    reservedPairs?: boolean
    lowStockThreshold?: boolean
    updatedAt?: boolean
    location?: boolean | StockLocationDefaultArgs<ExtArgs>
    variant?: boolean | ProductVariantDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["shelfStock"]>

  export type ShelfStockSelectScalar = {
    id?: boolean
    locationId?: boolean
    variantId?: boolean
    pairCount?: boolean
    reservedPairs?: boolean
    lowStockThreshold?: boolean
    updatedAt?: boolean
  }

  export type ShelfStockOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "locationId" | "variantId" | "pairCount" | "reservedPairs" | "lowStockThreshold" | "updatedAt", ExtArgs["result"]["shelfStock"]>
  export type ShelfStockInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    location?: boolean | StockLocationDefaultArgs<ExtArgs>
    variant?: boolean | ProductVariantDefaultArgs<ExtArgs>
    colorCounts?: boolean | ShelfStock$colorCountsArgs<ExtArgs>
    _count?: boolean | ShelfStockCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type ShelfStockIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    location?: boolean | StockLocationDefaultArgs<ExtArgs>
    variant?: boolean | ProductVariantDefaultArgs<ExtArgs>
  }
  export type ShelfStockIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    location?: boolean | StockLocationDefaultArgs<ExtArgs>
    variant?: boolean | ProductVariantDefaultArgs<ExtArgs>
  }

  export type $ShelfStockPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "ShelfStock"
    objects: {
      location: Prisma.$StockLocationPayload<ExtArgs>
      variant: Prisma.$ProductVariantPayload<ExtArgs>
      colorCounts: Prisma.$BoutiqueColorCountPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      locationId: string
      variantId: string
      pairCount: number
      reservedPairs: number
      lowStockThreshold: number
      updatedAt: Date
    }, ExtArgs["result"]["shelfStock"]>
    composites: {}
  }

  type ShelfStockGetPayload<S extends boolean | null | undefined | ShelfStockDefaultArgs> = $Result.GetResult<Prisma.$ShelfStockPayload, S>

  type ShelfStockCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<ShelfStockFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: ShelfStockCountAggregateInputType | true
    }

  export interface ShelfStockDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['ShelfStock'], meta: { name: 'ShelfStock' } }
    /**
     * Find zero or one ShelfStock that matches the filter.
     * @param {ShelfStockFindUniqueArgs} args - Arguments to find a ShelfStock
     * @example
     * // Get one ShelfStock
     * const shelfStock = await prisma.shelfStock.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends ShelfStockFindUniqueArgs>(args: SelectSubset<T, ShelfStockFindUniqueArgs<ExtArgs>>): Prisma__ShelfStockClient<$Result.GetResult<Prisma.$ShelfStockPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one ShelfStock that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {ShelfStockFindUniqueOrThrowArgs} args - Arguments to find a ShelfStock
     * @example
     * // Get one ShelfStock
     * const shelfStock = await prisma.shelfStock.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends ShelfStockFindUniqueOrThrowArgs>(args: SelectSubset<T, ShelfStockFindUniqueOrThrowArgs<ExtArgs>>): Prisma__ShelfStockClient<$Result.GetResult<Prisma.$ShelfStockPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first ShelfStock that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ShelfStockFindFirstArgs} args - Arguments to find a ShelfStock
     * @example
     * // Get one ShelfStock
     * const shelfStock = await prisma.shelfStock.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends ShelfStockFindFirstArgs>(args?: SelectSubset<T, ShelfStockFindFirstArgs<ExtArgs>>): Prisma__ShelfStockClient<$Result.GetResult<Prisma.$ShelfStockPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first ShelfStock that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ShelfStockFindFirstOrThrowArgs} args - Arguments to find a ShelfStock
     * @example
     * // Get one ShelfStock
     * const shelfStock = await prisma.shelfStock.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends ShelfStockFindFirstOrThrowArgs>(args?: SelectSubset<T, ShelfStockFindFirstOrThrowArgs<ExtArgs>>): Prisma__ShelfStockClient<$Result.GetResult<Prisma.$ShelfStockPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more ShelfStocks that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ShelfStockFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all ShelfStocks
     * const shelfStocks = await prisma.shelfStock.findMany()
     * 
     * // Get first 10 ShelfStocks
     * const shelfStocks = await prisma.shelfStock.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const shelfStockWithIdOnly = await prisma.shelfStock.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends ShelfStockFindManyArgs>(args?: SelectSubset<T, ShelfStockFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ShelfStockPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a ShelfStock.
     * @param {ShelfStockCreateArgs} args - Arguments to create a ShelfStock.
     * @example
     * // Create one ShelfStock
     * const ShelfStock = await prisma.shelfStock.create({
     *   data: {
     *     // ... data to create a ShelfStock
     *   }
     * })
     * 
     */
    create<T extends ShelfStockCreateArgs>(args: SelectSubset<T, ShelfStockCreateArgs<ExtArgs>>): Prisma__ShelfStockClient<$Result.GetResult<Prisma.$ShelfStockPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many ShelfStocks.
     * @param {ShelfStockCreateManyArgs} args - Arguments to create many ShelfStocks.
     * @example
     * // Create many ShelfStocks
     * const shelfStock = await prisma.shelfStock.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends ShelfStockCreateManyArgs>(args?: SelectSubset<T, ShelfStockCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many ShelfStocks and returns the data saved in the database.
     * @param {ShelfStockCreateManyAndReturnArgs} args - Arguments to create many ShelfStocks.
     * @example
     * // Create many ShelfStocks
     * const shelfStock = await prisma.shelfStock.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many ShelfStocks and only return the `id`
     * const shelfStockWithIdOnly = await prisma.shelfStock.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends ShelfStockCreateManyAndReturnArgs>(args?: SelectSubset<T, ShelfStockCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ShelfStockPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a ShelfStock.
     * @param {ShelfStockDeleteArgs} args - Arguments to delete one ShelfStock.
     * @example
     * // Delete one ShelfStock
     * const ShelfStock = await prisma.shelfStock.delete({
     *   where: {
     *     // ... filter to delete one ShelfStock
     *   }
     * })
     * 
     */
    delete<T extends ShelfStockDeleteArgs>(args: SelectSubset<T, ShelfStockDeleteArgs<ExtArgs>>): Prisma__ShelfStockClient<$Result.GetResult<Prisma.$ShelfStockPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one ShelfStock.
     * @param {ShelfStockUpdateArgs} args - Arguments to update one ShelfStock.
     * @example
     * // Update one ShelfStock
     * const shelfStock = await prisma.shelfStock.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends ShelfStockUpdateArgs>(args: SelectSubset<T, ShelfStockUpdateArgs<ExtArgs>>): Prisma__ShelfStockClient<$Result.GetResult<Prisma.$ShelfStockPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more ShelfStocks.
     * @param {ShelfStockDeleteManyArgs} args - Arguments to filter ShelfStocks to delete.
     * @example
     * // Delete a few ShelfStocks
     * const { count } = await prisma.shelfStock.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends ShelfStockDeleteManyArgs>(args?: SelectSubset<T, ShelfStockDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more ShelfStocks.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ShelfStockUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many ShelfStocks
     * const shelfStock = await prisma.shelfStock.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends ShelfStockUpdateManyArgs>(args: SelectSubset<T, ShelfStockUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more ShelfStocks and returns the data updated in the database.
     * @param {ShelfStockUpdateManyAndReturnArgs} args - Arguments to update many ShelfStocks.
     * @example
     * // Update many ShelfStocks
     * const shelfStock = await prisma.shelfStock.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more ShelfStocks and only return the `id`
     * const shelfStockWithIdOnly = await prisma.shelfStock.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends ShelfStockUpdateManyAndReturnArgs>(args: SelectSubset<T, ShelfStockUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ShelfStockPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one ShelfStock.
     * @param {ShelfStockUpsertArgs} args - Arguments to update or create a ShelfStock.
     * @example
     * // Update or create a ShelfStock
     * const shelfStock = await prisma.shelfStock.upsert({
     *   create: {
     *     // ... data to create a ShelfStock
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the ShelfStock we want to update
     *   }
     * })
     */
    upsert<T extends ShelfStockUpsertArgs>(args: SelectSubset<T, ShelfStockUpsertArgs<ExtArgs>>): Prisma__ShelfStockClient<$Result.GetResult<Prisma.$ShelfStockPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of ShelfStocks.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ShelfStockCountArgs} args - Arguments to filter ShelfStocks to count.
     * @example
     * // Count the number of ShelfStocks
     * const count = await prisma.shelfStock.count({
     *   where: {
     *     // ... the filter for the ShelfStocks we want to count
     *   }
     * })
    **/
    count<T extends ShelfStockCountArgs>(
      args?: Subset<T, ShelfStockCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], ShelfStockCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a ShelfStock.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ShelfStockAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends ShelfStockAggregateArgs>(args: Subset<T, ShelfStockAggregateArgs>): Prisma.PrismaPromise<GetShelfStockAggregateType<T>>

    /**
     * Group by ShelfStock.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ShelfStockGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends ShelfStockGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: ShelfStockGroupByArgs['orderBy'] }
        : { orderBy?: ShelfStockGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, ShelfStockGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetShelfStockGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the ShelfStock model
   */
  readonly fields: ShelfStockFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for ShelfStock.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__ShelfStockClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    location<T extends StockLocationDefaultArgs<ExtArgs> = {}>(args?: Subset<T, StockLocationDefaultArgs<ExtArgs>>): Prisma__StockLocationClient<$Result.GetResult<Prisma.$StockLocationPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    variant<T extends ProductVariantDefaultArgs<ExtArgs> = {}>(args?: Subset<T, ProductVariantDefaultArgs<ExtArgs>>): Prisma__ProductVariantClient<$Result.GetResult<Prisma.$ProductVariantPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    colorCounts<T extends ShelfStock$colorCountsArgs<ExtArgs> = {}>(args?: Subset<T, ShelfStock$colorCountsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$BoutiqueColorCountPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the ShelfStock model
   */
  interface ShelfStockFieldRefs {
    readonly id: FieldRef<"ShelfStock", 'String'>
    readonly locationId: FieldRef<"ShelfStock", 'String'>
    readonly variantId: FieldRef<"ShelfStock", 'String'>
    readonly pairCount: FieldRef<"ShelfStock", 'Int'>
    readonly reservedPairs: FieldRef<"ShelfStock", 'Int'>
    readonly lowStockThreshold: FieldRef<"ShelfStock", 'Int'>
    readonly updatedAt: FieldRef<"ShelfStock", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * ShelfStock findUnique
   */
  export type ShelfStockFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ShelfStock
     */
    select?: ShelfStockSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ShelfStock
     */
    omit?: ShelfStockOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ShelfStockInclude<ExtArgs> | null
    /**
     * Filter, which ShelfStock to fetch.
     */
    where: ShelfStockWhereUniqueInput
  }

  /**
   * ShelfStock findUniqueOrThrow
   */
  export type ShelfStockFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ShelfStock
     */
    select?: ShelfStockSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ShelfStock
     */
    omit?: ShelfStockOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ShelfStockInclude<ExtArgs> | null
    /**
     * Filter, which ShelfStock to fetch.
     */
    where: ShelfStockWhereUniqueInput
  }

  /**
   * ShelfStock findFirst
   */
  export type ShelfStockFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ShelfStock
     */
    select?: ShelfStockSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ShelfStock
     */
    omit?: ShelfStockOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ShelfStockInclude<ExtArgs> | null
    /**
     * Filter, which ShelfStock to fetch.
     */
    where?: ShelfStockWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ShelfStocks to fetch.
     */
    orderBy?: ShelfStockOrderByWithRelationInput | ShelfStockOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for ShelfStocks.
     */
    cursor?: ShelfStockWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ShelfStocks from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ShelfStocks.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ShelfStocks.
     */
    distinct?: ShelfStockScalarFieldEnum | ShelfStockScalarFieldEnum[]
  }

  /**
   * ShelfStock findFirstOrThrow
   */
  export type ShelfStockFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ShelfStock
     */
    select?: ShelfStockSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ShelfStock
     */
    omit?: ShelfStockOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ShelfStockInclude<ExtArgs> | null
    /**
     * Filter, which ShelfStock to fetch.
     */
    where?: ShelfStockWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ShelfStocks to fetch.
     */
    orderBy?: ShelfStockOrderByWithRelationInput | ShelfStockOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for ShelfStocks.
     */
    cursor?: ShelfStockWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ShelfStocks from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ShelfStocks.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ShelfStocks.
     */
    distinct?: ShelfStockScalarFieldEnum | ShelfStockScalarFieldEnum[]
  }

  /**
   * ShelfStock findMany
   */
  export type ShelfStockFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ShelfStock
     */
    select?: ShelfStockSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ShelfStock
     */
    omit?: ShelfStockOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ShelfStockInclude<ExtArgs> | null
    /**
     * Filter, which ShelfStocks to fetch.
     */
    where?: ShelfStockWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ShelfStocks to fetch.
     */
    orderBy?: ShelfStockOrderByWithRelationInput | ShelfStockOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing ShelfStocks.
     */
    cursor?: ShelfStockWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ShelfStocks from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ShelfStocks.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ShelfStocks.
     */
    distinct?: ShelfStockScalarFieldEnum | ShelfStockScalarFieldEnum[]
  }

  /**
   * ShelfStock create
   */
  export type ShelfStockCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ShelfStock
     */
    select?: ShelfStockSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ShelfStock
     */
    omit?: ShelfStockOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ShelfStockInclude<ExtArgs> | null
    /**
     * The data needed to create a ShelfStock.
     */
    data: XOR<ShelfStockCreateInput, ShelfStockUncheckedCreateInput>
  }

  /**
   * ShelfStock createMany
   */
  export type ShelfStockCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many ShelfStocks.
     */
    data: ShelfStockCreateManyInput | ShelfStockCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * ShelfStock createManyAndReturn
   */
  export type ShelfStockCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ShelfStock
     */
    select?: ShelfStockSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the ShelfStock
     */
    omit?: ShelfStockOmit<ExtArgs> | null
    /**
     * The data used to create many ShelfStocks.
     */
    data: ShelfStockCreateManyInput | ShelfStockCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ShelfStockIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * ShelfStock update
   */
  export type ShelfStockUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ShelfStock
     */
    select?: ShelfStockSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ShelfStock
     */
    omit?: ShelfStockOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ShelfStockInclude<ExtArgs> | null
    /**
     * The data needed to update a ShelfStock.
     */
    data: XOR<ShelfStockUpdateInput, ShelfStockUncheckedUpdateInput>
    /**
     * Choose, which ShelfStock to update.
     */
    where: ShelfStockWhereUniqueInput
  }

  /**
   * ShelfStock updateMany
   */
  export type ShelfStockUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update ShelfStocks.
     */
    data: XOR<ShelfStockUpdateManyMutationInput, ShelfStockUncheckedUpdateManyInput>
    /**
     * Filter which ShelfStocks to update
     */
    where?: ShelfStockWhereInput
    /**
     * Limit how many ShelfStocks to update.
     */
    limit?: number
  }

  /**
   * ShelfStock updateManyAndReturn
   */
  export type ShelfStockUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ShelfStock
     */
    select?: ShelfStockSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the ShelfStock
     */
    omit?: ShelfStockOmit<ExtArgs> | null
    /**
     * The data used to update ShelfStocks.
     */
    data: XOR<ShelfStockUpdateManyMutationInput, ShelfStockUncheckedUpdateManyInput>
    /**
     * Filter which ShelfStocks to update
     */
    where?: ShelfStockWhereInput
    /**
     * Limit how many ShelfStocks to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ShelfStockIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * ShelfStock upsert
   */
  export type ShelfStockUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ShelfStock
     */
    select?: ShelfStockSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ShelfStock
     */
    omit?: ShelfStockOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ShelfStockInclude<ExtArgs> | null
    /**
     * The filter to search for the ShelfStock to update in case it exists.
     */
    where: ShelfStockWhereUniqueInput
    /**
     * In case the ShelfStock found by the `where` argument doesn't exist, create a new ShelfStock with this data.
     */
    create: XOR<ShelfStockCreateInput, ShelfStockUncheckedCreateInput>
    /**
     * In case the ShelfStock was found with the provided `where` argument, update it with this data.
     */
    update: XOR<ShelfStockUpdateInput, ShelfStockUncheckedUpdateInput>
  }

  /**
   * ShelfStock delete
   */
  export type ShelfStockDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ShelfStock
     */
    select?: ShelfStockSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ShelfStock
     */
    omit?: ShelfStockOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ShelfStockInclude<ExtArgs> | null
    /**
     * Filter which ShelfStock to delete.
     */
    where: ShelfStockWhereUniqueInput
  }

  /**
   * ShelfStock deleteMany
   */
  export type ShelfStockDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which ShelfStocks to delete
     */
    where?: ShelfStockWhereInput
    /**
     * Limit how many ShelfStocks to delete.
     */
    limit?: number
  }

  /**
   * ShelfStock.colorCounts
   */
  export type ShelfStock$colorCountsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BoutiqueColorCount
     */
    select?: BoutiqueColorCountSelect<ExtArgs> | null
    /**
     * Omit specific fields from the BoutiqueColorCount
     */
    omit?: BoutiqueColorCountOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BoutiqueColorCountInclude<ExtArgs> | null
    where?: BoutiqueColorCountWhereInput
    orderBy?: BoutiqueColorCountOrderByWithRelationInput | BoutiqueColorCountOrderByWithRelationInput[]
    cursor?: BoutiqueColorCountWhereUniqueInput
    take?: number
    skip?: number
    distinct?: BoutiqueColorCountScalarFieldEnum | BoutiqueColorCountScalarFieldEnum[]
  }

  /**
   * ShelfStock without action
   */
  export type ShelfStockDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ShelfStock
     */
    select?: ShelfStockSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ShelfStock
     */
    omit?: ShelfStockOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ShelfStockInclude<ExtArgs> | null
  }


  /**
   * Model BoutiqueColorCount
   */

  export type AggregateBoutiqueColorCount = {
    _count: BoutiqueColorCountCountAggregateOutputType | null
    _avg: BoutiqueColorCountAvgAggregateOutputType | null
    _sum: BoutiqueColorCountSumAggregateOutputType | null
    _min: BoutiqueColorCountMinAggregateOutputType | null
    _max: BoutiqueColorCountMaxAggregateOutputType | null
  }

  export type BoutiqueColorCountAvgAggregateOutputType = {
    pairCount: number | null
  }

  export type BoutiqueColorCountSumAggregateOutputType = {
    pairCount: number | null
  }

  export type BoutiqueColorCountMinAggregateOutputType = {
    id: string | null
    shelfStockId: string | null
    color: string | null
    pairCount: number | null
    updatedAt: Date | null
  }

  export type BoutiqueColorCountMaxAggregateOutputType = {
    id: string | null
    shelfStockId: string | null
    color: string | null
    pairCount: number | null
    updatedAt: Date | null
  }

  export type BoutiqueColorCountCountAggregateOutputType = {
    id: number
    shelfStockId: number
    color: number
    pairCount: number
    updatedAt: number
    _all: number
  }


  export type BoutiqueColorCountAvgAggregateInputType = {
    pairCount?: true
  }

  export type BoutiqueColorCountSumAggregateInputType = {
    pairCount?: true
  }

  export type BoutiqueColorCountMinAggregateInputType = {
    id?: true
    shelfStockId?: true
    color?: true
    pairCount?: true
    updatedAt?: true
  }

  export type BoutiqueColorCountMaxAggregateInputType = {
    id?: true
    shelfStockId?: true
    color?: true
    pairCount?: true
    updatedAt?: true
  }

  export type BoutiqueColorCountCountAggregateInputType = {
    id?: true
    shelfStockId?: true
    color?: true
    pairCount?: true
    updatedAt?: true
    _all?: true
  }

  export type BoutiqueColorCountAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which BoutiqueColorCount to aggregate.
     */
    where?: BoutiqueColorCountWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of BoutiqueColorCounts to fetch.
     */
    orderBy?: BoutiqueColorCountOrderByWithRelationInput | BoutiqueColorCountOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: BoutiqueColorCountWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` BoutiqueColorCounts from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` BoutiqueColorCounts.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned BoutiqueColorCounts
    **/
    _count?: true | BoutiqueColorCountCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: BoutiqueColorCountAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: BoutiqueColorCountSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: BoutiqueColorCountMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: BoutiqueColorCountMaxAggregateInputType
  }

  export type GetBoutiqueColorCountAggregateType<T extends BoutiqueColorCountAggregateArgs> = {
        [P in keyof T & keyof AggregateBoutiqueColorCount]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateBoutiqueColorCount[P]>
      : GetScalarType<T[P], AggregateBoutiqueColorCount[P]>
  }




  export type BoutiqueColorCountGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: BoutiqueColorCountWhereInput
    orderBy?: BoutiqueColorCountOrderByWithAggregationInput | BoutiqueColorCountOrderByWithAggregationInput[]
    by: BoutiqueColorCountScalarFieldEnum[] | BoutiqueColorCountScalarFieldEnum
    having?: BoutiqueColorCountScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: BoutiqueColorCountCountAggregateInputType | true
    _avg?: BoutiqueColorCountAvgAggregateInputType
    _sum?: BoutiqueColorCountSumAggregateInputType
    _min?: BoutiqueColorCountMinAggregateInputType
    _max?: BoutiqueColorCountMaxAggregateInputType
  }

  export type BoutiqueColorCountGroupByOutputType = {
    id: string
    shelfStockId: string
    color: string
    pairCount: number
    updatedAt: Date
    _count: BoutiqueColorCountCountAggregateOutputType | null
    _avg: BoutiqueColorCountAvgAggregateOutputType | null
    _sum: BoutiqueColorCountSumAggregateOutputType | null
    _min: BoutiqueColorCountMinAggregateOutputType | null
    _max: BoutiqueColorCountMaxAggregateOutputType | null
  }

  type GetBoutiqueColorCountGroupByPayload<T extends BoutiqueColorCountGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<BoutiqueColorCountGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof BoutiqueColorCountGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], BoutiqueColorCountGroupByOutputType[P]>
            : GetScalarType<T[P], BoutiqueColorCountGroupByOutputType[P]>
        }
      >
    >


  export type BoutiqueColorCountSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    shelfStockId?: boolean
    color?: boolean
    pairCount?: boolean
    updatedAt?: boolean
    shelfStock?: boolean | ShelfStockDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["boutiqueColorCount"]>

  export type BoutiqueColorCountSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    shelfStockId?: boolean
    color?: boolean
    pairCount?: boolean
    updatedAt?: boolean
    shelfStock?: boolean | ShelfStockDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["boutiqueColorCount"]>

  export type BoutiqueColorCountSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    shelfStockId?: boolean
    color?: boolean
    pairCount?: boolean
    updatedAt?: boolean
    shelfStock?: boolean | ShelfStockDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["boutiqueColorCount"]>

  export type BoutiqueColorCountSelectScalar = {
    id?: boolean
    shelfStockId?: boolean
    color?: boolean
    pairCount?: boolean
    updatedAt?: boolean
  }

  export type BoutiqueColorCountOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "shelfStockId" | "color" | "pairCount" | "updatedAt", ExtArgs["result"]["boutiqueColorCount"]>
  export type BoutiqueColorCountInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    shelfStock?: boolean | ShelfStockDefaultArgs<ExtArgs>
  }
  export type BoutiqueColorCountIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    shelfStock?: boolean | ShelfStockDefaultArgs<ExtArgs>
  }
  export type BoutiqueColorCountIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    shelfStock?: boolean | ShelfStockDefaultArgs<ExtArgs>
  }

  export type $BoutiqueColorCountPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "BoutiqueColorCount"
    objects: {
      shelfStock: Prisma.$ShelfStockPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      shelfStockId: string
      color: string
      pairCount: number
      updatedAt: Date
    }, ExtArgs["result"]["boutiqueColorCount"]>
    composites: {}
  }

  type BoutiqueColorCountGetPayload<S extends boolean | null | undefined | BoutiqueColorCountDefaultArgs> = $Result.GetResult<Prisma.$BoutiqueColorCountPayload, S>

  type BoutiqueColorCountCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<BoutiqueColorCountFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: BoutiqueColorCountCountAggregateInputType | true
    }

  export interface BoutiqueColorCountDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['BoutiqueColorCount'], meta: { name: 'BoutiqueColorCount' } }
    /**
     * Find zero or one BoutiqueColorCount that matches the filter.
     * @param {BoutiqueColorCountFindUniqueArgs} args - Arguments to find a BoutiqueColorCount
     * @example
     * // Get one BoutiqueColorCount
     * const boutiqueColorCount = await prisma.boutiqueColorCount.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends BoutiqueColorCountFindUniqueArgs>(args: SelectSubset<T, BoutiqueColorCountFindUniqueArgs<ExtArgs>>): Prisma__BoutiqueColorCountClient<$Result.GetResult<Prisma.$BoutiqueColorCountPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one BoutiqueColorCount that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {BoutiqueColorCountFindUniqueOrThrowArgs} args - Arguments to find a BoutiqueColorCount
     * @example
     * // Get one BoutiqueColorCount
     * const boutiqueColorCount = await prisma.boutiqueColorCount.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends BoutiqueColorCountFindUniqueOrThrowArgs>(args: SelectSubset<T, BoutiqueColorCountFindUniqueOrThrowArgs<ExtArgs>>): Prisma__BoutiqueColorCountClient<$Result.GetResult<Prisma.$BoutiqueColorCountPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first BoutiqueColorCount that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BoutiqueColorCountFindFirstArgs} args - Arguments to find a BoutiqueColorCount
     * @example
     * // Get one BoutiqueColorCount
     * const boutiqueColorCount = await prisma.boutiqueColorCount.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends BoutiqueColorCountFindFirstArgs>(args?: SelectSubset<T, BoutiqueColorCountFindFirstArgs<ExtArgs>>): Prisma__BoutiqueColorCountClient<$Result.GetResult<Prisma.$BoutiqueColorCountPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first BoutiqueColorCount that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BoutiqueColorCountFindFirstOrThrowArgs} args - Arguments to find a BoutiqueColorCount
     * @example
     * // Get one BoutiqueColorCount
     * const boutiqueColorCount = await prisma.boutiqueColorCount.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends BoutiqueColorCountFindFirstOrThrowArgs>(args?: SelectSubset<T, BoutiqueColorCountFindFirstOrThrowArgs<ExtArgs>>): Prisma__BoutiqueColorCountClient<$Result.GetResult<Prisma.$BoutiqueColorCountPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more BoutiqueColorCounts that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BoutiqueColorCountFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all BoutiqueColorCounts
     * const boutiqueColorCounts = await prisma.boutiqueColorCount.findMany()
     * 
     * // Get first 10 BoutiqueColorCounts
     * const boutiqueColorCounts = await prisma.boutiqueColorCount.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const boutiqueColorCountWithIdOnly = await prisma.boutiqueColorCount.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends BoutiqueColorCountFindManyArgs>(args?: SelectSubset<T, BoutiqueColorCountFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$BoutiqueColorCountPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a BoutiqueColorCount.
     * @param {BoutiqueColorCountCreateArgs} args - Arguments to create a BoutiqueColorCount.
     * @example
     * // Create one BoutiqueColorCount
     * const BoutiqueColorCount = await prisma.boutiqueColorCount.create({
     *   data: {
     *     // ... data to create a BoutiqueColorCount
     *   }
     * })
     * 
     */
    create<T extends BoutiqueColorCountCreateArgs>(args: SelectSubset<T, BoutiqueColorCountCreateArgs<ExtArgs>>): Prisma__BoutiqueColorCountClient<$Result.GetResult<Prisma.$BoutiqueColorCountPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many BoutiqueColorCounts.
     * @param {BoutiqueColorCountCreateManyArgs} args - Arguments to create many BoutiqueColorCounts.
     * @example
     * // Create many BoutiqueColorCounts
     * const boutiqueColorCount = await prisma.boutiqueColorCount.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends BoutiqueColorCountCreateManyArgs>(args?: SelectSubset<T, BoutiqueColorCountCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many BoutiqueColorCounts and returns the data saved in the database.
     * @param {BoutiqueColorCountCreateManyAndReturnArgs} args - Arguments to create many BoutiqueColorCounts.
     * @example
     * // Create many BoutiqueColorCounts
     * const boutiqueColorCount = await prisma.boutiqueColorCount.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many BoutiqueColorCounts and only return the `id`
     * const boutiqueColorCountWithIdOnly = await prisma.boutiqueColorCount.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends BoutiqueColorCountCreateManyAndReturnArgs>(args?: SelectSubset<T, BoutiqueColorCountCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$BoutiqueColorCountPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a BoutiqueColorCount.
     * @param {BoutiqueColorCountDeleteArgs} args - Arguments to delete one BoutiqueColorCount.
     * @example
     * // Delete one BoutiqueColorCount
     * const BoutiqueColorCount = await prisma.boutiqueColorCount.delete({
     *   where: {
     *     // ... filter to delete one BoutiqueColorCount
     *   }
     * })
     * 
     */
    delete<T extends BoutiqueColorCountDeleteArgs>(args: SelectSubset<T, BoutiqueColorCountDeleteArgs<ExtArgs>>): Prisma__BoutiqueColorCountClient<$Result.GetResult<Prisma.$BoutiqueColorCountPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one BoutiqueColorCount.
     * @param {BoutiqueColorCountUpdateArgs} args - Arguments to update one BoutiqueColorCount.
     * @example
     * // Update one BoutiqueColorCount
     * const boutiqueColorCount = await prisma.boutiqueColorCount.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends BoutiqueColorCountUpdateArgs>(args: SelectSubset<T, BoutiqueColorCountUpdateArgs<ExtArgs>>): Prisma__BoutiqueColorCountClient<$Result.GetResult<Prisma.$BoutiqueColorCountPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more BoutiqueColorCounts.
     * @param {BoutiqueColorCountDeleteManyArgs} args - Arguments to filter BoutiqueColorCounts to delete.
     * @example
     * // Delete a few BoutiqueColorCounts
     * const { count } = await prisma.boutiqueColorCount.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends BoutiqueColorCountDeleteManyArgs>(args?: SelectSubset<T, BoutiqueColorCountDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more BoutiqueColorCounts.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BoutiqueColorCountUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many BoutiqueColorCounts
     * const boutiqueColorCount = await prisma.boutiqueColorCount.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends BoutiqueColorCountUpdateManyArgs>(args: SelectSubset<T, BoutiqueColorCountUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more BoutiqueColorCounts and returns the data updated in the database.
     * @param {BoutiqueColorCountUpdateManyAndReturnArgs} args - Arguments to update many BoutiqueColorCounts.
     * @example
     * // Update many BoutiqueColorCounts
     * const boutiqueColorCount = await prisma.boutiqueColorCount.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more BoutiqueColorCounts and only return the `id`
     * const boutiqueColorCountWithIdOnly = await prisma.boutiqueColorCount.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends BoutiqueColorCountUpdateManyAndReturnArgs>(args: SelectSubset<T, BoutiqueColorCountUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$BoutiqueColorCountPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one BoutiqueColorCount.
     * @param {BoutiqueColorCountUpsertArgs} args - Arguments to update or create a BoutiqueColorCount.
     * @example
     * // Update or create a BoutiqueColorCount
     * const boutiqueColorCount = await prisma.boutiqueColorCount.upsert({
     *   create: {
     *     // ... data to create a BoutiqueColorCount
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the BoutiqueColorCount we want to update
     *   }
     * })
     */
    upsert<T extends BoutiqueColorCountUpsertArgs>(args: SelectSubset<T, BoutiqueColorCountUpsertArgs<ExtArgs>>): Prisma__BoutiqueColorCountClient<$Result.GetResult<Prisma.$BoutiqueColorCountPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of BoutiqueColorCounts.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BoutiqueColorCountCountArgs} args - Arguments to filter BoutiqueColorCounts to count.
     * @example
     * // Count the number of BoutiqueColorCounts
     * const count = await prisma.boutiqueColorCount.count({
     *   where: {
     *     // ... the filter for the BoutiqueColorCounts we want to count
     *   }
     * })
    **/
    count<T extends BoutiqueColorCountCountArgs>(
      args?: Subset<T, BoutiqueColorCountCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], BoutiqueColorCountCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a BoutiqueColorCount.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BoutiqueColorCountAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends BoutiqueColorCountAggregateArgs>(args: Subset<T, BoutiqueColorCountAggregateArgs>): Prisma.PrismaPromise<GetBoutiqueColorCountAggregateType<T>>

    /**
     * Group by BoutiqueColorCount.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BoutiqueColorCountGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends BoutiqueColorCountGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: BoutiqueColorCountGroupByArgs['orderBy'] }
        : { orderBy?: BoutiqueColorCountGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, BoutiqueColorCountGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetBoutiqueColorCountGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the BoutiqueColorCount model
   */
  readonly fields: BoutiqueColorCountFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for BoutiqueColorCount.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__BoutiqueColorCountClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    shelfStock<T extends ShelfStockDefaultArgs<ExtArgs> = {}>(args?: Subset<T, ShelfStockDefaultArgs<ExtArgs>>): Prisma__ShelfStockClient<$Result.GetResult<Prisma.$ShelfStockPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the BoutiqueColorCount model
   */
  interface BoutiqueColorCountFieldRefs {
    readonly id: FieldRef<"BoutiqueColorCount", 'String'>
    readonly shelfStockId: FieldRef<"BoutiqueColorCount", 'String'>
    readonly color: FieldRef<"BoutiqueColorCount", 'String'>
    readonly pairCount: FieldRef<"BoutiqueColorCount", 'Int'>
    readonly updatedAt: FieldRef<"BoutiqueColorCount", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * BoutiqueColorCount findUnique
   */
  export type BoutiqueColorCountFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BoutiqueColorCount
     */
    select?: BoutiqueColorCountSelect<ExtArgs> | null
    /**
     * Omit specific fields from the BoutiqueColorCount
     */
    omit?: BoutiqueColorCountOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BoutiqueColorCountInclude<ExtArgs> | null
    /**
     * Filter, which BoutiqueColorCount to fetch.
     */
    where: BoutiqueColorCountWhereUniqueInput
  }

  /**
   * BoutiqueColorCount findUniqueOrThrow
   */
  export type BoutiqueColorCountFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BoutiqueColorCount
     */
    select?: BoutiqueColorCountSelect<ExtArgs> | null
    /**
     * Omit specific fields from the BoutiqueColorCount
     */
    omit?: BoutiqueColorCountOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BoutiqueColorCountInclude<ExtArgs> | null
    /**
     * Filter, which BoutiqueColorCount to fetch.
     */
    where: BoutiqueColorCountWhereUniqueInput
  }

  /**
   * BoutiqueColorCount findFirst
   */
  export type BoutiqueColorCountFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BoutiqueColorCount
     */
    select?: BoutiqueColorCountSelect<ExtArgs> | null
    /**
     * Omit specific fields from the BoutiqueColorCount
     */
    omit?: BoutiqueColorCountOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BoutiqueColorCountInclude<ExtArgs> | null
    /**
     * Filter, which BoutiqueColorCount to fetch.
     */
    where?: BoutiqueColorCountWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of BoutiqueColorCounts to fetch.
     */
    orderBy?: BoutiqueColorCountOrderByWithRelationInput | BoutiqueColorCountOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for BoutiqueColorCounts.
     */
    cursor?: BoutiqueColorCountWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` BoutiqueColorCounts from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` BoutiqueColorCounts.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of BoutiqueColorCounts.
     */
    distinct?: BoutiqueColorCountScalarFieldEnum | BoutiqueColorCountScalarFieldEnum[]
  }

  /**
   * BoutiqueColorCount findFirstOrThrow
   */
  export type BoutiqueColorCountFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BoutiqueColorCount
     */
    select?: BoutiqueColorCountSelect<ExtArgs> | null
    /**
     * Omit specific fields from the BoutiqueColorCount
     */
    omit?: BoutiqueColorCountOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BoutiqueColorCountInclude<ExtArgs> | null
    /**
     * Filter, which BoutiqueColorCount to fetch.
     */
    where?: BoutiqueColorCountWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of BoutiqueColorCounts to fetch.
     */
    orderBy?: BoutiqueColorCountOrderByWithRelationInput | BoutiqueColorCountOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for BoutiqueColorCounts.
     */
    cursor?: BoutiqueColorCountWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` BoutiqueColorCounts from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` BoutiqueColorCounts.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of BoutiqueColorCounts.
     */
    distinct?: BoutiqueColorCountScalarFieldEnum | BoutiqueColorCountScalarFieldEnum[]
  }

  /**
   * BoutiqueColorCount findMany
   */
  export type BoutiqueColorCountFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BoutiqueColorCount
     */
    select?: BoutiqueColorCountSelect<ExtArgs> | null
    /**
     * Omit specific fields from the BoutiqueColorCount
     */
    omit?: BoutiqueColorCountOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BoutiqueColorCountInclude<ExtArgs> | null
    /**
     * Filter, which BoutiqueColorCounts to fetch.
     */
    where?: BoutiqueColorCountWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of BoutiqueColorCounts to fetch.
     */
    orderBy?: BoutiqueColorCountOrderByWithRelationInput | BoutiqueColorCountOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing BoutiqueColorCounts.
     */
    cursor?: BoutiqueColorCountWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` BoutiqueColorCounts from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` BoutiqueColorCounts.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of BoutiqueColorCounts.
     */
    distinct?: BoutiqueColorCountScalarFieldEnum | BoutiqueColorCountScalarFieldEnum[]
  }

  /**
   * BoutiqueColorCount create
   */
  export type BoutiqueColorCountCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BoutiqueColorCount
     */
    select?: BoutiqueColorCountSelect<ExtArgs> | null
    /**
     * Omit specific fields from the BoutiqueColorCount
     */
    omit?: BoutiqueColorCountOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BoutiqueColorCountInclude<ExtArgs> | null
    /**
     * The data needed to create a BoutiqueColorCount.
     */
    data: XOR<BoutiqueColorCountCreateInput, BoutiqueColorCountUncheckedCreateInput>
  }

  /**
   * BoutiqueColorCount createMany
   */
  export type BoutiqueColorCountCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many BoutiqueColorCounts.
     */
    data: BoutiqueColorCountCreateManyInput | BoutiqueColorCountCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * BoutiqueColorCount createManyAndReturn
   */
  export type BoutiqueColorCountCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BoutiqueColorCount
     */
    select?: BoutiqueColorCountSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the BoutiqueColorCount
     */
    omit?: BoutiqueColorCountOmit<ExtArgs> | null
    /**
     * The data used to create many BoutiqueColorCounts.
     */
    data: BoutiqueColorCountCreateManyInput | BoutiqueColorCountCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BoutiqueColorCountIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * BoutiqueColorCount update
   */
  export type BoutiqueColorCountUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BoutiqueColorCount
     */
    select?: BoutiqueColorCountSelect<ExtArgs> | null
    /**
     * Omit specific fields from the BoutiqueColorCount
     */
    omit?: BoutiqueColorCountOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BoutiqueColorCountInclude<ExtArgs> | null
    /**
     * The data needed to update a BoutiqueColorCount.
     */
    data: XOR<BoutiqueColorCountUpdateInput, BoutiqueColorCountUncheckedUpdateInput>
    /**
     * Choose, which BoutiqueColorCount to update.
     */
    where: BoutiqueColorCountWhereUniqueInput
  }

  /**
   * BoutiqueColorCount updateMany
   */
  export type BoutiqueColorCountUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update BoutiqueColorCounts.
     */
    data: XOR<BoutiqueColorCountUpdateManyMutationInput, BoutiqueColorCountUncheckedUpdateManyInput>
    /**
     * Filter which BoutiqueColorCounts to update
     */
    where?: BoutiqueColorCountWhereInput
    /**
     * Limit how many BoutiqueColorCounts to update.
     */
    limit?: number
  }

  /**
   * BoutiqueColorCount updateManyAndReturn
   */
  export type BoutiqueColorCountUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BoutiqueColorCount
     */
    select?: BoutiqueColorCountSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the BoutiqueColorCount
     */
    omit?: BoutiqueColorCountOmit<ExtArgs> | null
    /**
     * The data used to update BoutiqueColorCounts.
     */
    data: XOR<BoutiqueColorCountUpdateManyMutationInput, BoutiqueColorCountUncheckedUpdateManyInput>
    /**
     * Filter which BoutiqueColorCounts to update
     */
    where?: BoutiqueColorCountWhereInput
    /**
     * Limit how many BoutiqueColorCounts to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BoutiqueColorCountIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * BoutiqueColorCount upsert
   */
  export type BoutiqueColorCountUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BoutiqueColorCount
     */
    select?: BoutiqueColorCountSelect<ExtArgs> | null
    /**
     * Omit specific fields from the BoutiqueColorCount
     */
    omit?: BoutiqueColorCountOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BoutiqueColorCountInclude<ExtArgs> | null
    /**
     * The filter to search for the BoutiqueColorCount to update in case it exists.
     */
    where: BoutiqueColorCountWhereUniqueInput
    /**
     * In case the BoutiqueColorCount found by the `where` argument doesn't exist, create a new BoutiqueColorCount with this data.
     */
    create: XOR<BoutiqueColorCountCreateInput, BoutiqueColorCountUncheckedCreateInput>
    /**
     * In case the BoutiqueColorCount was found with the provided `where` argument, update it with this data.
     */
    update: XOR<BoutiqueColorCountUpdateInput, BoutiqueColorCountUncheckedUpdateInput>
  }

  /**
   * BoutiqueColorCount delete
   */
  export type BoutiqueColorCountDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BoutiqueColorCount
     */
    select?: BoutiqueColorCountSelect<ExtArgs> | null
    /**
     * Omit specific fields from the BoutiqueColorCount
     */
    omit?: BoutiqueColorCountOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BoutiqueColorCountInclude<ExtArgs> | null
    /**
     * Filter which BoutiqueColorCount to delete.
     */
    where: BoutiqueColorCountWhereUniqueInput
  }

  /**
   * BoutiqueColorCount deleteMany
   */
  export type BoutiqueColorCountDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which BoutiqueColorCounts to delete
     */
    where?: BoutiqueColorCountWhereInput
    /**
     * Limit how many BoutiqueColorCounts to delete.
     */
    limit?: number
  }

  /**
   * BoutiqueColorCount without action
   */
  export type BoutiqueColorCountDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BoutiqueColorCount
     */
    select?: BoutiqueColorCountSelect<ExtArgs> | null
    /**
     * Omit specific fields from the BoutiqueColorCount
     */
    omit?: BoutiqueColorCountOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BoutiqueColorCountInclude<ExtArgs> | null
  }


  /**
   * Model Shipment
   */

  export type AggregateShipment = {
    _count: ShipmentCountAggregateOutputType | null
    _min: ShipmentMinAggregateOutputType | null
    _max: ShipmentMaxAggregateOutputType | null
  }

  export type ShipmentMinAggregateOutputType = {
    id: string | null
    productId: string | null
    locationId: string | null
    packagingUnitId: string | null
    status: $Enums.ShipmentStatus | null
    reference: string | null
    receivedBy: string | null
    receivedAt: Date | null
    notes: string | null
  }

  export type ShipmentMaxAggregateOutputType = {
    id: string | null
    productId: string | null
    locationId: string | null
    packagingUnitId: string | null
    status: $Enums.ShipmentStatus | null
    reference: string | null
    receivedBy: string | null
    receivedAt: Date | null
    notes: string | null
  }

  export type ShipmentCountAggregateOutputType = {
    id: number
    productId: number
    locationId: number
    packagingUnitId: number
    status: number
    reference: number
    receivedBy: number
    receivedAt: number
    notes: number
    _all: number
  }


  export type ShipmentMinAggregateInputType = {
    id?: true
    productId?: true
    locationId?: true
    packagingUnitId?: true
    status?: true
    reference?: true
    receivedBy?: true
    receivedAt?: true
    notes?: true
  }

  export type ShipmentMaxAggregateInputType = {
    id?: true
    productId?: true
    locationId?: true
    packagingUnitId?: true
    status?: true
    reference?: true
    receivedBy?: true
    receivedAt?: true
    notes?: true
  }

  export type ShipmentCountAggregateInputType = {
    id?: true
    productId?: true
    locationId?: true
    packagingUnitId?: true
    status?: true
    reference?: true
    receivedBy?: true
    receivedAt?: true
    notes?: true
    _all?: true
  }

  export type ShipmentAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Shipment to aggregate.
     */
    where?: ShipmentWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Shipments to fetch.
     */
    orderBy?: ShipmentOrderByWithRelationInput | ShipmentOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: ShipmentWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Shipments from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Shipments.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Shipments
    **/
    _count?: true | ShipmentCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: ShipmentMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: ShipmentMaxAggregateInputType
  }

  export type GetShipmentAggregateType<T extends ShipmentAggregateArgs> = {
        [P in keyof T & keyof AggregateShipment]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateShipment[P]>
      : GetScalarType<T[P], AggregateShipment[P]>
  }




  export type ShipmentGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ShipmentWhereInput
    orderBy?: ShipmentOrderByWithAggregationInput | ShipmentOrderByWithAggregationInput[]
    by: ShipmentScalarFieldEnum[] | ShipmentScalarFieldEnum
    having?: ShipmentScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: ShipmentCountAggregateInputType | true
    _min?: ShipmentMinAggregateInputType
    _max?: ShipmentMaxAggregateInputType
  }

  export type ShipmentGroupByOutputType = {
    id: string
    productId: string
    locationId: string
    packagingUnitId: string
    status: $Enums.ShipmentStatus
    reference: string | null
    receivedBy: string
    receivedAt: Date
    notes: string | null
    _count: ShipmentCountAggregateOutputType | null
    _min: ShipmentMinAggregateOutputType | null
    _max: ShipmentMaxAggregateOutputType | null
  }

  type GetShipmentGroupByPayload<T extends ShipmentGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<ShipmentGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof ShipmentGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], ShipmentGroupByOutputType[P]>
            : GetScalarType<T[P], ShipmentGroupByOutputType[P]>
        }
      >
    >


  export type ShipmentSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    productId?: boolean
    locationId?: boolean
    packagingUnitId?: boolean
    status?: boolean
    reference?: boolean
    receivedBy?: boolean
    receivedAt?: boolean
    notes?: boolean
    product?: boolean | ProductDefaultArgs<ExtArgs>
    location?: boolean | StockLocationDefaultArgs<ExtArgs>
    packagingUnit?: boolean | PackagingUnitDefaultArgs<ExtArgs>
    lines?: boolean | Shipment$linesArgs<ExtArgs>
    _count?: boolean | ShipmentCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["shipment"]>

  export type ShipmentSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    productId?: boolean
    locationId?: boolean
    packagingUnitId?: boolean
    status?: boolean
    reference?: boolean
    receivedBy?: boolean
    receivedAt?: boolean
    notes?: boolean
    product?: boolean | ProductDefaultArgs<ExtArgs>
    location?: boolean | StockLocationDefaultArgs<ExtArgs>
    packagingUnit?: boolean | PackagingUnitDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["shipment"]>

  export type ShipmentSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    productId?: boolean
    locationId?: boolean
    packagingUnitId?: boolean
    status?: boolean
    reference?: boolean
    receivedBy?: boolean
    receivedAt?: boolean
    notes?: boolean
    product?: boolean | ProductDefaultArgs<ExtArgs>
    location?: boolean | StockLocationDefaultArgs<ExtArgs>
    packagingUnit?: boolean | PackagingUnitDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["shipment"]>

  export type ShipmentSelectScalar = {
    id?: boolean
    productId?: boolean
    locationId?: boolean
    packagingUnitId?: boolean
    status?: boolean
    reference?: boolean
    receivedBy?: boolean
    receivedAt?: boolean
    notes?: boolean
  }

  export type ShipmentOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "productId" | "locationId" | "packagingUnitId" | "status" | "reference" | "receivedBy" | "receivedAt" | "notes", ExtArgs["result"]["shipment"]>
  export type ShipmentInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    product?: boolean | ProductDefaultArgs<ExtArgs>
    location?: boolean | StockLocationDefaultArgs<ExtArgs>
    packagingUnit?: boolean | PackagingUnitDefaultArgs<ExtArgs>
    lines?: boolean | Shipment$linesArgs<ExtArgs>
    _count?: boolean | ShipmentCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type ShipmentIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    product?: boolean | ProductDefaultArgs<ExtArgs>
    location?: boolean | StockLocationDefaultArgs<ExtArgs>
    packagingUnit?: boolean | PackagingUnitDefaultArgs<ExtArgs>
  }
  export type ShipmentIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    product?: boolean | ProductDefaultArgs<ExtArgs>
    location?: boolean | StockLocationDefaultArgs<ExtArgs>
    packagingUnit?: boolean | PackagingUnitDefaultArgs<ExtArgs>
  }

  export type $ShipmentPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Shipment"
    objects: {
      product: Prisma.$ProductPayload<ExtArgs>
      location: Prisma.$StockLocationPayload<ExtArgs>
      packagingUnit: Prisma.$PackagingUnitPayload<ExtArgs>
      lines: Prisma.$ShipmentLinePayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      productId: string
      locationId: string
      packagingUnitId: string
      status: $Enums.ShipmentStatus
      reference: string | null
      receivedBy: string
      receivedAt: Date
      notes: string | null
    }, ExtArgs["result"]["shipment"]>
    composites: {}
  }

  type ShipmentGetPayload<S extends boolean | null | undefined | ShipmentDefaultArgs> = $Result.GetResult<Prisma.$ShipmentPayload, S>

  type ShipmentCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<ShipmentFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: ShipmentCountAggregateInputType | true
    }

  export interface ShipmentDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Shipment'], meta: { name: 'Shipment' } }
    /**
     * Find zero or one Shipment that matches the filter.
     * @param {ShipmentFindUniqueArgs} args - Arguments to find a Shipment
     * @example
     * // Get one Shipment
     * const shipment = await prisma.shipment.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends ShipmentFindUniqueArgs>(args: SelectSubset<T, ShipmentFindUniqueArgs<ExtArgs>>): Prisma__ShipmentClient<$Result.GetResult<Prisma.$ShipmentPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Shipment that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {ShipmentFindUniqueOrThrowArgs} args - Arguments to find a Shipment
     * @example
     * // Get one Shipment
     * const shipment = await prisma.shipment.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends ShipmentFindUniqueOrThrowArgs>(args: SelectSubset<T, ShipmentFindUniqueOrThrowArgs<ExtArgs>>): Prisma__ShipmentClient<$Result.GetResult<Prisma.$ShipmentPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Shipment that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ShipmentFindFirstArgs} args - Arguments to find a Shipment
     * @example
     * // Get one Shipment
     * const shipment = await prisma.shipment.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends ShipmentFindFirstArgs>(args?: SelectSubset<T, ShipmentFindFirstArgs<ExtArgs>>): Prisma__ShipmentClient<$Result.GetResult<Prisma.$ShipmentPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Shipment that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ShipmentFindFirstOrThrowArgs} args - Arguments to find a Shipment
     * @example
     * // Get one Shipment
     * const shipment = await prisma.shipment.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends ShipmentFindFirstOrThrowArgs>(args?: SelectSubset<T, ShipmentFindFirstOrThrowArgs<ExtArgs>>): Prisma__ShipmentClient<$Result.GetResult<Prisma.$ShipmentPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Shipments that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ShipmentFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Shipments
     * const shipments = await prisma.shipment.findMany()
     * 
     * // Get first 10 Shipments
     * const shipments = await prisma.shipment.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const shipmentWithIdOnly = await prisma.shipment.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends ShipmentFindManyArgs>(args?: SelectSubset<T, ShipmentFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ShipmentPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Shipment.
     * @param {ShipmentCreateArgs} args - Arguments to create a Shipment.
     * @example
     * // Create one Shipment
     * const Shipment = await prisma.shipment.create({
     *   data: {
     *     // ... data to create a Shipment
     *   }
     * })
     * 
     */
    create<T extends ShipmentCreateArgs>(args: SelectSubset<T, ShipmentCreateArgs<ExtArgs>>): Prisma__ShipmentClient<$Result.GetResult<Prisma.$ShipmentPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Shipments.
     * @param {ShipmentCreateManyArgs} args - Arguments to create many Shipments.
     * @example
     * // Create many Shipments
     * const shipment = await prisma.shipment.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends ShipmentCreateManyArgs>(args?: SelectSubset<T, ShipmentCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Shipments and returns the data saved in the database.
     * @param {ShipmentCreateManyAndReturnArgs} args - Arguments to create many Shipments.
     * @example
     * // Create many Shipments
     * const shipment = await prisma.shipment.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Shipments and only return the `id`
     * const shipmentWithIdOnly = await prisma.shipment.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends ShipmentCreateManyAndReturnArgs>(args?: SelectSubset<T, ShipmentCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ShipmentPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Shipment.
     * @param {ShipmentDeleteArgs} args - Arguments to delete one Shipment.
     * @example
     * // Delete one Shipment
     * const Shipment = await prisma.shipment.delete({
     *   where: {
     *     // ... filter to delete one Shipment
     *   }
     * })
     * 
     */
    delete<T extends ShipmentDeleteArgs>(args: SelectSubset<T, ShipmentDeleteArgs<ExtArgs>>): Prisma__ShipmentClient<$Result.GetResult<Prisma.$ShipmentPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Shipment.
     * @param {ShipmentUpdateArgs} args - Arguments to update one Shipment.
     * @example
     * // Update one Shipment
     * const shipment = await prisma.shipment.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends ShipmentUpdateArgs>(args: SelectSubset<T, ShipmentUpdateArgs<ExtArgs>>): Prisma__ShipmentClient<$Result.GetResult<Prisma.$ShipmentPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Shipments.
     * @param {ShipmentDeleteManyArgs} args - Arguments to filter Shipments to delete.
     * @example
     * // Delete a few Shipments
     * const { count } = await prisma.shipment.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends ShipmentDeleteManyArgs>(args?: SelectSubset<T, ShipmentDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Shipments.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ShipmentUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Shipments
     * const shipment = await prisma.shipment.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends ShipmentUpdateManyArgs>(args: SelectSubset<T, ShipmentUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Shipments and returns the data updated in the database.
     * @param {ShipmentUpdateManyAndReturnArgs} args - Arguments to update many Shipments.
     * @example
     * // Update many Shipments
     * const shipment = await prisma.shipment.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Shipments and only return the `id`
     * const shipmentWithIdOnly = await prisma.shipment.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends ShipmentUpdateManyAndReturnArgs>(args: SelectSubset<T, ShipmentUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ShipmentPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Shipment.
     * @param {ShipmentUpsertArgs} args - Arguments to update or create a Shipment.
     * @example
     * // Update or create a Shipment
     * const shipment = await prisma.shipment.upsert({
     *   create: {
     *     // ... data to create a Shipment
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Shipment we want to update
     *   }
     * })
     */
    upsert<T extends ShipmentUpsertArgs>(args: SelectSubset<T, ShipmentUpsertArgs<ExtArgs>>): Prisma__ShipmentClient<$Result.GetResult<Prisma.$ShipmentPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Shipments.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ShipmentCountArgs} args - Arguments to filter Shipments to count.
     * @example
     * // Count the number of Shipments
     * const count = await prisma.shipment.count({
     *   where: {
     *     // ... the filter for the Shipments we want to count
     *   }
     * })
    **/
    count<T extends ShipmentCountArgs>(
      args?: Subset<T, ShipmentCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], ShipmentCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Shipment.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ShipmentAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends ShipmentAggregateArgs>(args: Subset<T, ShipmentAggregateArgs>): Prisma.PrismaPromise<GetShipmentAggregateType<T>>

    /**
     * Group by Shipment.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ShipmentGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends ShipmentGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: ShipmentGroupByArgs['orderBy'] }
        : { orderBy?: ShipmentGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, ShipmentGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetShipmentGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Shipment model
   */
  readonly fields: ShipmentFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Shipment.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__ShipmentClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    product<T extends ProductDefaultArgs<ExtArgs> = {}>(args?: Subset<T, ProductDefaultArgs<ExtArgs>>): Prisma__ProductClient<$Result.GetResult<Prisma.$ProductPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    location<T extends StockLocationDefaultArgs<ExtArgs> = {}>(args?: Subset<T, StockLocationDefaultArgs<ExtArgs>>): Prisma__StockLocationClient<$Result.GetResult<Prisma.$StockLocationPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    packagingUnit<T extends PackagingUnitDefaultArgs<ExtArgs> = {}>(args?: Subset<T, PackagingUnitDefaultArgs<ExtArgs>>): Prisma__PackagingUnitClient<$Result.GetResult<Prisma.$PackagingUnitPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    lines<T extends Shipment$linesArgs<ExtArgs> = {}>(args?: Subset<T, Shipment$linesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ShipmentLinePayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Shipment model
   */
  interface ShipmentFieldRefs {
    readonly id: FieldRef<"Shipment", 'String'>
    readonly productId: FieldRef<"Shipment", 'String'>
    readonly locationId: FieldRef<"Shipment", 'String'>
    readonly packagingUnitId: FieldRef<"Shipment", 'String'>
    readonly status: FieldRef<"Shipment", 'ShipmentStatus'>
    readonly reference: FieldRef<"Shipment", 'String'>
    readonly receivedBy: FieldRef<"Shipment", 'String'>
    readonly receivedAt: FieldRef<"Shipment", 'DateTime'>
    readonly notes: FieldRef<"Shipment", 'String'>
  }
    

  // Custom InputTypes
  /**
   * Shipment findUnique
   */
  export type ShipmentFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Shipment
     */
    select?: ShipmentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Shipment
     */
    omit?: ShipmentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ShipmentInclude<ExtArgs> | null
    /**
     * Filter, which Shipment to fetch.
     */
    where: ShipmentWhereUniqueInput
  }

  /**
   * Shipment findUniqueOrThrow
   */
  export type ShipmentFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Shipment
     */
    select?: ShipmentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Shipment
     */
    omit?: ShipmentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ShipmentInclude<ExtArgs> | null
    /**
     * Filter, which Shipment to fetch.
     */
    where: ShipmentWhereUniqueInput
  }

  /**
   * Shipment findFirst
   */
  export type ShipmentFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Shipment
     */
    select?: ShipmentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Shipment
     */
    omit?: ShipmentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ShipmentInclude<ExtArgs> | null
    /**
     * Filter, which Shipment to fetch.
     */
    where?: ShipmentWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Shipments to fetch.
     */
    orderBy?: ShipmentOrderByWithRelationInput | ShipmentOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Shipments.
     */
    cursor?: ShipmentWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Shipments from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Shipments.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Shipments.
     */
    distinct?: ShipmentScalarFieldEnum | ShipmentScalarFieldEnum[]
  }

  /**
   * Shipment findFirstOrThrow
   */
  export type ShipmentFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Shipment
     */
    select?: ShipmentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Shipment
     */
    omit?: ShipmentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ShipmentInclude<ExtArgs> | null
    /**
     * Filter, which Shipment to fetch.
     */
    where?: ShipmentWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Shipments to fetch.
     */
    orderBy?: ShipmentOrderByWithRelationInput | ShipmentOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Shipments.
     */
    cursor?: ShipmentWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Shipments from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Shipments.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Shipments.
     */
    distinct?: ShipmentScalarFieldEnum | ShipmentScalarFieldEnum[]
  }

  /**
   * Shipment findMany
   */
  export type ShipmentFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Shipment
     */
    select?: ShipmentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Shipment
     */
    omit?: ShipmentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ShipmentInclude<ExtArgs> | null
    /**
     * Filter, which Shipments to fetch.
     */
    where?: ShipmentWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Shipments to fetch.
     */
    orderBy?: ShipmentOrderByWithRelationInput | ShipmentOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Shipments.
     */
    cursor?: ShipmentWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Shipments from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Shipments.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Shipments.
     */
    distinct?: ShipmentScalarFieldEnum | ShipmentScalarFieldEnum[]
  }

  /**
   * Shipment create
   */
  export type ShipmentCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Shipment
     */
    select?: ShipmentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Shipment
     */
    omit?: ShipmentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ShipmentInclude<ExtArgs> | null
    /**
     * The data needed to create a Shipment.
     */
    data: XOR<ShipmentCreateInput, ShipmentUncheckedCreateInput>
  }

  /**
   * Shipment createMany
   */
  export type ShipmentCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Shipments.
     */
    data: ShipmentCreateManyInput | ShipmentCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Shipment createManyAndReturn
   */
  export type ShipmentCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Shipment
     */
    select?: ShipmentSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Shipment
     */
    omit?: ShipmentOmit<ExtArgs> | null
    /**
     * The data used to create many Shipments.
     */
    data: ShipmentCreateManyInput | ShipmentCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ShipmentIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * Shipment update
   */
  export type ShipmentUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Shipment
     */
    select?: ShipmentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Shipment
     */
    omit?: ShipmentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ShipmentInclude<ExtArgs> | null
    /**
     * The data needed to update a Shipment.
     */
    data: XOR<ShipmentUpdateInput, ShipmentUncheckedUpdateInput>
    /**
     * Choose, which Shipment to update.
     */
    where: ShipmentWhereUniqueInput
  }

  /**
   * Shipment updateMany
   */
  export type ShipmentUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Shipments.
     */
    data: XOR<ShipmentUpdateManyMutationInput, ShipmentUncheckedUpdateManyInput>
    /**
     * Filter which Shipments to update
     */
    where?: ShipmentWhereInput
    /**
     * Limit how many Shipments to update.
     */
    limit?: number
  }

  /**
   * Shipment updateManyAndReturn
   */
  export type ShipmentUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Shipment
     */
    select?: ShipmentSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Shipment
     */
    omit?: ShipmentOmit<ExtArgs> | null
    /**
     * The data used to update Shipments.
     */
    data: XOR<ShipmentUpdateManyMutationInput, ShipmentUncheckedUpdateManyInput>
    /**
     * Filter which Shipments to update
     */
    where?: ShipmentWhereInput
    /**
     * Limit how many Shipments to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ShipmentIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * Shipment upsert
   */
  export type ShipmentUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Shipment
     */
    select?: ShipmentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Shipment
     */
    omit?: ShipmentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ShipmentInclude<ExtArgs> | null
    /**
     * The filter to search for the Shipment to update in case it exists.
     */
    where: ShipmentWhereUniqueInput
    /**
     * In case the Shipment found by the `where` argument doesn't exist, create a new Shipment with this data.
     */
    create: XOR<ShipmentCreateInput, ShipmentUncheckedCreateInput>
    /**
     * In case the Shipment was found with the provided `where` argument, update it with this data.
     */
    update: XOR<ShipmentUpdateInput, ShipmentUncheckedUpdateInput>
  }

  /**
   * Shipment delete
   */
  export type ShipmentDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Shipment
     */
    select?: ShipmentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Shipment
     */
    omit?: ShipmentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ShipmentInclude<ExtArgs> | null
    /**
     * Filter which Shipment to delete.
     */
    where: ShipmentWhereUniqueInput
  }

  /**
   * Shipment deleteMany
   */
  export type ShipmentDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Shipments to delete
     */
    where?: ShipmentWhereInput
    /**
     * Limit how many Shipments to delete.
     */
    limit?: number
  }

  /**
   * Shipment.lines
   */
  export type Shipment$linesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ShipmentLine
     */
    select?: ShipmentLineSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ShipmentLine
     */
    omit?: ShipmentLineOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ShipmentLineInclude<ExtArgs> | null
    where?: ShipmentLineWhereInput
    orderBy?: ShipmentLineOrderByWithRelationInput | ShipmentLineOrderByWithRelationInput[]
    cursor?: ShipmentLineWhereUniqueInput
    take?: number
    skip?: number
    distinct?: ShipmentLineScalarFieldEnum | ShipmentLineScalarFieldEnum[]
  }

  /**
   * Shipment without action
   */
  export type ShipmentDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Shipment
     */
    select?: ShipmentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Shipment
     */
    omit?: ShipmentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ShipmentInclude<ExtArgs> | null
  }


  /**
   * Model ShipmentLine
   */

  export type AggregateShipmentLine = {
    _count: ShipmentLineCountAggregateOutputType | null
    _avg: ShipmentLineAvgAggregateOutputType | null
    _sum: ShipmentLineSumAggregateOutputType | null
    _min: ShipmentLineMinAggregateOutputType | null
    _max: ShipmentLineMaxAggregateOutputType | null
  }

  export type ShipmentLineAvgAggregateOutputType = {
    pairCount: number | null
  }

  export type ShipmentLineSumAggregateOutputType = {
    pairCount: number | null
  }

  export type ShipmentLineMinAggregateOutputType = {
    id: string | null
    shipmentId: string | null
    variantId: string | null
    pairCount: number | null
  }

  export type ShipmentLineMaxAggregateOutputType = {
    id: string | null
    shipmentId: string | null
    variantId: string | null
    pairCount: number | null
  }

  export type ShipmentLineCountAggregateOutputType = {
    id: number
    shipmentId: number
    variantId: number
    pairCount: number
    _all: number
  }


  export type ShipmentLineAvgAggregateInputType = {
    pairCount?: true
  }

  export type ShipmentLineSumAggregateInputType = {
    pairCount?: true
  }

  export type ShipmentLineMinAggregateInputType = {
    id?: true
    shipmentId?: true
    variantId?: true
    pairCount?: true
  }

  export type ShipmentLineMaxAggregateInputType = {
    id?: true
    shipmentId?: true
    variantId?: true
    pairCount?: true
  }

  export type ShipmentLineCountAggregateInputType = {
    id?: true
    shipmentId?: true
    variantId?: true
    pairCount?: true
    _all?: true
  }

  export type ShipmentLineAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which ShipmentLine to aggregate.
     */
    where?: ShipmentLineWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ShipmentLines to fetch.
     */
    orderBy?: ShipmentLineOrderByWithRelationInput | ShipmentLineOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: ShipmentLineWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ShipmentLines from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ShipmentLines.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned ShipmentLines
    **/
    _count?: true | ShipmentLineCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: ShipmentLineAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: ShipmentLineSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: ShipmentLineMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: ShipmentLineMaxAggregateInputType
  }

  export type GetShipmentLineAggregateType<T extends ShipmentLineAggregateArgs> = {
        [P in keyof T & keyof AggregateShipmentLine]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateShipmentLine[P]>
      : GetScalarType<T[P], AggregateShipmentLine[P]>
  }




  export type ShipmentLineGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ShipmentLineWhereInput
    orderBy?: ShipmentLineOrderByWithAggregationInput | ShipmentLineOrderByWithAggregationInput[]
    by: ShipmentLineScalarFieldEnum[] | ShipmentLineScalarFieldEnum
    having?: ShipmentLineScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: ShipmentLineCountAggregateInputType | true
    _avg?: ShipmentLineAvgAggregateInputType
    _sum?: ShipmentLineSumAggregateInputType
    _min?: ShipmentLineMinAggregateInputType
    _max?: ShipmentLineMaxAggregateInputType
  }

  export type ShipmentLineGroupByOutputType = {
    id: string
    shipmentId: string
    variantId: string
    pairCount: number
    _count: ShipmentLineCountAggregateOutputType | null
    _avg: ShipmentLineAvgAggregateOutputType | null
    _sum: ShipmentLineSumAggregateOutputType | null
    _min: ShipmentLineMinAggregateOutputType | null
    _max: ShipmentLineMaxAggregateOutputType | null
  }

  type GetShipmentLineGroupByPayload<T extends ShipmentLineGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<ShipmentLineGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof ShipmentLineGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], ShipmentLineGroupByOutputType[P]>
            : GetScalarType<T[P], ShipmentLineGroupByOutputType[P]>
        }
      >
    >


  export type ShipmentLineSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    shipmentId?: boolean
    variantId?: boolean
    pairCount?: boolean
    shipment?: boolean | ShipmentDefaultArgs<ExtArgs>
    variant?: boolean | ProductVariantDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["shipmentLine"]>

  export type ShipmentLineSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    shipmentId?: boolean
    variantId?: boolean
    pairCount?: boolean
    shipment?: boolean | ShipmentDefaultArgs<ExtArgs>
    variant?: boolean | ProductVariantDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["shipmentLine"]>

  export type ShipmentLineSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    shipmentId?: boolean
    variantId?: boolean
    pairCount?: boolean
    shipment?: boolean | ShipmentDefaultArgs<ExtArgs>
    variant?: boolean | ProductVariantDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["shipmentLine"]>

  export type ShipmentLineSelectScalar = {
    id?: boolean
    shipmentId?: boolean
    variantId?: boolean
    pairCount?: boolean
  }

  export type ShipmentLineOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "shipmentId" | "variantId" | "pairCount", ExtArgs["result"]["shipmentLine"]>
  export type ShipmentLineInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    shipment?: boolean | ShipmentDefaultArgs<ExtArgs>
    variant?: boolean | ProductVariantDefaultArgs<ExtArgs>
  }
  export type ShipmentLineIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    shipment?: boolean | ShipmentDefaultArgs<ExtArgs>
    variant?: boolean | ProductVariantDefaultArgs<ExtArgs>
  }
  export type ShipmentLineIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    shipment?: boolean | ShipmentDefaultArgs<ExtArgs>
    variant?: boolean | ProductVariantDefaultArgs<ExtArgs>
  }

  export type $ShipmentLinePayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "ShipmentLine"
    objects: {
      shipment: Prisma.$ShipmentPayload<ExtArgs>
      variant: Prisma.$ProductVariantPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      shipmentId: string
      variantId: string
      pairCount: number
    }, ExtArgs["result"]["shipmentLine"]>
    composites: {}
  }

  type ShipmentLineGetPayload<S extends boolean | null | undefined | ShipmentLineDefaultArgs> = $Result.GetResult<Prisma.$ShipmentLinePayload, S>

  type ShipmentLineCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<ShipmentLineFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: ShipmentLineCountAggregateInputType | true
    }

  export interface ShipmentLineDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['ShipmentLine'], meta: { name: 'ShipmentLine' } }
    /**
     * Find zero or one ShipmentLine that matches the filter.
     * @param {ShipmentLineFindUniqueArgs} args - Arguments to find a ShipmentLine
     * @example
     * // Get one ShipmentLine
     * const shipmentLine = await prisma.shipmentLine.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends ShipmentLineFindUniqueArgs>(args: SelectSubset<T, ShipmentLineFindUniqueArgs<ExtArgs>>): Prisma__ShipmentLineClient<$Result.GetResult<Prisma.$ShipmentLinePayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one ShipmentLine that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {ShipmentLineFindUniqueOrThrowArgs} args - Arguments to find a ShipmentLine
     * @example
     * // Get one ShipmentLine
     * const shipmentLine = await prisma.shipmentLine.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends ShipmentLineFindUniqueOrThrowArgs>(args: SelectSubset<T, ShipmentLineFindUniqueOrThrowArgs<ExtArgs>>): Prisma__ShipmentLineClient<$Result.GetResult<Prisma.$ShipmentLinePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first ShipmentLine that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ShipmentLineFindFirstArgs} args - Arguments to find a ShipmentLine
     * @example
     * // Get one ShipmentLine
     * const shipmentLine = await prisma.shipmentLine.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends ShipmentLineFindFirstArgs>(args?: SelectSubset<T, ShipmentLineFindFirstArgs<ExtArgs>>): Prisma__ShipmentLineClient<$Result.GetResult<Prisma.$ShipmentLinePayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first ShipmentLine that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ShipmentLineFindFirstOrThrowArgs} args - Arguments to find a ShipmentLine
     * @example
     * // Get one ShipmentLine
     * const shipmentLine = await prisma.shipmentLine.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends ShipmentLineFindFirstOrThrowArgs>(args?: SelectSubset<T, ShipmentLineFindFirstOrThrowArgs<ExtArgs>>): Prisma__ShipmentLineClient<$Result.GetResult<Prisma.$ShipmentLinePayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more ShipmentLines that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ShipmentLineFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all ShipmentLines
     * const shipmentLines = await prisma.shipmentLine.findMany()
     * 
     * // Get first 10 ShipmentLines
     * const shipmentLines = await prisma.shipmentLine.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const shipmentLineWithIdOnly = await prisma.shipmentLine.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends ShipmentLineFindManyArgs>(args?: SelectSubset<T, ShipmentLineFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ShipmentLinePayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a ShipmentLine.
     * @param {ShipmentLineCreateArgs} args - Arguments to create a ShipmentLine.
     * @example
     * // Create one ShipmentLine
     * const ShipmentLine = await prisma.shipmentLine.create({
     *   data: {
     *     // ... data to create a ShipmentLine
     *   }
     * })
     * 
     */
    create<T extends ShipmentLineCreateArgs>(args: SelectSubset<T, ShipmentLineCreateArgs<ExtArgs>>): Prisma__ShipmentLineClient<$Result.GetResult<Prisma.$ShipmentLinePayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many ShipmentLines.
     * @param {ShipmentLineCreateManyArgs} args - Arguments to create many ShipmentLines.
     * @example
     * // Create many ShipmentLines
     * const shipmentLine = await prisma.shipmentLine.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends ShipmentLineCreateManyArgs>(args?: SelectSubset<T, ShipmentLineCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many ShipmentLines and returns the data saved in the database.
     * @param {ShipmentLineCreateManyAndReturnArgs} args - Arguments to create many ShipmentLines.
     * @example
     * // Create many ShipmentLines
     * const shipmentLine = await prisma.shipmentLine.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many ShipmentLines and only return the `id`
     * const shipmentLineWithIdOnly = await prisma.shipmentLine.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends ShipmentLineCreateManyAndReturnArgs>(args?: SelectSubset<T, ShipmentLineCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ShipmentLinePayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a ShipmentLine.
     * @param {ShipmentLineDeleteArgs} args - Arguments to delete one ShipmentLine.
     * @example
     * // Delete one ShipmentLine
     * const ShipmentLine = await prisma.shipmentLine.delete({
     *   where: {
     *     // ... filter to delete one ShipmentLine
     *   }
     * })
     * 
     */
    delete<T extends ShipmentLineDeleteArgs>(args: SelectSubset<T, ShipmentLineDeleteArgs<ExtArgs>>): Prisma__ShipmentLineClient<$Result.GetResult<Prisma.$ShipmentLinePayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one ShipmentLine.
     * @param {ShipmentLineUpdateArgs} args - Arguments to update one ShipmentLine.
     * @example
     * // Update one ShipmentLine
     * const shipmentLine = await prisma.shipmentLine.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends ShipmentLineUpdateArgs>(args: SelectSubset<T, ShipmentLineUpdateArgs<ExtArgs>>): Prisma__ShipmentLineClient<$Result.GetResult<Prisma.$ShipmentLinePayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more ShipmentLines.
     * @param {ShipmentLineDeleteManyArgs} args - Arguments to filter ShipmentLines to delete.
     * @example
     * // Delete a few ShipmentLines
     * const { count } = await prisma.shipmentLine.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends ShipmentLineDeleteManyArgs>(args?: SelectSubset<T, ShipmentLineDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more ShipmentLines.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ShipmentLineUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many ShipmentLines
     * const shipmentLine = await prisma.shipmentLine.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends ShipmentLineUpdateManyArgs>(args: SelectSubset<T, ShipmentLineUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more ShipmentLines and returns the data updated in the database.
     * @param {ShipmentLineUpdateManyAndReturnArgs} args - Arguments to update many ShipmentLines.
     * @example
     * // Update many ShipmentLines
     * const shipmentLine = await prisma.shipmentLine.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more ShipmentLines and only return the `id`
     * const shipmentLineWithIdOnly = await prisma.shipmentLine.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends ShipmentLineUpdateManyAndReturnArgs>(args: SelectSubset<T, ShipmentLineUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ShipmentLinePayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one ShipmentLine.
     * @param {ShipmentLineUpsertArgs} args - Arguments to update or create a ShipmentLine.
     * @example
     * // Update or create a ShipmentLine
     * const shipmentLine = await prisma.shipmentLine.upsert({
     *   create: {
     *     // ... data to create a ShipmentLine
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the ShipmentLine we want to update
     *   }
     * })
     */
    upsert<T extends ShipmentLineUpsertArgs>(args: SelectSubset<T, ShipmentLineUpsertArgs<ExtArgs>>): Prisma__ShipmentLineClient<$Result.GetResult<Prisma.$ShipmentLinePayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of ShipmentLines.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ShipmentLineCountArgs} args - Arguments to filter ShipmentLines to count.
     * @example
     * // Count the number of ShipmentLines
     * const count = await prisma.shipmentLine.count({
     *   where: {
     *     // ... the filter for the ShipmentLines we want to count
     *   }
     * })
    **/
    count<T extends ShipmentLineCountArgs>(
      args?: Subset<T, ShipmentLineCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], ShipmentLineCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a ShipmentLine.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ShipmentLineAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends ShipmentLineAggregateArgs>(args: Subset<T, ShipmentLineAggregateArgs>): Prisma.PrismaPromise<GetShipmentLineAggregateType<T>>

    /**
     * Group by ShipmentLine.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ShipmentLineGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends ShipmentLineGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: ShipmentLineGroupByArgs['orderBy'] }
        : { orderBy?: ShipmentLineGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, ShipmentLineGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetShipmentLineGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the ShipmentLine model
   */
  readonly fields: ShipmentLineFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for ShipmentLine.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__ShipmentLineClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    shipment<T extends ShipmentDefaultArgs<ExtArgs> = {}>(args?: Subset<T, ShipmentDefaultArgs<ExtArgs>>): Prisma__ShipmentClient<$Result.GetResult<Prisma.$ShipmentPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    variant<T extends ProductVariantDefaultArgs<ExtArgs> = {}>(args?: Subset<T, ProductVariantDefaultArgs<ExtArgs>>): Prisma__ProductVariantClient<$Result.GetResult<Prisma.$ProductVariantPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the ShipmentLine model
   */
  interface ShipmentLineFieldRefs {
    readonly id: FieldRef<"ShipmentLine", 'String'>
    readonly shipmentId: FieldRef<"ShipmentLine", 'String'>
    readonly variantId: FieldRef<"ShipmentLine", 'String'>
    readonly pairCount: FieldRef<"ShipmentLine", 'Int'>
  }
    

  // Custom InputTypes
  /**
   * ShipmentLine findUnique
   */
  export type ShipmentLineFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ShipmentLine
     */
    select?: ShipmentLineSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ShipmentLine
     */
    omit?: ShipmentLineOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ShipmentLineInclude<ExtArgs> | null
    /**
     * Filter, which ShipmentLine to fetch.
     */
    where: ShipmentLineWhereUniqueInput
  }

  /**
   * ShipmentLine findUniqueOrThrow
   */
  export type ShipmentLineFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ShipmentLine
     */
    select?: ShipmentLineSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ShipmentLine
     */
    omit?: ShipmentLineOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ShipmentLineInclude<ExtArgs> | null
    /**
     * Filter, which ShipmentLine to fetch.
     */
    where: ShipmentLineWhereUniqueInput
  }

  /**
   * ShipmentLine findFirst
   */
  export type ShipmentLineFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ShipmentLine
     */
    select?: ShipmentLineSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ShipmentLine
     */
    omit?: ShipmentLineOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ShipmentLineInclude<ExtArgs> | null
    /**
     * Filter, which ShipmentLine to fetch.
     */
    where?: ShipmentLineWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ShipmentLines to fetch.
     */
    orderBy?: ShipmentLineOrderByWithRelationInput | ShipmentLineOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for ShipmentLines.
     */
    cursor?: ShipmentLineWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ShipmentLines from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ShipmentLines.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ShipmentLines.
     */
    distinct?: ShipmentLineScalarFieldEnum | ShipmentLineScalarFieldEnum[]
  }

  /**
   * ShipmentLine findFirstOrThrow
   */
  export type ShipmentLineFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ShipmentLine
     */
    select?: ShipmentLineSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ShipmentLine
     */
    omit?: ShipmentLineOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ShipmentLineInclude<ExtArgs> | null
    /**
     * Filter, which ShipmentLine to fetch.
     */
    where?: ShipmentLineWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ShipmentLines to fetch.
     */
    orderBy?: ShipmentLineOrderByWithRelationInput | ShipmentLineOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for ShipmentLines.
     */
    cursor?: ShipmentLineWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ShipmentLines from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ShipmentLines.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ShipmentLines.
     */
    distinct?: ShipmentLineScalarFieldEnum | ShipmentLineScalarFieldEnum[]
  }

  /**
   * ShipmentLine findMany
   */
  export type ShipmentLineFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ShipmentLine
     */
    select?: ShipmentLineSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ShipmentLine
     */
    omit?: ShipmentLineOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ShipmentLineInclude<ExtArgs> | null
    /**
     * Filter, which ShipmentLines to fetch.
     */
    where?: ShipmentLineWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ShipmentLines to fetch.
     */
    orderBy?: ShipmentLineOrderByWithRelationInput | ShipmentLineOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing ShipmentLines.
     */
    cursor?: ShipmentLineWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ShipmentLines from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ShipmentLines.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ShipmentLines.
     */
    distinct?: ShipmentLineScalarFieldEnum | ShipmentLineScalarFieldEnum[]
  }

  /**
   * ShipmentLine create
   */
  export type ShipmentLineCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ShipmentLine
     */
    select?: ShipmentLineSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ShipmentLine
     */
    omit?: ShipmentLineOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ShipmentLineInclude<ExtArgs> | null
    /**
     * The data needed to create a ShipmentLine.
     */
    data: XOR<ShipmentLineCreateInput, ShipmentLineUncheckedCreateInput>
  }

  /**
   * ShipmentLine createMany
   */
  export type ShipmentLineCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many ShipmentLines.
     */
    data: ShipmentLineCreateManyInput | ShipmentLineCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * ShipmentLine createManyAndReturn
   */
  export type ShipmentLineCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ShipmentLine
     */
    select?: ShipmentLineSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the ShipmentLine
     */
    omit?: ShipmentLineOmit<ExtArgs> | null
    /**
     * The data used to create many ShipmentLines.
     */
    data: ShipmentLineCreateManyInput | ShipmentLineCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ShipmentLineIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * ShipmentLine update
   */
  export type ShipmentLineUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ShipmentLine
     */
    select?: ShipmentLineSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ShipmentLine
     */
    omit?: ShipmentLineOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ShipmentLineInclude<ExtArgs> | null
    /**
     * The data needed to update a ShipmentLine.
     */
    data: XOR<ShipmentLineUpdateInput, ShipmentLineUncheckedUpdateInput>
    /**
     * Choose, which ShipmentLine to update.
     */
    where: ShipmentLineWhereUniqueInput
  }

  /**
   * ShipmentLine updateMany
   */
  export type ShipmentLineUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update ShipmentLines.
     */
    data: XOR<ShipmentLineUpdateManyMutationInput, ShipmentLineUncheckedUpdateManyInput>
    /**
     * Filter which ShipmentLines to update
     */
    where?: ShipmentLineWhereInput
    /**
     * Limit how many ShipmentLines to update.
     */
    limit?: number
  }

  /**
   * ShipmentLine updateManyAndReturn
   */
  export type ShipmentLineUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ShipmentLine
     */
    select?: ShipmentLineSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the ShipmentLine
     */
    omit?: ShipmentLineOmit<ExtArgs> | null
    /**
     * The data used to update ShipmentLines.
     */
    data: XOR<ShipmentLineUpdateManyMutationInput, ShipmentLineUncheckedUpdateManyInput>
    /**
     * Filter which ShipmentLines to update
     */
    where?: ShipmentLineWhereInput
    /**
     * Limit how many ShipmentLines to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ShipmentLineIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * ShipmentLine upsert
   */
  export type ShipmentLineUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ShipmentLine
     */
    select?: ShipmentLineSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ShipmentLine
     */
    omit?: ShipmentLineOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ShipmentLineInclude<ExtArgs> | null
    /**
     * The filter to search for the ShipmentLine to update in case it exists.
     */
    where: ShipmentLineWhereUniqueInput
    /**
     * In case the ShipmentLine found by the `where` argument doesn't exist, create a new ShipmentLine with this data.
     */
    create: XOR<ShipmentLineCreateInput, ShipmentLineUncheckedCreateInput>
    /**
     * In case the ShipmentLine was found with the provided `where` argument, update it with this data.
     */
    update: XOR<ShipmentLineUpdateInput, ShipmentLineUncheckedUpdateInput>
  }

  /**
   * ShipmentLine delete
   */
  export type ShipmentLineDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ShipmentLine
     */
    select?: ShipmentLineSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ShipmentLine
     */
    omit?: ShipmentLineOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ShipmentLineInclude<ExtArgs> | null
    /**
     * Filter which ShipmentLine to delete.
     */
    where: ShipmentLineWhereUniqueInput
  }

  /**
   * ShipmentLine deleteMany
   */
  export type ShipmentLineDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which ShipmentLines to delete
     */
    where?: ShipmentLineWhereInput
    /**
     * Limit how many ShipmentLines to delete.
     */
    limit?: number
  }

  /**
   * ShipmentLine without action
   */
  export type ShipmentLineDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ShipmentLine
     */
    select?: ShipmentLineSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ShipmentLine
     */
    omit?: ShipmentLineOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ShipmentLineInclude<ExtArgs> | null
  }


  /**
   * Model InventoryMovement
   */

  export type AggregateInventoryMovement = {
    _count: InventoryMovementCountAggregateOutputType | null
    _avg: InventoryMovementAvgAggregateOutputType | null
    _sum: InventoryMovementSumAggregateOutputType | null
    _min: InventoryMovementMinAggregateOutputType | null
    _max: InventoryMovementMaxAggregateOutputType | null
  }

  export type InventoryMovementAvgAggregateOutputType = {
    quantity: number | null
    packagingQty: number | null
  }

  export type InventoryMovementSumAggregateOutputType = {
    quantity: number | null
    packagingQty: number | null
  }

  export type InventoryMovementMinAggregateOutputType = {
    id: string | null
    variantId: string | null
    locationId: string | null
    type: $Enums.MovementType | null
    quantity: number | null
    packagingUnitId: string | null
    packagingQty: number | null
    reason: string | null
    performedBy: string | null
    referenceId: string | null
    createdAt: Date | null
  }

  export type InventoryMovementMaxAggregateOutputType = {
    id: string | null
    variantId: string | null
    locationId: string | null
    type: $Enums.MovementType | null
    quantity: number | null
    packagingUnitId: string | null
    packagingQty: number | null
    reason: string | null
    performedBy: string | null
    referenceId: string | null
    createdAt: Date | null
  }

  export type InventoryMovementCountAggregateOutputType = {
    id: number
    variantId: number
    locationId: number
    type: number
    quantity: number
    packagingUnitId: number
    packagingQty: number
    reason: number
    performedBy: number
    referenceId: number
    createdAt: number
    _all: number
  }


  export type InventoryMovementAvgAggregateInputType = {
    quantity?: true
    packagingQty?: true
  }

  export type InventoryMovementSumAggregateInputType = {
    quantity?: true
    packagingQty?: true
  }

  export type InventoryMovementMinAggregateInputType = {
    id?: true
    variantId?: true
    locationId?: true
    type?: true
    quantity?: true
    packagingUnitId?: true
    packagingQty?: true
    reason?: true
    performedBy?: true
    referenceId?: true
    createdAt?: true
  }

  export type InventoryMovementMaxAggregateInputType = {
    id?: true
    variantId?: true
    locationId?: true
    type?: true
    quantity?: true
    packagingUnitId?: true
    packagingQty?: true
    reason?: true
    performedBy?: true
    referenceId?: true
    createdAt?: true
  }

  export type InventoryMovementCountAggregateInputType = {
    id?: true
    variantId?: true
    locationId?: true
    type?: true
    quantity?: true
    packagingUnitId?: true
    packagingQty?: true
    reason?: true
    performedBy?: true
    referenceId?: true
    createdAt?: true
    _all?: true
  }

  export type InventoryMovementAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which InventoryMovement to aggregate.
     */
    where?: InventoryMovementWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of InventoryMovements to fetch.
     */
    orderBy?: InventoryMovementOrderByWithRelationInput | InventoryMovementOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: InventoryMovementWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` InventoryMovements from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` InventoryMovements.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned InventoryMovements
    **/
    _count?: true | InventoryMovementCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: InventoryMovementAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: InventoryMovementSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: InventoryMovementMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: InventoryMovementMaxAggregateInputType
  }

  export type GetInventoryMovementAggregateType<T extends InventoryMovementAggregateArgs> = {
        [P in keyof T & keyof AggregateInventoryMovement]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateInventoryMovement[P]>
      : GetScalarType<T[P], AggregateInventoryMovement[P]>
  }




  export type InventoryMovementGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: InventoryMovementWhereInput
    orderBy?: InventoryMovementOrderByWithAggregationInput | InventoryMovementOrderByWithAggregationInput[]
    by: InventoryMovementScalarFieldEnum[] | InventoryMovementScalarFieldEnum
    having?: InventoryMovementScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: InventoryMovementCountAggregateInputType | true
    _avg?: InventoryMovementAvgAggregateInputType
    _sum?: InventoryMovementSumAggregateInputType
    _min?: InventoryMovementMinAggregateInputType
    _max?: InventoryMovementMaxAggregateInputType
  }

  export type InventoryMovementGroupByOutputType = {
    id: string
    variantId: string
    locationId: string
    type: $Enums.MovementType
    quantity: number
    packagingUnitId: string | null
    packagingQty: number | null
    reason: string | null
    performedBy: string
    referenceId: string | null
    createdAt: Date
    _count: InventoryMovementCountAggregateOutputType | null
    _avg: InventoryMovementAvgAggregateOutputType | null
    _sum: InventoryMovementSumAggregateOutputType | null
    _min: InventoryMovementMinAggregateOutputType | null
    _max: InventoryMovementMaxAggregateOutputType | null
  }

  type GetInventoryMovementGroupByPayload<T extends InventoryMovementGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<InventoryMovementGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof InventoryMovementGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], InventoryMovementGroupByOutputType[P]>
            : GetScalarType<T[P], InventoryMovementGroupByOutputType[P]>
        }
      >
    >


  export type InventoryMovementSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    variantId?: boolean
    locationId?: boolean
    type?: boolean
    quantity?: boolean
    packagingUnitId?: boolean
    packagingQty?: boolean
    reason?: boolean
    performedBy?: boolean
    referenceId?: boolean
    createdAt?: boolean
    variant?: boolean | ProductVariantDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["inventoryMovement"]>

  export type InventoryMovementSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    variantId?: boolean
    locationId?: boolean
    type?: boolean
    quantity?: boolean
    packagingUnitId?: boolean
    packagingQty?: boolean
    reason?: boolean
    performedBy?: boolean
    referenceId?: boolean
    createdAt?: boolean
    variant?: boolean | ProductVariantDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["inventoryMovement"]>

  export type InventoryMovementSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    variantId?: boolean
    locationId?: boolean
    type?: boolean
    quantity?: boolean
    packagingUnitId?: boolean
    packagingQty?: boolean
    reason?: boolean
    performedBy?: boolean
    referenceId?: boolean
    createdAt?: boolean
    variant?: boolean | ProductVariantDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["inventoryMovement"]>

  export type InventoryMovementSelectScalar = {
    id?: boolean
    variantId?: boolean
    locationId?: boolean
    type?: boolean
    quantity?: boolean
    packagingUnitId?: boolean
    packagingQty?: boolean
    reason?: boolean
    performedBy?: boolean
    referenceId?: boolean
    createdAt?: boolean
  }

  export type InventoryMovementOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "variantId" | "locationId" | "type" | "quantity" | "packagingUnitId" | "packagingQty" | "reason" | "performedBy" | "referenceId" | "createdAt", ExtArgs["result"]["inventoryMovement"]>
  export type InventoryMovementInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    variant?: boolean | ProductVariantDefaultArgs<ExtArgs>
  }
  export type InventoryMovementIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    variant?: boolean | ProductVariantDefaultArgs<ExtArgs>
  }
  export type InventoryMovementIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    variant?: boolean | ProductVariantDefaultArgs<ExtArgs>
  }

  export type $InventoryMovementPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "InventoryMovement"
    objects: {
      variant: Prisma.$ProductVariantPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      variantId: string
      locationId: string
      type: $Enums.MovementType
      quantity: number
      packagingUnitId: string | null
      packagingQty: number | null
      reason: string | null
      performedBy: string
      referenceId: string | null
      createdAt: Date
    }, ExtArgs["result"]["inventoryMovement"]>
    composites: {}
  }

  type InventoryMovementGetPayload<S extends boolean | null | undefined | InventoryMovementDefaultArgs> = $Result.GetResult<Prisma.$InventoryMovementPayload, S>

  type InventoryMovementCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<InventoryMovementFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: InventoryMovementCountAggregateInputType | true
    }

  export interface InventoryMovementDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['InventoryMovement'], meta: { name: 'InventoryMovement' } }
    /**
     * Find zero or one InventoryMovement that matches the filter.
     * @param {InventoryMovementFindUniqueArgs} args - Arguments to find a InventoryMovement
     * @example
     * // Get one InventoryMovement
     * const inventoryMovement = await prisma.inventoryMovement.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends InventoryMovementFindUniqueArgs>(args: SelectSubset<T, InventoryMovementFindUniqueArgs<ExtArgs>>): Prisma__InventoryMovementClient<$Result.GetResult<Prisma.$InventoryMovementPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one InventoryMovement that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {InventoryMovementFindUniqueOrThrowArgs} args - Arguments to find a InventoryMovement
     * @example
     * // Get one InventoryMovement
     * const inventoryMovement = await prisma.inventoryMovement.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends InventoryMovementFindUniqueOrThrowArgs>(args: SelectSubset<T, InventoryMovementFindUniqueOrThrowArgs<ExtArgs>>): Prisma__InventoryMovementClient<$Result.GetResult<Prisma.$InventoryMovementPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first InventoryMovement that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {InventoryMovementFindFirstArgs} args - Arguments to find a InventoryMovement
     * @example
     * // Get one InventoryMovement
     * const inventoryMovement = await prisma.inventoryMovement.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends InventoryMovementFindFirstArgs>(args?: SelectSubset<T, InventoryMovementFindFirstArgs<ExtArgs>>): Prisma__InventoryMovementClient<$Result.GetResult<Prisma.$InventoryMovementPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first InventoryMovement that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {InventoryMovementFindFirstOrThrowArgs} args - Arguments to find a InventoryMovement
     * @example
     * // Get one InventoryMovement
     * const inventoryMovement = await prisma.inventoryMovement.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends InventoryMovementFindFirstOrThrowArgs>(args?: SelectSubset<T, InventoryMovementFindFirstOrThrowArgs<ExtArgs>>): Prisma__InventoryMovementClient<$Result.GetResult<Prisma.$InventoryMovementPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more InventoryMovements that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {InventoryMovementFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all InventoryMovements
     * const inventoryMovements = await prisma.inventoryMovement.findMany()
     * 
     * // Get first 10 InventoryMovements
     * const inventoryMovements = await prisma.inventoryMovement.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const inventoryMovementWithIdOnly = await prisma.inventoryMovement.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends InventoryMovementFindManyArgs>(args?: SelectSubset<T, InventoryMovementFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$InventoryMovementPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a InventoryMovement.
     * @param {InventoryMovementCreateArgs} args - Arguments to create a InventoryMovement.
     * @example
     * // Create one InventoryMovement
     * const InventoryMovement = await prisma.inventoryMovement.create({
     *   data: {
     *     // ... data to create a InventoryMovement
     *   }
     * })
     * 
     */
    create<T extends InventoryMovementCreateArgs>(args: SelectSubset<T, InventoryMovementCreateArgs<ExtArgs>>): Prisma__InventoryMovementClient<$Result.GetResult<Prisma.$InventoryMovementPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many InventoryMovements.
     * @param {InventoryMovementCreateManyArgs} args - Arguments to create many InventoryMovements.
     * @example
     * // Create many InventoryMovements
     * const inventoryMovement = await prisma.inventoryMovement.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends InventoryMovementCreateManyArgs>(args?: SelectSubset<T, InventoryMovementCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many InventoryMovements and returns the data saved in the database.
     * @param {InventoryMovementCreateManyAndReturnArgs} args - Arguments to create many InventoryMovements.
     * @example
     * // Create many InventoryMovements
     * const inventoryMovement = await prisma.inventoryMovement.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many InventoryMovements and only return the `id`
     * const inventoryMovementWithIdOnly = await prisma.inventoryMovement.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends InventoryMovementCreateManyAndReturnArgs>(args?: SelectSubset<T, InventoryMovementCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$InventoryMovementPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a InventoryMovement.
     * @param {InventoryMovementDeleteArgs} args - Arguments to delete one InventoryMovement.
     * @example
     * // Delete one InventoryMovement
     * const InventoryMovement = await prisma.inventoryMovement.delete({
     *   where: {
     *     // ... filter to delete one InventoryMovement
     *   }
     * })
     * 
     */
    delete<T extends InventoryMovementDeleteArgs>(args: SelectSubset<T, InventoryMovementDeleteArgs<ExtArgs>>): Prisma__InventoryMovementClient<$Result.GetResult<Prisma.$InventoryMovementPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one InventoryMovement.
     * @param {InventoryMovementUpdateArgs} args - Arguments to update one InventoryMovement.
     * @example
     * // Update one InventoryMovement
     * const inventoryMovement = await prisma.inventoryMovement.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends InventoryMovementUpdateArgs>(args: SelectSubset<T, InventoryMovementUpdateArgs<ExtArgs>>): Prisma__InventoryMovementClient<$Result.GetResult<Prisma.$InventoryMovementPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more InventoryMovements.
     * @param {InventoryMovementDeleteManyArgs} args - Arguments to filter InventoryMovements to delete.
     * @example
     * // Delete a few InventoryMovements
     * const { count } = await prisma.inventoryMovement.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends InventoryMovementDeleteManyArgs>(args?: SelectSubset<T, InventoryMovementDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more InventoryMovements.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {InventoryMovementUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many InventoryMovements
     * const inventoryMovement = await prisma.inventoryMovement.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends InventoryMovementUpdateManyArgs>(args: SelectSubset<T, InventoryMovementUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more InventoryMovements and returns the data updated in the database.
     * @param {InventoryMovementUpdateManyAndReturnArgs} args - Arguments to update many InventoryMovements.
     * @example
     * // Update many InventoryMovements
     * const inventoryMovement = await prisma.inventoryMovement.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more InventoryMovements and only return the `id`
     * const inventoryMovementWithIdOnly = await prisma.inventoryMovement.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends InventoryMovementUpdateManyAndReturnArgs>(args: SelectSubset<T, InventoryMovementUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$InventoryMovementPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one InventoryMovement.
     * @param {InventoryMovementUpsertArgs} args - Arguments to update or create a InventoryMovement.
     * @example
     * // Update or create a InventoryMovement
     * const inventoryMovement = await prisma.inventoryMovement.upsert({
     *   create: {
     *     // ... data to create a InventoryMovement
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the InventoryMovement we want to update
     *   }
     * })
     */
    upsert<T extends InventoryMovementUpsertArgs>(args: SelectSubset<T, InventoryMovementUpsertArgs<ExtArgs>>): Prisma__InventoryMovementClient<$Result.GetResult<Prisma.$InventoryMovementPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of InventoryMovements.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {InventoryMovementCountArgs} args - Arguments to filter InventoryMovements to count.
     * @example
     * // Count the number of InventoryMovements
     * const count = await prisma.inventoryMovement.count({
     *   where: {
     *     // ... the filter for the InventoryMovements we want to count
     *   }
     * })
    **/
    count<T extends InventoryMovementCountArgs>(
      args?: Subset<T, InventoryMovementCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], InventoryMovementCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a InventoryMovement.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {InventoryMovementAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends InventoryMovementAggregateArgs>(args: Subset<T, InventoryMovementAggregateArgs>): Prisma.PrismaPromise<GetInventoryMovementAggregateType<T>>

    /**
     * Group by InventoryMovement.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {InventoryMovementGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends InventoryMovementGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: InventoryMovementGroupByArgs['orderBy'] }
        : { orderBy?: InventoryMovementGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, InventoryMovementGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetInventoryMovementGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the InventoryMovement model
   */
  readonly fields: InventoryMovementFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for InventoryMovement.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__InventoryMovementClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    variant<T extends ProductVariantDefaultArgs<ExtArgs> = {}>(args?: Subset<T, ProductVariantDefaultArgs<ExtArgs>>): Prisma__ProductVariantClient<$Result.GetResult<Prisma.$ProductVariantPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the InventoryMovement model
   */
  interface InventoryMovementFieldRefs {
    readonly id: FieldRef<"InventoryMovement", 'String'>
    readonly variantId: FieldRef<"InventoryMovement", 'String'>
    readonly locationId: FieldRef<"InventoryMovement", 'String'>
    readonly type: FieldRef<"InventoryMovement", 'MovementType'>
    readonly quantity: FieldRef<"InventoryMovement", 'Int'>
    readonly packagingUnitId: FieldRef<"InventoryMovement", 'String'>
    readonly packagingQty: FieldRef<"InventoryMovement", 'Int'>
    readonly reason: FieldRef<"InventoryMovement", 'String'>
    readonly performedBy: FieldRef<"InventoryMovement", 'String'>
    readonly referenceId: FieldRef<"InventoryMovement", 'String'>
    readonly createdAt: FieldRef<"InventoryMovement", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * InventoryMovement findUnique
   */
  export type InventoryMovementFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the InventoryMovement
     */
    select?: InventoryMovementSelect<ExtArgs> | null
    /**
     * Omit specific fields from the InventoryMovement
     */
    omit?: InventoryMovementOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InventoryMovementInclude<ExtArgs> | null
    /**
     * Filter, which InventoryMovement to fetch.
     */
    where: InventoryMovementWhereUniqueInput
  }

  /**
   * InventoryMovement findUniqueOrThrow
   */
  export type InventoryMovementFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the InventoryMovement
     */
    select?: InventoryMovementSelect<ExtArgs> | null
    /**
     * Omit specific fields from the InventoryMovement
     */
    omit?: InventoryMovementOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InventoryMovementInclude<ExtArgs> | null
    /**
     * Filter, which InventoryMovement to fetch.
     */
    where: InventoryMovementWhereUniqueInput
  }

  /**
   * InventoryMovement findFirst
   */
  export type InventoryMovementFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the InventoryMovement
     */
    select?: InventoryMovementSelect<ExtArgs> | null
    /**
     * Omit specific fields from the InventoryMovement
     */
    omit?: InventoryMovementOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InventoryMovementInclude<ExtArgs> | null
    /**
     * Filter, which InventoryMovement to fetch.
     */
    where?: InventoryMovementWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of InventoryMovements to fetch.
     */
    orderBy?: InventoryMovementOrderByWithRelationInput | InventoryMovementOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for InventoryMovements.
     */
    cursor?: InventoryMovementWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` InventoryMovements from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` InventoryMovements.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of InventoryMovements.
     */
    distinct?: InventoryMovementScalarFieldEnum | InventoryMovementScalarFieldEnum[]
  }

  /**
   * InventoryMovement findFirstOrThrow
   */
  export type InventoryMovementFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the InventoryMovement
     */
    select?: InventoryMovementSelect<ExtArgs> | null
    /**
     * Omit specific fields from the InventoryMovement
     */
    omit?: InventoryMovementOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InventoryMovementInclude<ExtArgs> | null
    /**
     * Filter, which InventoryMovement to fetch.
     */
    where?: InventoryMovementWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of InventoryMovements to fetch.
     */
    orderBy?: InventoryMovementOrderByWithRelationInput | InventoryMovementOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for InventoryMovements.
     */
    cursor?: InventoryMovementWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` InventoryMovements from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` InventoryMovements.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of InventoryMovements.
     */
    distinct?: InventoryMovementScalarFieldEnum | InventoryMovementScalarFieldEnum[]
  }

  /**
   * InventoryMovement findMany
   */
  export type InventoryMovementFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the InventoryMovement
     */
    select?: InventoryMovementSelect<ExtArgs> | null
    /**
     * Omit specific fields from the InventoryMovement
     */
    omit?: InventoryMovementOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InventoryMovementInclude<ExtArgs> | null
    /**
     * Filter, which InventoryMovements to fetch.
     */
    where?: InventoryMovementWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of InventoryMovements to fetch.
     */
    orderBy?: InventoryMovementOrderByWithRelationInput | InventoryMovementOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing InventoryMovements.
     */
    cursor?: InventoryMovementWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` InventoryMovements from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` InventoryMovements.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of InventoryMovements.
     */
    distinct?: InventoryMovementScalarFieldEnum | InventoryMovementScalarFieldEnum[]
  }

  /**
   * InventoryMovement create
   */
  export type InventoryMovementCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the InventoryMovement
     */
    select?: InventoryMovementSelect<ExtArgs> | null
    /**
     * Omit specific fields from the InventoryMovement
     */
    omit?: InventoryMovementOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InventoryMovementInclude<ExtArgs> | null
    /**
     * The data needed to create a InventoryMovement.
     */
    data: XOR<InventoryMovementCreateInput, InventoryMovementUncheckedCreateInput>
  }

  /**
   * InventoryMovement createMany
   */
  export type InventoryMovementCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many InventoryMovements.
     */
    data: InventoryMovementCreateManyInput | InventoryMovementCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * InventoryMovement createManyAndReturn
   */
  export type InventoryMovementCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the InventoryMovement
     */
    select?: InventoryMovementSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the InventoryMovement
     */
    omit?: InventoryMovementOmit<ExtArgs> | null
    /**
     * The data used to create many InventoryMovements.
     */
    data: InventoryMovementCreateManyInput | InventoryMovementCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InventoryMovementIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * InventoryMovement update
   */
  export type InventoryMovementUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the InventoryMovement
     */
    select?: InventoryMovementSelect<ExtArgs> | null
    /**
     * Omit specific fields from the InventoryMovement
     */
    omit?: InventoryMovementOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InventoryMovementInclude<ExtArgs> | null
    /**
     * The data needed to update a InventoryMovement.
     */
    data: XOR<InventoryMovementUpdateInput, InventoryMovementUncheckedUpdateInput>
    /**
     * Choose, which InventoryMovement to update.
     */
    where: InventoryMovementWhereUniqueInput
  }

  /**
   * InventoryMovement updateMany
   */
  export type InventoryMovementUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update InventoryMovements.
     */
    data: XOR<InventoryMovementUpdateManyMutationInput, InventoryMovementUncheckedUpdateManyInput>
    /**
     * Filter which InventoryMovements to update
     */
    where?: InventoryMovementWhereInput
    /**
     * Limit how many InventoryMovements to update.
     */
    limit?: number
  }

  /**
   * InventoryMovement updateManyAndReturn
   */
  export type InventoryMovementUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the InventoryMovement
     */
    select?: InventoryMovementSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the InventoryMovement
     */
    omit?: InventoryMovementOmit<ExtArgs> | null
    /**
     * The data used to update InventoryMovements.
     */
    data: XOR<InventoryMovementUpdateManyMutationInput, InventoryMovementUncheckedUpdateManyInput>
    /**
     * Filter which InventoryMovements to update
     */
    where?: InventoryMovementWhereInput
    /**
     * Limit how many InventoryMovements to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InventoryMovementIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * InventoryMovement upsert
   */
  export type InventoryMovementUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the InventoryMovement
     */
    select?: InventoryMovementSelect<ExtArgs> | null
    /**
     * Omit specific fields from the InventoryMovement
     */
    omit?: InventoryMovementOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InventoryMovementInclude<ExtArgs> | null
    /**
     * The filter to search for the InventoryMovement to update in case it exists.
     */
    where: InventoryMovementWhereUniqueInput
    /**
     * In case the InventoryMovement found by the `where` argument doesn't exist, create a new InventoryMovement with this data.
     */
    create: XOR<InventoryMovementCreateInput, InventoryMovementUncheckedCreateInput>
    /**
     * In case the InventoryMovement was found with the provided `where` argument, update it with this data.
     */
    update: XOR<InventoryMovementUpdateInput, InventoryMovementUncheckedUpdateInput>
  }

  /**
   * InventoryMovement delete
   */
  export type InventoryMovementDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the InventoryMovement
     */
    select?: InventoryMovementSelect<ExtArgs> | null
    /**
     * Omit specific fields from the InventoryMovement
     */
    omit?: InventoryMovementOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InventoryMovementInclude<ExtArgs> | null
    /**
     * Filter which InventoryMovement to delete.
     */
    where: InventoryMovementWhereUniqueInput
  }

  /**
   * InventoryMovement deleteMany
   */
  export type InventoryMovementDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which InventoryMovements to delete
     */
    where?: InventoryMovementWhereInput
    /**
     * Limit how many InventoryMovements to delete.
     */
    limit?: number
  }

  /**
   * InventoryMovement without action
   */
  export type InventoryMovementDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the InventoryMovement
     */
    select?: InventoryMovementSelect<ExtArgs> | null
    /**
     * Omit specific fields from the InventoryMovement
     */
    omit?: InventoryMovementOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InventoryMovementInclude<ExtArgs> | null
  }


  /**
   * Model InventoryReservation
   */

  export type AggregateInventoryReservation = {
    _count: InventoryReservationCountAggregateOutputType | null
    _avg: InventoryReservationAvgAggregateOutputType | null
    _sum: InventoryReservationSumAggregateOutputType | null
    _min: InventoryReservationMinAggregateOutputType | null
    _max: InventoryReservationMaxAggregateOutputType | null
  }

  export type InventoryReservationAvgAggregateOutputType = {
    quantity: number | null
  }

  export type InventoryReservationSumAggregateOutputType = {
    quantity: number | null
  }

  export type InventoryReservationMinAggregateOutputType = {
    id: string | null
    variantId: string | null
    locationId: string | null
    quantity: number | null
    referenceId: string | null
    expiresAt: Date | null
    status: $Enums.ReservationStatus | null
    createdBy: string | null
    releasedAt: Date | null
    completedAt: Date | null
    createdAt: Date | null
  }

  export type InventoryReservationMaxAggregateOutputType = {
    id: string | null
    variantId: string | null
    locationId: string | null
    quantity: number | null
    referenceId: string | null
    expiresAt: Date | null
    status: $Enums.ReservationStatus | null
    createdBy: string | null
    releasedAt: Date | null
    completedAt: Date | null
    createdAt: Date | null
  }

  export type InventoryReservationCountAggregateOutputType = {
    id: number
    variantId: number
    locationId: number
    quantity: number
    referenceId: number
    expiresAt: number
    status: number
    createdBy: number
    releasedAt: number
    completedAt: number
    createdAt: number
    _all: number
  }


  export type InventoryReservationAvgAggregateInputType = {
    quantity?: true
  }

  export type InventoryReservationSumAggregateInputType = {
    quantity?: true
  }

  export type InventoryReservationMinAggregateInputType = {
    id?: true
    variantId?: true
    locationId?: true
    quantity?: true
    referenceId?: true
    expiresAt?: true
    status?: true
    createdBy?: true
    releasedAt?: true
    completedAt?: true
    createdAt?: true
  }

  export type InventoryReservationMaxAggregateInputType = {
    id?: true
    variantId?: true
    locationId?: true
    quantity?: true
    referenceId?: true
    expiresAt?: true
    status?: true
    createdBy?: true
    releasedAt?: true
    completedAt?: true
    createdAt?: true
  }

  export type InventoryReservationCountAggregateInputType = {
    id?: true
    variantId?: true
    locationId?: true
    quantity?: true
    referenceId?: true
    expiresAt?: true
    status?: true
    createdBy?: true
    releasedAt?: true
    completedAt?: true
    createdAt?: true
    _all?: true
  }

  export type InventoryReservationAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which InventoryReservation to aggregate.
     */
    where?: InventoryReservationWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of InventoryReservations to fetch.
     */
    orderBy?: InventoryReservationOrderByWithRelationInput | InventoryReservationOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: InventoryReservationWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` InventoryReservations from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` InventoryReservations.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned InventoryReservations
    **/
    _count?: true | InventoryReservationCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: InventoryReservationAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: InventoryReservationSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: InventoryReservationMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: InventoryReservationMaxAggregateInputType
  }

  export type GetInventoryReservationAggregateType<T extends InventoryReservationAggregateArgs> = {
        [P in keyof T & keyof AggregateInventoryReservation]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateInventoryReservation[P]>
      : GetScalarType<T[P], AggregateInventoryReservation[P]>
  }




  export type InventoryReservationGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: InventoryReservationWhereInput
    orderBy?: InventoryReservationOrderByWithAggregationInput | InventoryReservationOrderByWithAggregationInput[]
    by: InventoryReservationScalarFieldEnum[] | InventoryReservationScalarFieldEnum
    having?: InventoryReservationScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: InventoryReservationCountAggregateInputType | true
    _avg?: InventoryReservationAvgAggregateInputType
    _sum?: InventoryReservationSumAggregateInputType
    _min?: InventoryReservationMinAggregateInputType
    _max?: InventoryReservationMaxAggregateInputType
  }

  export type InventoryReservationGroupByOutputType = {
    id: string
    variantId: string
    locationId: string
    quantity: number
    referenceId: string
    expiresAt: Date
    status: $Enums.ReservationStatus
    createdBy: string
    releasedAt: Date | null
    completedAt: Date | null
    createdAt: Date
    _count: InventoryReservationCountAggregateOutputType | null
    _avg: InventoryReservationAvgAggregateOutputType | null
    _sum: InventoryReservationSumAggregateOutputType | null
    _min: InventoryReservationMinAggregateOutputType | null
    _max: InventoryReservationMaxAggregateOutputType | null
  }

  type GetInventoryReservationGroupByPayload<T extends InventoryReservationGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<InventoryReservationGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof InventoryReservationGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], InventoryReservationGroupByOutputType[P]>
            : GetScalarType<T[P], InventoryReservationGroupByOutputType[P]>
        }
      >
    >


  export type InventoryReservationSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    variantId?: boolean
    locationId?: boolean
    quantity?: boolean
    referenceId?: boolean
    expiresAt?: boolean
    status?: boolean
    createdBy?: boolean
    releasedAt?: boolean
    completedAt?: boolean
    createdAt?: boolean
    variant?: boolean | ProductVariantDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["inventoryReservation"]>

  export type InventoryReservationSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    variantId?: boolean
    locationId?: boolean
    quantity?: boolean
    referenceId?: boolean
    expiresAt?: boolean
    status?: boolean
    createdBy?: boolean
    releasedAt?: boolean
    completedAt?: boolean
    createdAt?: boolean
    variant?: boolean | ProductVariantDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["inventoryReservation"]>

  export type InventoryReservationSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    variantId?: boolean
    locationId?: boolean
    quantity?: boolean
    referenceId?: boolean
    expiresAt?: boolean
    status?: boolean
    createdBy?: boolean
    releasedAt?: boolean
    completedAt?: boolean
    createdAt?: boolean
    variant?: boolean | ProductVariantDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["inventoryReservation"]>

  export type InventoryReservationSelectScalar = {
    id?: boolean
    variantId?: boolean
    locationId?: boolean
    quantity?: boolean
    referenceId?: boolean
    expiresAt?: boolean
    status?: boolean
    createdBy?: boolean
    releasedAt?: boolean
    completedAt?: boolean
    createdAt?: boolean
  }

  export type InventoryReservationOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "variantId" | "locationId" | "quantity" | "referenceId" | "expiresAt" | "status" | "createdBy" | "releasedAt" | "completedAt" | "createdAt", ExtArgs["result"]["inventoryReservation"]>
  export type InventoryReservationInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    variant?: boolean | ProductVariantDefaultArgs<ExtArgs>
  }
  export type InventoryReservationIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    variant?: boolean | ProductVariantDefaultArgs<ExtArgs>
  }
  export type InventoryReservationIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    variant?: boolean | ProductVariantDefaultArgs<ExtArgs>
  }

  export type $InventoryReservationPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "InventoryReservation"
    objects: {
      variant: Prisma.$ProductVariantPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      variantId: string
      locationId: string
      quantity: number
      referenceId: string
      expiresAt: Date
      status: $Enums.ReservationStatus
      createdBy: string
      releasedAt: Date | null
      completedAt: Date | null
      createdAt: Date
    }, ExtArgs["result"]["inventoryReservation"]>
    composites: {}
  }

  type InventoryReservationGetPayload<S extends boolean | null | undefined | InventoryReservationDefaultArgs> = $Result.GetResult<Prisma.$InventoryReservationPayload, S>

  type InventoryReservationCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<InventoryReservationFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: InventoryReservationCountAggregateInputType | true
    }

  export interface InventoryReservationDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['InventoryReservation'], meta: { name: 'InventoryReservation' } }
    /**
     * Find zero or one InventoryReservation that matches the filter.
     * @param {InventoryReservationFindUniqueArgs} args - Arguments to find a InventoryReservation
     * @example
     * // Get one InventoryReservation
     * const inventoryReservation = await prisma.inventoryReservation.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends InventoryReservationFindUniqueArgs>(args: SelectSubset<T, InventoryReservationFindUniqueArgs<ExtArgs>>): Prisma__InventoryReservationClient<$Result.GetResult<Prisma.$InventoryReservationPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one InventoryReservation that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {InventoryReservationFindUniqueOrThrowArgs} args - Arguments to find a InventoryReservation
     * @example
     * // Get one InventoryReservation
     * const inventoryReservation = await prisma.inventoryReservation.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends InventoryReservationFindUniqueOrThrowArgs>(args: SelectSubset<T, InventoryReservationFindUniqueOrThrowArgs<ExtArgs>>): Prisma__InventoryReservationClient<$Result.GetResult<Prisma.$InventoryReservationPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first InventoryReservation that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {InventoryReservationFindFirstArgs} args - Arguments to find a InventoryReservation
     * @example
     * // Get one InventoryReservation
     * const inventoryReservation = await prisma.inventoryReservation.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends InventoryReservationFindFirstArgs>(args?: SelectSubset<T, InventoryReservationFindFirstArgs<ExtArgs>>): Prisma__InventoryReservationClient<$Result.GetResult<Prisma.$InventoryReservationPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first InventoryReservation that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {InventoryReservationFindFirstOrThrowArgs} args - Arguments to find a InventoryReservation
     * @example
     * // Get one InventoryReservation
     * const inventoryReservation = await prisma.inventoryReservation.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends InventoryReservationFindFirstOrThrowArgs>(args?: SelectSubset<T, InventoryReservationFindFirstOrThrowArgs<ExtArgs>>): Prisma__InventoryReservationClient<$Result.GetResult<Prisma.$InventoryReservationPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more InventoryReservations that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {InventoryReservationFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all InventoryReservations
     * const inventoryReservations = await prisma.inventoryReservation.findMany()
     * 
     * // Get first 10 InventoryReservations
     * const inventoryReservations = await prisma.inventoryReservation.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const inventoryReservationWithIdOnly = await prisma.inventoryReservation.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends InventoryReservationFindManyArgs>(args?: SelectSubset<T, InventoryReservationFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$InventoryReservationPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a InventoryReservation.
     * @param {InventoryReservationCreateArgs} args - Arguments to create a InventoryReservation.
     * @example
     * // Create one InventoryReservation
     * const InventoryReservation = await prisma.inventoryReservation.create({
     *   data: {
     *     // ... data to create a InventoryReservation
     *   }
     * })
     * 
     */
    create<T extends InventoryReservationCreateArgs>(args: SelectSubset<T, InventoryReservationCreateArgs<ExtArgs>>): Prisma__InventoryReservationClient<$Result.GetResult<Prisma.$InventoryReservationPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many InventoryReservations.
     * @param {InventoryReservationCreateManyArgs} args - Arguments to create many InventoryReservations.
     * @example
     * // Create many InventoryReservations
     * const inventoryReservation = await prisma.inventoryReservation.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends InventoryReservationCreateManyArgs>(args?: SelectSubset<T, InventoryReservationCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many InventoryReservations and returns the data saved in the database.
     * @param {InventoryReservationCreateManyAndReturnArgs} args - Arguments to create many InventoryReservations.
     * @example
     * // Create many InventoryReservations
     * const inventoryReservation = await prisma.inventoryReservation.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many InventoryReservations and only return the `id`
     * const inventoryReservationWithIdOnly = await prisma.inventoryReservation.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends InventoryReservationCreateManyAndReturnArgs>(args?: SelectSubset<T, InventoryReservationCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$InventoryReservationPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a InventoryReservation.
     * @param {InventoryReservationDeleteArgs} args - Arguments to delete one InventoryReservation.
     * @example
     * // Delete one InventoryReservation
     * const InventoryReservation = await prisma.inventoryReservation.delete({
     *   where: {
     *     // ... filter to delete one InventoryReservation
     *   }
     * })
     * 
     */
    delete<T extends InventoryReservationDeleteArgs>(args: SelectSubset<T, InventoryReservationDeleteArgs<ExtArgs>>): Prisma__InventoryReservationClient<$Result.GetResult<Prisma.$InventoryReservationPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one InventoryReservation.
     * @param {InventoryReservationUpdateArgs} args - Arguments to update one InventoryReservation.
     * @example
     * // Update one InventoryReservation
     * const inventoryReservation = await prisma.inventoryReservation.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends InventoryReservationUpdateArgs>(args: SelectSubset<T, InventoryReservationUpdateArgs<ExtArgs>>): Prisma__InventoryReservationClient<$Result.GetResult<Prisma.$InventoryReservationPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more InventoryReservations.
     * @param {InventoryReservationDeleteManyArgs} args - Arguments to filter InventoryReservations to delete.
     * @example
     * // Delete a few InventoryReservations
     * const { count } = await prisma.inventoryReservation.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends InventoryReservationDeleteManyArgs>(args?: SelectSubset<T, InventoryReservationDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more InventoryReservations.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {InventoryReservationUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many InventoryReservations
     * const inventoryReservation = await prisma.inventoryReservation.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends InventoryReservationUpdateManyArgs>(args: SelectSubset<T, InventoryReservationUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more InventoryReservations and returns the data updated in the database.
     * @param {InventoryReservationUpdateManyAndReturnArgs} args - Arguments to update many InventoryReservations.
     * @example
     * // Update many InventoryReservations
     * const inventoryReservation = await prisma.inventoryReservation.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more InventoryReservations and only return the `id`
     * const inventoryReservationWithIdOnly = await prisma.inventoryReservation.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends InventoryReservationUpdateManyAndReturnArgs>(args: SelectSubset<T, InventoryReservationUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$InventoryReservationPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one InventoryReservation.
     * @param {InventoryReservationUpsertArgs} args - Arguments to update or create a InventoryReservation.
     * @example
     * // Update or create a InventoryReservation
     * const inventoryReservation = await prisma.inventoryReservation.upsert({
     *   create: {
     *     // ... data to create a InventoryReservation
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the InventoryReservation we want to update
     *   }
     * })
     */
    upsert<T extends InventoryReservationUpsertArgs>(args: SelectSubset<T, InventoryReservationUpsertArgs<ExtArgs>>): Prisma__InventoryReservationClient<$Result.GetResult<Prisma.$InventoryReservationPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of InventoryReservations.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {InventoryReservationCountArgs} args - Arguments to filter InventoryReservations to count.
     * @example
     * // Count the number of InventoryReservations
     * const count = await prisma.inventoryReservation.count({
     *   where: {
     *     // ... the filter for the InventoryReservations we want to count
     *   }
     * })
    **/
    count<T extends InventoryReservationCountArgs>(
      args?: Subset<T, InventoryReservationCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], InventoryReservationCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a InventoryReservation.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {InventoryReservationAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends InventoryReservationAggregateArgs>(args: Subset<T, InventoryReservationAggregateArgs>): Prisma.PrismaPromise<GetInventoryReservationAggregateType<T>>

    /**
     * Group by InventoryReservation.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {InventoryReservationGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends InventoryReservationGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: InventoryReservationGroupByArgs['orderBy'] }
        : { orderBy?: InventoryReservationGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, InventoryReservationGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetInventoryReservationGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the InventoryReservation model
   */
  readonly fields: InventoryReservationFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for InventoryReservation.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__InventoryReservationClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    variant<T extends ProductVariantDefaultArgs<ExtArgs> = {}>(args?: Subset<T, ProductVariantDefaultArgs<ExtArgs>>): Prisma__ProductVariantClient<$Result.GetResult<Prisma.$ProductVariantPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the InventoryReservation model
   */
  interface InventoryReservationFieldRefs {
    readonly id: FieldRef<"InventoryReservation", 'String'>
    readonly variantId: FieldRef<"InventoryReservation", 'String'>
    readonly locationId: FieldRef<"InventoryReservation", 'String'>
    readonly quantity: FieldRef<"InventoryReservation", 'Int'>
    readonly referenceId: FieldRef<"InventoryReservation", 'String'>
    readonly expiresAt: FieldRef<"InventoryReservation", 'DateTime'>
    readonly status: FieldRef<"InventoryReservation", 'ReservationStatus'>
    readonly createdBy: FieldRef<"InventoryReservation", 'String'>
    readonly releasedAt: FieldRef<"InventoryReservation", 'DateTime'>
    readonly completedAt: FieldRef<"InventoryReservation", 'DateTime'>
    readonly createdAt: FieldRef<"InventoryReservation", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * InventoryReservation findUnique
   */
  export type InventoryReservationFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the InventoryReservation
     */
    select?: InventoryReservationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the InventoryReservation
     */
    omit?: InventoryReservationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InventoryReservationInclude<ExtArgs> | null
    /**
     * Filter, which InventoryReservation to fetch.
     */
    where: InventoryReservationWhereUniqueInput
  }

  /**
   * InventoryReservation findUniqueOrThrow
   */
  export type InventoryReservationFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the InventoryReservation
     */
    select?: InventoryReservationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the InventoryReservation
     */
    omit?: InventoryReservationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InventoryReservationInclude<ExtArgs> | null
    /**
     * Filter, which InventoryReservation to fetch.
     */
    where: InventoryReservationWhereUniqueInput
  }

  /**
   * InventoryReservation findFirst
   */
  export type InventoryReservationFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the InventoryReservation
     */
    select?: InventoryReservationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the InventoryReservation
     */
    omit?: InventoryReservationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InventoryReservationInclude<ExtArgs> | null
    /**
     * Filter, which InventoryReservation to fetch.
     */
    where?: InventoryReservationWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of InventoryReservations to fetch.
     */
    orderBy?: InventoryReservationOrderByWithRelationInput | InventoryReservationOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for InventoryReservations.
     */
    cursor?: InventoryReservationWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` InventoryReservations from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` InventoryReservations.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of InventoryReservations.
     */
    distinct?: InventoryReservationScalarFieldEnum | InventoryReservationScalarFieldEnum[]
  }

  /**
   * InventoryReservation findFirstOrThrow
   */
  export type InventoryReservationFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the InventoryReservation
     */
    select?: InventoryReservationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the InventoryReservation
     */
    omit?: InventoryReservationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InventoryReservationInclude<ExtArgs> | null
    /**
     * Filter, which InventoryReservation to fetch.
     */
    where?: InventoryReservationWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of InventoryReservations to fetch.
     */
    orderBy?: InventoryReservationOrderByWithRelationInput | InventoryReservationOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for InventoryReservations.
     */
    cursor?: InventoryReservationWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` InventoryReservations from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` InventoryReservations.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of InventoryReservations.
     */
    distinct?: InventoryReservationScalarFieldEnum | InventoryReservationScalarFieldEnum[]
  }

  /**
   * InventoryReservation findMany
   */
  export type InventoryReservationFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the InventoryReservation
     */
    select?: InventoryReservationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the InventoryReservation
     */
    omit?: InventoryReservationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InventoryReservationInclude<ExtArgs> | null
    /**
     * Filter, which InventoryReservations to fetch.
     */
    where?: InventoryReservationWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of InventoryReservations to fetch.
     */
    orderBy?: InventoryReservationOrderByWithRelationInput | InventoryReservationOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing InventoryReservations.
     */
    cursor?: InventoryReservationWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` InventoryReservations from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` InventoryReservations.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of InventoryReservations.
     */
    distinct?: InventoryReservationScalarFieldEnum | InventoryReservationScalarFieldEnum[]
  }

  /**
   * InventoryReservation create
   */
  export type InventoryReservationCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the InventoryReservation
     */
    select?: InventoryReservationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the InventoryReservation
     */
    omit?: InventoryReservationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InventoryReservationInclude<ExtArgs> | null
    /**
     * The data needed to create a InventoryReservation.
     */
    data: XOR<InventoryReservationCreateInput, InventoryReservationUncheckedCreateInput>
  }

  /**
   * InventoryReservation createMany
   */
  export type InventoryReservationCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many InventoryReservations.
     */
    data: InventoryReservationCreateManyInput | InventoryReservationCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * InventoryReservation createManyAndReturn
   */
  export type InventoryReservationCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the InventoryReservation
     */
    select?: InventoryReservationSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the InventoryReservation
     */
    omit?: InventoryReservationOmit<ExtArgs> | null
    /**
     * The data used to create many InventoryReservations.
     */
    data: InventoryReservationCreateManyInput | InventoryReservationCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InventoryReservationIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * InventoryReservation update
   */
  export type InventoryReservationUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the InventoryReservation
     */
    select?: InventoryReservationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the InventoryReservation
     */
    omit?: InventoryReservationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InventoryReservationInclude<ExtArgs> | null
    /**
     * The data needed to update a InventoryReservation.
     */
    data: XOR<InventoryReservationUpdateInput, InventoryReservationUncheckedUpdateInput>
    /**
     * Choose, which InventoryReservation to update.
     */
    where: InventoryReservationWhereUniqueInput
  }

  /**
   * InventoryReservation updateMany
   */
  export type InventoryReservationUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update InventoryReservations.
     */
    data: XOR<InventoryReservationUpdateManyMutationInput, InventoryReservationUncheckedUpdateManyInput>
    /**
     * Filter which InventoryReservations to update
     */
    where?: InventoryReservationWhereInput
    /**
     * Limit how many InventoryReservations to update.
     */
    limit?: number
  }

  /**
   * InventoryReservation updateManyAndReturn
   */
  export type InventoryReservationUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the InventoryReservation
     */
    select?: InventoryReservationSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the InventoryReservation
     */
    omit?: InventoryReservationOmit<ExtArgs> | null
    /**
     * The data used to update InventoryReservations.
     */
    data: XOR<InventoryReservationUpdateManyMutationInput, InventoryReservationUncheckedUpdateManyInput>
    /**
     * Filter which InventoryReservations to update
     */
    where?: InventoryReservationWhereInput
    /**
     * Limit how many InventoryReservations to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InventoryReservationIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * InventoryReservation upsert
   */
  export type InventoryReservationUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the InventoryReservation
     */
    select?: InventoryReservationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the InventoryReservation
     */
    omit?: InventoryReservationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InventoryReservationInclude<ExtArgs> | null
    /**
     * The filter to search for the InventoryReservation to update in case it exists.
     */
    where: InventoryReservationWhereUniqueInput
    /**
     * In case the InventoryReservation found by the `where` argument doesn't exist, create a new InventoryReservation with this data.
     */
    create: XOR<InventoryReservationCreateInput, InventoryReservationUncheckedCreateInput>
    /**
     * In case the InventoryReservation was found with the provided `where` argument, update it with this data.
     */
    update: XOR<InventoryReservationUpdateInput, InventoryReservationUncheckedUpdateInput>
  }

  /**
   * InventoryReservation delete
   */
  export type InventoryReservationDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the InventoryReservation
     */
    select?: InventoryReservationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the InventoryReservation
     */
    omit?: InventoryReservationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InventoryReservationInclude<ExtArgs> | null
    /**
     * Filter which InventoryReservation to delete.
     */
    where: InventoryReservationWhereUniqueInput
  }

  /**
   * InventoryReservation deleteMany
   */
  export type InventoryReservationDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which InventoryReservations to delete
     */
    where?: InventoryReservationWhereInput
    /**
     * Limit how many InventoryReservations to delete.
     */
    limit?: number
  }

  /**
   * InventoryReservation without action
   */
  export type InventoryReservationDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the InventoryReservation
     */
    select?: InventoryReservationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the InventoryReservation
     */
    omit?: InventoryReservationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InventoryReservationInclude<ExtArgs> | null
  }


  /**
   * Enums
   */

  export const TransactionIsolationLevel: {
    ReadUncommitted: 'ReadUncommitted',
    ReadCommitted: 'ReadCommitted',
    RepeatableRead: 'RepeatableRead',
    Serializable: 'Serializable'
  };

  export type TransactionIsolationLevel = (typeof TransactionIsolationLevel)[keyof typeof TransactionIsolationLevel]


  export const ProductScalarFieldEnum: {
    id: 'id',
    name: 'name',
    description: 'description',
    status: 'status',
    category: 'category',
    sizeRunMin: 'sizeRunMin',
    sizeRunMax: 'sizeRunMax',
    pairingRuleApplies: 'pairingRuleApplies',
    pairingLeniencyEnabled: 'pairingLeniencyEnabled',
    leniencyScope: 'leniencyScope',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type ProductScalarFieldEnum = (typeof ProductScalarFieldEnum)[keyof typeof ProductScalarFieldEnum]


  export const ProductVariantScalarFieldEnum: {
    id: 'id',
    productId: 'productId',
    sku: 'sku',
    size: 'size',
    price: 'price',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type ProductVariantScalarFieldEnum = (typeof ProductVariantScalarFieldEnum)[keyof typeof ProductVariantScalarFieldEnum]


  export const PackagingUnitScalarFieldEnum: {
    id: 'id',
    productId: 'productId',
    unitType: 'unitType',
    name: 'name',
    containsUnitId: 'containsUnitId',
    countOfChild: 'countOfChild',
    createdAt: 'createdAt'
  };

  export type PackagingUnitScalarFieldEnum = (typeof PackagingUnitScalarFieldEnum)[keyof typeof PackagingUnitScalarFieldEnum]


  export const StockLocationScalarFieldEnum: {
    id: 'id',
    branchId: 'branchId',
    type: 'type',
    isBoutique: 'isBoutique',
    createdAt: 'createdAt'
  };

  export type StockLocationScalarFieldEnum = (typeof StockLocationScalarFieldEnum)[keyof typeof StockLocationScalarFieldEnum]


  export const PackagedStockScalarFieldEnum: {
    id: 'id',
    locationId: 'locationId',
    variantId: 'variantId',
    unitId: 'unitId',
    unitCount: 'unitCount',
    reservedUnits: 'reservedUnits',
    updatedAt: 'updatedAt'
  };

  export type PackagedStockScalarFieldEnum = (typeof PackagedStockScalarFieldEnum)[keyof typeof PackagedStockScalarFieldEnum]


  export const ShelfStockScalarFieldEnum: {
    id: 'id',
    locationId: 'locationId',
    variantId: 'variantId',
    pairCount: 'pairCount',
    reservedPairs: 'reservedPairs',
    lowStockThreshold: 'lowStockThreshold',
    updatedAt: 'updatedAt'
  };

  export type ShelfStockScalarFieldEnum = (typeof ShelfStockScalarFieldEnum)[keyof typeof ShelfStockScalarFieldEnum]


  export const BoutiqueColorCountScalarFieldEnum: {
    id: 'id',
    shelfStockId: 'shelfStockId',
    color: 'color',
    pairCount: 'pairCount',
    updatedAt: 'updatedAt'
  };

  export type BoutiqueColorCountScalarFieldEnum = (typeof BoutiqueColorCountScalarFieldEnum)[keyof typeof BoutiqueColorCountScalarFieldEnum]


  export const ShipmentScalarFieldEnum: {
    id: 'id',
    productId: 'productId',
    locationId: 'locationId',
    packagingUnitId: 'packagingUnitId',
    status: 'status',
    reference: 'reference',
    receivedBy: 'receivedBy',
    receivedAt: 'receivedAt',
    notes: 'notes'
  };

  export type ShipmentScalarFieldEnum = (typeof ShipmentScalarFieldEnum)[keyof typeof ShipmentScalarFieldEnum]


  export const ShipmentLineScalarFieldEnum: {
    id: 'id',
    shipmentId: 'shipmentId',
    variantId: 'variantId',
    pairCount: 'pairCount'
  };

  export type ShipmentLineScalarFieldEnum = (typeof ShipmentLineScalarFieldEnum)[keyof typeof ShipmentLineScalarFieldEnum]


  export const InventoryMovementScalarFieldEnum: {
    id: 'id',
    variantId: 'variantId',
    locationId: 'locationId',
    type: 'type',
    quantity: 'quantity',
    packagingUnitId: 'packagingUnitId',
    packagingQty: 'packagingQty',
    reason: 'reason',
    performedBy: 'performedBy',
    referenceId: 'referenceId',
    createdAt: 'createdAt'
  };

  export type InventoryMovementScalarFieldEnum = (typeof InventoryMovementScalarFieldEnum)[keyof typeof InventoryMovementScalarFieldEnum]


  export const InventoryReservationScalarFieldEnum: {
    id: 'id',
    variantId: 'variantId',
    locationId: 'locationId',
    quantity: 'quantity',
    referenceId: 'referenceId',
    expiresAt: 'expiresAt',
    status: 'status',
    createdBy: 'createdBy',
    releasedAt: 'releasedAt',
    completedAt: 'completedAt',
    createdAt: 'createdAt'
  };

  export type InventoryReservationScalarFieldEnum = (typeof InventoryReservationScalarFieldEnum)[keyof typeof InventoryReservationScalarFieldEnum]


  export const SortOrder: {
    asc: 'asc',
    desc: 'desc'
  };

  export type SortOrder = (typeof SortOrder)[keyof typeof SortOrder]


  export const QueryMode: {
    default: 'default',
    insensitive: 'insensitive'
  };

  export type QueryMode = (typeof QueryMode)[keyof typeof QueryMode]


  export const NullsOrder: {
    first: 'first',
    last: 'last'
  };

  export type NullsOrder = (typeof NullsOrder)[keyof typeof NullsOrder]


  /**
   * Field references
   */


  /**
   * Reference to a field of type 'String'
   */
  export type StringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String'>
    


  /**
   * Reference to a field of type 'String[]'
   */
  export type ListStringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String[]'>
    


  /**
   * Reference to a field of type 'ProductStatus'
   */
  export type EnumProductStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'ProductStatus'>
    


  /**
   * Reference to a field of type 'ProductStatus[]'
   */
  export type ListEnumProductStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'ProductStatus[]'>
    


  /**
   * Reference to a field of type 'ProductCategory'
   */
  export type EnumProductCategoryFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'ProductCategory'>
    


  /**
   * Reference to a field of type 'ProductCategory[]'
   */
  export type ListEnumProductCategoryFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'ProductCategory[]'>
    


  /**
   * Reference to a field of type 'Int'
   */
  export type IntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int'>
    


  /**
   * Reference to a field of type 'Int[]'
   */
  export type ListIntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int[]'>
    


  /**
   * Reference to a field of type 'Boolean'
   */
  export type BooleanFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Boolean'>
    


  /**
   * Reference to a field of type 'LeniencyScope'
   */
  export type EnumLeniencyScopeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'LeniencyScope'>
    


  /**
   * Reference to a field of type 'LeniencyScope[]'
   */
  export type ListEnumLeniencyScopeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'LeniencyScope[]'>
    


  /**
   * Reference to a field of type 'DateTime'
   */
  export type DateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime'>
    


  /**
   * Reference to a field of type 'DateTime[]'
   */
  export type ListDateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime[]'>
    


  /**
   * Reference to a field of type 'Decimal'
   */
  export type DecimalFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Decimal'>
    


  /**
   * Reference to a field of type 'Decimal[]'
   */
  export type ListDecimalFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Decimal[]'>
    


  /**
   * Reference to a field of type 'PackagingUnitType'
   */
  export type EnumPackagingUnitTypeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'PackagingUnitType'>
    


  /**
   * Reference to a field of type 'PackagingUnitType[]'
   */
  export type ListEnumPackagingUnitTypeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'PackagingUnitType[]'>
    


  /**
   * Reference to a field of type 'LocationType'
   */
  export type EnumLocationTypeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'LocationType'>
    


  /**
   * Reference to a field of type 'LocationType[]'
   */
  export type ListEnumLocationTypeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'LocationType[]'>
    


  /**
   * Reference to a field of type 'ShipmentStatus'
   */
  export type EnumShipmentStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'ShipmentStatus'>
    


  /**
   * Reference to a field of type 'ShipmentStatus[]'
   */
  export type ListEnumShipmentStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'ShipmentStatus[]'>
    


  /**
   * Reference to a field of type 'MovementType'
   */
  export type EnumMovementTypeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'MovementType'>
    


  /**
   * Reference to a field of type 'MovementType[]'
   */
  export type ListEnumMovementTypeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'MovementType[]'>
    


  /**
   * Reference to a field of type 'ReservationStatus'
   */
  export type EnumReservationStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'ReservationStatus'>
    


  /**
   * Reference to a field of type 'ReservationStatus[]'
   */
  export type ListEnumReservationStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'ReservationStatus[]'>
    


  /**
   * Reference to a field of type 'Float'
   */
  export type FloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float'>
    


  /**
   * Reference to a field of type 'Float[]'
   */
  export type ListFloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float[]'>
    
  /**
   * Deep Input Types
   */


  export type ProductWhereInput = {
    AND?: ProductWhereInput | ProductWhereInput[]
    OR?: ProductWhereInput[]
    NOT?: ProductWhereInput | ProductWhereInput[]
    id?: UuidFilter<"Product"> | string
    name?: StringFilter<"Product"> | string
    description?: StringNullableFilter<"Product"> | string | null
    status?: EnumProductStatusFilter<"Product"> | $Enums.ProductStatus
    category?: EnumProductCategoryFilter<"Product"> | $Enums.ProductCategory
    sizeRunMin?: IntNullableFilter<"Product"> | number | null
    sizeRunMax?: IntNullableFilter<"Product"> | number | null
    pairingRuleApplies?: BoolFilter<"Product"> | boolean
    pairingLeniencyEnabled?: BoolFilter<"Product"> | boolean
    leniencyScope?: EnumLeniencyScopeFilter<"Product"> | $Enums.LeniencyScope
    createdAt?: DateTimeFilter<"Product"> | Date | string
    updatedAt?: DateTimeFilter<"Product"> | Date | string
    variants?: ProductVariantListRelationFilter
    packagingUnits?: PackagingUnitListRelationFilter
    shipments?: ShipmentListRelationFilter
  }

  export type ProductOrderByWithRelationInput = {
    id?: SortOrder
    name?: SortOrder
    description?: SortOrderInput | SortOrder
    status?: SortOrder
    category?: SortOrder
    sizeRunMin?: SortOrderInput | SortOrder
    sizeRunMax?: SortOrderInput | SortOrder
    pairingRuleApplies?: SortOrder
    pairingLeniencyEnabled?: SortOrder
    leniencyScope?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    variants?: ProductVariantOrderByRelationAggregateInput
    packagingUnits?: PackagingUnitOrderByRelationAggregateInput
    shipments?: ShipmentOrderByRelationAggregateInput
  }

  export type ProductWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: ProductWhereInput | ProductWhereInput[]
    OR?: ProductWhereInput[]
    NOT?: ProductWhereInput | ProductWhereInput[]
    name?: StringFilter<"Product"> | string
    description?: StringNullableFilter<"Product"> | string | null
    status?: EnumProductStatusFilter<"Product"> | $Enums.ProductStatus
    category?: EnumProductCategoryFilter<"Product"> | $Enums.ProductCategory
    sizeRunMin?: IntNullableFilter<"Product"> | number | null
    sizeRunMax?: IntNullableFilter<"Product"> | number | null
    pairingRuleApplies?: BoolFilter<"Product"> | boolean
    pairingLeniencyEnabled?: BoolFilter<"Product"> | boolean
    leniencyScope?: EnumLeniencyScopeFilter<"Product"> | $Enums.LeniencyScope
    createdAt?: DateTimeFilter<"Product"> | Date | string
    updatedAt?: DateTimeFilter<"Product"> | Date | string
    variants?: ProductVariantListRelationFilter
    packagingUnits?: PackagingUnitListRelationFilter
    shipments?: ShipmentListRelationFilter
  }, "id">

  export type ProductOrderByWithAggregationInput = {
    id?: SortOrder
    name?: SortOrder
    description?: SortOrderInput | SortOrder
    status?: SortOrder
    category?: SortOrder
    sizeRunMin?: SortOrderInput | SortOrder
    sizeRunMax?: SortOrderInput | SortOrder
    pairingRuleApplies?: SortOrder
    pairingLeniencyEnabled?: SortOrder
    leniencyScope?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: ProductCountOrderByAggregateInput
    _avg?: ProductAvgOrderByAggregateInput
    _max?: ProductMaxOrderByAggregateInput
    _min?: ProductMinOrderByAggregateInput
    _sum?: ProductSumOrderByAggregateInput
  }

  export type ProductScalarWhereWithAggregatesInput = {
    AND?: ProductScalarWhereWithAggregatesInput | ProductScalarWhereWithAggregatesInput[]
    OR?: ProductScalarWhereWithAggregatesInput[]
    NOT?: ProductScalarWhereWithAggregatesInput | ProductScalarWhereWithAggregatesInput[]
    id?: UuidWithAggregatesFilter<"Product"> | string
    name?: StringWithAggregatesFilter<"Product"> | string
    description?: StringNullableWithAggregatesFilter<"Product"> | string | null
    status?: EnumProductStatusWithAggregatesFilter<"Product"> | $Enums.ProductStatus
    category?: EnumProductCategoryWithAggregatesFilter<"Product"> | $Enums.ProductCategory
    sizeRunMin?: IntNullableWithAggregatesFilter<"Product"> | number | null
    sizeRunMax?: IntNullableWithAggregatesFilter<"Product"> | number | null
    pairingRuleApplies?: BoolWithAggregatesFilter<"Product"> | boolean
    pairingLeniencyEnabled?: BoolWithAggregatesFilter<"Product"> | boolean
    leniencyScope?: EnumLeniencyScopeWithAggregatesFilter<"Product"> | $Enums.LeniencyScope
    createdAt?: DateTimeWithAggregatesFilter<"Product"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"Product"> | Date | string
  }

  export type ProductVariantWhereInput = {
    AND?: ProductVariantWhereInput | ProductVariantWhereInput[]
    OR?: ProductVariantWhereInput[]
    NOT?: ProductVariantWhereInput | ProductVariantWhereInput[]
    id?: UuidFilter<"ProductVariant"> | string
    productId?: UuidFilter<"ProductVariant"> | string
    sku?: StringFilter<"ProductVariant"> | string
    size?: StringFilter<"ProductVariant"> | string
    price?: DecimalFilter<"ProductVariant"> | Decimal | DecimalJsLike | number | string
    createdAt?: DateTimeFilter<"ProductVariant"> | Date | string
    updatedAt?: DateTimeFilter<"ProductVariant"> | Date | string
    product?: XOR<ProductScalarRelationFilter, ProductWhereInput>
    shelfStock?: ShelfStockListRelationFilter
    packagedStock?: PackagedStockListRelationFilter
    shipmentLines?: ShipmentLineListRelationFilter
    movements?: InventoryMovementListRelationFilter
    reservations?: InventoryReservationListRelationFilter
  }

  export type ProductVariantOrderByWithRelationInput = {
    id?: SortOrder
    productId?: SortOrder
    sku?: SortOrder
    size?: SortOrder
    price?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    product?: ProductOrderByWithRelationInput
    shelfStock?: ShelfStockOrderByRelationAggregateInput
    packagedStock?: PackagedStockOrderByRelationAggregateInput
    shipmentLines?: ShipmentLineOrderByRelationAggregateInput
    movements?: InventoryMovementOrderByRelationAggregateInput
    reservations?: InventoryReservationOrderByRelationAggregateInput
  }

  export type ProductVariantWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    sku?: string
    productId_size?: ProductVariantProductIdSizeCompoundUniqueInput
    AND?: ProductVariantWhereInput | ProductVariantWhereInput[]
    OR?: ProductVariantWhereInput[]
    NOT?: ProductVariantWhereInput | ProductVariantWhereInput[]
    productId?: UuidFilter<"ProductVariant"> | string
    size?: StringFilter<"ProductVariant"> | string
    price?: DecimalFilter<"ProductVariant"> | Decimal | DecimalJsLike | number | string
    createdAt?: DateTimeFilter<"ProductVariant"> | Date | string
    updatedAt?: DateTimeFilter<"ProductVariant"> | Date | string
    product?: XOR<ProductScalarRelationFilter, ProductWhereInput>
    shelfStock?: ShelfStockListRelationFilter
    packagedStock?: PackagedStockListRelationFilter
    shipmentLines?: ShipmentLineListRelationFilter
    movements?: InventoryMovementListRelationFilter
    reservations?: InventoryReservationListRelationFilter
  }, "id" | "sku" | "productId_size">

  export type ProductVariantOrderByWithAggregationInput = {
    id?: SortOrder
    productId?: SortOrder
    sku?: SortOrder
    size?: SortOrder
    price?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: ProductVariantCountOrderByAggregateInput
    _avg?: ProductVariantAvgOrderByAggregateInput
    _max?: ProductVariantMaxOrderByAggregateInput
    _min?: ProductVariantMinOrderByAggregateInput
    _sum?: ProductVariantSumOrderByAggregateInput
  }

  export type ProductVariantScalarWhereWithAggregatesInput = {
    AND?: ProductVariantScalarWhereWithAggregatesInput | ProductVariantScalarWhereWithAggregatesInput[]
    OR?: ProductVariantScalarWhereWithAggregatesInput[]
    NOT?: ProductVariantScalarWhereWithAggregatesInput | ProductVariantScalarWhereWithAggregatesInput[]
    id?: UuidWithAggregatesFilter<"ProductVariant"> | string
    productId?: UuidWithAggregatesFilter<"ProductVariant"> | string
    sku?: StringWithAggregatesFilter<"ProductVariant"> | string
    size?: StringWithAggregatesFilter<"ProductVariant"> | string
    price?: DecimalWithAggregatesFilter<"ProductVariant"> | Decimal | DecimalJsLike | number | string
    createdAt?: DateTimeWithAggregatesFilter<"ProductVariant"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"ProductVariant"> | Date | string
  }

  export type PackagingUnitWhereInput = {
    AND?: PackagingUnitWhereInput | PackagingUnitWhereInput[]
    OR?: PackagingUnitWhereInput[]
    NOT?: PackagingUnitWhereInput | PackagingUnitWhereInput[]
    id?: UuidFilter<"PackagingUnit"> | string
    productId?: UuidFilter<"PackagingUnit"> | string
    unitType?: EnumPackagingUnitTypeFilter<"PackagingUnit"> | $Enums.PackagingUnitType
    name?: StringFilter<"PackagingUnit"> | string
    containsUnitId?: UuidNullableFilter<"PackagingUnit"> | string | null
    countOfChild?: IntFilter<"PackagingUnit"> | number
    createdAt?: DateTimeFilter<"PackagingUnit"> | Date | string
    product?: XOR<ProductScalarRelationFilter, ProductWhereInput>
    containsUnit?: XOR<PackagingUnitNullableScalarRelationFilter, PackagingUnitWhereInput> | null
    childUnits?: PackagingUnitListRelationFilter
    packagedStock?: PackagedStockListRelationFilter
    shipments?: ShipmentListRelationFilter
  }

  export type PackagingUnitOrderByWithRelationInput = {
    id?: SortOrder
    productId?: SortOrder
    unitType?: SortOrder
    name?: SortOrder
    containsUnitId?: SortOrderInput | SortOrder
    countOfChild?: SortOrder
    createdAt?: SortOrder
    product?: ProductOrderByWithRelationInput
    containsUnit?: PackagingUnitOrderByWithRelationInput
    childUnits?: PackagingUnitOrderByRelationAggregateInput
    packagedStock?: PackagedStockOrderByRelationAggregateInput
    shipments?: ShipmentOrderByRelationAggregateInput
  }

  export type PackagingUnitWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: PackagingUnitWhereInput | PackagingUnitWhereInput[]
    OR?: PackagingUnitWhereInput[]
    NOT?: PackagingUnitWhereInput | PackagingUnitWhereInput[]
    productId?: UuidFilter<"PackagingUnit"> | string
    unitType?: EnumPackagingUnitTypeFilter<"PackagingUnit"> | $Enums.PackagingUnitType
    name?: StringFilter<"PackagingUnit"> | string
    containsUnitId?: UuidNullableFilter<"PackagingUnit"> | string | null
    countOfChild?: IntFilter<"PackagingUnit"> | number
    createdAt?: DateTimeFilter<"PackagingUnit"> | Date | string
    product?: XOR<ProductScalarRelationFilter, ProductWhereInput>
    containsUnit?: XOR<PackagingUnitNullableScalarRelationFilter, PackagingUnitWhereInput> | null
    childUnits?: PackagingUnitListRelationFilter
    packagedStock?: PackagedStockListRelationFilter
    shipments?: ShipmentListRelationFilter
  }, "id">

  export type PackagingUnitOrderByWithAggregationInput = {
    id?: SortOrder
    productId?: SortOrder
    unitType?: SortOrder
    name?: SortOrder
    containsUnitId?: SortOrderInput | SortOrder
    countOfChild?: SortOrder
    createdAt?: SortOrder
    _count?: PackagingUnitCountOrderByAggregateInput
    _avg?: PackagingUnitAvgOrderByAggregateInput
    _max?: PackagingUnitMaxOrderByAggregateInput
    _min?: PackagingUnitMinOrderByAggregateInput
    _sum?: PackagingUnitSumOrderByAggregateInput
  }

  export type PackagingUnitScalarWhereWithAggregatesInput = {
    AND?: PackagingUnitScalarWhereWithAggregatesInput | PackagingUnitScalarWhereWithAggregatesInput[]
    OR?: PackagingUnitScalarWhereWithAggregatesInput[]
    NOT?: PackagingUnitScalarWhereWithAggregatesInput | PackagingUnitScalarWhereWithAggregatesInput[]
    id?: UuidWithAggregatesFilter<"PackagingUnit"> | string
    productId?: UuidWithAggregatesFilter<"PackagingUnit"> | string
    unitType?: EnumPackagingUnitTypeWithAggregatesFilter<"PackagingUnit"> | $Enums.PackagingUnitType
    name?: StringWithAggregatesFilter<"PackagingUnit"> | string
    containsUnitId?: UuidNullableWithAggregatesFilter<"PackagingUnit"> | string | null
    countOfChild?: IntWithAggregatesFilter<"PackagingUnit"> | number
    createdAt?: DateTimeWithAggregatesFilter<"PackagingUnit"> | Date | string
  }

  export type StockLocationWhereInput = {
    AND?: StockLocationWhereInput | StockLocationWhereInput[]
    OR?: StockLocationWhereInput[]
    NOT?: StockLocationWhereInput | StockLocationWhereInput[]
    id?: UuidFilter<"StockLocation"> | string
    branchId?: StringFilter<"StockLocation"> | string
    type?: EnumLocationTypeFilter<"StockLocation"> | $Enums.LocationType
    isBoutique?: BoolFilter<"StockLocation"> | boolean
    createdAt?: DateTimeFilter<"StockLocation"> | Date | string
    packagedStock?: PackagedStockListRelationFilter
    shelfStock?: ShelfStockListRelationFilter
    shipmentsIn?: ShipmentListRelationFilter
  }

  export type StockLocationOrderByWithRelationInput = {
    id?: SortOrder
    branchId?: SortOrder
    type?: SortOrder
    isBoutique?: SortOrder
    createdAt?: SortOrder
    packagedStock?: PackagedStockOrderByRelationAggregateInput
    shelfStock?: ShelfStockOrderByRelationAggregateInput
    shipmentsIn?: ShipmentOrderByRelationAggregateInput
  }

  export type StockLocationWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    branchId_type?: StockLocationBranchIdTypeCompoundUniqueInput
    AND?: StockLocationWhereInput | StockLocationWhereInput[]
    OR?: StockLocationWhereInput[]
    NOT?: StockLocationWhereInput | StockLocationWhereInput[]
    branchId?: StringFilter<"StockLocation"> | string
    type?: EnumLocationTypeFilter<"StockLocation"> | $Enums.LocationType
    isBoutique?: BoolFilter<"StockLocation"> | boolean
    createdAt?: DateTimeFilter<"StockLocation"> | Date | string
    packagedStock?: PackagedStockListRelationFilter
    shelfStock?: ShelfStockListRelationFilter
    shipmentsIn?: ShipmentListRelationFilter
  }, "id" | "branchId_type">

  export type StockLocationOrderByWithAggregationInput = {
    id?: SortOrder
    branchId?: SortOrder
    type?: SortOrder
    isBoutique?: SortOrder
    createdAt?: SortOrder
    _count?: StockLocationCountOrderByAggregateInput
    _max?: StockLocationMaxOrderByAggregateInput
    _min?: StockLocationMinOrderByAggregateInput
  }

  export type StockLocationScalarWhereWithAggregatesInput = {
    AND?: StockLocationScalarWhereWithAggregatesInput | StockLocationScalarWhereWithAggregatesInput[]
    OR?: StockLocationScalarWhereWithAggregatesInput[]
    NOT?: StockLocationScalarWhereWithAggregatesInput | StockLocationScalarWhereWithAggregatesInput[]
    id?: UuidWithAggregatesFilter<"StockLocation"> | string
    branchId?: StringWithAggregatesFilter<"StockLocation"> | string
    type?: EnumLocationTypeWithAggregatesFilter<"StockLocation"> | $Enums.LocationType
    isBoutique?: BoolWithAggregatesFilter<"StockLocation"> | boolean
    createdAt?: DateTimeWithAggregatesFilter<"StockLocation"> | Date | string
  }

  export type PackagedStockWhereInput = {
    AND?: PackagedStockWhereInput | PackagedStockWhereInput[]
    OR?: PackagedStockWhereInput[]
    NOT?: PackagedStockWhereInput | PackagedStockWhereInput[]
    id?: UuidFilter<"PackagedStock"> | string
    locationId?: UuidFilter<"PackagedStock"> | string
    variantId?: UuidFilter<"PackagedStock"> | string
    unitId?: UuidFilter<"PackagedStock"> | string
    unitCount?: IntFilter<"PackagedStock"> | number
    reservedUnits?: IntFilter<"PackagedStock"> | number
    updatedAt?: DateTimeFilter<"PackagedStock"> | Date | string
    location?: XOR<StockLocationScalarRelationFilter, StockLocationWhereInput>
    variant?: XOR<ProductVariantScalarRelationFilter, ProductVariantWhereInput>
    unit?: XOR<PackagingUnitScalarRelationFilter, PackagingUnitWhereInput>
  }

  export type PackagedStockOrderByWithRelationInput = {
    id?: SortOrder
    locationId?: SortOrder
    variantId?: SortOrder
    unitId?: SortOrder
    unitCount?: SortOrder
    reservedUnits?: SortOrder
    updatedAt?: SortOrder
    location?: StockLocationOrderByWithRelationInput
    variant?: ProductVariantOrderByWithRelationInput
    unit?: PackagingUnitOrderByWithRelationInput
  }

  export type PackagedStockWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    locationId_variantId_unitId?: PackagedStockLocationIdVariantIdUnitIdCompoundUniqueInput
    AND?: PackagedStockWhereInput | PackagedStockWhereInput[]
    OR?: PackagedStockWhereInput[]
    NOT?: PackagedStockWhereInput | PackagedStockWhereInput[]
    locationId?: UuidFilter<"PackagedStock"> | string
    variantId?: UuidFilter<"PackagedStock"> | string
    unitId?: UuidFilter<"PackagedStock"> | string
    unitCount?: IntFilter<"PackagedStock"> | number
    reservedUnits?: IntFilter<"PackagedStock"> | number
    updatedAt?: DateTimeFilter<"PackagedStock"> | Date | string
    location?: XOR<StockLocationScalarRelationFilter, StockLocationWhereInput>
    variant?: XOR<ProductVariantScalarRelationFilter, ProductVariantWhereInput>
    unit?: XOR<PackagingUnitScalarRelationFilter, PackagingUnitWhereInput>
  }, "id" | "locationId_variantId_unitId">

  export type PackagedStockOrderByWithAggregationInput = {
    id?: SortOrder
    locationId?: SortOrder
    variantId?: SortOrder
    unitId?: SortOrder
    unitCount?: SortOrder
    reservedUnits?: SortOrder
    updatedAt?: SortOrder
    _count?: PackagedStockCountOrderByAggregateInput
    _avg?: PackagedStockAvgOrderByAggregateInput
    _max?: PackagedStockMaxOrderByAggregateInput
    _min?: PackagedStockMinOrderByAggregateInput
    _sum?: PackagedStockSumOrderByAggregateInput
  }

  export type PackagedStockScalarWhereWithAggregatesInput = {
    AND?: PackagedStockScalarWhereWithAggregatesInput | PackagedStockScalarWhereWithAggregatesInput[]
    OR?: PackagedStockScalarWhereWithAggregatesInput[]
    NOT?: PackagedStockScalarWhereWithAggregatesInput | PackagedStockScalarWhereWithAggregatesInput[]
    id?: UuidWithAggregatesFilter<"PackagedStock"> | string
    locationId?: UuidWithAggregatesFilter<"PackagedStock"> | string
    variantId?: UuidWithAggregatesFilter<"PackagedStock"> | string
    unitId?: UuidWithAggregatesFilter<"PackagedStock"> | string
    unitCount?: IntWithAggregatesFilter<"PackagedStock"> | number
    reservedUnits?: IntWithAggregatesFilter<"PackagedStock"> | number
    updatedAt?: DateTimeWithAggregatesFilter<"PackagedStock"> | Date | string
  }

  export type ShelfStockWhereInput = {
    AND?: ShelfStockWhereInput | ShelfStockWhereInput[]
    OR?: ShelfStockWhereInput[]
    NOT?: ShelfStockWhereInput | ShelfStockWhereInput[]
    id?: UuidFilter<"ShelfStock"> | string
    locationId?: UuidFilter<"ShelfStock"> | string
    variantId?: UuidFilter<"ShelfStock"> | string
    pairCount?: IntFilter<"ShelfStock"> | number
    reservedPairs?: IntFilter<"ShelfStock"> | number
    lowStockThreshold?: IntFilter<"ShelfStock"> | number
    updatedAt?: DateTimeFilter<"ShelfStock"> | Date | string
    location?: XOR<StockLocationScalarRelationFilter, StockLocationWhereInput>
    variant?: XOR<ProductVariantScalarRelationFilter, ProductVariantWhereInput>
    colorCounts?: BoutiqueColorCountListRelationFilter
  }

  export type ShelfStockOrderByWithRelationInput = {
    id?: SortOrder
    locationId?: SortOrder
    variantId?: SortOrder
    pairCount?: SortOrder
    reservedPairs?: SortOrder
    lowStockThreshold?: SortOrder
    updatedAt?: SortOrder
    location?: StockLocationOrderByWithRelationInput
    variant?: ProductVariantOrderByWithRelationInput
    colorCounts?: BoutiqueColorCountOrderByRelationAggregateInput
  }

  export type ShelfStockWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    locationId_variantId?: ShelfStockLocationIdVariantIdCompoundUniqueInput
    AND?: ShelfStockWhereInput | ShelfStockWhereInput[]
    OR?: ShelfStockWhereInput[]
    NOT?: ShelfStockWhereInput | ShelfStockWhereInput[]
    locationId?: UuidFilter<"ShelfStock"> | string
    variantId?: UuidFilter<"ShelfStock"> | string
    pairCount?: IntFilter<"ShelfStock"> | number
    reservedPairs?: IntFilter<"ShelfStock"> | number
    lowStockThreshold?: IntFilter<"ShelfStock"> | number
    updatedAt?: DateTimeFilter<"ShelfStock"> | Date | string
    location?: XOR<StockLocationScalarRelationFilter, StockLocationWhereInput>
    variant?: XOR<ProductVariantScalarRelationFilter, ProductVariantWhereInput>
    colorCounts?: BoutiqueColorCountListRelationFilter
  }, "id" | "locationId_variantId">

  export type ShelfStockOrderByWithAggregationInput = {
    id?: SortOrder
    locationId?: SortOrder
    variantId?: SortOrder
    pairCount?: SortOrder
    reservedPairs?: SortOrder
    lowStockThreshold?: SortOrder
    updatedAt?: SortOrder
    _count?: ShelfStockCountOrderByAggregateInput
    _avg?: ShelfStockAvgOrderByAggregateInput
    _max?: ShelfStockMaxOrderByAggregateInput
    _min?: ShelfStockMinOrderByAggregateInput
    _sum?: ShelfStockSumOrderByAggregateInput
  }

  export type ShelfStockScalarWhereWithAggregatesInput = {
    AND?: ShelfStockScalarWhereWithAggregatesInput | ShelfStockScalarWhereWithAggregatesInput[]
    OR?: ShelfStockScalarWhereWithAggregatesInput[]
    NOT?: ShelfStockScalarWhereWithAggregatesInput | ShelfStockScalarWhereWithAggregatesInput[]
    id?: UuidWithAggregatesFilter<"ShelfStock"> | string
    locationId?: UuidWithAggregatesFilter<"ShelfStock"> | string
    variantId?: UuidWithAggregatesFilter<"ShelfStock"> | string
    pairCount?: IntWithAggregatesFilter<"ShelfStock"> | number
    reservedPairs?: IntWithAggregatesFilter<"ShelfStock"> | number
    lowStockThreshold?: IntWithAggregatesFilter<"ShelfStock"> | number
    updatedAt?: DateTimeWithAggregatesFilter<"ShelfStock"> | Date | string
  }

  export type BoutiqueColorCountWhereInput = {
    AND?: BoutiqueColorCountWhereInput | BoutiqueColorCountWhereInput[]
    OR?: BoutiqueColorCountWhereInput[]
    NOT?: BoutiqueColorCountWhereInput | BoutiqueColorCountWhereInput[]
    id?: UuidFilter<"BoutiqueColorCount"> | string
    shelfStockId?: UuidFilter<"BoutiqueColorCount"> | string
    color?: StringFilter<"BoutiqueColorCount"> | string
    pairCount?: IntFilter<"BoutiqueColorCount"> | number
    updatedAt?: DateTimeFilter<"BoutiqueColorCount"> | Date | string
    shelfStock?: XOR<ShelfStockScalarRelationFilter, ShelfStockWhereInput>
  }

  export type BoutiqueColorCountOrderByWithRelationInput = {
    id?: SortOrder
    shelfStockId?: SortOrder
    color?: SortOrder
    pairCount?: SortOrder
    updatedAt?: SortOrder
    shelfStock?: ShelfStockOrderByWithRelationInput
  }

  export type BoutiqueColorCountWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    shelfStockId_color?: BoutiqueColorCountShelfStockIdColorCompoundUniqueInput
    AND?: BoutiqueColorCountWhereInput | BoutiqueColorCountWhereInput[]
    OR?: BoutiqueColorCountWhereInput[]
    NOT?: BoutiqueColorCountWhereInput | BoutiqueColorCountWhereInput[]
    shelfStockId?: UuidFilter<"BoutiqueColorCount"> | string
    color?: StringFilter<"BoutiqueColorCount"> | string
    pairCount?: IntFilter<"BoutiqueColorCount"> | number
    updatedAt?: DateTimeFilter<"BoutiqueColorCount"> | Date | string
    shelfStock?: XOR<ShelfStockScalarRelationFilter, ShelfStockWhereInput>
  }, "id" | "shelfStockId_color">

  export type BoutiqueColorCountOrderByWithAggregationInput = {
    id?: SortOrder
    shelfStockId?: SortOrder
    color?: SortOrder
    pairCount?: SortOrder
    updatedAt?: SortOrder
    _count?: BoutiqueColorCountCountOrderByAggregateInput
    _avg?: BoutiqueColorCountAvgOrderByAggregateInput
    _max?: BoutiqueColorCountMaxOrderByAggregateInput
    _min?: BoutiqueColorCountMinOrderByAggregateInput
    _sum?: BoutiqueColorCountSumOrderByAggregateInput
  }

  export type BoutiqueColorCountScalarWhereWithAggregatesInput = {
    AND?: BoutiqueColorCountScalarWhereWithAggregatesInput | BoutiqueColorCountScalarWhereWithAggregatesInput[]
    OR?: BoutiqueColorCountScalarWhereWithAggregatesInput[]
    NOT?: BoutiqueColorCountScalarWhereWithAggregatesInput | BoutiqueColorCountScalarWhereWithAggregatesInput[]
    id?: UuidWithAggregatesFilter<"BoutiqueColorCount"> | string
    shelfStockId?: UuidWithAggregatesFilter<"BoutiqueColorCount"> | string
    color?: StringWithAggregatesFilter<"BoutiqueColorCount"> | string
    pairCount?: IntWithAggregatesFilter<"BoutiqueColorCount"> | number
    updatedAt?: DateTimeWithAggregatesFilter<"BoutiqueColorCount"> | Date | string
  }

  export type ShipmentWhereInput = {
    AND?: ShipmentWhereInput | ShipmentWhereInput[]
    OR?: ShipmentWhereInput[]
    NOT?: ShipmentWhereInput | ShipmentWhereInput[]
    id?: UuidFilter<"Shipment"> | string
    productId?: UuidFilter<"Shipment"> | string
    locationId?: UuidFilter<"Shipment"> | string
    packagingUnitId?: UuidFilter<"Shipment"> | string
    status?: EnumShipmentStatusFilter<"Shipment"> | $Enums.ShipmentStatus
    reference?: StringNullableFilter<"Shipment"> | string | null
    receivedBy?: StringFilter<"Shipment"> | string
    receivedAt?: DateTimeFilter<"Shipment"> | Date | string
    notes?: StringNullableFilter<"Shipment"> | string | null
    product?: XOR<ProductScalarRelationFilter, ProductWhereInput>
    location?: XOR<StockLocationScalarRelationFilter, StockLocationWhereInput>
    packagingUnit?: XOR<PackagingUnitScalarRelationFilter, PackagingUnitWhereInput>
    lines?: ShipmentLineListRelationFilter
  }

  export type ShipmentOrderByWithRelationInput = {
    id?: SortOrder
    productId?: SortOrder
    locationId?: SortOrder
    packagingUnitId?: SortOrder
    status?: SortOrder
    reference?: SortOrderInput | SortOrder
    receivedBy?: SortOrder
    receivedAt?: SortOrder
    notes?: SortOrderInput | SortOrder
    product?: ProductOrderByWithRelationInput
    location?: StockLocationOrderByWithRelationInput
    packagingUnit?: PackagingUnitOrderByWithRelationInput
    lines?: ShipmentLineOrderByRelationAggregateInput
  }

  export type ShipmentWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: ShipmentWhereInput | ShipmentWhereInput[]
    OR?: ShipmentWhereInput[]
    NOT?: ShipmentWhereInput | ShipmentWhereInput[]
    productId?: UuidFilter<"Shipment"> | string
    locationId?: UuidFilter<"Shipment"> | string
    packagingUnitId?: UuidFilter<"Shipment"> | string
    status?: EnumShipmentStatusFilter<"Shipment"> | $Enums.ShipmentStatus
    reference?: StringNullableFilter<"Shipment"> | string | null
    receivedBy?: StringFilter<"Shipment"> | string
    receivedAt?: DateTimeFilter<"Shipment"> | Date | string
    notes?: StringNullableFilter<"Shipment"> | string | null
    product?: XOR<ProductScalarRelationFilter, ProductWhereInput>
    location?: XOR<StockLocationScalarRelationFilter, StockLocationWhereInput>
    packagingUnit?: XOR<PackagingUnitScalarRelationFilter, PackagingUnitWhereInput>
    lines?: ShipmentLineListRelationFilter
  }, "id">

  export type ShipmentOrderByWithAggregationInput = {
    id?: SortOrder
    productId?: SortOrder
    locationId?: SortOrder
    packagingUnitId?: SortOrder
    status?: SortOrder
    reference?: SortOrderInput | SortOrder
    receivedBy?: SortOrder
    receivedAt?: SortOrder
    notes?: SortOrderInput | SortOrder
    _count?: ShipmentCountOrderByAggregateInput
    _max?: ShipmentMaxOrderByAggregateInput
    _min?: ShipmentMinOrderByAggregateInput
  }

  export type ShipmentScalarWhereWithAggregatesInput = {
    AND?: ShipmentScalarWhereWithAggregatesInput | ShipmentScalarWhereWithAggregatesInput[]
    OR?: ShipmentScalarWhereWithAggregatesInput[]
    NOT?: ShipmentScalarWhereWithAggregatesInput | ShipmentScalarWhereWithAggregatesInput[]
    id?: UuidWithAggregatesFilter<"Shipment"> | string
    productId?: UuidWithAggregatesFilter<"Shipment"> | string
    locationId?: UuidWithAggregatesFilter<"Shipment"> | string
    packagingUnitId?: UuidWithAggregatesFilter<"Shipment"> | string
    status?: EnumShipmentStatusWithAggregatesFilter<"Shipment"> | $Enums.ShipmentStatus
    reference?: StringNullableWithAggregatesFilter<"Shipment"> | string | null
    receivedBy?: StringWithAggregatesFilter<"Shipment"> | string
    receivedAt?: DateTimeWithAggregatesFilter<"Shipment"> | Date | string
    notes?: StringNullableWithAggregatesFilter<"Shipment"> | string | null
  }

  export type ShipmentLineWhereInput = {
    AND?: ShipmentLineWhereInput | ShipmentLineWhereInput[]
    OR?: ShipmentLineWhereInput[]
    NOT?: ShipmentLineWhereInput | ShipmentLineWhereInput[]
    id?: UuidFilter<"ShipmentLine"> | string
    shipmentId?: UuidFilter<"ShipmentLine"> | string
    variantId?: UuidFilter<"ShipmentLine"> | string
    pairCount?: IntFilter<"ShipmentLine"> | number
    shipment?: XOR<ShipmentScalarRelationFilter, ShipmentWhereInput>
    variant?: XOR<ProductVariantScalarRelationFilter, ProductVariantWhereInput>
  }

  export type ShipmentLineOrderByWithRelationInput = {
    id?: SortOrder
    shipmentId?: SortOrder
    variantId?: SortOrder
    pairCount?: SortOrder
    shipment?: ShipmentOrderByWithRelationInput
    variant?: ProductVariantOrderByWithRelationInput
  }

  export type ShipmentLineWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    shipmentId_variantId?: ShipmentLineShipmentIdVariantIdCompoundUniqueInput
    AND?: ShipmentLineWhereInput | ShipmentLineWhereInput[]
    OR?: ShipmentLineWhereInput[]
    NOT?: ShipmentLineWhereInput | ShipmentLineWhereInput[]
    shipmentId?: UuidFilter<"ShipmentLine"> | string
    variantId?: UuidFilter<"ShipmentLine"> | string
    pairCount?: IntFilter<"ShipmentLine"> | number
    shipment?: XOR<ShipmentScalarRelationFilter, ShipmentWhereInput>
    variant?: XOR<ProductVariantScalarRelationFilter, ProductVariantWhereInput>
  }, "id" | "shipmentId_variantId">

  export type ShipmentLineOrderByWithAggregationInput = {
    id?: SortOrder
    shipmentId?: SortOrder
    variantId?: SortOrder
    pairCount?: SortOrder
    _count?: ShipmentLineCountOrderByAggregateInput
    _avg?: ShipmentLineAvgOrderByAggregateInput
    _max?: ShipmentLineMaxOrderByAggregateInput
    _min?: ShipmentLineMinOrderByAggregateInput
    _sum?: ShipmentLineSumOrderByAggregateInput
  }

  export type ShipmentLineScalarWhereWithAggregatesInput = {
    AND?: ShipmentLineScalarWhereWithAggregatesInput | ShipmentLineScalarWhereWithAggregatesInput[]
    OR?: ShipmentLineScalarWhereWithAggregatesInput[]
    NOT?: ShipmentLineScalarWhereWithAggregatesInput | ShipmentLineScalarWhereWithAggregatesInput[]
    id?: UuidWithAggregatesFilter<"ShipmentLine"> | string
    shipmentId?: UuidWithAggregatesFilter<"ShipmentLine"> | string
    variantId?: UuidWithAggregatesFilter<"ShipmentLine"> | string
    pairCount?: IntWithAggregatesFilter<"ShipmentLine"> | number
  }

  export type InventoryMovementWhereInput = {
    AND?: InventoryMovementWhereInput | InventoryMovementWhereInput[]
    OR?: InventoryMovementWhereInput[]
    NOT?: InventoryMovementWhereInput | InventoryMovementWhereInput[]
    id?: UuidFilter<"InventoryMovement"> | string
    variantId?: UuidFilter<"InventoryMovement"> | string
    locationId?: UuidFilter<"InventoryMovement"> | string
    type?: EnumMovementTypeFilter<"InventoryMovement"> | $Enums.MovementType
    quantity?: IntFilter<"InventoryMovement"> | number
    packagingUnitId?: UuidNullableFilter<"InventoryMovement"> | string | null
    packagingQty?: IntNullableFilter<"InventoryMovement"> | number | null
    reason?: StringNullableFilter<"InventoryMovement"> | string | null
    performedBy?: StringFilter<"InventoryMovement"> | string
    referenceId?: StringNullableFilter<"InventoryMovement"> | string | null
    createdAt?: DateTimeFilter<"InventoryMovement"> | Date | string
    variant?: XOR<ProductVariantScalarRelationFilter, ProductVariantWhereInput>
  }

  export type InventoryMovementOrderByWithRelationInput = {
    id?: SortOrder
    variantId?: SortOrder
    locationId?: SortOrder
    type?: SortOrder
    quantity?: SortOrder
    packagingUnitId?: SortOrderInput | SortOrder
    packagingQty?: SortOrderInput | SortOrder
    reason?: SortOrderInput | SortOrder
    performedBy?: SortOrder
    referenceId?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    variant?: ProductVariantOrderByWithRelationInput
  }

  export type InventoryMovementWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: InventoryMovementWhereInput | InventoryMovementWhereInput[]
    OR?: InventoryMovementWhereInput[]
    NOT?: InventoryMovementWhereInput | InventoryMovementWhereInput[]
    variantId?: UuidFilter<"InventoryMovement"> | string
    locationId?: UuidFilter<"InventoryMovement"> | string
    type?: EnumMovementTypeFilter<"InventoryMovement"> | $Enums.MovementType
    quantity?: IntFilter<"InventoryMovement"> | number
    packagingUnitId?: UuidNullableFilter<"InventoryMovement"> | string | null
    packagingQty?: IntNullableFilter<"InventoryMovement"> | number | null
    reason?: StringNullableFilter<"InventoryMovement"> | string | null
    performedBy?: StringFilter<"InventoryMovement"> | string
    referenceId?: StringNullableFilter<"InventoryMovement"> | string | null
    createdAt?: DateTimeFilter<"InventoryMovement"> | Date | string
    variant?: XOR<ProductVariantScalarRelationFilter, ProductVariantWhereInput>
  }, "id">

  export type InventoryMovementOrderByWithAggregationInput = {
    id?: SortOrder
    variantId?: SortOrder
    locationId?: SortOrder
    type?: SortOrder
    quantity?: SortOrder
    packagingUnitId?: SortOrderInput | SortOrder
    packagingQty?: SortOrderInput | SortOrder
    reason?: SortOrderInput | SortOrder
    performedBy?: SortOrder
    referenceId?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    _count?: InventoryMovementCountOrderByAggregateInput
    _avg?: InventoryMovementAvgOrderByAggregateInput
    _max?: InventoryMovementMaxOrderByAggregateInput
    _min?: InventoryMovementMinOrderByAggregateInput
    _sum?: InventoryMovementSumOrderByAggregateInput
  }

  export type InventoryMovementScalarWhereWithAggregatesInput = {
    AND?: InventoryMovementScalarWhereWithAggregatesInput | InventoryMovementScalarWhereWithAggregatesInput[]
    OR?: InventoryMovementScalarWhereWithAggregatesInput[]
    NOT?: InventoryMovementScalarWhereWithAggregatesInput | InventoryMovementScalarWhereWithAggregatesInput[]
    id?: UuidWithAggregatesFilter<"InventoryMovement"> | string
    variantId?: UuidWithAggregatesFilter<"InventoryMovement"> | string
    locationId?: UuidWithAggregatesFilter<"InventoryMovement"> | string
    type?: EnumMovementTypeWithAggregatesFilter<"InventoryMovement"> | $Enums.MovementType
    quantity?: IntWithAggregatesFilter<"InventoryMovement"> | number
    packagingUnitId?: UuidNullableWithAggregatesFilter<"InventoryMovement"> | string | null
    packagingQty?: IntNullableWithAggregatesFilter<"InventoryMovement"> | number | null
    reason?: StringNullableWithAggregatesFilter<"InventoryMovement"> | string | null
    performedBy?: StringWithAggregatesFilter<"InventoryMovement"> | string
    referenceId?: StringNullableWithAggregatesFilter<"InventoryMovement"> | string | null
    createdAt?: DateTimeWithAggregatesFilter<"InventoryMovement"> | Date | string
  }

  export type InventoryReservationWhereInput = {
    AND?: InventoryReservationWhereInput | InventoryReservationWhereInput[]
    OR?: InventoryReservationWhereInput[]
    NOT?: InventoryReservationWhereInput | InventoryReservationWhereInput[]
    id?: UuidFilter<"InventoryReservation"> | string
    variantId?: UuidFilter<"InventoryReservation"> | string
    locationId?: UuidFilter<"InventoryReservation"> | string
    quantity?: IntFilter<"InventoryReservation"> | number
    referenceId?: StringFilter<"InventoryReservation"> | string
    expiresAt?: DateTimeFilter<"InventoryReservation"> | Date | string
    status?: EnumReservationStatusFilter<"InventoryReservation"> | $Enums.ReservationStatus
    createdBy?: StringFilter<"InventoryReservation"> | string
    releasedAt?: DateTimeNullableFilter<"InventoryReservation"> | Date | string | null
    completedAt?: DateTimeNullableFilter<"InventoryReservation"> | Date | string | null
    createdAt?: DateTimeFilter<"InventoryReservation"> | Date | string
    variant?: XOR<ProductVariantScalarRelationFilter, ProductVariantWhereInput>
  }

  export type InventoryReservationOrderByWithRelationInput = {
    id?: SortOrder
    variantId?: SortOrder
    locationId?: SortOrder
    quantity?: SortOrder
    referenceId?: SortOrder
    expiresAt?: SortOrder
    status?: SortOrder
    createdBy?: SortOrder
    releasedAt?: SortOrderInput | SortOrder
    completedAt?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    variant?: ProductVariantOrderByWithRelationInput
  }

  export type InventoryReservationWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: InventoryReservationWhereInput | InventoryReservationWhereInput[]
    OR?: InventoryReservationWhereInput[]
    NOT?: InventoryReservationWhereInput | InventoryReservationWhereInput[]
    variantId?: UuidFilter<"InventoryReservation"> | string
    locationId?: UuidFilter<"InventoryReservation"> | string
    quantity?: IntFilter<"InventoryReservation"> | number
    referenceId?: StringFilter<"InventoryReservation"> | string
    expiresAt?: DateTimeFilter<"InventoryReservation"> | Date | string
    status?: EnumReservationStatusFilter<"InventoryReservation"> | $Enums.ReservationStatus
    createdBy?: StringFilter<"InventoryReservation"> | string
    releasedAt?: DateTimeNullableFilter<"InventoryReservation"> | Date | string | null
    completedAt?: DateTimeNullableFilter<"InventoryReservation"> | Date | string | null
    createdAt?: DateTimeFilter<"InventoryReservation"> | Date | string
    variant?: XOR<ProductVariantScalarRelationFilter, ProductVariantWhereInput>
  }, "id">

  export type InventoryReservationOrderByWithAggregationInput = {
    id?: SortOrder
    variantId?: SortOrder
    locationId?: SortOrder
    quantity?: SortOrder
    referenceId?: SortOrder
    expiresAt?: SortOrder
    status?: SortOrder
    createdBy?: SortOrder
    releasedAt?: SortOrderInput | SortOrder
    completedAt?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    _count?: InventoryReservationCountOrderByAggregateInput
    _avg?: InventoryReservationAvgOrderByAggregateInput
    _max?: InventoryReservationMaxOrderByAggregateInput
    _min?: InventoryReservationMinOrderByAggregateInput
    _sum?: InventoryReservationSumOrderByAggregateInput
  }

  export type InventoryReservationScalarWhereWithAggregatesInput = {
    AND?: InventoryReservationScalarWhereWithAggregatesInput | InventoryReservationScalarWhereWithAggregatesInput[]
    OR?: InventoryReservationScalarWhereWithAggregatesInput[]
    NOT?: InventoryReservationScalarWhereWithAggregatesInput | InventoryReservationScalarWhereWithAggregatesInput[]
    id?: UuidWithAggregatesFilter<"InventoryReservation"> | string
    variantId?: UuidWithAggregatesFilter<"InventoryReservation"> | string
    locationId?: UuidWithAggregatesFilter<"InventoryReservation"> | string
    quantity?: IntWithAggregatesFilter<"InventoryReservation"> | number
    referenceId?: StringWithAggregatesFilter<"InventoryReservation"> | string
    expiresAt?: DateTimeWithAggregatesFilter<"InventoryReservation"> | Date | string
    status?: EnumReservationStatusWithAggregatesFilter<"InventoryReservation"> | $Enums.ReservationStatus
    createdBy?: StringWithAggregatesFilter<"InventoryReservation"> | string
    releasedAt?: DateTimeNullableWithAggregatesFilter<"InventoryReservation"> | Date | string | null
    completedAt?: DateTimeNullableWithAggregatesFilter<"InventoryReservation"> | Date | string | null
    createdAt?: DateTimeWithAggregatesFilter<"InventoryReservation"> | Date | string
  }

  export type ProductCreateInput = {
    id?: string
    name: string
    description?: string | null
    status?: $Enums.ProductStatus
    category?: $Enums.ProductCategory
    sizeRunMin?: number | null
    sizeRunMax?: number | null
    pairingRuleApplies?: boolean
    pairingLeniencyEnabled?: boolean
    leniencyScope?: $Enums.LeniencyScope
    createdAt?: Date | string
    updatedAt?: Date | string
    variants?: ProductVariantCreateNestedManyWithoutProductInput
    packagingUnits?: PackagingUnitCreateNestedManyWithoutProductInput
    shipments?: ShipmentCreateNestedManyWithoutProductInput
  }

  export type ProductUncheckedCreateInput = {
    id?: string
    name: string
    description?: string | null
    status?: $Enums.ProductStatus
    category?: $Enums.ProductCategory
    sizeRunMin?: number | null
    sizeRunMax?: number | null
    pairingRuleApplies?: boolean
    pairingLeniencyEnabled?: boolean
    leniencyScope?: $Enums.LeniencyScope
    createdAt?: Date | string
    updatedAt?: Date | string
    variants?: ProductVariantUncheckedCreateNestedManyWithoutProductInput
    packagingUnits?: PackagingUnitUncheckedCreateNestedManyWithoutProductInput
    shipments?: ShipmentUncheckedCreateNestedManyWithoutProductInput
  }

  export type ProductUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumProductStatusFieldUpdateOperationsInput | $Enums.ProductStatus
    category?: EnumProductCategoryFieldUpdateOperationsInput | $Enums.ProductCategory
    sizeRunMin?: NullableIntFieldUpdateOperationsInput | number | null
    sizeRunMax?: NullableIntFieldUpdateOperationsInput | number | null
    pairingRuleApplies?: BoolFieldUpdateOperationsInput | boolean
    pairingLeniencyEnabled?: BoolFieldUpdateOperationsInput | boolean
    leniencyScope?: EnumLeniencyScopeFieldUpdateOperationsInput | $Enums.LeniencyScope
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    variants?: ProductVariantUpdateManyWithoutProductNestedInput
    packagingUnits?: PackagingUnitUpdateManyWithoutProductNestedInput
    shipments?: ShipmentUpdateManyWithoutProductNestedInput
  }

  export type ProductUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumProductStatusFieldUpdateOperationsInput | $Enums.ProductStatus
    category?: EnumProductCategoryFieldUpdateOperationsInput | $Enums.ProductCategory
    sizeRunMin?: NullableIntFieldUpdateOperationsInput | number | null
    sizeRunMax?: NullableIntFieldUpdateOperationsInput | number | null
    pairingRuleApplies?: BoolFieldUpdateOperationsInput | boolean
    pairingLeniencyEnabled?: BoolFieldUpdateOperationsInput | boolean
    leniencyScope?: EnumLeniencyScopeFieldUpdateOperationsInput | $Enums.LeniencyScope
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    variants?: ProductVariantUncheckedUpdateManyWithoutProductNestedInput
    packagingUnits?: PackagingUnitUncheckedUpdateManyWithoutProductNestedInput
    shipments?: ShipmentUncheckedUpdateManyWithoutProductNestedInput
  }

  export type ProductCreateManyInput = {
    id?: string
    name: string
    description?: string | null
    status?: $Enums.ProductStatus
    category?: $Enums.ProductCategory
    sizeRunMin?: number | null
    sizeRunMax?: number | null
    pairingRuleApplies?: boolean
    pairingLeniencyEnabled?: boolean
    leniencyScope?: $Enums.LeniencyScope
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type ProductUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumProductStatusFieldUpdateOperationsInput | $Enums.ProductStatus
    category?: EnumProductCategoryFieldUpdateOperationsInput | $Enums.ProductCategory
    sizeRunMin?: NullableIntFieldUpdateOperationsInput | number | null
    sizeRunMax?: NullableIntFieldUpdateOperationsInput | number | null
    pairingRuleApplies?: BoolFieldUpdateOperationsInput | boolean
    pairingLeniencyEnabled?: BoolFieldUpdateOperationsInput | boolean
    leniencyScope?: EnumLeniencyScopeFieldUpdateOperationsInput | $Enums.LeniencyScope
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ProductUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumProductStatusFieldUpdateOperationsInput | $Enums.ProductStatus
    category?: EnumProductCategoryFieldUpdateOperationsInput | $Enums.ProductCategory
    sizeRunMin?: NullableIntFieldUpdateOperationsInput | number | null
    sizeRunMax?: NullableIntFieldUpdateOperationsInput | number | null
    pairingRuleApplies?: BoolFieldUpdateOperationsInput | boolean
    pairingLeniencyEnabled?: BoolFieldUpdateOperationsInput | boolean
    leniencyScope?: EnumLeniencyScopeFieldUpdateOperationsInput | $Enums.LeniencyScope
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ProductVariantCreateInput = {
    id?: string
    sku: string
    size: string
    price: Decimal | DecimalJsLike | number | string
    createdAt?: Date | string
    updatedAt?: Date | string
    product: ProductCreateNestedOneWithoutVariantsInput
    shelfStock?: ShelfStockCreateNestedManyWithoutVariantInput
    packagedStock?: PackagedStockCreateNestedManyWithoutVariantInput
    shipmentLines?: ShipmentLineCreateNestedManyWithoutVariantInput
    movements?: InventoryMovementCreateNestedManyWithoutVariantInput
    reservations?: InventoryReservationCreateNestedManyWithoutVariantInput
  }

  export type ProductVariantUncheckedCreateInput = {
    id?: string
    productId: string
    sku: string
    size: string
    price: Decimal | DecimalJsLike | number | string
    createdAt?: Date | string
    updatedAt?: Date | string
    shelfStock?: ShelfStockUncheckedCreateNestedManyWithoutVariantInput
    packagedStock?: PackagedStockUncheckedCreateNestedManyWithoutVariantInput
    shipmentLines?: ShipmentLineUncheckedCreateNestedManyWithoutVariantInput
    movements?: InventoryMovementUncheckedCreateNestedManyWithoutVariantInput
    reservations?: InventoryReservationUncheckedCreateNestedManyWithoutVariantInput
  }

  export type ProductVariantUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    sku?: StringFieldUpdateOperationsInput | string
    size?: StringFieldUpdateOperationsInput | string
    price?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    product?: ProductUpdateOneRequiredWithoutVariantsNestedInput
    shelfStock?: ShelfStockUpdateManyWithoutVariantNestedInput
    packagedStock?: PackagedStockUpdateManyWithoutVariantNestedInput
    shipmentLines?: ShipmentLineUpdateManyWithoutVariantNestedInput
    movements?: InventoryMovementUpdateManyWithoutVariantNestedInput
    reservations?: InventoryReservationUpdateManyWithoutVariantNestedInput
  }

  export type ProductVariantUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    productId?: StringFieldUpdateOperationsInput | string
    sku?: StringFieldUpdateOperationsInput | string
    size?: StringFieldUpdateOperationsInput | string
    price?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    shelfStock?: ShelfStockUncheckedUpdateManyWithoutVariantNestedInput
    packagedStock?: PackagedStockUncheckedUpdateManyWithoutVariantNestedInput
    shipmentLines?: ShipmentLineUncheckedUpdateManyWithoutVariantNestedInput
    movements?: InventoryMovementUncheckedUpdateManyWithoutVariantNestedInput
    reservations?: InventoryReservationUncheckedUpdateManyWithoutVariantNestedInput
  }

  export type ProductVariantCreateManyInput = {
    id?: string
    productId: string
    sku: string
    size: string
    price: Decimal | DecimalJsLike | number | string
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type ProductVariantUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    sku?: StringFieldUpdateOperationsInput | string
    size?: StringFieldUpdateOperationsInput | string
    price?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ProductVariantUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    productId?: StringFieldUpdateOperationsInput | string
    sku?: StringFieldUpdateOperationsInput | string
    size?: StringFieldUpdateOperationsInput | string
    price?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type PackagingUnitCreateInput = {
    id?: string
    unitType: $Enums.PackagingUnitType
    name: string
    countOfChild: number
    createdAt?: Date | string
    product: ProductCreateNestedOneWithoutPackagingUnitsInput
    containsUnit?: PackagingUnitCreateNestedOneWithoutChildUnitsInput
    childUnits?: PackagingUnitCreateNestedManyWithoutContainsUnitInput
    packagedStock?: PackagedStockCreateNestedManyWithoutUnitInput
    shipments?: ShipmentCreateNestedManyWithoutPackagingUnitInput
  }

  export type PackagingUnitUncheckedCreateInput = {
    id?: string
    productId: string
    unitType: $Enums.PackagingUnitType
    name: string
    containsUnitId?: string | null
    countOfChild: number
    createdAt?: Date | string
    childUnits?: PackagingUnitUncheckedCreateNestedManyWithoutContainsUnitInput
    packagedStock?: PackagedStockUncheckedCreateNestedManyWithoutUnitInput
    shipments?: ShipmentUncheckedCreateNestedManyWithoutPackagingUnitInput
  }

  export type PackagingUnitUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    unitType?: EnumPackagingUnitTypeFieldUpdateOperationsInput | $Enums.PackagingUnitType
    name?: StringFieldUpdateOperationsInput | string
    countOfChild?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    product?: ProductUpdateOneRequiredWithoutPackagingUnitsNestedInput
    containsUnit?: PackagingUnitUpdateOneWithoutChildUnitsNestedInput
    childUnits?: PackagingUnitUpdateManyWithoutContainsUnitNestedInput
    packagedStock?: PackagedStockUpdateManyWithoutUnitNestedInput
    shipments?: ShipmentUpdateManyWithoutPackagingUnitNestedInput
  }

  export type PackagingUnitUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    productId?: StringFieldUpdateOperationsInput | string
    unitType?: EnumPackagingUnitTypeFieldUpdateOperationsInput | $Enums.PackagingUnitType
    name?: StringFieldUpdateOperationsInput | string
    containsUnitId?: NullableStringFieldUpdateOperationsInput | string | null
    countOfChild?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    childUnits?: PackagingUnitUncheckedUpdateManyWithoutContainsUnitNestedInput
    packagedStock?: PackagedStockUncheckedUpdateManyWithoutUnitNestedInput
    shipments?: ShipmentUncheckedUpdateManyWithoutPackagingUnitNestedInput
  }

  export type PackagingUnitCreateManyInput = {
    id?: string
    productId: string
    unitType: $Enums.PackagingUnitType
    name: string
    containsUnitId?: string | null
    countOfChild: number
    createdAt?: Date | string
  }

  export type PackagingUnitUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    unitType?: EnumPackagingUnitTypeFieldUpdateOperationsInput | $Enums.PackagingUnitType
    name?: StringFieldUpdateOperationsInput | string
    countOfChild?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type PackagingUnitUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    productId?: StringFieldUpdateOperationsInput | string
    unitType?: EnumPackagingUnitTypeFieldUpdateOperationsInput | $Enums.PackagingUnitType
    name?: StringFieldUpdateOperationsInput | string
    containsUnitId?: NullableStringFieldUpdateOperationsInput | string | null
    countOfChild?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type StockLocationCreateInput = {
    id?: string
    branchId: string
    type: $Enums.LocationType
    isBoutique?: boolean
    createdAt?: Date | string
    packagedStock?: PackagedStockCreateNestedManyWithoutLocationInput
    shelfStock?: ShelfStockCreateNestedManyWithoutLocationInput
    shipmentsIn?: ShipmentCreateNestedManyWithoutLocationInput
  }

  export type StockLocationUncheckedCreateInput = {
    id?: string
    branchId: string
    type: $Enums.LocationType
    isBoutique?: boolean
    createdAt?: Date | string
    packagedStock?: PackagedStockUncheckedCreateNestedManyWithoutLocationInput
    shelfStock?: ShelfStockUncheckedCreateNestedManyWithoutLocationInput
    shipmentsIn?: ShipmentUncheckedCreateNestedManyWithoutLocationInput
  }

  export type StockLocationUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    branchId?: StringFieldUpdateOperationsInput | string
    type?: EnumLocationTypeFieldUpdateOperationsInput | $Enums.LocationType
    isBoutique?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    packagedStock?: PackagedStockUpdateManyWithoutLocationNestedInput
    shelfStock?: ShelfStockUpdateManyWithoutLocationNestedInput
    shipmentsIn?: ShipmentUpdateManyWithoutLocationNestedInput
  }

  export type StockLocationUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    branchId?: StringFieldUpdateOperationsInput | string
    type?: EnumLocationTypeFieldUpdateOperationsInput | $Enums.LocationType
    isBoutique?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    packagedStock?: PackagedStockUncheckedUpdateManyWithoutLocationNestedInput
    shelfStock?: ShelfStockUncheckedUpdateManyWithoutLocationNestedInput
    shipmentsIn?: ShipmentUncheckedUpdateManyWithoutLocationNestedInput
  }

  export type StockLocationCreateManyInput = {
    id?: string
    branchId: string
    type: $Enums.LocationType
    isBoutique?: boolean
    createdAt?: Date | string
  }

  export type StockLocationUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    branchId?: StringFieldUpdateOperationsInput | string
    type?: EnumLocationTypeFieldUpdateOperationsInput | $Enums.LocationType
    isBoutique?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type StockLocationUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    branchId?: StringFieldUpdateOperationsInput | string
    type?: EnumLocationTypeFieldUpdateOperationsInput | $Enums.LocationType
    isBoutique?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type PackagedStockCreateInput = {
    id?: string
    unitCount?: number
    reservedUnits?: number
    updatedAt?: Date | string
    location: StockLocationCreateNestedOneWithoutPackagedStockInput
    variant: ProductVariantCreateNestedOneWithoutPackagedStockInput
    unit: PackagingUnitCreateNestedOneWithoutPackagedStockInput
  }

  export type PackagedStockUncheckedCreateInput = {
    id?: string
    locationId: string
    variantId: string
    unitId: string
    unitCount?: number
    reservedUnits?: number
    updatedAt?: Date | string
  }

  export type PackagedStockUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    unitCount?: IntFieldUpdateOperationsInput | number
    reservedUnits?: IntFieldUpdateOperationsInput | number
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    location?: StockLocationUpdateOneRequiredWithoutPackagedStockNestedInput
    variant?: ProductVariantUpdateOneRequiredWithoutPackagedStockNestedInput
    unit?: PackagingUnitUpdateOneRequiredWithoutPackagedStockNestedInput
  }

  export type PackagedStockUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    locationId?: StringFieldUpdateOperationsInput | string
    variantId?: StringFieldUpdateOperationsInput | string
    unitId?: StringFieldUpdateOperationsInput | string
    unitCount?: IntFieldUpdateOperationsInput | number
    reservedUnits?: IntFieldUpdateOperationsInput | number
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type PackagedStockCreateManyInput = {
    id?: string
    locationId: string
    variantId: string
    unitId: string
    unitCount?: number
    reservedUnits?: number
    updatedAt?: Date | string
  }

  export type PackagedStockUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    unitCount?: IntFieldUpdateOperationsInput | number
    reservedUnits?: IntFieldUpdateOperationsInput | number
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type PackagedStockUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    locationId?: StringFieldUpdateOperationsInput | string
    variantId?: StringFieldUpdateOperationsInput | string
    unitId?: StringFieldUpdateOperationsInput | string
    unitCount?: IntFieldUpdateOperationsInput | number
    reservedUnits?: IntFieldUpdateOperationsInput | number
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ShelfStockCreateInput = {
    id?: string
    pairCount?: number
    reservedPairs?: number
    lowStockThreshold?: number
    updatedAt?: Date | string
    location: StockLocationCreateNestedOneWithoutShelfStockInput
    variant: ProductVariantCreateNestedOneWithoutShelfStockInput
    colorCounts?: BoutiqueColorCountCreateNestedManyWithoutShelfStockInput
  }

  export type ShelfStockUncheckedCreateInput = {
    id?: string
    locationId: string
    variantId: string
    pairCount?: number
    reservedPairs?: number
    lowStockThreshold?: number
    updatedAt?: Date | string
    colorCounts?: BoutiqueColorCountUncheckedCreateNestedManyWithoutShelfStockInput
  }

  export type ShelfStockUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    pairCount?: IntFieldUpdateOperationsInput | number
    reservedPairs?: IntFieldUpdateOperationsInput | number
    lowStockThreshold?: IntFieldUpdateOperationsInput | number
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    location?: StockLocationUpdateOneRequiredWithoutShelfStockNestedInput
    variant?: ProductVariantUpdateOneRequiredWithoutShelfStockNestedInput
    colorCounts?: BoutiqueColorCountUpdateManyWithoutShelfStockNestedInput
  }

  export type ShelfStockUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    locationId?: StringFieldUpdateOperationsInput | string
    variantId?: StringFieldUpdateOperationsInput | string
    pairCount?: IntFieldUpdateOperationsInput | number
    reservedPairs?: IntFieldUpdateOperationsInput | number
    lowStockThreshold?: IntFieldUpdateOperationsInput | number
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    colorCounts?: BoutiqueColorCountUncheckedUpdateManyWithoutShelfStockNestedInput
  }

  export type ShelfStockCreateManyInput = {
    id?: string
    locationId: string
    variantId: string
    pairCount?: number
    reservedPairs?: number
    lowStockThreshold?: number
    updatedAt?: Date | string
  }

  export type ShelfStockUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    pairCount?: IntFieldUpdateOperationsInput | number
    reservedPairs?: IntFieldUpdateOperationsInput | number
    lowStockThreshold?: IntFieldUpdateOperationsInput | number
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ShelfStockUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    locationId?: StringFieldUpdateOperationsInput | string
    variantId?: StringFieldUpdateOperationsInput | string
    pairCount?: IntFieldUpdateOperationsInput | number
    reservedPairs?: IntFieldUpdateOperationsInput | number
    lowStockThreshold?: IntFieldUpdateOperationsInput | number
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type BoutiqueColorCountCreateInput = {
    id?: string
    color: string
    pairCount?: number
    updatedAt?: Date | string
    shelfStock: ShelfStockCreateNestedOneWithoutColorCountsInput
  }

  export type BoutiqueColorCountUncheckedCreateInput = {
    id?: string
    shelfStockId: string
    color: string
    pairCount?: number
    updatedAt?: Date | string
  }

  export type BoutiqueColorCountUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    color?: StringFieldUpdateOperationsInput | string
    pairCount?: IntFieldUpdateOperationsInput | number
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    shelfStock?: ShelfStockUpdateOneRequiredWithoutColorCountsNestedInput
  }

  export type BoutiqueColorCountUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    shelfStockId?: StringFieldUpdateOperationsInput | string
    color?: StringFieldUpdateOperationsInput | string
    pairCount?: IntFieldUpdateOperationsInput | number
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type BoutiqueColorCountCreateManyInput = {
    id?: string
    shelfStockId: string
    color: string
    pairCount?: number
    updatedAt?: Date | string
  }

  export type BoutiqueColorCountUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    color?: StringFieldUpdateOperationsInput | string
    pairCount?: IntFieldUpdateOperationsInput | number
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type BoutiqueColorCountUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    shelfStockId?: StringFieldUpdateOperationsInput | string
    color?: StringFieldUpdateOperationsInput | string
    pairCount?: IntFieldUpdateOperationsInput | number
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ShipmentCreateInput = {
    id?: string
    status?: $Enums.ShipmentStatus
    reference?: string | null
    receivedBy: string
    receivedAt?: Date | string
    notes?: string | null
    product: ProductCreateNestedOneWithoutShipmentsInput
    location: StockLocationCreateNestedOneWithoutShipmentsInInput
    packagingUnit: PackagingUnitCreateNestedOneWithoutShipmentsInput
    lines?: ShipmentLineCreateNestedManyWithoutShipmentInput
  }

  export type ShipmentUncheckedCreateInput = {
    id?: string
    productId: string
    locationId: string
    packagingUnitId: string
    status?: $Enums.ShipmentStatus
    reference?: string | null
    receivedBy: string
    receivedAt?: Date | string
    notes?: string | null
    lines?: ShipmentLineUncheckedCreateNestedManyWithoutShipmentInput
  }

  export type ShipmentUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    status?: EnumShipmentStatusFieldUpdateOperationsInput | $Enums.ShipmentStatus
    reference?: NullableStringFieldUpdateOperationsInput | string | null
    receivedBy?: StringFieldUpdateOperationsInput | string
    receivedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    notes?: NullableStringFieldUpdateOperationsInput | string | null
    product?: ProductUpdateOneRequiredWithoutShipmentsNestedInput
    location?: StockLocationUpdateOneRequiredWithoutShipmentsInNestedInput
    packagingUnit?: PackagingUnitUpdateOneRequiredWithoutShipmentsNestedInput
    lines?: ShipmentLineUpdateManyWithoutShipmentNestedInput
  }

  export type ShipmentUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    productId?: StringFieldUpdateOperationsInput | string
    locationId?: StringFieldUpdateOperationsInput | string
    packagingUnitId?: StringFieldUpdateOperationsInput | string
    status?: EnumShipmentStatusFieldUpdateOperationsInput | $Enums.ShipmentStatus
    reference?: NullableStringFieldUpdateOperationsInput | string | null
    receivedBy?: StringFieldUpdateOperationsInput | string
    receivedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    notes?: NullableStringFieldUpdateOperationsInput | string | null
    lines?: ShipmentLineUncheckedUpdateManyWithoutShipmentNestedInput
  }

  export type ShipmentCreateManyInput = {
    id?: string
    productId: string
    locationId: string
    packagingUnitId: string
    status?: $Enums.ShipmentStatus
    reference?: string | null
    receivedBy: string
    receivedAt?: Date | string
    notes?: string | null
  }

  export type ShipmentUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    status?: EnumShipmentStatusFieldUpdateOperationsInput | $Enums.ShipmentStatus
    reference?: NullableStringFieldUpdateOperationsInput | string | null
    receivedBy?: StringFieldUpdateOperationsInput | string
    receivedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    notes?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type ShipmentUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    productId?: StringFieldUpdateOperationsInput | string
    locationId?: StringFieldUpdateOperationsInput | string
    packagingUnitId?: StringFieldUpdateOperationsInput | string
    status?: EnumShipmentStatusFieldUpdateOperationsInput | $Enums.ShipmentStatus
    reference?: NullableStringFieldUpdateOperationsInput | string | null
    receivedBy?: StringFieldUpdateOperationsInput | string
    receivedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    notes?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type ShipmentLineCreateInput = {
    id?: string
    pairCount: number
    shipment: ShipmentCreateNestedOneWithoutLinesInput
    variant: ProductVariantCreateNestedOneWithoutShipmentLinesInput
  }

  export type ShipmentLineUncheckedCreateInput = {
    id?: string
    shipmentId: string
    variantId: string
    pairCount: number
  }

  export type ShipmentLineUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    pairCount?: IntFieldUpdateOperationsInput | number
    shipment?: ShipmentUpdateOneRequiredWithoutLinesNestedInput
    variant?: ProductVariantUpdateOneRequiredWithoutShipmentLinesNestedInput
  }

  export type ShipmentLineUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    shipmentId?: StringFieldUpdateOperationsInput | string
    variantId?: StringFieldUpdateOperationsInput | string
    pairCount?: IntFieldUpdateOperationsInput | number
  }

  export type ShipmentLineCreateManyInput = {
    id?: string
    shipmentId: string
    variantId: string
    pairCount: number
  }

  export type ShipmentLineUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    pairCount?: IntFieldUpdateOperationsInput | number
  }

  export type ShipmentLineUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    shipmentId?: StringFieldUpdateOperationsInput | string
    variantId?: StringFieldUpdateOperationsInput | string
    pairCount?: IntFieldUpdateOperationsInput | number
  }

  export type InventoryMovementCreateInput = {
    id?: string
    locationId: string
    type: $Enums.MovementType
    quantity: number
    packagingUnitId?: string | null
    packagingQty?: number | null
    reason?: string | null
    performedBy: string
    referenceId?: string | null
    createdAt?: Date | string
    variant: ProductVariantCreateNestedOneWithoutMovementsInput
  }

  export type InventoryMovementUncheckedCreateInput = {
    id?: string
    variantId: string
    locationId: string
    type: $Enums.MovementType
    quantity: number
    packagingUnitId?: string | null
    packagingQty?: number | null
    reason?: string | null
    performedBy: string
    referenceId?: string | null
    createdAt?: Date | string
  }

  export type InventoryMovementUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    locationId?: StringFieldUpdateOperationsInput | string
    type?: EnumMovementTypeFieldUpdateOperationsInput | $Enums.MovementType
    quantity?: IntFieldUpdateOperationsInput | number
    packagingUnitId?: NullableStringFieldUpdateOperationsInput | string | null
    packagingQty?: NullableIntFieldUpdateOperationsInput | number | null
    reason?: NullableStringFieldUpdateOperationsInput | string | null
    performedBy?: StringFieldUpdateOperationsInput | string
    referenceId?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    variant?: ProductVariantUpdateOneRequiredWithoutMovementsNestedInput
  }

  export type InventoryMovementUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    variantId?: StringFieldUpdateOperationsInput | string
    locationId?: StringFieldUpdateOperationsInput | string
    type?: EnumMovementTypeFieldUpdateOperationsInput | $Enums.MovementType
    quantity?: IntFieldUpdateOperationsInput | number
    packagingUnitId?: NullableStringFieldUpdateOperationsInput | string | null
    packagingQty?: NullableIntFieldUpdateOperationsInput | number | null
    reason?: NullableStringFieldUpdateOperationsInput | string | null
    performedBy?: StringFieldUpdateOperationsInput | string
    referenceId?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type InventoryMovementCreateManyInput = {
    id?: string
    variantId: string
    locationId: string
    type: $Enums.MovementType
    quantity: number
    packagingUnitId?: string | null
    packagingQty?: number | null
    reason?: string | null
    performedBy: string
    referenceId?: string | null
    createdAt?: Date | string
  }

  export type InventoryMovementUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    locationId?: StringFieldUpdateOperationsInput | string
    type?: EnumMovementTypeFieldUpdateOperationsInput | $Enums.MovementType
    quantity?: IntFieldUpdateOperationsInput | number
    packagingUnitId?: NullableStringFieldUpdateOperationsInput | string | null
    packagingQty?: NullableIntFieldUpdateOperationsInput | number | null
    reason?: NullableStringFieldUpdateOperationsInput | string | null
    performedBy?: StringFieldUpdateOperationsInput | string
    referenceId?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type InventoryMovementUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    variantId?: StringFieldUpdateOperationsInput | string
    locationId?: StringFieldUpdateOperationsInput | string
    type?: EnumMovementTypeFieldUpdateOperationsInput | $Enums.MovementType
    quantity?: IntFieldUpdateOperationsInput | number
    packagingUnitId?: NullableStringFieldUpdateOperationsInput | string | null
    packagingQty?: NullableIntFieldUpdateOperationsInput | number | null
    reason?: NullableStringFieldUpdateOperationsInput | string | null
    performedBy?: StringFieldUpdateOperationsInput | string
    referenceId?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type InventoryReservationCreateInput = {
    id?: string
    locationId: string
    quantity: number
    referenceId: string
    expiresAt: Date | string
    status?: $Enums.ReservationStatus
    createdBy: string
    releasedAt?: Date | string | null
    completedAt?: Date | string | null
    createdAt?: Date | string
    variant: ProductVariantCreateNestedOneWithoutReservationsInput
  }

  export type InventoryReservationUncheckedCreateInput = {
    id?: string
    variantId: string
    locationId: string
    quantity: number
    referenceId: string
    expiresAt: Date | string
    status?: $Enums.ReservationStatus
    createdBy: string
    releasedAt?: Date | string | null
    completedAt?: Date | string | null
    createdAt?: Date | string
  }

  export type InventoryReservationUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    locationId?: StringFieldUpdateOperationsInput | string
    quantity?: IntFieldUpdateOperationsInput | number
    referenceId?: StringFieldUpdateOperationsInput | string
    expiresAt?: DateTimeFieldUpdateOperationsInput | Date | string
    status?: EnumReservationStatusFieldUpdateOperationsInput | $Enums.ReservationStatus
    createdBy?: StringFieldUpdateOperationsInput | string
    releasedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    completedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    variant?: ProductVariantUpdateOneRequiredWithoutReservationsNestedInput
  }

  export type InventoryReservationUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    variantId?: StringFieldUpdateOperationsInput | string
    locationId?: StringFieldUpdateOperationsInput | string
    quantity?: IntFieldUpdateOperationsInput | number
    referenceId?: StringFieldUpdateOperationsInput | string
    expiresAt?: DateTimeFieldUpdateOperationsInput | Date | string
    status?: EnumReservationStatusFieldUpdateOperationsInput | $Enums.ReservationStatus
    createdBy?: StringFieldUpdateOperationsInput | string
    releasedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    completedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type InventoryReservationCreateManyInput = {
    id?: string
    variantId: string
    locationId: string
    quantity: number
    referenceId: string
    expiresAt: Date | string
    status?: $Enums.ReservationStatus
    createdBy: string
    releasedAt?: Date | string | null
    completedAt?: Date | string | null
    createdAt?: Date | string
  }

  export type InventoryReservationUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    locationId?: StringFieldUpdateOperationsInput | string
    quantity?: IntFieldUpdateOperationsInput | number
    referenceId?: StringFieldUpdateOperationsInput | string
    expiresAt?: DateTimeFieldUpdateOperationsInput | Date | string
    status?: EnumReservationStatusFieldUpdateOperationsInput | $Enums.ReservationStatus
    createdBy?: StringFieldUpdateOperationsInput | string
    releasedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    completedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type InventoryReservationUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    variantId?: StringFieldUpdateOperationsInput | string
    locationId?: StringFieldUpdateOperationsInput | string
    quantity?: IntFieldUpdateOperationsInput | number
    referenceId?: StringFieldUpdateOperationsInput | string
    expiresAt?: DateTimeFieldUpdateOperationsInput | Date | string
    status?: EnumReservationStatusFieldUpdateOperationsInput | $Enums.ReservationStatus
    createdBy?: StringFieldUpdateOperationsInput | string
    releasedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    completedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type UuidFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedUuidFilter<$PrismaModel> | string
  }

  export type StringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type StringNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringNullableFilter<$PrismaModel> | string | null
  }

  export type EnumProductStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.ProductStatus | EnumProductStatusFieldRefInput<$PrismaModel>
    in?: $Enums.ProductStatus[] | ListEnumProductStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.ProductStatus[] | ListEnumProductStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumProductStatusFilter<$PrismaModel> | $Enums.ProductStatus
  }

  export type EnumProductCategoryFilter<$PrismaModel = never> = {
    equals?: $Enums.ProductCategory | EnumProductCategoryFieldRefInput<$PrismaModel>
    in?: $Enums.ProductCategory[] | ListEnumProductCategoryFieldRefInput<$PrismaModel>
    notIn?: $Enums.ProductCategory[] | ListEnumProductCategoryFieldRefInput<$PrismaModel>
    not?: NestedEnumProductCategoryFilter<$PrismaModel> | $Enums.ProductCategory
  }

  export type IntNullableFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableFilter<$PrismaModel> | number | null
  }

  export type BoolFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolFilter<$PrismaModel> | boolean
  }

  export type EnumLeniencyScopeFilter<$PrismaModel = never> = {
    equals?: $Enums.LeniencyScope | EnumLeniencyScopeFieldRefInput<$PrismaModel>
    in?: $Enums.LeniencyScope[] | ListEnumLeniencyScopeFieldRefInput<$PrismaModel>
    notIn?: $Enums.LeniencyScope[] | ListEnumLeniencyScopeFieldRefInput<$PrismaModel>
    not?: NestedEnumLeniencyScopeFilter<$PrismaModel> | $Enums.LeniencyScope
  }

  export type DateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type ProductVariantListRelationFilter = {
    every?: ProductVariantWhereInput
    some?: ProductVariantWhereInput
    none?: ProductVariantWhereInput
  }

  export type PackagingUnitListRelationFilter = {
    every?: PackagingUnitWhereInput
    some?: PackagingUnitWhereInput
    none?: PackagingUnitWhereInput
  }

  export type ShipmentListRelationFilter = {
    every?: ShipmentWhereInput
    some?: ShipmentWhereInput
    none?: ShipmentWhereInput
  }

  export type SortOrderInput = {
    sort: SortOrder
    nulls?: NullsOrder
  }

  export type ProductVariantOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type PackagingUnitOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type ShipmentOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type ProductCountOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    description?: SortOrder
    status?: SortOrder
    category?: SortOrder
    sizeRunMin?: SortOrder
    sizeRunMax?: SortOrder
    pairingRuleApplies?: SortOrder
    pairingLeniencyEnabled?: SortOrder
    leniencyScope?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type ProductAvgOrderByAggregateInput = {
    sizeRunMin?: SortOrder
    sizeRunMax?: SortOrder
  }

  export type ProductMaxOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    description?: SortOrder
    status?: SortOrder
    category?: SortOrder
    sizeRunMin?: SortOrder
    sizeRunMax?: SortOrder
    pairingRuleApplies?: SortOrder
    pairingLeniencyEnabled?: SortOrder
    leniencyScope?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type ProductMinOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    description?: SortOrder
    status?: SortOrder
    category?: SortOrder
    sizeRunMin?: SortOrder
    sizeRunMax?: SortOrder
    pairingRuleApplies?: SortOrder
    pairingLeniencyEnabled?: SortOrder
    leniencyScope?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type ProductSumOrderByAggregateInput = {
    sizeRunMin?: SortOrder
    sizeRunMax?: SortOrder
  }

  export type UuidWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedUuidWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type StringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type StringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }

  export type EnumProductStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.ProductStatus | EnumProductStatusFieldRefInput<$PrismaModel>
    in?: $Enums.ProductStatus[] | ListEnumProductStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.ProductStatus[] | ListEnumProductStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumProductStatusWithAggregatesFilter<$PrismaModel> | $Enums.ProductStatus
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumProductStatusFilter<$PrismaModel>
    _max?: NestedEnumProductStatusFilter<$PrismaModel>
  }

  export type EnumProductCategoryWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.ProductCategory | EnumProductCategoryFieldRefInput<$PrismaModel>
    in?: $Enums.ProductCategory[] | ListEnumProductCategoryFieldRefInput<$PrismaModel>
    notIn?: $Enums.ProductCategory[] | ListEnumProductCategoryFieldRefInput<$PrismaModel>
    not?: NestedEnumProductCategoryWithAggregatesFilter<$PrismaModel> | $Enums.ProductCategory
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumProductCategoryFilter<$PrismaModel>
    _max?: NestedEnumProductCategoryFilter<$PrismaModel>
  }

  export type IntNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableWithAggregatesFilter<$PrismaModel> | number | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedFloatNullableFilter<$PrismaModel>
    _sum?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedIntNullableFilter<$PrismaModel>
    _max?: NestedIntNullableFilter<$PrismaModel>
  }

  export type BoolWithAggregatesFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolWithAggregatesFilter<$PrismaModel> | boolean
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedBoolFilter<$PrismaModel>
    _max?: NestedBoolFilter<$PrismaModel>
  }

  export type EnumLeniencyScopeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.LeniencyScope | EnumLeniencyScopeFieldRefInput<$PrismaModel>
    in?: $Enums.LeniencyScope[] | ListEnumLeniencyScopeFieldRefInput<$PrismaModel>
    notIn?: $Enums.LeniencyScope[] | ListEnumLeniencyScopeFieldRefInput<$PrismaModel>
    not?: NestedEnumLeniencyScopeWithAggregatesFilter<$PrismaModel> | $Enums.LeniencyScope
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumLeniencyScopeFilter<$PrismaModel>
    _max?: NestedEnumLeniencyScopeFilter<$PrismaModel>
  }

  export type DateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type DecimalFilter<$PrismaModel = never> = {
    equals?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    in?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel>
    notIn?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel>
    lt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    lte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    not?: NestedDecimalFilter<$PrismaModel> | Decimal | DecimalJsLike | number | string
  }

  export type ProductScalarRelationFilter = {
    is?: ProductWhereInput
    isNot?: ProductWhereInput
  }

  export type ShelfStockListRelationFilter = {
    every?: ShelfStockWhereInput
    some?: ShelfStockWhereInput
    none?: ShelfStockWhereInput
  }

  export type PackagedStockListRelationFilter = {
    every?: PackagedStockWhereInput
    some?: PackagedStockWhereInput
    none?: PackagedStockWhereInput
  }

  export type ShipmentLineListRelationFilter = {
    every?: ShipmentLineWhereInput
    some?: ShipmentLineWhereInput
    none?: ShipmentLineWhereInput
  }

  export type InventoryMovementListRelationFilter = {
    every?: InventoryMovementWhereInput
    some?: InventoryMovementWhereInput
    none?: InventoryMovementWhereInput
  }

  export type InventoryReservationListRelationFilter = {
    every?: InventoryReservationWhereInput
    some?: InventoryReservationWhereInput
    none?: InventoryReservationWhereInput
  }

  export type ShelfStockOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type PackagedStockOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type ShipmentLineOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type InventoryMovementOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type InventoryReservationOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type ProductVariantProductIdSizeCompoundUniqueInput = {
    productId: string
    size: string
  }

  export type ProductVariantCountOrderByAggregateInput = {
    id?: SortOrder
    productId?: SortOrder
    sku?: SortOrder
    size?: SortOrder
    price?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type ProductVariantAvgOrderByAggregateInput = {
    price?: SortOrder
  }

  export type ProductVariantMaxOrderByAggregateInput = {
    id?: SortOrder
    productId?: SortOrder
    sku?: SortOrder
    size?: SortOrder
    price?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type ProductVariantMinOrderByAggregateInput = {
    id?: SortOrder
    productId?: SortOrder
    sku?: SortOrder
    size?: SortOrder
    price?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type ProductVariantSumOrderByAggregateInput = {
    price?: SortOrder
  }

  export type DecimalWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    in?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel>
    notIn?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel>
    lt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    lte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    not?: NestedDecimalWithAggregatesFilter<$PrismaModel> | Decimal | DecimalJsLike | number | string
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedDecimalFilter<$PrismaModel>
    _sum?: NestedDecimalFilter<$PrismaModel>
    _min?: NestedDecimalFilter<$PrismaModel>
    _max?: NestedDecimalFilter<$PrismaModel>
  }

  export type EnumPackagingUnitTypeFilter<$PrismaModel = never> = {
    equals?: $Enums.PackagingUnitType | EnumPackagingUnitTypeFieldRefInput<$PrismaModel>
    in?: $Enums.PackagingUnitType[] | ListEnumPackagingUnitTypeFieldRefInput<$PrismaModel>
    notIn?: $Enums.PackagingUnitType[] | ListEnumPackagingUnitTypeFieldRefInput<$PrismaModel>
    not?: NestedEnumPackagingUnitTypeFilter<$PrismaModel> | $Enums.PackagingUnitType
  }

  export type UuidNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedUuidNullableFilter<$PrismaModel> | string | null
  }

  export type IntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type PackagingUnitNullableScalarRelationFilter = {
    is?: PackagingUnitWhereInput | null
    isNot?: PackagingUnitWhereInput | null
  }

  export type PackagingUnitCountOrderByAggregateInput = {
    id?: SortOrder
    productId?: SortOrder
    unitType?: SortOrder
    name?: SortOrder
    containsUnitId?: SortOrder
    countOfChild?: SortOrder
    createdAt?: SortOrder
  }

  export type PackagingUnitAvgOrderByAggregateInput = {
    countOfChild?: SortOrder
  }

  export type PackagingUnitMaxOrderByAggregateInput = {
    id?: SortOrder
    productId?: SortOrder
    unitType?: SortOrder
    name?: SortOrder
    containsUnitId?: SortOrder
    countOfChild?: SortOrder
    createdAt?: SortOrder
  }

  export type PackagingUnitMinOrderByAggregateInput = {
    id?: SortOrder
    productId?: SortOrder
    unitType?: SortOrder
    name?: SortOrder
    containsUnitId?: SortOrder
    countOfChild?: SortOrder
    createdAt?: SortOrder
  }

  export type PackagingUnitSumOrderByAggregateInput = {
    countOfChild?: SortOrder
  }

  export type EnumPackagingUnitTypeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.PackagingUnitType | EnumPackagingUnitTypeFieldRefInput<$PrismaModel>
    in?: $Enums.PackagingUnitType[] | ListEnumPackagingUnitTypeFieldRefInput<$PrismaModel>
    notIn?: $Enums.PackagingUnitType[] | ListEnumPackagingUnitTypeFieldRefInput<$PrismaModel>
    not?: NestedEnumPackagingUnitTypeWithAggregatesFilter<$PrismaModel> | $Enums.PackagingUnitType
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumPackagingUnitTypeFilter<$PrismaModel>
    _max?: NestedEnumPackagingUnitTypeFilter<$PrismaModel>
  }

  export type UuidNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedUuidNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }

  export type IntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedIntFilter<$PrismaModel>
    _min?: NestedIntFilter<$PrismaModel>
    _max?: NestedIntFilter<$PrismaModel>
  }

  export type EnumLocationTypeFilter<$PrismaModel = never> = {
    equals?: $Enums.LocationType | EnumLocationTypeFieldRefInput<$PrismaModel>
    in?: $Enums.LocationType[] | ListEnumLocationTypeFieldRefInput<$PrismaModel>
    notIn?: $Enums.LocationType[] | ListEnumLocationTypeFieldRefInput<$PrismaModel>
    not?: NestedEnumLocationTypeFilter<$PrismaModel> | $Enums.LocationType
  }

  export type StockLocationBranchIdTypeCompoundUniqueInput = {
    branchId: string
    type: $Enums.LocationType
  }

  export type StockLocationCountOrderByAggregateInput = {
    id?: SortOrder
    branchId?: SortOrder
    type?: SortOrder
    isBoutique?: SortOrder
    createdAt?: SortOrder
  }

  export type StockLocationMaxOrderByAggregateInput = {
    id?: SortOrder
    branchId?: SortOrder
    type?: SortOrder
    isBoutique?: SortOrder
    createdAt?: SortOrder
  }

  export type StockLocationMinOrderByAggregateInput = {
    id?: SortOrder
    branchId?: SortOrder
    type?: SortOrder
    isBoutique?: SortOrder
    createdAt?: SortOrder
  }

  export type EnumLocationTypeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.LocationType | EnumLocationTypeFieldRefInput<$PrismaModel>
    in?: $Enums.LocationType[] | ListEnumLocationTypeFieldRefInput<$PrismaModel>
    notIn?: $Enums.LocationType[] | ListEnumLocationTypeFieldRefInput<$PrismaModel>
    not?: NestedEnumLocationTypeWithAggregatesFilter<$PrismaModel> | $Enums.LocationType
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumLocationTypeFilter<$PrismaModel>
    _max?: NestedEnumLocationTypeFilter<$PrismaModel>
  }

  export type StockLocationScalarRelationFilter = {
    is?: StockLocationWhereInput
    isNot?: StockLocationWhereInput
  }

  export type ProductVariantScalarRelationFilter = {
    is?: ProductVariantWhereInput
    isNot?: ProductVariantWhereInput
  }

  export type PackagingUnitScalarRelationFilter = {
    is?: PackagingUnitWhereInput
    isNot?: PackagingUnitWhereInput
  }

  export type PackagedStockLocationIdVariantIdUnitIdCompoundUniqueInput = {
    locationId: string
    variantId: string
    unitId: string
  }

  export type PackagedStockCountOrderByAggregateInput = {
    id?: SortOrder
    locationId?: SortOrder
    variantId?: SortOrder
    unitId?: SortOrder
    unitCount?: SortOrder
    reservedUnits?: SortOrder
    updatedAt?: SortOrder
  }

  export type PackagedStockAvgOrderByAggregateInput = {
    unitCount?: SortOrder
    reservedUnits?: SortOrder
  }

  export type PackagedStockMaxOrderByAggregateInput = {
    id?: SortOrder
    locationId?: SortOrder
    variantId?: SortOrder
    unitId?: SortOrder
    unitCount?: SortOrder
    reservedUnits?: SortOrder
    updatedAt?: SortOrder
  }

  export type PackagedStockMinOrderByAggregateInput = {
    id?: SortOrder
    locationId?: SortOrder
    variantId?: SortOrder
    unitId?: SortOrder
    unitCount?: SortOrder
    reservedUnits?: SortOrder
    updatedAt?: SortOrder
  }

  export type PackagedStockSumOrderByAggregateInput = {
    unitCount?: SortOrder
    reservedUnits?: SortOrder
  }

  export type BoutiqueColorCountListRelationFilter = {
    every?: BoutiqueColorCountWhereInput
    some?: BoutiqueColorCountWhereInput
    none?: BoutiqueColorCountWhereInput
  }

  export type BoutiqueColorCountOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type ShelfStockLocationIdVariantIdCompoundUniqueInput = {
    locationId: string
    variantId: string
  }

  export type ShelfStockCountOrderByAggregateInput = {
    id?: SortOrder
    locationId?: SortOrder
    variantId?: SortOrder
    pairCount?: SortOrder
    reservedPairs?: SortOrder
    lowStockThreshold?: SortOrder
    updatedAt?: SortOrder
  }

  export type ShelfStockAvgOrderByAggregateInput = {
    pairCount?: SortOrder
    reservedPairs?: SortOrder
    lowStockThreshold?: SortOrder
  }

  export type ShelfStockMaxOrderByAggregateInput = {
    id?: SortOrder
    locationId?: SortOrder
    variantId?: SortOrder
    pairCount?: SortOrder
    reservedPairs?: SortOrder
    lowStockThreshold?: SortOrder
    updatedAt?: SortOrder
  }

  export type ShelfStockMinOrderByAggregateInput = {
    id?: SortOrder
    locationId?: SortOrder
    variantId?: SortOrder
    pairCount?: SortOrder
    reservedPairs?: SortOrder
    lowStockThreshold?: SortOrder
    updatedAt?: SortOrder
  }

  export type ShelfStockSumOrderByAggregateInput = {
    pairCount?: SortOrder
    reservedPairs?: SortOrder
    lowStockThreshold?: SortOrder
  }

  export type ShelfStockScalarRelationFilter = {
    is?: ShelfStockWhereInput
    isNot?: ShelfStockWhereInput
  }

  export type BoutiqueColorCountShelfStockIdColorCompoundUniqueInput = {
    shelfStockId: string
    color: string
  }

  export type BoutiqueColorCountCountOrderByAggregateInput = {
    id?: SortOrder
    shelfStockId?: SortOrder
    color?: SortOrder
    pairCount?: SortOrder
    updatedAt?: SortOrder
  }

  export type BoutiqueColorCountAvgOrderByAggregateInput = {
    pairCount?: SortOrder
  }

  export type BoutiqueColorCountMaxOrderByAggregateInput = {
    id?: SortOrder
    shelfStockId?: SortOrder
    color?: SortOrder
    pairCount?: SortOrder
    updatedAt?: SortOrder
  }

  export type BoutiqueColorCountMinOrderByAggregateInput = {
    id?: SortOrder
    shelfStockId?: SortOrder
    color?: SortOrder
    pairCount?: SortOrder
    updatedAt?: SortOrder
  }

  export type BoutiqueColorCountSumOrderByAggregateInput = {
    pairCount?: SortOrder
  }

  export type EnumShipmentStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.ShipmentStatus | EnumShipmentStatusFieldRefInput<$PrismaModel>
    in?: $Enums.ShipmentStatus[] | ListEnumShipmentStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.ShipmentStatus[] | ListEnumShipmentStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumShipmentStatusFilter<$PrismaModel> | $Enums.ShipmentStatus
  }

  export type ShipmentCountOrderByAggregateInput = {
    id?: SortOrder
    productId?: SortOrder
    locationId?: SortOrder
    packagingUnitId?: SortOrder
    status?: SortOrder
    reference?: SortOrder
    receivedBy?: SortOrder
    receivedAt?: SortOrder
    notes?: SortOrder
  }

  export type ShipmentMaxOrderByAggregateInput = {
    id?: SortOrder
    productId?: SortOrder
    locationId?: SortOrder
    packagingUnitId?: SortOrder
    status?: SortOrder
    reference?: SortOrder
    receivedBy?: SortOrder
    receivedAt?: SortOrder
    notes?: SortOrder
  }

  export type ShipmentMinOrderByAggregateInput = {
    id?: SortOrder
    productId?: SortOrder
    locationId?: SortOrder
    packagingUnitId?: SortOrder
    status?: SortOrder
    reference?: SortOrder
    receivedBy?: SortOrder
    receivedAt?: SortOrder
    notes?: SortOrder
  }

  export type EnumShipmentStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.ShipmentStatus | EnumShipmentStatusFieldRefInput<$PrismaModel>
    in?: $Enums.ShipmentStatus[] | ListEnumShipmentStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.ShipmentStatus[] | ListEnumShipmentStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumShipmentStatusWithAggregatesFilter<$PrismaModel> | $Enums.ShipmentStatus
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumShipmentStatusFilter<$PrismaModel>
    _max?: NestedEnumShipmentStatusFilter<$PrismaModel>
  }

  export type ShipmentScalarRelationFilter = {
    is?: ShipmentWhereInput
    isNot?: ShipmentWhereInput
  }

  export type ShipmentLineShipmentIdVariantIdCompoundUniqueInput = {
    shipmentId: string
    variantId: string
  }

  export type ShipmentLineCountOrderByAggregateInput = {
    id?: SortOrder
    shipmentId?: SortOrder
    variantId?: SortOrder
    pairCount?: SortOrder
  }

  export type ShipmentLineAvgOrderByAggregateInput = {
    pairCount?: SortOrder
  }

  export type ShipmentLineMaxOrderByAggregateInput = {
    id?: SortOrder
    shipmentId?: SortOrder
    variantId?: SortOrder
    pairCount?: SortOrder
  }

  export type ShipmentLineMinOrderByAggregateInput = {
    id?: SortOrder
    shipmentId?: SortOrder
    variantId?: SortOrder
    pairCount?: SortOrder
  }

  export type ShipmentLineSumOrderByAggregateInput = {
    pairCount?: SortOrder
  }

  export type EnumMovementTypeFilter<$PrismaModel = never> = {
    equals?: $Enums.MovementType | EnumMovementTypeFieldRefInput<$PrismaModel>
    in?: $Enums.MovementType[] | ListEnumMovementTypeFieldRefInput<$PrismaModel>
    notIn?: $Enums.MovementType[] | ListEnumMovementTypeFieldRefInput<$PrismaModel>
    not?: NestedEnumMovementTypeFilter<$PrismaModel> | $Enums.MovementType
  }

  export type InventoryMovementCountOrderByAggregateInput = {
    id?: SortOrder
    variantId?: SortOrder
    locationId?: SortOrder
    type?: SortOrder
    quantity?: SortOrder
    packagingUnitId?: SortOrder
    packagingQty?: SortOrder
    reason?: SortOrder
    performedBy?: SortOrder
    referenceId?: SortOrder
    createdAt?: SortOrder
  }

  export type InventoryMovementAvgOrderByAggregateInput = {
    quantity?: SortOrder
    packagingQty?: SortOrder
  }

  export type InventoryMovementMaxOrderByAggregateInput = {
    id?: SortOrder
    variantId?: SortOrder
    locationId?: SortOrder
    type?: SortOrder
    quantity?: SortOrder
    packagingUnitId?: SortOrder
    packagingQty?: SortOrder
    reason?: SortOrder
    performedBy?: SortOrder
    referenceId?: SortOrder
    createdAt?: SortOrder
  }

  export type InventoryMovementMinOrderByAggregateInput = {
    id?: SortOrder
    variantId?: SortOrder
    locationId?: SortOrder
    type?: SortOrder
    quantity?: SortOrder
    packagingUnitId?: SortOrder
    packagingQty?: SortOrder
    reason?: SortOrder
    performedBy?: SortOrder
    referenceId?: SortOrder
    createdAt?: SortOrder
  }

  export type InventoryMovementSumOrderByAggregateInput = {
    quantity?: SortOrder
    packagingQty?: SortOrder
  }

  export type EnumMovementTypeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.MovementType | EnumMovementTypeFieldRefInput<$PrismaModel>
    in?: $Enums.MovementType[] | ListEnumMovementTypeFieldRefInput<$PrismaModel>
    notIn?: $Enums.MovementType[] | ListEnumMovementTypeFieldRefInput<$PrismaModel>
    not?: NestedEnumMovementTypeWithAggregatesFilter<$PrismaModel> | $Enums.MovementType
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumMovementTypeFilter<$PrismaModel>
    _max?: NestedEnumMovementTypeFilter<$PrismaModel>
  }

  export type EnumReservationStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.ReservationStatus | EnumReservationStatusFieldRefInput<$PrismaModel>
    in?: $Enums.ReservationStatus[] | ListEnumReservationStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.ReservationStatus[] | ListEnumReservationStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumReservationStatusFilter<$PrismaModel> | $Enums.ReservationStatus
  }

  export type DateTimeNullableFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableFilter<$PrismaModel> | Date | string | null
  }

  export type InventoryReservationCountOrderByAggregateInput = {
    id?: SortOrder
    variantId?: SortOrder
    locationId?: SortOrder
    quantity?: SortOrder
    referenceId?: SortOrder
    expiresAt?: SortOrder
    status?: SortOrder
    createdBy?: SortOrder
    releasedAt?: SortOrder
    completedAt?: SortOrder
    createdAt?: SortOrder
  }

  export type InventoryReservationAvgOrderByAggregateInput = {
    quantity?: SortOrder
  }

  export type InventoryReservationMaxOrderByAggregateInput = {
    id?: SortOrder
    variantId?: SortOrder
    locationId?: SortOrder
    quantity?: SortOrder
    referenceId?: SortOrder
    expiresAt?: SortOrder
    status?: SortOrder
    createdBy?: SortOrder
    releasedAt?: SortOrder
    completedAt?: SortOrder
    createdAt?: SortOrder
  }

  export type InventoryReservationMinOrderByAggregateInput = {
    id?: SortOrder
    variantId?: SortOrder
    locationId?: SortOrder
    quantity?: SortOrder
    referenceId?: SortOrder
    expiresAt?: SortOrder
    status?: SortOrder
    createdBy?: SortOrder
    releasedAt?: SortOrder
    completedAt?: SortOrder
    createdAt?: SortOrder
  }

  export type InventoryReservationSumOrderByAggregateInput = {
    quantity?: SortOrder
  }

  export type EnumReservationStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.ReservationStatus | EnumReservationStatusFieldRefInput<$PrismaModel>
    in?: $Enums.ReservationStatus[] | ListEnumReservationStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.ReservationStatus[] | ListEnumReservationStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumReservationStatusWithAggregatesFilter<$PrismaModel> | $Enums.ReservationStatus
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumReservationStatusFilter<$PrismaModel>
    _max?: NestedEnumReservationStatusFilter<$PrismaModel>
  }

  export type DateTimeNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableWithAggregatesFilter<$PrismaModel> | Date | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedDateTimeNullableFilter<$PrismaModel>
    _max?: NestedDateTimeNullableFilter<$PrismaModel>
  }

  export type ProductVariantCreateNestedManyWithoutProductInput = {
    create?: XOR<ProductVariantCreateWithoutProductInput, ProductVariantUncheckedCreateWithoutProductInput> | ProductVariantCreateWithoutProductInput[] | ProductVariantUncheckedCreateWithoutProductInput[]
    connectOrCreate?: ProductVariantCreateOrConnectWithoutProductInput | ProductVariantCreateOrConnectWithoutProductInput[]
    createMany?: ProductVariantCreateManyProductInputEnvelope
    connect?: ProductVariantWhereUniqueInput | ProductVariantWhereUniqueInput[]
  }

  export type PackagingUnitCreateNestedManyWithoutProductInput = {
    create?: XOR<PackagingUnitCreateWithoutProductInput, PackagingUnitUncheckedCreateWithoutProductInput> | PackagingUnitCreateWithoutProductInput[] | PackagingUnitUncheckedCreateWithoutProductInput[]
    connectOrCreate?: PackagingUnitCreateOrConnectWithoutProductInput | PackagingUnitCreateOrConnectWithoutProductInput[]
    createMany?: PackagingUnitCreateManyProductInputEnvelope
    connect?: PackagingUnitWhereUniqueInput | PackagingUnitWhereUniqueInput[]
  }

  export type ShipmentCreateNestedManyWithoutProductInput = {
    create?: XOR<ShipmentCreateWithoutProductInput, ShipmentUncheckedCreateWithoutProductInput> | ShipmentCreateWithoutProductInput[] | ShipmentUncheckedCreateWithoutProductInput[]
    connectOrCreate?: ShipmentCreateOrConnectWithoutProductInput | ShipmentCreateOrConnectWithoutProductInput[]
    createMany?: ShipmentCreateManyProductInputEnvelope
    connect?: ShipmentWhereUniqueInput | ShipmentWhereUniqueInput[]
  }

  export type ProductVariantUncheckedCreateNestedManyWithoutProductInput = {
    create?: XOR<ProductVariantCreateWithoutProductInput, ProductVariantUncheckedCreateWithoutProductInput> | ProductVariantCreateWithoutProductInput[] | ProductVariantUncheckedCreateWithoutProductInput[]
    connectOrCreate?: ProductVariantCreateOrConnectWithoutProductInput | ProductVariantCreateOrConnectWithoutProductInput[]
    createMany?: ProductVariantCreateManyProductInputEnvelope
    connect?: ProductVariantWhereUniqueInput | ProductVariantWhereUniqueInput[]
  }

  export type PackagingUnitUncheckedCreateNestedManyWithoutProductInput = {
    create?: XOR<PackagingUnitCreateWithoutProductInput, PackagingUnitUncheckedCreateWithoutProductInput> | PackagingUnitCreateWithoutProductInput[] | PackagingUnitUncheckedCreateWithoutProductInput[]
    connectOrCreate?: PackagingUnitCreateOrConnectWithoutProductInput | PackagingUnitCreateOrConnectWithoutProductInput[]
    createMany?: PackagingUnitCreateManyProductInputEnvelope
    connect?: PackagingUnitWhereUniqueInput | PackagingUnitWhereUniqueInput[]
  }

  export type ShipmentUncheckedCreateNestedManyWithoutProductInput = {
    create?: XOR<ShipmentCreateWithoutProductInput, ShipmentUncheckedCreateWithoutProductInput> | ShipmentCreateWithoutProductInput[] | ShipmentUncheckedCreateWithoutProductInput[]
    connectOrCreate?: ShipmentCreateOrConnectWithoutProductInput | ShipmentCreateOrConnectWithoutProductInput[]
    createMany?: ShipmentCreateManyProductInputEnvelope
    connect?: ShipmentWhereUniqueInput | ShipmentWhereUniqueInput[]
  }

  export type StringFieldUpdateOperationsInput = {
    set?: string
  }

  export type NullableStringFieldUpdateOperationsInput = {
    set?: string | null
  }

  export type EnumProductStatusFieldUpdateOperationsInput = {
    set?: $Enums.ProductStatus
  }

  export type EnumProductCategoryFieldUpdateOperationsInput = {
    set?: $Enums.ProductCategory
  }

  export type NullableIntFieldUpdateOperationsInput = {
    set?: number | null
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type BoolFieldUpdateOperationsInput = {
    set?: boolean
  }

  export type EnumLeniencyScopeFieldUpdateOperationsInput = {
    set?: $Enums.LeniencyScope
  }

  export type DateTimeFieldUpdateOperationsInput = {
    set?: Date | string
  }

  export type ProductVariantUpdateManyWithoutProductNestedInput = {
    create?: XOR<ProductVariantCreateWithoutProductInput, ProductVariantUncheckedCreateWithoutProductInput> | ProductVariantCreateWithoutProductInput[] | ProductVariantUncheckedCreateWithoutProductInput[]
    connectOrCreate?: ProductVariantCreateOrConnectWithoutProductInput | ProductVariantCreateOrConnectWithoutProductInput[]
    upsert?: ProductVariantUpsertWithWhereUniqueWithoutProductInput | ProductVariantUpsertWithWhereUniqueWithoutProductInput[]
    createMany?: ProductVariantCreateManyProductInputEnvelope
    set?: ProductVariantWhereUniqueInput | ProductVariantWhereUniqueInput[]
    disconnect?: ProductVariantWhereUniqueInput | ProductVariantWhereUniqueInput[]
    delete?: ProductVariantWhereUniqueInput | ProductVariantWhereUniqueInput[]
    connect?: ProductVariantWhereUniqueInput | ProductVariantWhereUniqueInput[]
    update?: ProductVariantUpdateWithWhereUniqueWithoutProductInput | ProductVariantUpdateWithWhereUniqueWithoutProductInput[]
    updateMany?: ProductVariantUpdateManyWithWhereWithoutProductInput | ProductVariantUpdateManyWithWhereWithoutProductInput[]
    deleteMany?: ProductVariantScalarWhereInput | ProductVariantScalarWhereInput[]
  }

  export type PackagingUnitUpdateManyWithoutProductNestedInput = {
    create?: XOR<PackagingUnitCreateWithoutProductInput, PackagingUnitUncheckedCreateWithoutProductInput> | PackagingUnitCreateWithoutProductInput[] | PackagingUnitUncheckedCreateWithoutProductInput[]
    connectOrCreate?: PackagingUnitCreateOrConnectWithoutProductInput | PackagingUnitCreateOrConnectWithoutProductInput[]
    upsert?: PackagingUnitUpsertWithWhereUniqueWithoutProductInput | PackagingUnitUpsertWithWhereUniqueWithoutProductInput[]
    createMany?: PackagingUnitCreateManyProductInputEnvelope
    set?: PackagingUnitWhereUniqueInput | PackagingUnitWhereUniqueInput[]
    disconnect?: PackagingUnitWhereUniqueInput | PackagingUnitWhereUniqueInput[]
    delete?: PackagingUnitWhereUniqueInput | PackagingUnitWhereUniqueInput[]
    connect?: PackagingUnitWhereUniqueInput | PackagingUnitWhereUniqueInput[]
    update?: PackagingUnitUpdateWithWhereUniqueWithoutProductInput | PackagingUnitUpdateWithWhereUniqueWithoutProductInput[]
    updateMany?: PackagingUnitUpdateManyWithWhereWithoutProductInput | PackagingUnitUpdateManyWithWhereWithoutProductInput[]
    deleteMany?: PackagingUnitScalarWhereInput | PackagingUnitScalarWhereInput[]
  }

  export type ShipmentUpdateManyWithoutProductNestedInput = {
    create?: XOR<ShipmentCreateWithoutProductInput, ShipmentUncheckedCreateWithoutProductInput> | ShipmentCreateWithoutProductInput[] | ShipmentUncheckedCreateWithoutProductInput[]
    connectOrCreate?: ShipmentCreateOrConnectWithoutProductInput | ShipmentCreateOrConnectWithoutProductInput[]
    upsert?: ShipmentUpsertWithWhereUniqueWithoutProductInput | ShipmentUpsertWithWhereUniqueWithoutProductInput[]
    createMany?: ShipmentCreateManyProductInputEnvelope
    set?: ShipmentWhereUniqueInput | ShipmentWhereUniqueInput[]
    disconnect?: ShipmentWhereUniqueInput | ShipmentWhereUniqueInput[]
    delete?: ShipmentWhereUniqueInput | ShipmentWhereUniqueInput[]
    connect?: ShipmentWhereUniqueInput | ShipmentWhereUniqueInput[]
    update?: ShipmentUpdateWithWhereUniqueWithoutProductInput | ShipmentUpdateWithWhereUniqueWithoutProductInput[]
    updateMany?: ShipmentUpdateManyWithWhereWithoutProductInput | ShipmentUpdateManyWithWhereWithoutProductInput[]
    deleteMany?: ShipmentScalarWhereInput | ShipmentScalarWhereInput[]
  }

  export type ProductVariantUncheckedUpdateManyWithoutProductNestedInput = {
    create?: XOR<ProductVariantCreateWithoutProductInput, ProductVariantUncheckedCreateWithoutProductInput> | ProductVariantCreateWithoutProductInput[] | ProductVariantUncheckedCreateWithoutProductInput[]
    connectOrCreate?: ProductVariantCreateOrConnectWithoutProductInput | ProductVariantCreateOrConnectWithoutProductInput[]
    upsert?: ProductVariantUpsertWithWhereUniqueWithoutProductInput | ProductVariantUpsertWithWhereUniqueWithoutProductInput[]
    createMany?: ProductVariantCreateManyProductInputEnvelope
    set?: ProductVariantWhereUniqueInput | ProductVariantWhereUniqueInput[]
    disconnect?: ProductVariantWhereUniqueInput | ProductVariantWhereUniqueInput[]
    delete?: ProductVariantWhereUniqueInput | ProductVariantWhereUniqueInput[]
    connect?: ProductVariantWhereUniqueInput | ProductVariantWhereUniqueInput[]
    update?: ProductVariantUpdateWithWhereUniqueWithoutProductInput | ProductVariantUpdateWithWhereUniqueWithoutProductInput[]
    updateMany?: ProductVariantUpdateManyWithWhereWithoutProductInput | ProductVariantUpdateManyWithWhereWithoutProductInput[]
    deleteMany?: ProductVariantScalarWhereInput | ProductVariantScalarWhereInput[]
  }

  export type PackagingUnitUncheckedUpdateManyWithoutProductNestedInput = {
    create?: XOR<PackagingUnitCreateWithoutProductInput, PackagingUnitUncheckedCreateWithoutProductInput> | PackagingUnitCreateWithoutProductInput[] | PackagingUnitUncheckedCreateWithoutProductInput[]
    connectOrCreate?: PackagingUnitCreateOrConnectWithoutProductInput | PackagingUnitCreateOrConnectWithoutProductInput[]
    upsert?: PackagingUnitUpsertWithWhereUniqueWithoutProductInput | PackagingUnitUpsertWithWhereUniqueWithoutProductInput[]
    createMany?: PackagingUnitCreateManyProductInputEnvelope
    set?: PackagingUnitWhereUniqueInput | PackagingUnitWhereUniqueInput[]
    disconnect?: PackagingUnitWhereUniqueInput | PackagingUnitWhereUniqueInput[]
    delete?: PackagingUnitWhereUniqueInput | PackagingUnitWhereUniqueInput[]
    connect?: PackagingUnitWhereUniqueInput | PackagingUnitWhereUniqueInput[]
    update?: PackagingUnitUpdateWithWhereUniqueWithoutProductInput | PackagingUnitUpdateWithWhereUniqueWithoutProductInput[]
    updateMany?: PackagingUnitUpdateManyWithWhereWithoutProductInput | PackagingUnitUpdateManyWithWhereWithoutProductInput[]
    deleteMany?: PackagingUnitScalarWhereInput | PackagingUnitScalarWhereInput[]
  }

  export type ShipmentUncheckedUpdateManyWithoutProductNestedInput = {
    create?: XOR<ShipmentCreateWithoutProductInput, ShipmentUncheckedCreateWithoutProductInput> | ShipmentCreateWithoutProductInput[] | ShipmentUncheckedCreateWithoutProductInput[]
    connectOrCreate?: ShipmentCreateOrConnectWithoutProductInput | ShipmentCreateOrConnectWithoutProductInput[]
    upsert?: ShipmentUpsertWithWhereUniqueWithoutProductInput | ShipmentUpsertWithWhereUniqueWithoutProductInput[]
    createMany?: ShipmentCreateManyProductInputEnvelope
    set?: ShipmentWhereUniqueInput | ShipmentWhereUniqueInput[]
    disconnect?: ShipmentWhereUniqueInput | ShipmentWhereUniqueInput[]
    delete?: ShipmentWhereUniqueInput | ShipmentWhereUniqueInput[]
    connect?: ShipmentWhereUniqueInput | ShipmentWhereUniqueInput[]
    update?: ShipmentUpdateWithWhereUniqueWithoutProductInput | ShipmentUpdateWithWhereUniqueWithoutProductInput[]
    updateMany?: ShipmentUpdateManyWithWhereWithoutProductInput | ShipmentUpdateManyWithWhereWithoutProductInput[]
    deleteMany?: ShipmentScalarWhereInput | ShipmentScalarWhereInput[]
  }

  export type ProductCreateNestedOneWithoutVariantsInput = {
    create?: XOR<ProductCreateWithoutVariantsInput, ProductUncheckedCreateWithoutVariantsInput>
    connectOrCreate?: ProductCreateOrConnectWithoutVariantsInput
    connect?: ProductWhereUniqueInput
  }

  export type ShelfStockCreateNestedManyWithoutVariantInput = {
    create?: XOR<ShelfStockCreateWithoutVariantInput, ShelfStockUncheckedCreateWithoutVariantInput> | ShelfStockCreateWithoutVariantInput[] | ShelfStockUncheckedCreateWithoutVariantInput[]
    connectOrCreate?: ShelfStockCreateOrConnectWithoutVariantInput | ShelfStockCreateOrConnectWithoutVariantInput[]
    createMany?: ShelfStockCreateManyVariantInputEnvelope
    connect?: ShelfStockWhereUniqueInput | ShelfStockWhereUniqueInput[]
  }

  export type PackagedStockCreateNestedManyWithoutVariantInput = {
    create?: XOR<PackagedStockCreateWithoutVariantInput, PackagedStockUncheckedCreateWithoutVariantInput> | PackagedStockCreateWithoutVariantInput[] | PackagedStockUncheckedCreateWithoutVariantInput[]
    connectOrCreate?: PackagedStockCreateOrConnectWithoutVariantInput | PackagedStockCreateOrConnectWithoutVariantInput[]
    createMany?: PackagedStockCreateManyVariantInputEnvelope
    connect?: PackagedStockWhereUniqueInput | PackagedStockWhereUniqueInput[]
  }

  export type ShipmentLineCreateNestedManyWithoutVariantInput = {
    create?: XOR<ShipmentLineCreateWithoutVariantInput, ShipmentLineUncheckedCreateWithoutVariantInput> | ShipmentLineCreateWithoutVariantInput[] | ShipmentLineUncheckedCreateWithoutVariantInput[]
    connectOrCreate?: ShipmentLineCreateOrConnectWithoutVariantInput | ShipmentLineCreateOrConnectWithoutVariantInput[]
    createMany?: ShipmentLineCreateManyVariantInputEnvelope
    connect?: ShipmentLineWhereUniqueInput | ShipmentLineWhereUniqueInput[]
  }

  export type InventoryMovementCreateNestedManyWithoutVariantInput = {
    create?: XOR<InventoryMovementCreateWithoutVariantInput, InventoryMovementUncheckedCreateWithoutVariantInput> | InventoryMovementCreateWithoutVariantInput[] | InventoryMovementUncheckedCreateWithoutVariantInput[]
    connectOrCreate?: InventoryMovementCreateOrConnectWithoutVariantInput | InventoryMovementCreateOrConnectWithoutVariantInput[]
    createMany?: InventoryMovementCreateManyVariantInputEnvelope
    connect?: InventoryMovementWhereUniqueInput | InventoryMovementWhereUniqueInput[]
  }

  export type InventoryReservationCreateNestedManyWithoutVariantInput = {
    create?: XOR<InventoryReservationCreateWithoutVariantInput, InventoryReservationUncheckedCreateWithoutVariantInput> | InventoryReservationCreateWithoutVariantInput[] | InventoryReservationUncheckedCreateWithoutVariantInput[]
    connectOrCreate?: InventoryReservationCreateOrConnectWithoutVariantInput | InventoryReservationCreateOrConnectWithoutVariantInput[]
    createMany?: InventoryReservationCreateManyVariantInputEnvelope
    connect?: InventoryReservationWhereUniqueInput | InventoryReservationWhereUniqueInput[]
  }

  export type ShelfStockUncheckedCreateNestedManyWithoutVariantInput = {
    create?: XOR<ShelfStockCreateWithoutVariantInput, ShelfStockUncheckedCreateWithoutVariantInput> | ShelfStockCreateWithoutVariantInput[] | ShelfStockUncheckedCreateWithoutVariantInput[]
    connectOrCreate?: ShelfStockCreateOrConnectWithoutVariantInput | ShelfStockCreateOrConnectWithoutVariantInput[]
    createMany?: ShelfStockCreateManyVariantInputEnvelope
    connect?: ShelfStockWhereUniqueInput | ShelfStockWhereUniqueInput[]
  }

  export type PackagedStockUncheckedCreateNestedManyWithoutVariantInput = {
    create?: XOR<PackagedStockCreateWithoutVariantInput, PackagedStockUncheckedCreateWithoutVariantInput> | PackagedStockCreateWithoutVariantInput[] | PackagedStockUncheckedCreateWithoutVariantInput[]
    connectOrCreate?: PackagedStockCreateOrConnectWithoutVariantInput | PackagedStockCreateOrConnectWithoutVariantInput[]
    createMany?: PackagedStockCreateManyVariantInputEnvelope
    connect?: PackagedStockWhereUniqueInput | PackagedStockWhereUniqueInput[]
  }

  export type ShipmentLineUncheckedCreateNestedManyWithoutVariantInput = {
    create?: XOR<ShipmentLineCreateWithoutVariantInput, ShipmentLineUncheckedCreateWithoutVariantInput> | ShipmentLineCreateWithoutVariantInput[] | ShipmentLineUncheckedCreateWithoutVariantInput[]
    connectOrCreate?: ShipmentLineCreateOrConnectWithoutVariantInput | ShipmentLineCreateOrConnectWithoutVariantInput[]
    createMany?: ShipmentLineCreateManyVariantInputEnvelope
    connect?: ShipmentLineWhereUniqueInput | ShipmentLineWhereUniqueInput[]
  }

  export type InventoryMovementUncheckedCreateNestedManyWithoutVariantInput = {
    create?: XOR<InventoryMovementCreateWithoutVariantInput, InventoryMovementUncheckedCreateWithoutVariantInput> | InventoryMovementCreateWithoutVariantInput[] | InventoryMovementUncheckedCreateWithoutVariantInput[]
    connectOrCreate?: InventoryMovementCreateOrConnectWithoutVariantInput | InventoryMovementCreateOrConnectWithoutVariantInput[]
    createMany?: InventoryMovementCreateManyVariantInputEnvelope
    connect?: InventoryMovementWhereUniqueInput | InventoryMovementWhereUniqueInput[]
  }

  export type InventoryReservationUncheckedCreateNestedManyWithoutVariantInput = {
    create?: XOR<InventoryReservationCreateWithoutVariantInput, InventoryReservationUncheckedCreateWithoutVariantInput> | InventoryReservationCreateWithoutVariantInput[] | InventoryReservationUncheckedCreateWithoutVariantInput[]
    connectOrCreate?: InventoryReservationCreateOrConnectWithoutVariantInput | InventoryReservationCreateOrConnectWithoutVariantInput[]
    createMany?: InventoryReservationCreateManyVariantInputEnvelope
    connect?: InventoryReservationWhereUniqueInput | InventoryReservationWhereUniqueInput[]
  }

  export type DecimalFieldUpdateOperationsInput = {
    set?: Decimal | DecimalJsLike | number | string
    increment?: Decimal | DecimalJsLike | number | string
    decrement?: Decimal | DecimalJsLike | number | string
    multiply?: Decimal | DecimalJsLike | number | string
    divide?: Decimal | DecimalJsLike | number | string
  }

  export type ProductUpdateOneRequiredWithoutVariantsNestedInput = {
    create?: XOR<ProductCreateWithoutVariantsInput, ProductUncheckedCreateWithoutVariantsInput>
    connectOrCreate?: ProductCreateOrConnectWithoutVariantsInput
    upsert?: ProductUpsertWithoutVariantsInput
    connect?: ProductWhereUniqueInput
    update?: XOR<XOR<ProductUpdateToOneWithWhereWithoutVariantsInput, ProductUpdateWithoutVariantsInput>, ProductUncheckedUpdateWithoutVariantsInput>
  }

  export type ShelfStockUpdateManyWithoutVariantNestedInput = {
    create?: XOR<ShelfStockCreateWithoutVariantInput, ShelfStockUncheckedCreateWithoutVariantInput> | ShelfStockCreateWithoutVariantInput[] | ShelfStockUncheckedCreateWithoutVariantInput[]
    connectOrCreate?: ShelfStockCreateOrConnectWithoutVariantInput | ShelfStockCreateOrConnectWithoutVariantInput[]
    upsert?: ShelfStockUpsertWithWhereUniqueWithoutVariantInput | ShelfStockUpsertWithWhereUniqueWithoutVariantInput[]
    createMany?: ShelfStockCreateManyVariantInputEnvelope
    set?: ShelfStockWhereUniqueInput | ShelfStockWhereUniqueInput[]
    disconnect?: ShelfStockWhereUniqueInput | ShelfStockWhereUniqueInput[]
    delete?: ShelfStockWhereUniqueInput | ShelfStockWhereUniqueInput[]
    connect?: ShelfStockWhereUniqueInput | ShelfStockWhereUniqueInput[]
    update?: ShelfStockUpdateWithWhereUniqueWithoutVariantInput | ShelfStockUpdateWithWhereUniqueWithoutVariantInput[]
    updateMany?: ShelfStockUpdateManyWithWhereWithoutVariantInput | ShelfStockUpdateManyWithWhereWithoutVariantInput[]
    deleteMany?: ShelfStockScalarWhereInput | ShelfStockScalarWhereInput[]
  }

  export type PackagedStockUpdateManyWithoutVariantNestedInput = {
    create?: XOR<PackagedStockCreateWithoutVariantInput, PackagedStockUncheckedCreateWithoutVariantInput> | PackagedStockCreateWithoutVariantInput[] | PackagedStockUncheckedCreateWithoutVariantInput[]
    connectOrCreate?: PackagedStockCreateOrConnectWithoutVariantInput | PackagedStockCreateOrConnectWithoutVariantInput[]
    upsert?: PackagedStockUpsertWithWhereUniqueWithoutVariantInput | PackagedStockUpsertWithWhereUniqueWithoutVariantInput[]
    createMany?: PackagedStockCreateManyVariantInputEnvelope
    set?: PackagedStockWhereUniqueInput | PackagedStockWhereUniqueInput[]
    disconnect?: PackagedStockWhereUniqueInput | PackagedStockWhereUniqueInput[]
    delete?: PackagedStockWhereUniqueInput | PackagedStockWhereUniqueInput[]
    connect?: PackagedStockWhereUniqueInput | PackagedStockWhereUniqueInput[]
    update?: PackagedStockUpdateWithWhereUniqueWithoutVariantInput | PackagedStockUpdateWithWhereUniqueWithoutVariantInput[]
    updateMany?: PackagedStockUpdateManyWithWhereWithoutVariantInput | PackagedStockUpdateManyWithWhereWithoutVariantInput[]
    deleteMany?: PackagedStockScalarWhereInput | PackagedStockScalarWhereInput[]
  }

  export type ShipmentLineUpdateManyWithoutVariantNestedInput = {
    create?: XOR<ShipmentLineCreateWithoutVariantInput, ShipmentLineUncheckedCreateWithoutVariantInput> | ShipmentLineCreateWithoutVariantInput[] | ShipmentLineUncheckedCreateWithoutVariantInput[]
    connectOrCreate?: ShipmentLineCreateOrConnectWithoutVariantInput | ShipmentLineCreateOrConnectWithoutVariantInput[]
    upsert?: ShipmentLineUpsertWithWhereUniqueWithoutVariantInput | ShipmentLineUpsertWithWhereUniqueWithoutVariantInput[]
    createMany?: ShipmentLineCreateManyVariantInputEnvelope
    set?: ShipmentLineWhereUniqueInput | ShipmentLineWhereUniqueInput[]
    disconnect?: ShipmentLineWhereUniqueInput | ShipmentLineWhereUniqueInput[]
    delete?: ShipmentLineWhereUniqueInput | ShipmentLineWhereUniqueInput[]
    connect?: ShipmentLineWhereUniqueInput | ShipmentLineWhereUniqueInput[]
    update?: ShipmentLineUpdateWithWhereUniqueWithoutVariantInput | ShipmentLineUpdateWithWhereUniqueWithoutVariantInput[]
    updateMany?: ShipmentLineUpdateManyWithWhereWithoutVariantInput | ShipmentLineUpdateManyWithWhereWithoutVariantInput[]
    deleteMany?: ShipmentLineScalarWhereInput | ShipmentLineScalarWhereInput[]
  }

  export type InventoryMovementUpdateManyWithoutVariantNestedInput = {
    create?: XOR<InventoryMovementCreateWithoutVariantInput, InventoryMovementUncheckedCreateWithoutVariantInput> | InventoryMovementCreateWithoutVariantInput[] | InventoryMovementUncheckedCreateWithoutVariantInput[]
    connectOrCreate?: InventoryMovementCreateOrConnectWithoutVariantInput | InventoryMovementCreateOrConnectWithoutVariantInput[]
    upsert?: InventoryMovementUpsertWithWhereUniqueWithoutVariantInput | InventoryMovementUpsertWithWhereUniqueWithoutVariantInput[]
    createMany?: InventoryMovementCreateManyVariantInputEnvelope
    set?: InventoryMovementWhereUniqueInput | InventoryMovementWhereUniqueInput[]
    disconnect?: InventoryMovementWhereUniqueInput | InventoryMovementWhereUniqueInput[]
    delete?: InventoryMovementWhereUniqueInput | InventoryMovementWhereUniqueInput[]
    connect?: InventoryMovementWhereUniqueInput | InventoryMovementWhereUniqueInput[]
    update?: InventoryMovementUpdateWithWhereUniqueWithoutVariantInput | InventoryMovementUpdateWithWhereUniqueWithoutVariantInput[]
    updateMany?: InventoryMovementUpdateManyWithWhereWithoutVariantInput | InventoryMovementUpdateManyWithWhereWithoutVariantInput[]
    deleteMany?: InventoryMovementScalarWhereInput | InventoryMovementScalarWhereInput[]
  }

  export type InventoryReservationUpdateManyWithoutVariantNestedInput = {
    create?: XOR<InventoryReservationCreateWithoutVariantInput, InventoryReservationUncheckedCreateWithoutVariantInput> | InventoryReservationCreateWithoutVariantInput[] | InventoryReservationUncheckedCreateWithoutVariantInput[]
    connectOrCreate?: InventoryReservationCreateOrConnectWithoutVariantInput | InventoryReservationCreateOrConnectWithoutVariantInput[]
    upsert?: InventoryReservationUpsertWithWhereUniqueWithoutVariantInput | InventoryReservationUpsertWithWhereUniqueWithoutVariantInput[]
    createMany?: InventoryReservationCreateManyVariantInputEnvelope
    set?: InventoryReservationWhereUniqueInput | InventoryReservationWhereUniqueInput[]
    disconnect?: InventoryReservationWhereUniqueInput | InventoryReservationWhereUniqueInput[]
    delete?: InventoryReservationWhereUniqueInput | InventoryReservationWhereUniqueInput[]
    connect?: InventoryReservationWhereUniqueInput | InventoryReservationWhereUniqueInput[]
    update?: InventoryReservationUpdateWithWhereUniqueWithoutVariantInput | InventoryReservationUpdateWithWhereUniqueWithoutVariantInput[]
    updateMany?: InventoryReservationUpdateManyWithWhereWithoutVariantInput | InventoryReservationUpdateManyWithWhereWithoutVariantInput[]
    deleteMany?: InventoryReservationScalarWhereInput | InventoryReservationScalarWhereInput[]
  }

  export type ShelfStockUncheckedUpdateManyWithoutVariantNestedInput = {
    create?: XOR<ShelfStockCreateWithoutVariantInput, ShelfStockUncheckedCreateWithoutVariantInput> | ShelfStockCreateWithoutVariantInput[] | ShelfStockUncheckedCreateWithoutVariantInput[]
    connectOrCreate?: ShelfStockCreateOrConnectWithoutVariantInput | ShelfStockCreateOrConnectWithoutVariantInput[]
    upsert?: ShelfStockUpsertWithWhereUniqueWithoutVariantInput | ShelfStockUpsertWithWhereUniqueWithoutVariantInput[]
    createMany?: ShelfStockCreateManyVariantInputEnvelope
    set?: ShelfStockWhereUniqueInput | ShelfStockWhereUniqueInput[]
    disconnect?: ShelfStockWhereUniqueInput | ShelfStockWhereUniqueInput[]
    delete?: ShelfStockWhereUniqueInput | ShelfStockWhereUniqueInput[]
    connect?: ShelfStockWhereUniqueInput | ShelfStockWhereUniqueInput[]
    update?: ShelfStockUpdateWithWhereUniqueWithoutVariantInput | ShelfStockUpdateWithWhereUniqueWithoutVariantInput[]
    updateMany?: ShelfStockUpdateManyWithWhereWithoutVariantInput | ShelfStockUpdateManyWithWhereWithoutVariantInput[]
    deleteMany?: ShelfStockScalarWhereInput | ShelfStockScalarWhereInput[]
  }

  export type PackagedStockUncheckedUpdateManyWithoutVariantNestedInput = {
    create?: XOR<PackagedStockCreateWithoutVariantInput, PackagedStockUncheckedCreateWithoutVariantInput> | PackagedStockCreateWithoutVariantInput[] | PackagedStockUncheckedCreateWithoutVariantInput[]
    connectOrCreate?: PackagedStockCreateOrConnectWithoutVariantInput | PackagedStockCreateOrConnectWithoutVariantInput[]
    upsert?: PackagedStockUpsertWithWhereUniqueWithoutVariantInput | PackagedStockUpsertWithWhereUniqueWithoutVariantInput[]
    createMany?: PackagedStockCreateManyVariantInputEnvelope
    set?: PackagedStockWhereUniqueInput | PackagedStockWhereUniqueInput[]
    disconnect?: PackagedStockWhereUniqueInput | PackagedStockWhereUniqueInput[]
    delete?: PackagedStockWhereUniqueInput | PackagedStockWhereUniqueInput[]
    connect?: PackagedStockWhereUniqueInput | PackagedStockWhereUniqueInput[]
    update?: PackagedStockUpdateWithWhereUniqueWithoutVariantInput | PackagedStockUpdateWithWhereUniqueWithoutVariantInput[]
    updateMany?: PackagedStockUpdateManyWithWhereWithoutVariantInput | PackagedStockUpdateManyWithWhereWithoutVariantInput[]
    deleteMany?: PackagedStockScalarWhereInput | PackagedStockScalarWhereInput[]
  }

  export type ShipmentLineUncheckedUpdateManyWithoutVariantNestedInput = {
    create?: XOR<ShipmentLineCreateWithoutVariantInput, ShipmentLineUncheckedCreateWithoutVariantInput> | ShipmentLineCreateWithoutVariantInput[] | ShipmentLineUncheckedCreateWithoutVariantInput[]
    connectOrCreate?: ShipmentLineCreateOrConnectWithoutVariantInput | ShipmentLineCreateOrConnectWithoutVariantInput[]
    upsert?: ShipmentLineUpsertWithWhereUniqueWithoutVariantInput | ShipmentLineUpsertWithWhereUniqueWithoutVariantInput[]
    createMany?: ShipmentLineCreateManyVariantInputEnvelope
    set?: ShipmentLineWhereUniqueInput | ShipmentLineWhereUniqueInput[]
    disconnect?: ShipmentLineWhereUniqueInput | ShipmentLineWhereUniqueInput[]
    delete?: ShipmentLineWhereUniqueInput | ShipmentLineWhereUniqueInput[]
    connect?: ShipmentLineWhereUniqueInput | ShipmentLineWhereUniqueInput[]
    update?: ShipmentLineUpdateWithWhereUniqueWithoutVariantInput | ShipmentLineUpdateWithWhereUniqueWithoutVariantInput[]
    updateMany?: ShipmentLineUpdateManyWithWhereWithoutVariantInput | ShipmentLineUpdateManyWithWhereWithoutVariantInput[]
    deleteMany?: ShipmentLineScalarWhereInput | ShipmentLineScalarWhereInput[]
  }

  export type InventoryMovementUncheckedUpdateManyWithoutVariantNestedInput = {
    create?: XOR<InventoryMovementCreateWithoutVariantInput, InventoryMovementUncheckedCreateWithoutVariantInput> | InventoryMovementCreateWithoutVariantInput[] | InventoryMovementUncheckedCreateWithoutVariantInput[]
    connectOrCreate?: InventoryMovementCreateOrConnectWithoutVariantInput | InventoryMovementCreateOrConnectWithoutVariantInput[]
    upsert?: InventoryMovementUpsertWithWhereUniqueWithoutVariantInput | InventoryMovementUpsertWithWhereUniqueWithoutVariantInput[]
    createMany?: InventoryMovementCreateManyVariantInputEnvelope
    set?: InventoryMovementWhereUniqueInput | InventoryMovementWhereUniqueInput[]
    disconnect?: InventoryMovementWhereUniqueInput | InventoryMovementWhereUniqueInput[]
    delete?: InventoryMovementWhereUniqueInput | InventoryMovementWhereUniqueInput[]
    connect?: InventoryMovementWhereUniqueInput | InventoryMovementWhereUniqueInput[]
    update?: InventoryMovementUpdateWithWhereUniqueWithoutVariantInput | InventoryMovementUpdateWithWhereUniqueWithoutVariantInput[]
    updateMany?: InventoryMovementUpdateManyWithWhereWithoutVariantInput | InventoryMovementUpdateManyWithWhereWithoutVariantInput[]
    deleteMany?: InventoryMovementScalarWhereInput | InventoryMovementScalarWhereInput[]
  }

  export type InventoryReservationUncheckedUpdateManyWithoutVariantNestedInput = {
    create?: XOR<InventoryReservationCreateWithoutVariantInput, InventoryReservationUncheckedCreateWithoutVariantInput> | InventoryReservationCreateWithoutVariantInput[] | InventoryReservationUncheckedCreateWithoutVariantInput[]
    connectOrCreate?: InventoryReservationCreateOrConnectWithoutVariantInput | InventoryReservationCreateOrConnectWithoutVariantInput[]
    upsert?: InventoryReservationUpsertWithWhereUniqueWithoutVariantInput | InventoryReservationUpsertWithWhereUniqueWithoutVariantInput[]
    createMany?: InventoryReservationCreateManyVariantInputEnvelope
    set?: InventoryReservationWhereUniqueInput | InventoryReservationWhereUniqueInput[]
    disconnect?: InventoryReservationWhereUniqueInput | InventoryReservationWhereUniqueInput[]
    delete?: InventoryReservationWhereUniqueInput | InventoryReservationWhereUniqueInput[]
    connect?: InventoryReservationWhereUniqueInput | InventoryReservationWhereUniqueInput[]
    update?: InventoryReservationUpdateWithWhereUniqueWithoutVariantInput | InventoryReservationUpdateWithWhereUniqueWithoutVariantInput[]
    updateMany?: InventoryReservationUpdateManyWithWhereWithoutVariantInput | InventoryReservationUpdateManyWithWhereWithoutVariantInput[]
    deleteMany?: InventoryReservationScalarWhereInput | InventoryReservationScalarWhereInput[]
  }

  export type ProductCreateNestedOneWithoutPackagingUnitsInput = {
    create?: XOR<ProductCreateWithoutPackagingUnitsInput, ProductUncheckedCreateWithoutPackagingUnitsInput>
    connectOrCreate?: ProductCreateOrConnectWithoutPackagingUnitsInput
    connect?: ProductWhereUniqueInput
  }

  export type PackagingUnitCreateNestedOneWithoutChildUnitsInput = {
    create?: XOR<PackagingUnitCreateWithoutChildUnitsInput, PackagingUnitUncheckedCreateWithoutChildUnitsInput>
    connectOrCreate?: PackagingUnitCreateOrConnectWithoutChildUnitsInput
    connect?: PackagingUnitWhereUniqueInput
  }

  export type PackagingUnitCreateNestedManyWithoutContainsUnitInput = {
    create?: XOR<PackagingUnitCreateWithoutContainsUnitInput, PackagingUnitUncheckedCreateWithoutContainsUnitInput> | PackagingUnitCreateWithoutContainsUnitInput[] | PackagingUnitUncheckedCreateWithoutContainsUnitInput[]
    connectOrCreate?: PackagingUnitCreateOrConnectWithoutContainsUnitInput | PackagingUnitCreateOrConnectWithoutContainsUnitInput[]
    createMany?: PackagingUnitCreateManyContainsUnitInputEnvelope
    connect?: PackagingUnitWhereUniqueInput | PackagingUnitWhereUniqueInput[]
  }

  export type PackagedStockCreateNestedManyWithoutUnitInput = {
    create?: XOR<PackagedStockCreateWithoutUnitInput, PackagedStockUncheckedCreateWithoutUnitInput> | PackagedStockCreateWithoutUnitInput[] | PackagedStockUncheckedCreateWithoutUnitInput[]
    connectOrCreate?: PackagedStockCreateOrConnectWithoutUnitInput | PackagedStockCreateOrConnectWithoutUnitInput[]
    createMany?: PackagedStockCreateManyUnitInputEnvelope
    connect?: PackagedStockWhereUniqueInput | PackagedStockWhereUniqueInput[]
  }

  export type ShipmentCreateNestedManyWithoutPackagingUnitInput = {
    create?: XOR<ShipmentCreateWithoutPackagingUnitInput, ShipmentUncheckedCreateWithoutPackagingUnitInput> | ShipmentCreateWithoutPackagingUnitInput[] | ShipmentUncheckedCreateWithoutPackagingUnitInput[]
    connectOrCreate?: ShipmentCreateOrConnectWithoutPackagingUnitInput | ShipmentCreateOrConnectWithoutPackagingUnitInput[]
    createMany?: ShipmentCreateManyPackagingUnitInputEnvelope
    connect?: ShipmentWhereUniqueInput | ShipmentWhereUniqueInput[]
  }

  export type PackagingUnitUncheckedCreateNestedManyWithoutContainsUnitInput = {
    create?: XOR<PackagingUnitCreateWithoutContainsUnitInput, PackagingUnitUncheckedCreateWithoutContainsUnitInput> | PackagingUnitCreateWithoutContainsUnitInput[] | PackagingUnitUncheckedCreateWithoutContainsUnitInput[]
    connectOrCreate?: PackagingUnitCreateOrConnectWithoutContainsUnitInput | PackagingUnitCreateOrConnectWithoutContainsUnitInput[]
    createMany?: PackagingUnitCreateManyContainsUnitInputEnvelope
    connect?: PackagingUnitWhereUniqueInput | PackagingUnitWhereUniqueInput[]
  }

  export type PackagedStockUncheckedCreateNestedManyWithoutUnitInput = {
    create?: XOR<PackagedStockCreateWithoutUnitInput, PackagedStockUncheckedCreateWithoutUnitInput> | PackagedStockCreateWithoutUnitInput[] | PackagedStockUncheckedCreateWithoutUnitInput[]
    connectOrCreate?: PackagedStockCreateOrConnectWithoutUnitInput | PackagedStockCreateOrConnectWithoutUnitInput[]
    createMany?: PackagedStockCreateManyUnitInputEnvelope
    connect?: PackagedStockWhereUniqueInput | PackagedStockWhereUniqueInput[]
  }

  export type ShipmentUncheckedCreateNestedManyWithoutPackagingUnitInput = {
    create?: XOR<ShipmentCreateWithoutPackagingUnitInput, ShipmentUncheckedCreateWithoutPackagingUnitInput> | ShipmentCreateWithoutPackagingUnitInput[] | ShipmentUncheckedCreateWithoutPackagingUnitInput[]
    connectOrCreate?: ShipmentCreateOrConnectWithoutPackagingUnitInput | ShipmentCreateOrConnectWithoutPackagingUnitInput[]
    createMany?: ShipmentCreateManyPackagingUnitInputEnvelope
    connect?: ShipmentWhereUniqueInput | ShipmentWhereUniqueInput[]
  }

  export type EnumPackagingUnitTypeFieldUpdateOperationsInput = {
    set?: $Enums.PackagingUnitType
  }

  export type IntFieldUpdateOperationsInput = {
    set?: number
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type ProductUpdateOneRequiredWithoutPackagingUnitsNestedInput = {
    create?: XOR<ProductCreateWithoutPackagingUnitsInput, ProductUncheckedCreateWithoutPackagingUnitsInput>
    connectOrCreate?: ProductCreateOrConnectWithoutPackagingUnitsInput
    upsert?: ProductUpsertWithoutPackagingUnitsInput
    connect?: ProductWhereUniqueInput
    update?: XOR<XOR<ProductUpdateToOneWithWhereWithoutPackagingUnitsInput, ProductUpdateWithoutPackagingUnitsInput>, ProductUncheckedUpdateWithoutPackagingUnitsInput>
  }

  export type PackagingUnitUpdateOneWithoutChildUnitsNestedInput = {
    create?: XOR<PackagingUnitCreateWithoutChildUnitsInput, PackagingUnitUncheckedCreateWithoutChildUnitsInput>
    connectOrCreate?: PackagingUnitCreateOrConnectWithoutChildUnitsInput
    upsert?: PackagingUnitUpsertWithoutChildUnitsInput
    disconnect?: PackagingUnitWhereInput | boolean
    delete?: PackagingUnitWhereInput | boolean
    connect?: PackagingUnitWhereUniqueInput
    update?: XOR<XOR<PackagingUnitUpdateToOneWithWhereWithoutChildUnitsInput, PackagingUnitUpdateWithoutChildUnitsInput>, PackagingUnitUncheckedUpdateWithoutChildUnitsInput>
  }

  export type PackagingUnitUpdateManyWithoutContainsUnitNestedInput = {
    create?: XOR<PackagingUnitCreateWithoutContainsUnitInput, PackagingUnitUncheckedCreateWithoutContainsUnitInput> | PackagingUnitCreateWithoutContainsUnitInput[] | PackagingUnitUncheckedCreateWithoutContainsUnitInput[]
    connectOrCreate?: PackagingUnitCreateOrConnectWithoutContainsUnitInput | PackagingUnitCreateOrConnectWithoutContainsUnitInput[]
    upsert?: PackagingUnitUpsertWithWhereUniqueWithoutContainsUnitInput | PackagingUnitUpsertWithWhereUniqueWithoutContainsUnitInput[]
    createMany?: PackagingUnitCreateManyContainsUnitInputEnvelope
    set?: PackagingUnitWhereUniqueInput | PackagingUnitWhereUniqueInput[]
    disconnect?: PackagingUnitWhereUniqueInput | PackagingUnitWhereUniqueInput[]
    delete?: PackagingUnitWhereUniqueInput | PackagingUnitWhereUniqueInput[]
    connect?: PackagingUnitWhereUniqueInput | PackagingUnitWhereUniqueInput[]
    update?: PackagingUnitUpdateWithWhereUniqueWithoutContainsUnitInput | PackagingUnitUpdateWithWhereUniqueWithoutContainsUnitInput[]
    updateMany?: PackagingUnitUpdateManyWithWhereWithoutContainsUnitInput | PackagingUnitUpdateManyWithWhereWithoutContainsUnitInput[]
    deleteMany?: PackagingUnitScalarWhereInput | PackagingUnitScalarWhereInput[]
  }

  export type PackagedStockUpdateManyWithoutUnitNestedInput = {
    create?: XOR<PackagedStockCreateWithoutUnitInput, PackagedStockUncheckedCreateWithoutUnitInput> | PackagedStockCreateWithoutUnitInput[] | PackagedStockUncheckedCreateWithoutUnitInput[]
    connectOrCreate?: PackagedStockCreateOrConnectWithoutUnitInput | PackagedStockCreateOrConnectWithoutUnitInput[]
    upsert?: PackagedStockUpsertWithWhereUniqueWithoutUnitInput | PackagedStockUpsertWithWhereUniqueWithoutUnitInput[]
    createMany?: PackagedStockCreateManyUnitInputEnvelope
    set?: PackagedStockWhereUniqueInput | PackagedStockWhereUniqueInput[]
    disconnect?: PackagedStockWhereUniqueInput | PackagedStockWhereUniqueInput[]
    delete?: PackagedStockWhereUniqueInput | PackagedStockWhereUniqueInput[]
    connect?: PackagedStockWhereUniqueInput | PackagedStockWhereUniqueInput[]
    update?: PackagedStockUpdateWithWhereUniqueWithoutUnitInput | PackagedStockUpdateWithWhereUniqueWithoutUnitInput[]
    updateMany?: PackagedStockUpdateManyWithWhereWithoutUnitInput | PackagedStockUpdateManyWithWhereWithoutUnitInput[]
    deleteMany?: PackagedStockScalarWhereInput | PackagedStockScalarWhereInput[]
  }

  export type ShipmentUpdateManyWithoutPackagingUnitNestedInput = {
    create?: XOR<ShipmentCreateWithoutPackagingUnitInput, ShipmentUncheckedCreateWithoutPackagingUnitInput> | ShipmentCreateWithoutPackagingUnitInput[] | ShipmentUncheckedCreateWithoutPackagingUnitInput[]
    connectOrCreate?: ShipmentCreateOrConnectWithoutPackagingUnitInput | ShipmentCreateOrConnectWithoutPackagingUnitInput[]
    upsert?: ShipmentUpsertWithWhereUniqueWithoutPackagingUnitInput | ShipmentUpsertWithWhereUniqueWithoutPackagingUnitInput[]
    createMany?: ShipmentCreateManyPackagingUnitInputEnvelope
    set?: ShipmentWhereUniqueInput | ShipmentWhereUniqueInput[]
    disconnect?: ShipmentWhereUniqueInput | ShipmentWhereUniqueInput[]
    delete?: ShipmentWhereUniqueInput | ShipmentWhereUniqueInput[]
    connect?: ShipmentWhereUniqueInput | ShipmentWhereUniqueInput[]
    update?: ShipmentUpdateWithWhereUniqueWithoutPackagingUnitInput | ShipmentUpdateWithWhereUniqueWithoutPackagingUnitInput[]
    updateMany?: ShipmentUpdateManyWithWhereWithoutPackagingUnitInput | ShipmentUpdateManyWithWhereWithoutPackagingUnitInput[]
    deleteMany?: ShipmentScalarWhereInput | ShipmentScalarWhereInput[]
  }

  export type PackagingUnitUncheckedUpdateManyWithoutContainsUnitNestedInput = {
    create?: XOR<PackagingUnitCreateWithoutContainsUnitInput, PackagingUnitUncheckedCreateWithoutContainsUnitInput> | PackagingUnitCreateWithoutContainsUnitInput[] | PackagingUnitUncheckedCreateWithoutContainsUnitInput[]
    connectOrCreate?: PackagingUnitCreateOrConnectWithoutContainsUnitInput | PackagingUnitCreateOrConnectWithoutContainsUnitInput[]
    upsert?: PackagingUnitUpsertWithWhereUniqueWithoutContainsUnitInput | PackagingUnitUpsertWithWhereUniqueWithoutContainsUnitInput[]
    createMany?: PackagingUnitCreateManyContainsUnitInputEnvelope
    set?: PackagingUnitWhereUniqueInput | PackagingUnitWhereUniqueInput[]
    disconnect?: PackagingUnitWhereUniqueInput | PackagingUnitWhereUniqueInput[]
    delete?: PackagingUnitWhereUniqueInput | PackagingUnitWhereUniqueInput[]
    connect?: PackagingUnitWhereUniqueInput | PackagingUnitWhereUniqueInput[]
    update?: PackagingUnitUpdateWithWhereUniqueWithoutContainsUnitInput | PackagingUnitUpdateWithWhereUniqueWithoutContainsUnitInput[]
    updateMany?: PackagingUnitUpdateManyWithWhereWithoutContainsUnitInput | PackagingUnitUpdateManyWithWhereWithoutContainsUnitInput[]
    deleteMany?: PackagingUnitScalarWhereInput | PackagingUnitScalarWhereInput[]
  }

  export type PackagedStockUncheckedUpdateManyWithoutUnitNestedInput = {
    create?: XOR<PackagedStockCreateWithoutUnitInput, PackagedStockUncheckedCreateWithoutUnitInput> | PackagedStockCreateWithoutUnitInput[] | PackagedStockUncheckedCreateWithoutUnitInput[]
    connectOrCreate?: PackagedStockCreateOrConnectWithoutUnitInput | PackagedStockCreateOrConnectWithoutUnitInput[]
    upsert?: PackagedStockUpsertWithWhereUniqueWithoutUnitInput | PackagedStockUpsertWithWhereUniqueWithoutUnitInput[]
    createMany?: PackagedStockCreateManyUnitInputEnvelope
    set?: PackagedStockWhereUniqueInput | PackagedStockWhereUniqueInput[]
    disconnect?: PackagedStockWhereUniqueInput | PackagedStockWhereUniqueInput[]
    delete?: PackagedStockWhereUniqueInput | PackagedStockWhereUniqueInput[]
    connect?: PackagedStockWhereUniqueInput | PackagedStockWhereUniqueInput[]
    update?: PackagedStockUpdateWithWhereUniqueWithoutUnitInput | PackagedStockUpdateWithWhereUniqueWithoutUnitInput[]
    updateMany?: PackagedStockUpdateManyWithWhereWithoutUnitInput | PackagedStockUpdateManyWithWhereWithoutUnitInput[]
    deleteMany?: PackagedStockScalarWhereInput | PackagedStockScalarWhereInput[]
  }

  export type ShipmentUncheckedUpdateManyWithoutPackagingUnitNestedInput = {
    create?: XOR<ShipmentCreateWithoutPackagingUnitInput, ShipmentUncheckedCreateWithoutPackagingUnitInput> | ShipmentCreateWithoutPackagingUnitInput[] | ShipmentUncheckedCreateWithoutPackagingUnitInput[]
    connectOrCreate?: ShipmentCreateOrConnectWithoutPackagingUnitInput | ShipmentCreateOrConnectWithoutPackagingUnitInput[]
    upsert?: ShipmentUpsertWithWhereUniqueWithoutPackagingUnitInput | ShipmentUpsertWithWhereUniqueWithoutPackagingUnitInput[]
    createMany?: ShipmentCreateManyPackagingUnitInputEnvelope
    set?: ShipmentWhereUniqueInput | ShipmentWhereUniqueInput[]
    disconnect?: ShipmentWhereUniqueInput | ShipmentWhereUniqueInput[]
    delete?: ShipmentWhereUniqueInput | ShipmentWhereUniqueInput[]
    connect?: ShipmentWhereUniqueInput | ShipmentWhereUniqueInput[]
    update?: ShipmentUpdateWithWhereUniqueWithoutPackagingUnitInput | ShipmentUpdateWithWhereUniqueWithoutPackagingUnitInput[]
    updateMany?: ShipmentUpdateManyWithWhereWithoutPackagingUnitInput | ShipmentUpdateManyWithWhereWithoutPackagingUnitInput[]
    deleteMany?: ShipmentScalarWhereInput | ShipmentScalarWhereInput[]
  }

  export type PackagedStockCreateNestedManyWithoutLocationInput = {
    create?: XOR<PackagedStockCreateWithoutLocationInput, PackagedStockUncheckedCreateWithoutLocationInput> | PackagedStockCreateWithoutLocationInput[] | PackagedStockUncheckedCreateWithoutLocationInput[]
    connectOrCreate?: PackagedStockCreateOrConnectWithoutLocationInput | PackagedStockCreateOrConnectWithoutLocationInput[]
    createMany?: PackagedStockCreateManyLocationInputEnvelope
    connect?: PackagedStockWhereUniqueInput | PackagedStockWhereUniqueInput[]
  }

  export type ShelfStockCreateNestedManyWithoutLocationInput = {
    create?: XOR<ShelfStockCreateWithoutLocationInput, ShelfStockUncheckedCreateWithoutLocationInput> | ShelfStockCreateWithoutLocationInput[] | ShelfStockUncheckedCreateWithoutLocationInput[]
    connectOrCreate?: ShelfStockCreateOrConnectWithoutLocationInput | ShelfStockCreateOrConnectWithoutLocationInput[]
    createMany?: ShelfStockCreateManyLocationInputEnvelope
    connect?: ShelfStockWhereUniqueInput | ShelfStockWhereUniqueInput[]
  }

  export type ShipmentCreateNestedManyWithoutLocationInput = {
    create?: XOR<ShipmentCreateWithoutLocationInput, ShipmentUncheckedCreateWithoutLocationInput> | ShipmentCreateWithoutLocationInput[] | ShipmentUncheckedCreateWithoutLocationInput[]
    connectOrCreate?: ShipmentCreateOrConnectWithoutLocationInput | ShipmentCreateOrConnectWithoutLocationInput[]
    createMany?: ShipmentCreateManyLocationInputEnvelope
    connect?: ShipmentWhereUniqueInput | ShipmentWhereUniqueInput[]
  }

  export type PackagedStockUncheckedCreateNestedManyWithoutLocationInput = {
    create?: XOR<PackagedStockCreateWithoutLocationInput, PackagedStockUncheckedCreateWithoutLocationInput> | PackagedStockCreateWithoutLocationInput[] | PackagedStockUncheckedCreateWithoutLocationInput[]
    connectOrCreate?: PackagedStockCreateOrConnectWithoutLocationInput | PackagedStockCreateOrConnectWithoutLocationInput[]
    createMany?: PackagedStockCreateManyLocationInputEnvelope
    connect?: PackagedStockWhereUniqueInput | PackagedStockWhereUniqueInput[]
  }

  export type ShelfStockUncheckedCreateNestedManyWithoutLocationInput = {
    create?: XOR<ShelfStockCreateWithoutLocationInput, ShelfStockUncheckedCreateWithoutLocationInput> | ShelfStockCreateWithoutLocationInput[] | ShelfStockUncheckedCreateWithoutLocationInput[]
    connectOrCreate?: ShelfStockCreateOrConnectWithoutLocationInput | ShelfStockCreateOrConnectWithoutLocationInput[]
    createMany?: ShelfStockCreateManyLocationInputEnvelope
    connect?: ShelfStockWhereUniqueInput | ShelfStockWhereUniqueInput[]
  }

  export type ShipmentUncheckedCreateNestedManyWithoutLocationInput = {
    create?: XOR<ShipmentCreateWithoutLocationInput, ShipmentUncheckedCreateWithoutLocationInput> | ShipmentCreateWithoutLocationInput[] | ShipmentUncheckedCreateWithoutLocationInput[]
    connectOrCreate?: ShipmentCreateOrConnectWithoutLocationInput | ShipmentCreateOrConnectWithoutLocationInput[]
    createMany?: ShipmentCreateManyLocationInputEnvelope
    connect?: ShipmentWhereUniqueInput | ShipmentWhereUniqueInput[]
  }

  export type EnumLocationTypeFieldUpdateOperationsInput = {
    set?: $Enums.LocationType
  }

  export type PackagedStockUpdateManyWithoutLocationNestedInput = {
    create?: XOR<PackagedStockCreateWithoutLocationInput, PackagedStockUncheckedCreateWithoutLocationInput> | PackagedStockCreateWithoutLocationInput[] | PackagedStockUncheckedCreateWithoutLocationInput[]
    connectOrCreate?: PackagedStockCreateOrConnectWithoutLocationInput | PackagedStockCreateOrConnectWithoutLocationInput[]
    upsert?: PackagedStockUpsertWithWhereUniqueWithoutLocationInput | PackagedStockUpsertWithWhereUniqueWithoutLocationInput[]
    createMany?: PackagedStockCreateManyLocationInputEnvelope
    set?: PackagedStockWhereUniqueInput | PackagedStockWhereUniqueInput[]
    disconnect?: PackagedStockWhereUniqueInput | PackagedStockWhereUniqueInput[]
    delete?: PackagedStockWhereUniqueInput | PackagedStockWhereUniqueInput[]
    connect?: PackagedStockWhereUniqueInput | PackagedStockWhereUniqueInput[]
    update?: PackagedStockUpdateWithWhereUniqueWithoutLocationInput | PackagedStockUpdateWithWhereUniqueWithoutLocationInput[]
    updateMany?: PackagedStockUpdateManyWithWhereWithoutLocationInput | PackagedStockUpdateManyWithWhereWithoutLocationInput[]
    deleteMany?: PackagedStockScalarWhereInput | PackagedStockScalarWhereInput[]
  }

  export type ShelfStockUpdateManyWithoutLocationNestedInput = {
    create?: XOR<ShelfStockCreateWithoutLocationInput, ShelfStockUncheckedCreateWithoutLocationInput> | ShelfStockCreateWithoutLocationInput[] | ShelfStockUncheckedCreateWithoutLocationInput[]
    connectOrCreate?: ShelfStockCreateOrConnectWithoutLocationInput | ShelfStockCreateOrConnectWithoutLocationInput[]
    upsert?: ShelfStockUpsertWithWhereUniqueWithoutLocationInput | ShelfStockUpsertWithWhereUniqueWithoutLocationInput[]
    createMany?: ShelfStockCreateManyLocationInputEnvelope
    set?: ShelfStockWhereUniqueInput | ShelfStockWhereUniqueInput[]
    disconnect?: ShelfStockWhereUniqueInput | ShelfStockWhereUniqueInput[]
    delete?: ShelfStockWhereUniqueInput | ShelfStockWhereUniqueInput[]
    connect?: ShelfStockWhereUniqueInput | ShelfStockWhereUniqueInput[]
    update?: ShelfStockUpdateWithWhereUniqueWithoutLocationInput | ShelfStockUpdateWithWhereUniqueWithoutLocationInput[]
    updateMany?: ShelfStockUpdateManyWithWhereWithoutLocationInput | ShelfStockUpdateManyWithWhereWithoutLocationInput[]
    deleteMany?: ShelfStockScalarWhereInput | ShelfStockScalarWhereInput[]
  }

  export type ShipmentUpdateManyWithoutLocationNestedInput = {
    create?: XOR<ShipmentCreateWithoutLocationInput, ShipmentUncheckedCreateWithoutLocationInput> | ShipmentCreateWithoutLocationInput[] | ShipmentUncheckedCreateWithoutLocationInput[]
    connectOrCreate?: ShipmentCreateOrConnectWithoutLocationInput | ShipmentCreateOrConnectWithoutLocationInput[]
    upsert?: ShipmentUpsertWithWhereUniqueWithoutLocationInput | ShipmentUpsertWithWhereUniqueWithoutLocationInput[]
    createMany?: ShipmentCreateManyLocationInputEnvelope
    set?: ShipmentWhereUniqueInput | ShipmentWhereUniqueInput[]
    disconnect?: ShipmentWhereUniqueInput | ShipmentWhereUniqueInput[]
    delete?: ShipmentWhereUniqueInput | ShipmentWhereUniqueInput[]
    connect?: ShipmentWhereUniqueInput | ShipmentWhereUniqueInput[]
    update?: ShipmentUpdateWithWhereUniqueWithoutLocationInput | ShipmentUpdateWithWhereUniqueWithoutLocationInput[]
    updateMany?: ShipmentUpdateManyWithWhereWithoutLocationInput | ShipmentUpdateManyWithWhereWithoutLocationInput[]
    deleteMany?: ShipmentScalarWhereInput | ShipmentScalarWhereInput[]
  }

  export type PackagedStockUncheckedUpdateManyWithoutLocationNestedInput = {
    create?: XOR<PackagedStockCreateWithoutLocationInput, PackagedStockUncheckedCreateWithoutLocationInput> | PackagedStockCreateWithoutLocationInput[] | PackagedStockUncheckedCreateWithoutLocationInput[]
    connectOrCreate?: PackagedStockCreateOrConnectWithoutLocationInput | PackagedStockCreateOrConnectWithoutLocationInput[]
    upsert?: PackagedStockUpsertWithWhereUniqueWithoutLocationInput | PackagedStockUpsertWithWhereUniqueWithoutLocationInput[]
    createMany?: PackagedStockCreateManyLocationInputEnvelope
    set?: PackagedStockWhereUniqueInput | PackagedStockWhereUniqueInput[]
    disconnect?: PackagedStockWhereUniqueInput | PackagedStockWhereUniqueInput[]
    delete?: PackagedStockWhereUniqueInput | PackagedStockWhereUniqueInput[]
    connect?: PackagedStockWhereUniqueInput | PackagedStockWhereUniqueInput[]
    update?: PackagedStockUpdateWithWhereUniqueWithoutLocationInput | PackagedStockUpdateWithWhereUniqueWithoutLocationInput[]
    updateMany?: PackagedStockUpdateManyWithWhereWithoutLocationInput | PackagedStockUpdateManyWithWhereWithoutLocationInput[]
    deleteMany?: PackagedStockScalarWhereInput | PackagedStockScalarWhereInput[]
  }

  export type ShelfStockUncheckedUpdateManyWithoutLocationNestedInput = {
    create?: XOR<ShelfStockCreateWithoutLocationInput, ShelfStockUncheckedCreateWithoutLocationInput> | ShelfStockCreateWithoutLocationInput[] | ShelfStockUncheckedCreateWithoutLocationInput[]
    connectOrCreate?: ShelfStockCreateOrConnectWithoutLocationInput | ShelfStockCreateOrConnectWithoutLocationInput[]
    upsert?: ShelfStockUpsertWithWhereUniqueWithoutLocationInput | ShelfStockUpsertWithWhereUniqueWithoutLocationInput[]
    createMany?: ShelfStockCreateManyLocationInputEnvelope
    set?: ShelfStockWhereUniqueInput | ShelfStockWhereUniqueInput[]
    disconnect?: ShelfStockWhereUniqueInput | ShelfStockWhereUniqueInput[]
    delete?: ShelfStockWhereUniqueInput | ShelfStockWhereUniqueInput[]
    connect?: ShelfStockWhereUniqueInput | ShelfStockWhereUniqueInput[]
    update?: ShelfStockUpdateWithWhereUniqueWithoutLocationInput | ShelfStockUpdateWithWhereUniqueWithoutLocationInput[]
    updateMany?: ShelfStockUpdateManyWithWhereWithoutLocationInput | ShelfStockUpdateManyWithWhereWithoutLocationInput[]
    deleteMany?: ShelfStockScalarWhereInput | ShelfStockScalarWhereInput[]
  }

  export type ShipmentUncheckedUpdateManyWithoutLocationNestedInput = {
    create?: XOR<ShipmentCreateWithoutLocationInput, ShipmentUncheckedCreateWithoutLocationInput> | ShipmentCreateWithoutLocationInput[] | ShipmentUncheckedCreateWithoutLocationInput[]
    connectOrCreate?: ShipmentCreateOrConnectWithoutLocationInput | ShipmentCreateOrConnectWithoutLocationInput[]
    upsert?: ShipmentUpsertWithWhereUniqueWithoutLocationInput | ShipmentUpsertWithWhereUniqueWithoutLocationInput[]
    createMany?: ShipmentCreateManyLocationInputEnvelope
    set?: ShipmentWhereUniqueInput | ShipmentWhereUniqueInput[]
    disconnect?: ShipmentWhereUniqueInput | ShipmentWhereUniqueInput[]
    delete?: ShipmentWhereUniqueInput | ShipmentWhereUniqueInput[]
    connect?: ShipmentWhereUniqueInput | ShipmentWhereUniqueInput[]
    update?: ShipmentUpdateWithWhereUniqueWithoutLocationInput | ShipmentUpdateWithWhereUniqueWithoutLocationInput[]
    updateMany?: ShipmentUpdateManyWithWhereWithoutLocationInput | ShipmentUpdateManyWithWhereWithoutLocationInput[]
    deleteMany?: ShipmentScalarWhereInput | ShipmentScalarWhereInput[]
  }

  export type StockLocationCreateNestedOneWithoutPackagedStockInput = {
    create?: XOR<StockLocationCreateWithoutPackagedStockInput, StockLocationUncheckedCreateWithoutPackagedStockInput>
    connectOrCreate?: StockLocationCreateOrConnectWithoutPackagedStockInput
    connect?: StockLocationWhereUniqueInput
  }

  export type ProductVariantCreateNestedOneWithoutPackagedStockInput = {
    create?: XOR<ProductVariantCreateWithoutPackagedStockInput, ProductVariantUncheckedCreateWithoutPackagedStockInput>
    connectOrCreate?: ProductVariantCreateOrConnectWithoutPackagedStockInput
    connect?: ProductVariantWhereUniqueInput
  }

  export type PackagingUnitCreateNestedOneWithoutPackagedStockInput = {
    create?: XOR<PackagingUnitCreateWithoutPackagedStockInput, PackagingUnitUncheckedCreateWithoutPackagedStockInput>
    connectOrCreate?: PackagingUnitCreateOrConnectWithoutPackagedStockInput
    connect?: PackagingUnitWhereUniqueInput
  }

  export type StockLocationUpdateOneRequiredWithoutPackagedStockNestedInput = {
    create?: XOR<StockLocationCreateWithoutPackagedStockInput, StockLocationUncheckedCreateWithoutPackagedStockInput>
    connectOrCreate?: StockLocationCreateOrConnectWithoutPackagedStockInput
    upsert?: StockLocationUpsertWithoutPackagedStockInput
    connect?: StockLocationWhereUniqueInput
    update?: XOR<XOR<StockLocationUpdateToOneWithWhereWithoutPackagedStockInput, StockLocationUpdateWithoutPackagedStockInput>, StockLocationUncheckedUpdateWithoutPackagedStockInput>
  }

  export type ProductVariantUpdateOneRequiredWithoutPackagedStockNestedInput = {
    create?: XOR<ProductVariantCreateWithoutPackagedStockInput, ProductVariantUncheckedCreateWithoutPackagedStockInput>
    connectOrCreate?: ProductVariantCreateOrConnectWithoutPackagedStockInput
    upsert?: ProductVariantUpsertWithoutPackagedStockInput
    connect?: ProductVariantWhereUniqueInput
    update?: XOR<XOR<ProductVariantUpdateToOneWithWhereWithoutPackagedStockInput, ProductVariantUpdateWithoutPackagedStockInput>, ProductVariantUncheckedUpdateWithoutPackagedStockInput>
  }

  export type PackagingUnitUpdateOneRequiredWithoutPackagedStockNestedInput = {
    create?: XOR<PackagingUnitCreateWithoutPackagedStockInput, PackagingUnitUncheckedCreateWithoutPackagedStockInput>
    connectOrCreate?: PackagingUnitCreateOrConnectWithoutPackagedStockInput
    upsert?: PackagingUnitUpsertWithoutPackagedStockInput
    connect?: PackagingUnitWhereUniqueInput
    update?: XOR<XOR<PackagingUnitUpdateToOneWithWhereWithoutPackagedStockInput, PackagingUnitUpdateWithoutPackagedStockInput>, PackagingUnitUncheckedUpdateWithoutPackagedStockInput>
  }

  export type StockLocationCreateNestedOneWithoutShelfStockInput = {
    create?: XOR<StockLocationCreateWithoutShelfStockInput, StockLocationUncheckedCreateWithoutShelfStockInput>
    connectOrCreate?: StockLocationCreateOrConnectWithoutShelfStockInput
    connect?: StockLocationWhereUniqueInput
  }

  export type ProductVariantCreateNestedOneWithoutShelfStockInput = {
    create?: XOR<ProductVariantCreateWithoutShelfStockInput, ProductVariantUncheckedCreateWithoutShelfStockInput>
    connectOrCreate?: ProductVariantCreateOrConnectWithoutShelfStockInput
    connect?: ProductVariantWhereUniqueInput
  }

  export type BoutiqueColorCountCreateNestedManyWithoutShelfStockInput = {
    create?: XOR<BoutiqueColorCountCreateWithoutShelfStockInput, BoutiqueColorCountUncheckedCreateWithoutShelfStockInput> | BoutiqueColorCountCreateWithoutShelfStockInput[] | BoutiqueColorCountUncheckedCreateWithoutShelfStockInput[]
    connectOrCreate?: BoutiqueColorCountCreateOrConnectWithoutShelfStockInput | BoutiqueColorCountCreateOrConnectWithoutShelfStockInput[]
    createMany?: BoutiqueColorCountCreateManyShelfStockInputEnvelope
    connect?: BoutiqueColorCountWhereUniqueInput | BoutiqueColorCountWhereUniqueInput[]
  }

  export type BoutiqueColorCountUncheckedCreateNestedManyWithoutShelfStockInput = {
    create?: XOR<BoutiqueColorCountCreateWithoutShelfStockInput, BoutiqueColorCountUncheckedCreateWithoutShelfStockInput> | BoutiqueColorCountCreateWithoutShelfStockInput[] | BoutiqueColorCountUncheckedCreateWithoutShelfStockInput[]
    connectOrCreate?: BoutiqueColorCountCreateOrConnectWithoutShelfStockInput | BoutiqueColorCountCreateOrConnectWithoutShelfStockInput[]
    createMany?: BoutiqueColorCountCreateManyShelfStockInputEnvelope
    connect?: BoutiqueColorCountWhereUniqueInput | BoutiqueColorCountWhereUniqueInput[]
  }

  export type StockLocationUpdateOneRequiredWithoutShelfStockNestedInput = {
    create?: XOR<StockLocationCreateWithoutShelfStockInput, StockLocationUncheckedCreateWithoutShelfStockInput>
    connectOrCreate?: StockLocationCreateOrConnectWithoutShelfStockInput
    upsert?: StockLocationUpsertWithoutShelfStockInput
    connect?: StockLocationWhereUniqueInput
    update?: XOR<XOR<StockLocationUpdateToOneWithWhereWithoutShelfStockInput, StockLocationUpdateWithoutShelfStockInput>, StockLocationUncheckedUpdateWithoutShelfStockInput>
  }

  export type ProductVariantUpdateOneRequiredWithoutShelfStockNestedInput = {
    create?: XOR<ProductVariantCreateWithoutShelfStockInput, ProductVariantUncheckedCreateWithoutShelfStockInput>
    connectOrCreate?: ProductVariantCreateOrConnectWithoutShelfStockInput
    upsert?: ProductVariantUpsertWithoutShelfStockInput
    connect?: ProductVariantWhereUniqueInput
    update?: XOR<XOR<ProductVariantUpdateToOneWithWhereWithoutShelfStockInput, ProductVariantUpdateWithoutShelfStockInput>, ProductVariantUncheckedUpdateWithoutShelfStockInput>
  }

  export type BoutiqueColorCountUpdateManyWithoutShelfStockNestedInput = {
    create?: XOR<BoutiqueColorCountCreateWithoutShelfStockInput, BoutiqueColorCountUncheckedCreateWithoutShelfStockInput> | BoutiqueColorCountCreateWithoutShelfStockInput[] | BoutiqueColorCountUncheckedCreateWithoutShelfStockInput[]
    connectOrCreate?: BoutiqueColorCountCreateOrConnectWithoutShelfStockInput | BoutiqueColorCountCreateOrConnectWithoutShelfStockInput[]
    upsert?: BoutiqueColorCountUpsertWithWhereUniqueWithoutShelfStockInput | BoutiqueColorCountUpsertWithWhereUniqueWithoutShelfStockInput[]
    createMany?: BoutiqueColorCountCreateManyShelfStockInputEnvelope
    set?: BoutiqueColorCountWhereUniqueInput | BoutiqueColorCountWhereUniqueInput[]
    disconnect?: BoutiqueColorCountWhereUniqueInput | BoutiqueColorCountWhereUniqueInput[]
    delete?: BoutiqueColorCountWhereUniqueInput | BoutiqueColorCountWhereUniqueInput[]
    connect?: BoutiqueColorCountWhereUniqueInput | BoutiqueColorCountWhereUniqueInput[]
    update?: BoutiqueColorCountUpdateWithWhereUniqueWithoutShelfStockInput | BoutiqueColorCountUpdateWithWhereUniqueWithoutShelfStockInput[]
    updateMany?: BoutiqueColorCountUpdateManyWithWhereWithoutShelfStockInput | BoutiqueColorCountUpdateManyWithWhereWithoutShelfStockInput[]
    deleteMany?: BoutiqueColorCountScalarWhereInput | BoutiqueColorCountScalarWhereInput[]
  }

  export type BoutiqueColorCountUncheckedUpdateManyWithoutShelfStockNestedInput = {
    create?: XOR<BoutiqueColorCountCreateWithoutShelfStockInput, BoutiqueColorCountUncheckedCreateWithoutShelfStockInput> | BoutiqueColorCountCreateWithoutShelfStockInput[] | BoutiqueColorCountUncheckedCreateWithoutShelfStockInput[]
    connectOrCreate?: BoutiqueColorCountCreateOrConnectWithoutShelfStockInput | BoutiqueColorCountCreateOrConnectWithoutShelfStockInput[]
    upsert?: BoutiqueColorCountUpsertWithWhereUniqueWithoutShelfStockInput | BoutiqueColorCountUpsertWithWhereUniqueWithoutShelfStockInput[]
    createMany?: BoutiqueColorCountCreateManyShelfStockInputEnvelope
    set?: BoutiqueColorCountWhereUniqueInput | BoutiqueColorCountWhereUniqueInput[]
    disconnect?: BoutiqueColorCountWhereUniqueInput | BoutiqueColorCountWhereUniqueInput[]
    delete?: BoutiqueColorCountWhereUniqueInput | BoutiqueColorCountWhereUniqueInput[]
    connect?: BoutiqueColorCountWhereUniqueInput | BoutiqueColorCountWhereUniqueInput[]
    update?: BoutiqueColorCountUpdateWithWhereUniqueWithoutShelfStockInput | BoutiqueColorCountUpdateWithWhereUniqueWithoutShelfStockInput[]
    updateMany?: BoutiqueColorCountUpdateManyWithWhereWithoutShelfStockInput | BoutiqueColorCountUpdateManyWithWhereWithoutShelfStockInput[]
    deleteMany?: BoutiqueColorCountScalarWhereInput | BoutiqueColorCountScalarWhereInput[]
  }

  export type ShelfStockCreateNestedOneWithoutColorCountsInput = {
    create?: XOR<ShelfStockCreateWithoutColorCountsInput, ShelfStockUncheckedCreateWithoutColorCountsInput>
    connectOrCreate?: ShelfStockCreateOrConnectWithoutColorCountsInput
    connect?: ShelfStockWhereUniqueInput
  }

  export type ShelfStockUpdateOneRequiredWithoutColorCountsNestedInput = {
    create?: XOR<ShelfStockCreateWithoutColorCountsInput, ShelfStockUncheckedCreateWithoutColorCountsInput>
    connectOrCreate?: ShelfStockCreateOrConnectWithoutColorCountsInput
    upsert?: ShelfStockUpsertWithoutColorCountsInput
    connect?: ShelfStockWhereUniqueInput
    update?: XOR<XOR<ShelfStockUpdateToOneWithWhereWithoutColorCountsInput, ShelfStockUpdateWithoutColorCountsInput>, ShelfStockUncheckedUpdateWithoutColorCountsInput>
  }

  export type ProductCreateNestedOneWithoutShipmentsInput = {
    create?: XOR<ProductCreateWithoutShipmentsInput, ProductUncheckedCreateWithoutShipmentsInput>
    connectOrCreate?: ProductCreateOrConnectWithoutShipmentsInput
    connect?: ProductWhereUniqueInput
  }

  export type StockLocationCreateNestedOneWithoutShipmentsInInput = {
    create?: XOR<StockLocationCreateWithoutShipmentsInInput, StockLocationUncheckedCreateWithoutShipmentsInInput>
    connectOrCreate?: StockLocationCreateOrConnectWithoutShipmentsInInput
    connect?: StockLocationWhereUniqueInput
  }

  export type PackagingUnitCreateNestedOneWithoutShipmentsInput = {
    create?: XOR<PackagingUnitCreateWithoutShipmentsInput, PackagingUnitUncheckedCreateWithoutShipmentsInput>
    connectOrCreate?: PackagingUnitCreateOrConnectWithoutShipmentsInput
    connect?: PackagingUnitWhereUniqueInput
  }

  export type ShipmentLineCreateNestedManyWithoutShipmentInput = {
    create?: XOR<ShipmentLineCreateWithoutShipmentInput, ShipmentLineUncheckedCreateWithoutShipmentInput> | ShipmentLineCreateWithoutShipmentInput[] | ShipmentLineUncheckedCreateWithoutShipmentInput[]
    connectOrCreate?: ShipmentLineCreateOrConnectWithoutShipmentInput | ShipmentLineCreateOrConnectWithoutShipmentInput[]
    createMany?: ShipmentLineCreateManyShipmentInputEnvelope
    connect?: ShipmentLineWhereUniqueInput | ShipmentLineWhereUniqueInput[]
  }

  export type ShipmentLineUncheckedCreateNestedManyWithoutShipmentInput = {
    create?: XOR<ShipmentLineCreateWithoutShipmentInput, ShipmentLineUncheckedCreateWithoutShipmentInput> | ShipmentLineCreateWithoutShipmentInput[] | ShipmentLineUncheckedCreateWithoutShipmentInput[]
    connectOrCreate?: ShipmentLineCreateOrConnectWithoutShipmentInput | ShipmentLineCreateOrConnectWithoutShipmentInput[]
    createMany?: ShipmentLineCreateManyShipmentInputEnvelope
    connect?: ShipmentLineWhereUniqueInput | ShipmentLineWhereUniqueInput[]
  }

  export type EnumShipmentStatusFieldUpdateOperationsInput = {
    set?: $Enums.ShipmentStatus
  }

  export type ProductUpdateOneRequiredWithoutShipmentsNestedInput = {
    create?: XOR<ProductCreateWithoutShipmentsInput, ProductUncheckedCreateWithoutShipmentsInput>
    connectOrCreate?: ProductCreateOrConnectWithoutShipmentsInput
    upsert?: ProductUpsertWithoutShipmentsInput
    connect?: ProductWhereUniqueInput
    update?: XOR<XOR<ProductUpdateToOneWithWhereWithoutShipmentsInput, ProductUpdateWithoutShipmentsInput>, ProductUncheckedUpdateWithoutShipmentsInput>
  }

  export type StockLocationUpdateOneRequiredWithoutShipmentsInNestedInput = {
    create?: XOR<StockLocationCreateWithoutShipmentsInInput, StockLocationUncheckedCreateWithoutShipmentsInInput>
    connectOrCreate?: StockLocationCreateOrConnectWithoutShipmentsInInput
    upsert?: StockLocationUpsertWithoutShipmentsInInput
    connect?: StockLocationWhereUniqueInput
    update?: XOR<XOR<StockLocationUpdateToOneWithWhereWithoutShipmentsInInput, StockLocationUpdateWithoutShipmentsInInput>, StockLocationUncheckedUpdateWithoutShipmentsInInput>
  }

  export type PackagingUnitUpdateOneRequiredWithoutShipmentsNestedInput = {
    create?: XOR<PackagingUnitCreateWithoutShipmentsInput, PackagingUnitUncheckedCreateWithoutShipmentsInput>
    connectOrCreate?: PackagingUnitCreateOrConnectWithoutShipmentsInput
    upsert?: PackagingUnitUpsertWithoutShipmentsInput
    connect?: PackagingUnitWhereUniqueInput
    update?: XOR<XOR<PackagingUnitUpdateToOneWithWhereWithoutShipmentsInput, PackagingUnitUpdateWithoutShipmentsInput>, PackagingUnitUncheckedUpdateWithoutShipmentsInput>
  }

  export type ShipmentLineUpdateManyWithoutShipmentNestedInput = {
    create?: XOR<ShipmentLineCreateWithoutShipmentInput, ShipmentLineUncheckedCreateWithoutShipmentInput> | ShipmentLineCreateWithoutShipmentInput[] | ShipmentLineUncheckedCreateWithoutShipmentInput[]
    connectOrCreate?: ShipmentLineCreateOrConnectWithoutShipmentInput | ShipmentLineCreateOrConnectWithoutShipmentInput[]
    upsert?: ShipmentLineUpsertWithWhereUniqueWithoutShipmentInput | ShipmentLineUpsertWithWhereUniqueWithoutShipmentInput[]
    createMany?: ShipmentLineCreateManyShipmentInputEnvelope
    set?: ShipmentLineWhereUniqueInput | ShipmentLineWhereUniqueInput[]
    disconnect?: ShipmentLineWhereUniqueInput | ShipmentLineWhereUniqueInput[]
    delete?: ShipmentLineWhereUniqueInput | ShipmentLineWhereUniqueInput[]
    connect?: ShipmentLineWhereUniqueInput | ShipmentLineWhereUniqueInput[]
    update?: ShipmentLineUpdateWithWhereUniqueWithoutShipmentInput | ShipmentLineUpdateWithWhereUniqueWithoutShipmentInput[]
    updateMany?: ShipmentLineUpdateManyWithWhereWithoutShipmentInput | ShipmentLineUpdateManyWithWhereWithoutShipmentInput[]
    deleteMany?: ShipmentLineScalarWhereInput | ShipmentLineScalarWhereInput[]
  }

  export type ShipmentLineUncheckedUpdateManyWithoutShipmentNestedInput = {
    create?: XOR<ShipmentLineCreateWithoutShipmentInput, ShipmentLineUncheckedCreateWithoutShipmentInput> | ShipmentLineCreateWithoutShipmentInput[] | ShipmentLineUncheckedCreateWithoutShipmentInput[]
    connectOrCreate?: ShipmentLineCreateOrConnectWithoutShipmentInput | ShipmentLineCreateOrConnectWithoutShipmentInput[]
    upsert?: ShipmentLineUpsertWithWhereUniqueWithoutShipmentInput | ShipmentLineUpsertWithWhereUniqueWithoutShipmentInput[]
    createMany?: ShipmentLineCreateManyShipmentInputEnvelope
    set?: ShipmentLineWhereUniqueInput | ShipmentLineWhereUniqueInput[]
    disconnect?: ShipmentLineWhereUniqueInput | ShipmentLineWhereUniqueInput[]
    delete?: ShipmentLineWhereUniqueInput | ShipmentLineWhereUniqueInput[]
    connect?: ShipmentLineWhereUniqueInput | ShipmentLineWhereUniqueInput[]
    update?: ShipmentLineUpdateWithWhereUniqueWithoutShipmentInput | ShipmentLineUpdateWithWhereUniqueWithoutShipmentInput[]
    updateMany?: ShipmentLineUpdateManyWithWhereWithoutShipmentInput | ShipmentLineUpdateManyWithWhereWithoutShipmentInput[]
    deleteMany?: ShipmentLineScalarWhereInput | ShipmentLineScalarWhereInput[]
  }

  export type ShipmentCreateNestedOneWithoutLinesInput = {
    create?: XOR<ShipmentCreateWithoutLinesInput, ShipmentUncheckedCreateWithoutLinesInput>
    connectOrCreate?: ShipmentCreateOrConnectWithoutLinesInput
    connect?: ShipmentWhereUniqueInput
  }

  export type ProductVariantCreateNestedOneWithoutShipmentLinesInput = {
    create?: XOR<ProductVariantCreateWithoutShipmentLinesInput, ProductVariantUncheckedCreateWithoutShipmentLinesInput>
    connectOrCreate?: ProductVariantCreateOrConnectWithoutShipmentLinesInput
    connect?: ProductVariantWhereUniqueInput
  }

  export type ShipmentUpdateOneRequiredWithoutLinesNestedInput = {
    create?: XOR<ShipmentCreateWithoutLinesInput, ShipmentUncheckedCreateWithoutLinesInput>
    connectOrCreate?: ShipmentCreateOrConnectWithoutLinesInput
    upsert?: ShipmentUpsertWithoutLinesInput
    connect?: ShipmentWhereUniqueInput
    update?: XOR<XOR<ShipmentUpdateToOneWithWhereWithoutLinesInput, ShipmentUpdateWithoutLinesInput>, ShipmentUncheckedUpdateWithoutLinesInput>
  }

  export type ProductVariantUpdateOneRequiredWithoutShipmentLinesNestedInput = {
    create?: XOR<ProductVariantCreateWithoutShipmentLinesInput, ProductVariantUncheckedCreateWithoutShipmentLinesInput>
    connectOrCreate?: ProductVariantCreateOrConnectWithoutShipmentLinesInput
    upsert?: ProductVariantUpsertWithoutShipmentLinesInput
    connect?: ProductVariantWhereUniqueInput
    update?: XOR<XOR<ProductVariantUpdateToOneWithWhereWithoutShipmentLinesInput, ProductVariantUpdateWithoutShipmentLinesInput>, ProductVariantUncheckedUpdateWithoutShipmentLinesInput>
  }

  export type ProductVariantCreateNestedOneWithoutMovementsInput = {
    create?: XOR<ProductVariantCreateWithoutMovementsInput, ProductVariantUncheckedCreateWithoutMovementsInput>
    connectOrCreate?: ProductVariantCreateOrConnectWithoutMovementsInput
    connect?: ProductVariantWhereUniqueInput
  }

  export type EnumMovementTypeFieldUpdateOperationsInput = {
    set?: $Enums.MovementType
  }

  export type ProductVariantUpdateOneRequiredWithoutMovementsNestedInput = {
    create?: XOR<ProductVariantCreateWithoutMovementsInput, ProductVariantUncheckedCreateWithoutMovementsInput>
    connectOrCreate?: ProductVariantCreateOrConnectWithoutMovementsInput
    upsert?: ProductVariantUpsertWithoutMovementsInput
    connect?: ProductVariantWhereUniqueInput
    update?: XOR<XOR<ProductVariantUpdateToOneWithWhereWithoutMovementsInput, ProductVariantUpdateWithoutMovementsInput>, ProductVariantUncheckedUpdateWithoutMovementsInput>
  }

  export type ProductVariantCreateNestedOneWithoutReservationsInput = {
    create?: XOR<ProductVariantCreateWithoutReservationsInput, ProductVariantUncheckedCreateWithoutReservationsInput>
    connectOrCreate?: ProductVariantCreateOrConnectWithoutReservationsInput
    connect?: ProductVariantWhereUniqueInput
  }

  export type EnumReservationStatusFieldUpdateOperationsInput = {
    set?: $Enums.ReservationStatus
  }

  export type NullableDateTimeFieldUpdateOperationsInput = {
    set?: Date | string | null
  }

  export type ProductVariantUpdateOneRequiredWithoutReservationsNestedInput = {
    create?: XOR<ProductVariantCreateWithoutReservationsInput, ProductVariantUncheckedCreateWithoutReservationsInput>
    connectOrCreate?: ProductVariantCreateOrConnectWithoutReservationsInput
    upsert?: ProductVariantUpsertWithoutReservationsInput
    connect?: ProductVariantWhereUniqueInput
    update?: XOR<XOR<ProductVariantUpdateToOneWithWhereWithoutReservationsInput, ProductVariantUpdateWithoutReservationsInput>, ProductVariantUncheckedUpdateWithoutReservationsInput>
  }

  export type NestedUuidFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedUuidFilter<$PrismaModel> | string
  }

  export type NestedStringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type NestedStringNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringNullableFilter<$PrismaModel> | string | null
  }

  export type NestedEnumProductStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.ProductStatus | EnumProductStatusFieldRefInput<$PrismaModel>
    in?: $Enums.ProductStatus[] | ListEnumProductStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.ProductStatus[] | ListEnumProductStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumProductStatusFilter<$PrismaModel> | $Enums.ProductStatus
  }

  export type NestedEnumProductCategoryFilter<$PrismaModel = never> = {
    equals?: $Enums.ProductCategory | EnumProductCategoryFieldRefInput<$PrismaModel>
    in?: $Enums.ProductCategory[] | ListEnumProductCategoryFieldRefInput<$PrismaModel>
    notIn?: $Enums.ProductCategory[] | ListEnumProductCategoryFieldRefInput<$PrismaModel>
    not?: NestedEnumProductCategoryFilter<$PrismaModel> | $Enums.ProductCategory
  }

  export type NestedIntNullableFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableFilter<$PrismaModel> | number | null
  }

  export type NestedBoolFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolFilter<$PrismaModel> | boolean
  }

  export type NestedEnumLeniencyScopeFilter<$PrismaModel = never> = {
    equals?: $Enums.LeniencyScope | EnumLeniencyScopeFieldRefInput<$PrismaModel>
    in?: $Enums.LeniencyScope[] | ListEnumLeniencyScopeFieldRefInput<$PrismaModel>
    notIn?: $Enums.LeniencyScope[] | ListEnumLeniencyScopeFieldRefInput<$PrismaModel>
    not?: NestedEnumLeniencyScopeFilter<$PrismaModel> | $Enums.LeniencyScope
  }

  export type NestedDateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type NestedUuidWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedUuidWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type NestedIntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type NestedStringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type NestedStringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }

  export type NestedEnumProductStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.ProductStatus | EnumProductStatusFieldRefInput<$PrismaModel>
    in?: $Enums.ProductStatus[] | ListEnumProductStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.ProductStatus[] | ListEnumProductStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumProductStatusWithAggregatesFilter<$PrismaModel> | $Enums.ProductStatus
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumProductStatusFilter<$PrismaModel>
    _max?: NestedEnumProductStatusFilter<$PrismaModel>
  }

  export type NestedEnumProductCategoryWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.ProductCategory | EnumProductCategoryFieldRefInput<$PrismaModel>
    in?: $Enums.ProductCategory[] | ListEnumProductCategoryFieldRefInput<$PrismaModel>
    notIn?: $Enums.ProductCategory[] | ListEnumProductCategoryFieldRefInput<$PrismaModel>
    not?: NestedEnumProductCategoryWithAggregatesFilter<$PrismaModel> | $Enums.ProductCategory
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumProductCategoryFilter<$PrismaModel>
    _max?: NestedEnumProductCategoryFilter<$PrismaModel>
  }

  export type NestedIntNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableWithAggregatesFilter<$PrismaModel> | number | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedFloatNullableFilter<$PrismaModel>
    _sum?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedIntNullableFilter<$PrismaModel>
    _max?: NestedIntNullableFilter<$PrismaModel>
  }

  export type NestedFloatNullableFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel> | null
    in?: number[] | ListFloatFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel> | null
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatNullableFilter<$PrismaModel> | number | null
  }

  export type NestedBoolWithAggregatesFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolWithAggregatesFilter<$PrismaModel> | boolean
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedBoolFilter<$PrismaModel>
    _max?: NestedBoolFilter<$PrismaModel>
  }

  export type NestedEnumLeniencyScopeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.LeniencyScope | EnumLeniencyScopeFieldRefInput<$PrismaModel>
    in?: $Enums.LeniencyScope[] | ListEnumLeniencyScopeFieldRefInput<$PrismaModel>
    notIn?: $Enums.LeniencyScope[] | ListEnumLeniencyScopeFieldRefInput<$PrismaModel>
    not?: NestedEnumLeniencyScopeWithAggregatesFilter<$PrismaModel> | $Enums.LeniencyScope
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumLeniencyScopeFilter<$PrismaModel>
    _max?: NestedEnumLeniencyScopeFilter<$PrismaModel>
  }

  export type NestedDateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type NestedDecimalFilter<$PrismaModel = never> = {
    equals?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    in?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel>
    notIn?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel>
    lt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    lte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    not?: NestedDecimalFilter<$PrismaModel> | Decimal | DecimalJsLike | number | string
  }

  export type NestedDecimalWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    in?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel>
    notIn?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel>
    lt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    lte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    not?: NestedDecimalWithAggregatesFilter<$PrismaModel> | Decimal | DecimalJsLike | number | string
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedDecimalFilter<$PrismaModel>
    _sum?: NestedDecimalFilter<$PrismaModel>
    _min?: NestedDecimalFilter<$PrismaModel>
    _max?: NestedDecimalFilter<$PrismaModel>
  }

  export type NestedEnumPackagingUnitTypeFilter<$PrismaModel = never> = {
    equals?: $Enums.PackagingUnitType | EnumPackagingUnitTypeFieldRefInput<$PrismaModel>
    in?: $Enums.PackagingUnitType[] | ListEnumPackagingUnitTypeFieldRefInput<$PrismaModel>
    notIn?: $Enums.PackagingUnitType[] | ListEnumPackagingUnitTypeFieldRefInput<$PrismaModel>
    not?: NestedEnumPackagingUnitTypeFilter<$PrismaModel> | $Enums.PackagingUnitType
  }

  export type NestedUuidNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedUuidNullableFilter<$PrismaModel> | string | null
  }

  export type NestedEnumPackagingUnitTypeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.PackagingUnitType | EnumPackagingUnitTypeFieldRefInput<$PrismaModel>
    in?: $Enums.PackagingUnitType[] | ListEnumPackagingUnitTypeFieldRefInput<$PrismaModel>
    notIn?: $Enums.PackagingUnitType[] | ListEnumPackagingUnitTypeFieldRefInput<$PrismaModel>
    not?: NestedEnumPackagingUnitTypeWithAggregatesFilter<$PrismaModel> | $Enums.PackagingUnitType
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumPackagingUnitTypeFilter<$PrismaModel>
    _max?: NestedEnumPackagingUnitTypeFilter<$PrismaModel>
  }

  export type NestedUuidNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedUuidNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }

  export type NestedIntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedIntFilter<$PrismaModel>
    _min?: NestedIntFilter<$PrismaModel>
    _max?: NestedIntFilter<$PrismaModel>
  }

  export type NestedFloatFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[] | ListFloatFieldRefInput<$PrismaModel>
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel>
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatFilter<$PrismaModel> | number
  }

  export type NestedEnumLocationTypeFilter<$PrismaModel = never> = {
    equals?: $Enums.LocationType | EnumLocationTypeFieldRefInput<$PrismaModel>
    in?: $Enums.LocationType[] | ListEnumLocationTypeFieldRefInput<$PrismaModel>
    notIn?: $Enums.LocationType[] | ListEnumLocationTypeFieldRefInput<$PrismaModel>
    not?: NestedEnumLocationTypeFilter<$PrismaModel> | $Enums.LocationType
  }

  export type NestedEnumLocationTypeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.LocationType | EnumLocationTypeFieldRefInput<$PrismaModel>
    in?: $Enums.LocationType[] | ListEnumLocationTypeFieldRefInput<$PrismaModel>
    notIn?: $Enums.LocationType[] | ListEnumLocationTypeFieldRefInput<$PrismaModel>
    not?: NestedEnumLocationTypeWithAggregatesFilter<$PrismaModel> | $Enums.LocationType
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumLocationTypeFilter<$PrismaModel>
    _max?: NestedEnumLocationTypeFilter<$PrismaModel>
  }

  export type NestedEnumShipmentStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.ShipmentStatus | EnumShipmentStatusFieldRefInput<$PrismaModel>
    in?: $Enums.ShipmentStatus[] | ListEnumShipmentStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.ShipmentStatus[] | ListEnumShipmentStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumShipmentStatusFilter<$PrismaModel> | $Enums.ShipmentStatus
  }

  export type NestedEnumShipmentStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.ShipmentStatus | EnumShipmentStatusFieldRefInput<$PrismaModel>
    in?: $Enums.ShipmentStatus[] | ListEnumShipmentStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.ShipmentStatus[] | ListEnumShipmentStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumShipmentStatusWithAggregatesFilter<$PrismaModel> | $Enums.ShipmentStatus
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumShipmentStatusFilter<$PrismaModel>
    _max?: NestedEnumShipmentStatusFilter<$PrismaModel>
  }

  export type NestedEnumMovementTypeFilter<$PrismaModel = never> = {
    equals?: $Enums.MovementType | EnumMovementTypeFieldRefInput<$PrismaModel>
    in?: $Enums.MovementType[] | ListEnumMovementTypeFieldRefInput<$PrismaModel>
    notIn?: $Enums.MovementType[] | ListEnumMovementTypeFieldRefInput<$PrismaModel>
    not?: NestedEnumMovementTypeFilter<$PrismaModel> | $Enums.MovementType
  }

  export type NestedEnumMovementTypeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.MovementType | EnumMovementTypeFieldRefInput<$PrismaModel>
    in?: $Enums.MovementType[] | ListEnumMovementTypeFieldRefInput<$PrismaModel>
    notIn?: $Enums.MovementType[] | ListEnumMovementTypeFieldRefInput<$PrismaModel>
    not?: NestedEnumMovementTypeWithAggregatesFilter<$PrismaModel> | $Enums.MovementType
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumMovementTypeFilter<$PrismaModel>
    _max?: NestedEnumMovementTypeFilter<$PrismaModel>
  }

  export type NestedEnumReservationStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.ReservationStatus | EnumReservationStatusFieldRefInput<$PrismaModel>
    in?: $Enums.ReservationStatus[] | ListEnumReservationStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.ReservationStatus[] | ListEnumReservationStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumReservationStatusFilter<$PrismaModel> | $Enums.ReservationStatus
  }

  export type NestedDateTimeNullableFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableFilter<$PrismaModel> | Date | string | null
  }

  export type NestedEnumReservationStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.ReservationStatus | EnumReservationStatusFieldRefInput<$PrismaModel>
    in?: $Enums.ReservationStatus[] | ListEnumReservationStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.ReservationStatus[] | ListEnumReservationStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumReservationStatusWithAggregatesFilter<$PrismaModel> | $Enums.ReservationStatus
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumReservationStatusFilter<$PrismaModel>
    _max?: NestedEnumReservationStatusFilter<$PrismaModel>
  }

  export type NestedDateTimeNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableWithAggregatesFilter<$PrismaModel> | Date | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedDateTimeNullableFilter<$PrismaModel>
    _max?: NestedDateTimeNullableFilter<$PrismaModel>
  }

  export type ProductVariantCreateWithoutProductInput = {
    id?: string
    sku: string
    size: string
    price: Decimal | DecimalJsLike | number | string
    createdAt?: Date | string
    updatedAt?: Date | string
    shelfStock?: ShelfStockCreateNestedManyWithoutVariantInput
    packagedStock?: PackagedStockCreateNestedManyWithoutVariantInput
    shipmentLines?: ShipmentLineCreateNestedManyWithoutVariantInput
    movements?: InventoryMovementCreateNestedManyWithoutVariantInput
    reservations?: InventoryReservationCreateNestedManyWithoutVariantInput
  }

  export type ProductVariantUncheckedCreateWithoutProductInput = {
    id?: string
    sku: string
    size: string
    price: Decimal | DecimalJsLike | number | string
    createdAt?: Date | string
    updatedAt?: Date | string
    shelfStock?: ShelfStockUncheckedCreateNestedManyWithoutVariantInput
    packagedStock?: PackagedStockUncheckedCreateNestedManyWithoutVariantInput
    shipmentLines?: ShipmentLineUncheckedCreateNestedManyWithoutVariantInput
    movements?: InventoryMovementUncheckedCreateNestedManyWithoutVariantInput
    reservations?: InventoryReservationUncheckedCreateNestedManyWithoutVariantInput
  }

  export type ProductVariantCreateOrConnectWithoutProductInput = {
    where: ProductVariantWhereUniqueInput
    create: XOR<ProductVariantCreateWithoutProductInput, ProductVariantUncheckedCreateWithoutProductInput>
  }

  export type ProductVariantCreateManyProductInputEnvelope = {
    data: ProductVariantCreateManyProductInput | ProductVariantCreateManyProductInput[]
    skipDuplicates?: boolean
  }

  export type PackagingUnitCreateWithoutProductInput = {
    id?: string
    unitType: $Enums.PackagingUnitType
    name: string
    countOfChild: number
    createdAt?: Date | string
    containsUnit?: PackagingUnitCreateNestedOneWithoutChildUnitsInput
    childUnits?: PackagingUnitCreateNestedManyWithoutContainsUnitInput
    packagedStock?: PackagedStockCreateNestedManyWithoutUnitInput
    shipments?: ShipmentCreateNestedManyWithoutPackagingUnitInput
  }

  export type PackagingUnitUncheckedCreateWithoutProductInput = {
    id?: string
    unitType: $Enums.PackagingUnitType
    name: string
    containsUnitId?: string | null
    countOfChild: number
    createdAt?: Date | string
    childUnits?: PackagingUnitUncheckedCreateNestedManyWithoutContainsUnitInput
    packagedStock?: PackagedStockUncheckedCreateNestedManyWithoutUnitInput
    shipments?: ShipmentUncheckedCreateNestedManyWithoutPackagingUnitInput
  }

  export type PackagingUnitCreateOrConnectWithoutProductInput = {
    where: PackagingUnitWhereUniqueInput
    create: XOR<PackagingUnitCreateWithoutProductInput, PackagingUnitUncheckedCreateWithoutProductInput>
  }

  export type PackagingUnitCreateManyProductInputEnvelope = {
    data: PackagingUnitCreateManyProductInput | PackagingUnitCreateManyProductInput[]
    skipDuplicates?: boolean
  }

  export type ShipmentCreateWithoutProductInput = {
    id?: string
    status?: $Enums.ShipmentStatus
    reference?: string | null
    receivedBy: string
    receivedAt?: Date | string
    notes?: string | null
    location: StockLocationCreateNestedOneWithoutShipmentsInInput
    packagingUnit: PackagingUnitCreateNestedOneWithoutShipmentsInput
    lines?: ShipmentLineCreateNestedManyWithoutShipmentInput
  }

  export type ShipmentUncheckedCreateWithoutProductInput = {
    id?: string
    locationId: string
    packagingUnitId: string
    status?: $Enums.ShipmentStatus
    reference?: string | null
    receivedBy: string
    receivedAt?: Date | string
    notes?: string | null
    lines?: ShipmentLineUncheckedCreateNestedManyWithoutShipmentInput
  }

  export type ShipmentCreateOrConnectWithoutProductInput = {
    where: ShipmentWhereUniqueInput
    create: XOR<ShipmentCreateWithoutProductInput, ShipmentUncheckedCreateWithoutProductInput>
  }

  export type ShipmentCreateManyProductInputEnvelope = {
    data: ShipmentCreateManyProductInput | ShipmentCreateManyProductInput[]
    skipDuplicates?: boolean
  }

  export type ProductVariantUpsertWithWhereUniqueWithoutProductInput = {
    where: ProductVariantWhereUniqueInput
    update: XOR<ProductVariantUpdateWithoutProductInput, ProductVariantUncheckedUpdateWithoutProductInput>
    create: XOR<ProductVariantCreateWithoutProductInput, ProductVariantUncheckedCreateWithoutProductInput>
  }

  export type ProductVariantUpdateWithWhereUniqueWithoutProductInput = {
    where: ProductVariantWhereUniqueInput
    data: XOR<ProductVariantUpdateWithoutProductInput, ProductVariantUncheckedUpdateWithoutProductInput>
  }

  export type ProductVariantUpdateManyWithWhereWithoutProductInput = {
    where: ProductVariantScalarWhereInput
    data: XOR<ProductVariantUpdateManyMutationInput, ProductVariantUncheckedUpdateManyWithoutProductInput>
  }

  export type ProductVariantScalarWhereInput = {
    AND?: ProductVariantScalarWhereInput | ProductVariantScalarWhereInput[]
    OR?: ProductVariantScalarWhereInput[]
    NOT?: ProductVariantScalarWhereInput | ProductVariantScalarWhereInput[]
    id?: UuidFilter<"ProductVariant"> | string
    productId?: UuidFilter<"ProductVariant"> | string
    sku?: StringFilter<"ProductVariant"> | string
    size?: StringFilter<"ProductVariant"> | string
    price?: DecimalFilter<"ProductVariant"> | Decimal | DecimalJsLike | number | string
    createdAt?: DateTimeFilter<"ProductVariant"> | Date | string
    updatedAt?: DateTimeFilter<"ProductVariant"> | Date | string
  }

  export type PackagingUnitUpsertWithWhereUniqueWithoutProductInput = {
    where: PackagingUnitWhereUniqueInput
    update: XOR<PackagingUnitUpdateWithoutProductInput, PackagingUnitUncheckedUpdateWithoutProductInput>
    create: XOR<PackagingUnitCreateWithoutProductInput, PackagingUnitUncheckedCreateWithoutProductInput>
  }

  export type PackagingUnitUpdateWithWhereUniqueWithoutProductInput = {
    where: PackagingUnitWhereUniqueInput
    data: XOR<PackagingUnitUpdateWithoutProductInput, PackagingUnitUncheckedUpdateWithoutProductInput>
  }

  export type PackagingUnitUpdateManyWithWhereWithoutProductInput = {
    where: PackagingUnitScalarWhereInput
    data: XOR<PackagingUnitUpdateManyMutationInput, PackagingUnitUncheckedUpdateManyWithoutProductInput>
  }

  export type PackagingUnitScalarWhereInput = {
    AND?: PackagingUnitScalarWhereInput | PackagingUnitScalarWhereInput[]
    OR?: PackagingUnitScalarWhereInput[]
    NOT?: PackagingUnitScalarWhereInput | PackagingUnitScalarWhereInput[]
    id?: UuidFilter<"PackagingUnit"> | string
    productId?: UuidFilter<"PackagingUnit"> | string
    unitType?: EnumPackagingUnitTypeFilter<"PackagingUnit"> | $Enums.PackagingUnitType
    name?: StringFilter<"PackagingUnit"> | string
    containsUnitId?: UuidNullableFilter<"PackagingUnit"> | string | null
    countOfChild?: IntFilter<"PackagingUnit"> | number
    createdAt?: DateTimeFilter<"PackagingUnit"> | Date | string
  }

  export type ShipmentUpsertWithWhereUniqueWithoutProductInput = {
    where: ShipmentWhereUniqueInput
    update: XOR<ShipmentUpdateWithoutProductInput, ShipmentUncheckedUpdateWithoutProductInput>
    create: XOR<ShipmentCreateWithoutProductInput, ShipmentUncheckedCreateWithoutProductInput>
  }

  export type ShipmentUpdateWithWhereUniqueWithoutProductInput = {
    where: ShipmentWhereUniqueInput
    data: XOR<ShipmentUpdateWithoutProductInput, ShipmentUncheckedUpdateWithoutProductInput>
  }

  export type ShipmentUpdateManyWithWhereWithoutProductInput = {
    where: ShipmentScalarWhereInput
    data: XOR<ShipmentUpdateManyMutationInput, ShipmentUncheckedUpdateManyWithoutProductInput>
  }

  export type ShipmentScalarWhereInput = {
    AND?: ShipmentScalarWhereInput | ShipmentScalarWhereInput[]
    OR?: ShipmentScalarWhereInput[]
    NOT?: ShipmentScalarWhereInput | ShipmentScalarWhereInput[]
    id?: UuidFilter<"Shipment"> | string
    productId?: UuidFilter<"Shipment"> | string
    locationId?: UuidFilter<"Shipment"> | string
    packagingUnitId?: UuidFilter<"Shipment"> | string
    status?: EnumShipmentStatusFilter<"Shipment"> | $Enums.ShipmentStatus
    reference?: StringNullableFilter<"Shipment"> | string | null
    receivedBy?: StringFilter<"Shipment"> | string
    receivedAt?: DateTimeFilter<"Shipment"> | Date | string
    notes?: StringNullableFilter<"Shipment"> | string | null
  }

  export type ProductCreateWithoutVariantsInput = {
    id?: string
    name: string
    description?: string | null
    status?: $Enums.ProductStatus
    category?: $Enums.ProductCategory
    sizeRunMin?: number | null
    sizeRunMax?: number | null
    pairingRuleApplies?: boolean
    pairingLeniencyEnabled?: boolean
    leniencyScope?: $Enums.LeniencyScope
    createdAt?: Date | string
    updatedAt?: Date | string
    packagingUnits?: PackagingUnitCreateNestedManyWithoutProductInput
    shipments?: ShipmentCreateNestedManyWithoutProductInput
  }

  export type ProductUncheckedCreateWithoutVariantsInput = {
    id?: string
    name: string
    description?: string | null
    status?: $Enums.ProductStatus
    category?: $Enums.ProductCategory
    sizeRunMin?: number | null
    sizeRunMax?: number | null
    pairingRuleApplies?: boolean
    pairingLeniencyEnabled?: boolean
    leniencyScope?: $Enums.LeniencyScope
    createdAt?: Date | string
    updatedAt?: Date | string
    packagingUnits?: PackagingUnitUncheckedCreateNestedManyWithoutProductInput
    shipments?: ShipmentUncheckedCreateNestedManyWithoutProductInput
  }

  export type ProductCreateOrConnectWithoutVariantsInput = {
    where: ProductWhereUniqueInput
    create: XOR<ProductCreateWithoutVariantsInput, ProductUncheckedCreateWithoutVariantsInput>
  }

  export type ShelfStockCreateWithoutVariantInput = {
    id?: string
    pairCount?: number
    reservedPairs?: number
    lowStockThreshold?: number
    updatedAt?: Date | string
    location: StockLocationCreateNestedOneWithoutShelfStockInput
    colorCounts?: BoutiqueColorCountCreateNestedManyWithoutShelfStockInput
  }

  export type ShelfStockUncheckedCreateWithoutVariantInput = {
    id?: string
    locationId: string
    pairCount?: number
    reservedPairs?: number
    lowStockThreshold?: number
    updatedAt?: Date | string
    colorCounts?: BoutiqueColorCountUncheckedCreateNestedManyWithoutShelfStockInput
  }

  export type ShelfStockCreateOrConnectWithoutVariantInput = {
    where: ShelfStockWhereUniqueInput
    create: XOR<ShelfStockCreateWithoutVariantInput, ShelfStockUncheckedCreateWithoutVariantInput>
  }

  export type ShelfStockCreateManyVariantInputEnvelope = {
    data: ShelfStockCreateManyVariantInput | ShelfStockCreateManyVariantInput[]
    skipDuplicates?: boolean
  }

  export type PackagedStockCreateWithoutVariantInput = {
    id?: string
    unitCount?: number
    reservedUnits?: number
    updatedAt?: Date | string
    location: StockLocationCreateNestedOneWithoutPackagedStockInput
    unit: PackagingUnitCreateNestedOneWithoutPackagedStockInput
  }

  export type PackagedStockUncheckedCreateWithoutVariantInput = {
    id?: string
    locationId: string
    unitId: string
    unitCount?: number
    reservedUnits?: number
    updatedAt?: Date | string
  }

  export type PackagedStockCreateOrConnectWithoutVariantInput = {
    where: PackagedStockWhereUniqueInput
    create: XOR<PackagedStockCreateWithoutVariantInput, PackagedStockUncheckedCreateWithoutVariantInput>
  }

  export type PackagedStockCreateManyVariantInputEnvelope = {
    data: PackagedStockCreateManyVariantInput | PackagedStockCreateManyVariantInput[]
    skipDuplicates?: boolean
  }

  export type ShipmentLineCreateWithoutVariantInput = {
    id?: string
    pairCount: number
    shipment: ShipmentCreateNestedOneWithoutLinesInput
  }

  export type ShipmentLineUncheckedCreateWithoutVariantInput = {
    id?: string
    shipmentId: string
    pairCount: number
  }

  export type ShipmentLineCreateOrConnectWithoutVariantInput = {
    where: ShipmentLineWhereUniqueInput
    create: XOR<ShipmentLineCreateWithoutVariantInput, ShipmentLineUncheckedCreateWithoutVariantInput>
  }

  export type ShipmentLineCreateManyVariantInputEnvelope = {
    data: ShipmentLineCreateManyVariantInput | ShipmentLineCreateManyVariantInput[]
    skipDuplicates?: boolean
  }

  export type InventoryMovementCreateWithoutVariantInput = {
    id?: string
    locationId: string
    type: $Enums.MovementType
    quantity: number
    packagingUnitId?: string | null
    packagingQty?: number | null
    reason?: string | null
    performedBy: string
    referenceId?: string | null
    createdAt?: Date | string
  }

  export type InventoryMovementUncheckedCreateWithoutVariantInput = {
    id?: string
    locationId: string
    type: $Enums.MovementType
    quantity: number
    packagingUnitId?: string | null
    packagingQty?: number | null
    reason?: string | null
    performedBy: string
    referenceId?: string | null
    createdAt?: Date | string
  }

  export type InventoryMovementCreateOrConnectWithoutVariantInput = {
    where: InventoryMovementWhereUniqueInput
    create: XOR<InventoryMovementCreateWithoutVariantInput, InventoryMovementUncheckedCreateWithoutVariantInput>
  }

  export type InventoryMovementCreateManyVariantInputEnvelope = {
    data: InventoryMovementCreateManyVariantInput | InventoryMovementCreateManyVariantInput[]
    skipDuplicates?: boolean
  }

  export type InventoryReservationCreateWithoutVariantInput = {
    id?: string
    locationId: string
    quantity: number
    referenceId: string
    expiresAt: Date | string
    status?: $Enums.ReservationStatus
    createdBy: string
    releasedAt?: Date | string | null
    completedAt?: Date | string | null
    createdAt?: Date | string
  }

  export type InventoryReservationUncheckedCreateWithoutVariantInput = {
    id?: string
    locationId: string
    quantity: number
    referenceId: string
    expiresAt: Date | string
    status?: $Enums.ReservationStatus
    createdBy: string
    releasedAt?: Date | string | null
    completedAt?: Date | string | null
    createdAt?: Date | string
  }

  export type InventoryReservationCreateOrConnectWithoutVariantInput = {
    where: InventoryReservationWhereUniqueInput
    create: XOR<InventoryReservationCreateWithoutVariantInput, InventoryReservationUncheckedCreateWithoutVariantInput>
  }

  export type InventoryReservationCreateManyVariantInputEnvelope = {
    data: InventoryReservationCreateManyVariantInput | InventoryReservationCreateManyVariantInput[]
    skipDuplicates?: boolean
  }

  export type ProductUpsertWithoutVariantsInput = {
    update: XOR<ProductUpdateWithoutVariantsInput, ProductUncheckedUpdateWithoutVariantsInput>
    create: XOR<ProductCreateWithoutVariantsInput, ProductUncheckedCreateWithoutVariantsInput>
    where?: ProductWhereInput
  }

  export type ProductUpdateToOneWithWhereWithoutVariantsInput = {
    where?: ProductWhereInput
    data: XOR<ProductUpdateWithoutVariantsInput, ProductUncheckedUpdateWithoutVariantsInput>
  }

  export type ProductUpdateWithoutVariantsInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumProductStatusFieldUpdateOperationsInput | $Enums.ProductStatus
    category?: EnumProductCategoryFieldUpdateOperationsInput | $Enums.ProductCategory
    sizeRunMin?: NullableIntFieldUpdateOperationsInput | number | null
    sizeRunMax?: NullableIntFieldUpdateOperationsInput | number | null
    pairingRuleApplies?: BoolFieldUpdateOperationsInput | boolean
    pairingLeniencyEnabled?: BoolFieldUpdateOperationsInput | boolean
    leniencyScope?: EnumLeniencyScopeFieldUpdateOperationsInput | $Enums.LeniencyScope
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    packagingUnits?: PackagingUnitUpdateManyWithoutProductNestedInput
    shipments?: ShipmentUpdateManyWithoutProductNestedInput
  }

  export type ProductUncheckedUpdateWithoutVariantsInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumProductStatusFieldUpdateOperationsInput | $Enums.ProductStatus
    category?: EnumProductCategoryFieldUpdateOperationsInput | $Enums.ProductCategory
    sizeRunMin?: NullableIntFieldUpdateOperationsInput | number | null
    sizeRunMax?: NullableIntFieldUpdateOperationsInput | number | null
    pairingRuleApplies?: BoolFieldUpdateOperationsInput | boolean
    pairingLeniencyEnabled?: BoolFieldUpdateOperationsInput | boolean
    leniencyScope?: EnumLeniencyScopeFieldUpdateOperationsInput | $Enums.LeniencyScope
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    packagingUnits?: PackagingUnitUncheckedUpdateManyWithoutProductNestedInput
    shipments?: ShipmentUncheckedUpdateManyWithoutProductNestedInput
  }

  export type ShelfStockUpsertWithWhereUniqueWithoutVariantInput = {
    where: ShelfStockWhereUniqueInput
    update: XOR<ShelfStockUpdateWithoutVariantInput, ShelfStockUncheckedUpdateWithoutVariantInput>
    create: XOR<ShelfStockCreateWithoutVariantInput, ShelfStockUncheckedCreateWithoutVariantInput>
  }

  export type ShelfStockUpdateWithWhereUniqueWithoutVariantInput = {
    where: ShelfStockWhereUniqueInput
    data: XOR<ShelfStockUpdateWithoutVariantInput, ShelfStockUncheckedUpdateWithoutVariantInput>
  }

  export type ShelfStockUpdateManyWithWhereWithoutVariantInput = {
    where: ShelfStockScalarWhereInput
    data: XOR<ShelfStockUpdateManyMutationInput, ShelfStockUncheckedUpdateManyWithoutVariantInput>
  }

  export type ShelfStockScalarWhereInput = {
    AND?: ShelfStockScalarWhereInput | ShelfStockScalarWhereInput[]
    OR?: ShelfStockScalarWhereInput[]
    NOT?: ShelfStockScalarWhereInput | ShelfStockScalarWhereInput[]
    id?: UuidFilter<"ShelfStock"> | string
    locationId?: UuidFilter<"ShelfStock"> | string
    variantId?: UuidFilter<"ShelfStock"> | string
    pairCount?: IntFilter<"ShelfStock"> | number
    reservedPairs?: IntFilter<"ShelfStock"> | number
    lowStockThreshold?: IntFilter<"ShelfStock"> | number
    updatedAt?: DateTimeFilter<"ShelfStock"> | Date | string
  }

  export type PackagedStockUpsertWithWhereUniqueWithoutVariantInput = {
    where: PackagedStockWhereUniqueInput
    update: XOR<PackagedStockUpdateWithoutVariantInput, PackagedStockUncheckedUpdateWithoutVariantInput>
    create: XOR<PackagedStockCreateWithoutVariantInput, PackagedStockUncheckedCreateWithoutVariantInput>
  }

  export type PackagedStockUpdateWithWhereUniqueWithoutVariantInput = {
    where: PackagedStockWhereUniqueInput
    data: XOR<PackagedStockUpdateWithoutVariantInput, PackagedStockUncheckedUpdateWithoutVariantInput>
  }

  export type PackagedStockUpdateManyWithWhereWithoutVariantInput = {
    where: PackagedStockScalarWhereInput
    data: XOR<PackagedStockUpdateManyMutationInput, PackagedStockUncheckedUpdateManyWithoutVariantInput>
  }

  export type PackagedStockScalarWhereInput = {
    AND?: PackagedStockScalarWhereInput | PackagedStockScalarWhereInput[]
    OR?: PackagedStockScalarWhereInput[]
    NOT?: PackagedStockScalarWhereInput | PackagedStockScalarWhereInput[]
    id?: UuidFilter<"PackagedStock"> | string
    locationId?: UuidFilter<"PackagedStock"> | string
    variantId?: UuidFilter<"PackagedStock"> | string
    unitId?: UuidFilter<"PackagedStock"> | string
    unitCount?: IntFilter<"PackagedStock"> | number
    reservedUnits?: IntFilter<"PackagedStock"> | number
    updatedAt?: DateTimeFilter<"PackagedStock"> | Date | string
  }

  export type ShipmentLineUpsertWithWhereUniqueWithoutVariantInput = {
    where: ShipmentLineWhereUniqueInput
    update: XOR<ShipmentLineUpdateWithoutVariantInput, ShipmentLineUncheckedUpdateWithoutVariantInput>
    create: XOR<ShipmentLineCreateWithoutVariantInput, ShipmentLineUncheckedCreateWithoutVariantInput>
  }

  export type ShipmentLineUpdateWithWhereUniqueWithoutVariantInput = {
    where: ShipmentLineWhereUniqueInput
    data: XOR<ShipmentLineUpdateWithoutVariantInput, ShipmentLineUncheckedUpdateWithoutVariantInput>
  }

  export type ShipmentLineUpdateManyWithWhereWithoutVariantInput = {
    where: ShipmentLineScalarWhereInput
    data: XOR<ShipmentLineUpdateManyMutationInput, ShipmentLineUncheckedUpdateManyWithoutVariantInput>
  }

  export type ShipmentLineScalarWhereInput = {
    AND?: ShipmentLineScalarWhereInput | ShipmentLineScalarWhereInput[]
    OR?: ShipmentLineScalarWhereInput[]
    NOT?: ShipmentLineScalarWhereInput | ShipmentLineScalarWhereInput[]
    id?: UuidFilter<"ShipmentLine"> | string
    shipmentId?: UuidFilter<"ShipmentLine"> | string
    variantId?: UuidFilter<"ShipmentLine"> | string
    pairCount?: IntFilter<"ShipmentLine"> | number
  }

  export type InventoryMovementUpsertWithWhereUniqueWithoutVariantInput = {
    where: InventoryMovementWhereUniqueInput
    update: XOR<InventoryMovementUpdateWithoutVariantInput, InventoryMovementUncheckedUpdateWithoutVariantInput>
    create: XOR<InventoryMovementCreateWithoutVariantInput, InventoryMovementUncheckedCreateWithoutVariantInput>
  }

  export type InventoryMovementUpdateWithWhereUniqueWithoutVariantInput = {
    where: InventoryMovementWhereUniqueInput
    data: XOR<InventoryMovementUpdateWithoutVariantInput, InventoryMovementUncheckedUpdateWithoutVariantInput>
  }

  export type InventoryMovementUpdateManyWithWhereWithoutVariantInput = {
    where: InventoryMovementScalarWhereInput
    data: XOR<InventoryMovementUpdateManyMutationInput, InventoryMovementUncheckedUpdateManyWithoutVariantInput>
  }

  export type InventoryMovementScalarWhereInput = {
    AND?: InventoryMovementScalarWhereInput | InventoryMovementScalarWhereInput[]
    OR?: InventoryMovementScalarWhereInput[]
    NOT?: InventoryMovementScalarWhereInput | InventoryMovementScalarWhereInput[]
    id?: UuidFilter<"InventoryMovement"> | string
    variantId?: UuidFilter<"InventoryMovement"> | string
    locationId?: UuidFilter<"InventoryMovement"> | string
    type?: EnumMovementTypeFilter<"InventoryMovement"> | $Enums.MovementType
    quantity?: IntFilter<"InventoryMovement"> | number
    packagingUnitId?: UuidNullableFilter<"InventoryMovement"> | string | null
    packagingQty?: IntNullableFilter<"InventoryMovement"> | number | null
    reason?: StringNullableFilter<"InventoryMovement"> | string | null
    performedBy?: StringFilter<"InventoryMovement"> | string
    referenceId?: StringNullableFilter<"InventoryMovement"> | string | null
    createdAt?: DateTimeFilter<"InventoryMovement"> | Date | string
  }

  export type InventoryReservationUpsertWithWhereUniqueWithoutVariantInput = {
    where: InventoryReservationWhereUniqueInput
    update: XOR<InventoryReservationUpdateWithoutVariantInput, InventoryReservationUncheckedUpdateWithoutVariantInput>
    create: XOR<InventoryReservationCreateWithoutVariantInput, InventoryReservationUncheckedCreateWithoutVariantInput>
  }

  export type InventoryReservationUpdateWithWhereUniqueWithoutVariantInput = {
    where: InventoryReservationWhereUniqueInput
    data: XOR<InventoryReservationUpdateWithoutVariantInput, InventoryReservationUncheckedUpdateWithoutVariantInput>
  }

  export type InventoryReservationUpdateManyWithWhereWithoutVariantInput = {
    where: InventoryReservationScalarWhereInput
    data: XOR<InventoryReservationUpdateManyMutationInput, InventoryReservationUncheckedUpdateManyWithoutVariantInput>
  }

  export type InventoryReservationScalarWhereInput = {
    AND?: InventoryReservationScalarWhereInput | InventoryReservationScalarWhereInput[]
    OR?: InventoryReservationScalarWhereInput[]
    NOT?: InventoryReservationScalarWhereInput | InventoryReservationScalarWhereInput[]
    id?: UuidFilter<"InventoryReservation"> | string
    variantId?: UuidFilter<"InventoryReservation"> | string
    locationId?: UuidFilter<"InventoryReservation"> | string
    quantity?: IntFilter<"InventoryReservation"> | number
    referenceId?: StringFilter<"InventoryReservation"> | string
    expiresAt?: DateTimeFilter<"InventoryReservation"> | Date | string
    status?: EnumReservationStatusFilter<"InventoryReservation"> | $Enums.ReservationStatus
    createdBy?: StringFilter<"InventoryReservation"> | string
    releasedAt?: DateTimeNullableFilter<"InventoryReservation"> | Date | string | null
    completedAt?: DateTimeNullableFilter<"InventoryReservation"> | Date | string | null
    createdAt?: DateTimeFilter<"InventoryReservation"> | Date | string
  }

  export type ProductCreateWithoutPackagingUnitsInput = {
    id?: string
    name: string
    description?: string | null
    status?: $Enums.ProductStatus
    category?: $Enums.ProductCategory
    sizeRunMin?: number | null
    sizeRunMax?: number | null
    pairingRuleApplies?: boolean
    pairingLeniencyEnabled?: boolean
    leniencyScope?: $Enums.LeniencyScope
    createdAt?: Date | string
    updatedAt?: Date | string
    variants?: ProductVariantCreateNestedManyWithoutProductInput
    shipments?: ShipmentCreateNestedManyWithoutProductInput
  }

  export type ProductUncheckedCreateWithoutPackagingUnitsInput = {
    id?: string
    name: string
    description?: string | null
    status?: $Enums.ProductStatus
    category?: $Enums.ProductCategory
    sizeRunMin?: number | null
    sizeRunMax?: number | null
    pairingRuleApplies?: boolean
    pairingLeniencyEnabled?: boolean
    leniencyScope?: $Enums.LeniencyScope
    createdAt?: Date | string
    updatedAt?: Date | string
    variants?: ProductVariantUncheckedCreateNestedManyWithoutProductInput
    shipments?: ShipmentUncheckedCreateNestedManyWithoutProductInput
  }

  export type ProductCreateOrConnectWithoutPackagingUnitsInput = {
    where: ProductWhereUniqueInput
    create: XOR<ProductCreateWithoutPackagingUnitsInput, ProductUncheckedCreateWithoutPackagingUnitsInput>
  }

  export type PackagingUnitCreateWithoutChildUnitsInput = {
    id?: string
    unitType: $Enums.PackagingUnitType
    name: string
    countOfChild: number
    createdAt?: Date | string
    product: ProductCreateNestedOneWithoutPackagingUnitsInput
    containsUnit?: PackagingUnitCreateNestedOneWithoutChildUnitsInput
    packagedStock?: PackagedStockCreateNestedManyWithoutUnitInput
    shipments?: ShipmentCreateNestedManyWithoutPackagingUnitInput
  }

  export type PackagingUnitUncheckedCreateWithoutChildUnitsInput = {
    id?: string
    productId: string
    unitType: $Enums.PackagingUnitType
    name: string
    containsUnitId?: string | null
    countOfChild: number
    createdAt?: Date | string
    packagedStock?: PackagedStockUncheckedCreateNestedManyWithoutUnitInput
    shipments?: ShipmentUncheckedCreateNestedManyWithoutPackagingUnitInput
  }

  export type PackagingUnitCreateOrConnectWithoutChildUnitsInput = {
    where: PackagingUnitWhereUniqueInput
    create: XOR<PackagingUnitCreateWithoutChildUnitsInput, PackagingUnitUncheckedCreateWithoutChildUnitsInput>
  }

  export type PackagingUnitCreateWithoutContainsUnitInput = {
    id?: string
    unitType: $Enums.PackagingUnitType
    name: string
    countOfChild: number
    createdAt?: Date | string
    product: ProductCreateNestedOneWithoutPackagingUnitsInput
    childUnits?: PackagingUnitCreateNestedManyWithoutContainsUnitInput
    packagedStock?: PackagedStockCreateNestedManyWithoutUnitInput
    shipments?: ShipmentCreateNestedManyWithoutPackagingUnitInput
  }

  export type PackagingUnitUncheckedCreateWithoutContainsUnitInput = {
    id?: string
    productId: string
    unitType: $Enums.PackagingUnitType
    name: string
    countOfChild: number
    createdAt?: Date | string
    childUnits?: PackagingUnitUncheckedCreateNestedManyWithoutContainsUnitInput
    packagedStock?: PackagedStockUncheckedCreateNestedManyWithoutUnitInput
    shipments?: ShipmentUncheckedCreateNestedManyWithoutPackagingUnitInput
  }

  export type PackagingUnitCreateOrConnectWithoutContainsUnitInput = {
    where: PackagingUnitWhereUniqueInput
    create: XOR<PackagingUnitCreateWithoutContainsUnitInput, PackagingUnitUncheckedCreateWithoutContainsUnitInput>
  }

  export type PackagingUnitCreateManyContainsUnitInputEnvelope = {
    data: PackagingUnitCreateManyContainsUnitInput | PackagingUnitCreateManyContainsUnitInput[]
    skipDuplicates?: boolean
  }

  export type PackagedStockCreateWithoutUnitInput = {
    id?: string
    unitCount?: number
    reservedUnits?: number
    updatedAt?: Date | string
    location: StockLocationCreateNestedOneWithoutPackagedStockInput
    variant: ProductVariantCreateNestedOneWithoutPackagedStockInput
  }

  export type PackagedStockUncheckedCreateWithoutUnitInput = {
    id?: string
    locationId: string
    variantId: string
    unitCount?: number
    reservedUnits?: number
    updatedAt?: Date | string
  }

  export type PackagedStockCreateOrConnectWithoutUnitInput = {
    where: PackagedStockWhereUniqueInput
    create: XOR<PackagedStockCreateWithoutUnitInput, PackagedStockUncheckedCreateWithoutUnitInput>
  }

  export type PackagedStockCreateManyUnitInputEnvelope = {
    data: PackagedStockCreateManyUnitInput | PackagedStockCreateManyUnitInput[]
    skipDuplicates?: boolean
  }

  export type ShipmentCreateWithoutPackagingUnitInput = {
    id?: string
    status?: $Enums.ShipmentStatus
    reference?: string | null
    receivedBy: string
    receivedAt?: Date | string
    notes?: string | null
    product: ProductCreateNestedOneWithoutShipmentsInput
    location: StockLocationCreateNestedOneWithoutShipmentsInInput
    lines?: ShipmentLineCreateNestedManyWithoutShipmentInput
  }

  export type ShipmentUncheckedCreateWithoutPackagingUnitInput = {
    id?: string
    productId: string
    locationId: string
    status?: $Enums.ShipmentStatus
    reference?: string | null
    receivedBy: string
    receivedAt?: Date | string
    notes?: string | null
    lines?: ShipmentLineUncheckedCreateNestedManyWithoutShipmentInput
  }

  export type ShipmentCreateOrConnectWithoutPackagingUnitInput = {
    where: ShipmentWhereUniqueInput
    create: XOR<ShipmentCreateWithoutPackagingUnitInput, ShipmentUncheckedCreateWithoutPackagingUnitInput>
  }

  export type ShipmentCreateManyPackagingUnitInputEnvelope = {
    data: ShipmentCreateManyPackagingUnitInput | ShipmentCreateManyPackagingUnitInput[]
    skipDuplicates?: boolean
  }

  export type ProductUpsertWithoutPackagingUnitsInput = {
    update: XOR<ProductUpdateWithoutPackagingUnitsInput, ProductUncheckedUpdateWithoutPackagingUnitsInput>
    create: XOR<ProductCreateWithoutPackagingUnitsInput, ProductUncheckedCreateWithoutPackagingUnitsInput>
    where?: ProductWhereInput
  }

  export type ProductUpdateToOneWithWhereWithoutPackagingUnitsInput = {
    where?: ProductWhereInput
    data: XOR<ProductUpdateWithoutPackagingUnitsInput, ProductUncheckedUpdateWithoutPackagingUnitsInput>
  }

  export type ProductUpdateWithoutPackagingUnitsInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumProductStatusFieldUpdateOperationsInput | $Enums.ProductStatus
    category?: EnumProductCategoryFieldUpdateOperationsInput | $Enums.ProductCategory
    sizeRunMin?: NullableIntFieldUpdateOperationsInput | number | null
    sizeRunMax?: NullableIntFieldUpdateOperationsInput | number | null
    pairingRuleApplies?: BoolFieldUpdateOperationsInput | boolean
    pairingLeniencyEnabled?: BoolFieldUpdateOperationsInput | boolean
    leniencyScope?: EnumLeniencyScopeFieldUpdateOperationsInput | $Enums.LeniencyScope
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    variants?: ProductVariantUpdateManyWithoutProductNestedInput
    shipments?: ShipmentUpdateManyWithoutProductNestedInput
  }

  export type ProductUncheckedUpdateWithoutPackagingUnitsInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumProductStatusFieldUpdateOperationsInput | $Enums.ProductStatus
    category?: EnumProductCategoryFieldUpdateOperationsInput | $Enums.ProductCategory
    sizeRunMin?: NullableIntFieldUpdateOperationsInput | number | null
    sizeRunMax?: NullableIntFieldUpdateOperationsInput | number | null
    pairingRuleApplies?: BoolFieldUpdateOperationsInput | boolean
    pairingLeniencyEnabled?: BoolFieldUpdateOperationsInput | boolean
    leniencyScope?: EnumLeniencyScopeFieldUpdateOperationsInput | $Enums.LeniencyScope
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    variants?: ProductVariantUncheckedUpdateManyWithoutProductNestedInput
    shipments?: ShipmentUncheckedUpdateManyWithoutProductNestedInput
  }

  export type PackagingUnitUpsertWithoutChildUnitsInput = {
    update: XOR<PackagingUnitUpdateWithoutChildUnitsInput, PackagingUnitUncheckedUpdateWithoutChildUnitsInput>
    create: XOR<PackagingUnitCreateWithoutChildUnitsInput, PackagingUnitUncheckedCreateWithoutChildUnitsInput>
    where?: PackagingUnitWhereInput
  }

  export type PackagingUnitUpdateToOneWithWhereWithoutChildUnitsInput = {
    where?: PackagingUnitWhereInput
    data: XOR<PackagingUnitUpdateWithoutChildUnitsInput, PackagingUnitUncheckedUpdateWithoutChildUnitsInput>
  }

  export type PackagingUnitUpdateWithoutChildUnitsInput = {
    id?: StringFieldUpdateOperationsInput | string
    unitType?: EnumPackagingUnitTypeFieldUpdateOperationsInput | $Enums.PackagingUnitType
    name?: StringFieldUpdateOperationsInput | string
    countOfChild?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    product?: ProductUpdateOneRequiredWithoutPackagingUnitsNestedInput
    containsUnit?: PackagingUnitUpdateOneWithoutChildUnitsNestedInput
    packagedStock?: PackagedStockUpdateManyWithoutUnitNestedInput
    shipments?: ShipmentUpdateManyWithoutPackagingUnitNestedInput
  }

  export type PackagingUnitUncheckedUpdateWithoutChildUnitsInput = {
    id?: StringFieldUpdateOperationsInput | string
    productId?: StringFieldUpdateOperationsInput | string
    unitType?: EnumPackagingUnitTypeFieldUpdateOperationsInput | $Enums.PackagingUnitType
    name?: StringFieldUpdateOperationsInput | string
    containsUnitId?: NullableStringFieldUpdateOperationsInput | string | null
    countOfChild?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    packagedStock?: PackagedStockUncheckedUpdateManyWithoutUnitNestedInput
    shipments?: ShipmentUncheckedUpdateManyWithoutPackagingUnitNestedInput
  }

  export type PackagingUnitUpsertWithWhereUniqueWithoutContainsUnitInput = {
    where: PackagingUnitWhereUniqueInput
    update: XOR<PackagingUnitUpdateWithoutContainsUnitInput, PackagingUnitUncheckedUpdateWithoutContainsUnitInput>
    create: XOR<PackagingUnitCreateWithoutContainsUnitInput, PackagingUnitUncheckedCreateWithoutContainsUnitInput>
  }

  export type PackagingUnitUpdateWithWhereUniqueWithoutContainsUnitInput = {
    where: PackagingUnitWhereUniqueInput
    data: XOR<PackagingUnitUpdateWithoutContainsUnitInput, PackagingUnitUncheckedUpdateWithoutContainsUnitInput>
  }

  export type PackagingUnitUpdateManyWithWhereWithoutContainsUnitInput = {
    where: PackagingUnitScalarWhereInput
    data: XOR<PackagingUnitUpdateManyMutationInput, PackagingUnitUncheckedUpdateManyWithoutContainsUnitInput>
  }

  export type PackagedStockUpsertWithWhereUniqueWithoutUnitInput = {
    where: PackagedStockWhereUniqueInput
    update: XOR<PackagedStockUpdateWithoutUnitInput, PackagedStockUncheckedUpdateWithoutUnitInput>
    create: XOR<PackagedStockCreateWithoutUnitInput, PackagedStockUncheckedCreateWithoutUnitInput>
  }

  export type PackagedStockUpdateWithWhereUniqueWithoutUnitInput = {
    where: PackagedStockWhereUniqueInput
    data: XOR<PackagedStockUpdateWithoutUnitInput, PackagedStockUncheckedUpdateWithoutUnitInput>
  }

  export type PackagedStockUpdateManyWithWhereWithoutUnitInput = {
    where: PackagedStockScalarWhereInput
    data: XOR<PackagedStockUpdateManyMutationInput, PackagedStockUncheckedUpdateManyWithoutUnitInput>
  }

  export type ShipmentUpsertWithWhereUniqueWithoutPackagingUnitInput = {
    where: ShipmentWhereUniqueInput
    update: XOR<ShipmentUpdateWithoutPackagingUnitInput, ShipmentUncheckedUpdateWithoutPackagingUnitInput>
    create: XOR<ShipmentCreateWithoutPackagingUnitInput, ShipmentUncheckedCreateWithoutPackagingUnitInput>
  }

  export type ShipmentUpdateWithWhereUniqueWithoutPackagingUnitInput = {
    where: ShipmentWhereUniqueInput
    data: XOR<ShipmentUpdateWithoutPackagingUnitInput, ShipmentUncheckedUpdateWithoutPackagingUnitInput>
  }

  export type ShipmentUpdateManyWithWhereWithoutPackagingUnitInput = {
    where: ShipmentScalarWhereInput
    data: XOR<ShipmentUpdateManyMutationInput, ShipmentUncheckedUpdateManyWithoutPackagingUnitInput>
  }

  export type PackagedStockCreateWithoutLocationInput = {
    id?: string
    unitCount?: number
    reservedUnits?: number
    updatedAt?: Date | string
    variant: ProductVariantCreateNestedOneWithoutPackagedStockInput
    unit: PackagingUnitCreateNestedOneWithoutPackagedStockInput
  }

  export type PackagedStockUncheckedCreateWithoutLocationInput = {
    id?: string
    variantId: string
    unitId: string
    unitCount?: number
    reservedUnits?: number
    updatedAt?: Date | string
  }

  export type PackagedStockCreateOrConnectWithoutLocationInput = {
    where: PackagedStockWhereUniqueInput
    create: XOR<PackagedStockCreateWithoutLocationInput, PackagedStockUncheckedCreateWithoutLocationInput>
  }

  export type PackagedStockCreateManyLocationInputEnvelope = {
    data: PackagedStockCreateManyLocationInput | PackagedStockCreateManyLocationInput[]
    skipDuplicates?: boolean
  }

  export type ShelfStockCreateWithoutLocationInput = {
    id?: string
    pairCount?: number
    reservedPairs?: number
    lowStockThreshold?: number
    updatedAt?: Date | string
    variant: ProductVariantCreateNestedOneWithoutShelfStockInput
    colorCounts?: BoutiqueColorCountCreateNestedManyWithoutShelfStockInput
  }

  export type ShelfStockUncheckedCreateWithoutLocationInput = {
    id?: string
    variantId: string
    pairCount?: number
    reservedPairs?: number
    lowStockThreshold?: number
    updatedAt?: Date | string
    colorCounts?: BoutiqueColorCountUncheckedCreateNestedManyWithoutShelfStockInput
  }

  export type ShelfStockCreateOrConnectWithoutLocationInput = {
    where: ShelfStockWhereUniqueInput
    create: XOR<ShelfStockCreateWithoutLocationInput, ShelfStockUncheckedCreateWithoutLocationInput>
  }

  export type ShelfStockCreateManyLocationInputEnvelope = {
    data: ShelfStockCreateManyLocationInput | ShelfStockCreateManyLocationInput[]
    skipDuplicates?: boolean
  }

  export type ShipmentCreateWithoutLocationInput = {
    id?: string
    status?: $Enums.ShipmentStatus
    reference?: string | null
    receivedBy: string
    receivedAt?: Date | string
    notes?: string | null
    product: ProductCreateNestedOneWithoutShipmentsInput
    packagingUnit: PackagingUnitCreateNestedOneWithoutShipmentsInput
    lines?: ShipmentLineCreateNestedManyWithoutShipmentInput
  }

  export type ShipmentUncheckedCreateWithoutLocationInput = {
    id?: string
    productId: string
    packagingUnitId: string
    status?: $Enums.ShipmentStatus
    reference?: string | null
    receivedBy: string
    receivedAt?: Date | string
    notes?: string | null
    lines?: ShipmentLineUncheckedCreateNestedManyWithoutShipmentInput
  }

  export type ShipmentCreateOrConnectWithoutLocationInput = {
    where: ShipmentWhereUniqueInput
    create: XOR<ShipmentCreateWithoutLocationInput, ShipmentUncheckedCreateWithoutLocationInput>
  }

  export type ShipmentCreateManyLocationInputEnvelope = {
    data: ShipmentCreateManyLocationInput | ShipmentCreateManyLocationInput[]
    skipDuplicates?: boolean
  }

  export type PackagedStockUpsertWithWhereUniqueWithoutLocationInput = {
    where: PackagedStockWhereUniqueInput
    update: XOR<PackagedStockUpdateWithoutLocationInput, PackagedStockUncheckedUpdateWithoutLocationInput>
    create: XOR<PackagedStockCreateWithoutLocationInput, PackagedStockUncheckedCreateWithoutLocationInput>
  }

  export type PackagedStockUpdateWithWhereUniqueWithoutLocationInput = {
    where: PackagedStockWhereUniqueInput
    data: XOR<PackagedStockUpdateWithoutLocationInput, PackagedStockUncheckedUpdateWithoutLocationInput>
  }

  export type PackagedStockUpdateManyWithWhereWithoutLocationInput = {
    where: PackagedStockScalarWhereInput
    data: XOR<PackagedStockUpdateManyMutationInput, PackagedStockUncheckedUpdateManyWithoutLocationInput>
  }

  export type ShelfStockUpsertWithWhereUniqueWithoutLocationInput = {
    where: ShelfStockWhereUniqueInput
    update: XOR<ShelfStockUpdateWithoutLocationInput, ShelfStockUncheckedUpdateWithoutLocationInput>
    create: XOR<ShelfStockCreateWithoutLocationInput, ShelfStockUncheckedCreateWithoutLocationInput>
  }

  export type ShelfStockUpdateWithWhereUniqueWithoutLocationInput = {
    where: ShelfStockWhereUniqueInput
    data: XOR<ShelfStockUpdateWithoutLocationInput, ShelfStockUncheckedUpdateWithoutLocationInput>
  }

  export type ShelfStockUpdateManyWithWhereWithoutLocationInput = {
    where: ShelfStockScalarWhereInput
    data: XOR<ShelfStockUpdateManyMutationInput, ShelfStockUncheckedUpdateManyWithoutLocationInput>
  }

  export type ShipmentUpsertWithWhereUniqueWithoutLocationInput = {
    where: ShipmentWhereUniqueInput
    update: XOR<ShipmentUpdateWithoutLocationInput, ShipmentUncheckedUpdateWithoutLocationInput>
    create: XOR<ShipmentCreateWithoutLocationInput, ShipmentUncheckedCreateWithoutLocationInput>
  }

  export type ShipmentUpdateWithWhereUniqueWithoutLocationInput = {
    where: ShipmentWhereUniqueInput
    data: XOR<ShipmentUpdateWithoutLocationInput, ShipmentUncheckedUpdateWithoutLocationInput>
  }

  export type ShipmentUpdateManyWithWhereWithoutLocationInput = {
    where: ShipmentScalarWhereInput
    data: XOR<ShipmentUpdateManyMutationInput, ShipmentUncheckedUpdateManyWithoutLocationInput>
  }

  export type StockLocationCreateWithoutPackagedStockInput = {
    id?: string
    branchId: string
    type: $Enums.LocationType
    isBoutique?: boolean
    createdAt?: Date | string
    shelfStock?: ShelfStockCreateNestedManyWithoutLocationInput
    shipmentsIn?: ShipmentCreateNestedManyWithoutLocationInput
  }

  export type StockLocationUncheckedCreateWithoutPackagedStockInput = {
    id?: string
    branchId: string
    type: $Enums.LocationType
    isBoutique?: boolean
    createdAt?: Date | string
    shelfStock?: ShelfStockUncheckedCreateNestedManyWithoutLocationInput
    shipmentsIn?: ShipmentUncheckedCreateNestedManyWithoutLocationInput
  }

  export type StockLocationCreateOrConnectWithoutPackagedStockInput = {
    where: StockLocationWhereUniqueInput
    create: XOR<StockLocationCreateWithoutPackagedStockInput, StockLocationUncheckedCreateWithoutPackagedStockInput>
  }

  export type ProductVariantCreateWithoutPackagedStockInput = {
    id?: string
    sku: string
    size: string
    price: Decimal | DecimalJsLike | number | string
    createdAt?: Date | string
    updatedAt?: Date | string
    product: ProductCreateNestedOneWithoutVariantsInput
    shelfStock?: ShelfStockCreateNestedManyWithoutVariantInput
    shipmentLines?: ShipmentLineCreateNestedManyWithoutVariantInput
    movements?: InventoryMovementCreateNestedManyWithoutVariantInput
    reservations?: InventoryReservationCreateNestedManyWithoutVariantInput
  }

  export type ProductVariantUncheckedCreateWithoutPackagedStockInput = {
    id?: string
    productId: string
    sku: string
    size: string
    price: Decimal | DecimalJsLike | number | string
    createdAt?: Date | string
    updatedAt?: Date | string
    shelfStock?: ShelfStockUncheckedCreateNestedManyWithoutVariantInput
    shipmentLines?: ShipmentLineUncheckedCreateNestedManyWithoutVariantInput
    movements?: InventoryMovementUncheckedCreateNestedManyWithoutVariantInput
    reservations?: InventoryReservationUncheckedCreateNestedManyWithoutVariantInput
  }

  export type ProductVariantCreateOrConnectWithoutPackagedStockInput = {
    where: ProductVariantWhereUniqueInput
    create: XOR<ProductVariantCreateWithoutPackagedStockInput, ProductVariantUncheckedCreateWithoutPackagedStockInput>
  }

  export type PackagingUnitCreateWithoutPackagedStockInput = {
    id?: string
    unitType: $Enums.PackagingUnitType
    name: string
    countOfChild: number
    createdAt?: Date | string
    product: ProductCreateNestedOneWithoutPackagingUnitsInput
    containsUnit?: PackagingUnitCreateNestedOneWithoutChildUnitsInput
    childUnits?: PackagingUnitCreateNestedManyWithoutContainsUnitInput
    shipments?: ShipmentCreateNestedManyWithoutPackagingUnitInput
  }

  export type PackagingUnitUncheckedCreateWithoutPackagedStockInput = {
    id?: string
    productId: string
    unitType: $Enums.PackagingUnitType
    name: string
    containsUnitId?: string | null
    countOfChild: number
    createdAt?: Date | string
    childUnits?: PackagingUnitUncheckedCreateNestedManyWithoutContainsUnitInput
    shipments?: ShipmentUncheckedCreateNestedManyWithoutPackagingUnitInput
  }

  export type PackagingUnitCreateOrConnectWithoutPackagedStockInput = {
    where: PackagingUnitWhereUniqueInput
    create: XOR<PackagingUnitCreateWithoutPackagedStockInput, PackagingUnitUncheckedCreateWithoutPackagedStockInput>
  }

  export type StockLocationUpsertWithoutPackagedStockInput = {
    update: XOR<StockLocationUpdateWithoutPackagedStockInput, StockLocationUncheckedUpdateWithoutPackagedStockInput>
    create: XOR<StockLocationCreateWithoutPackagedStockInput, StockLocationUncheckedCreateWithoutPackagedStockInput>
    where?: StockLocationWhereInput
  }

  export type StockLocationUpdateToOneWithWhereWithoutPackagedStockInput = {
    where?: StockLocationWhereInput
    data: XOR<StockLocationUpdateWithoutPackagedStockInput, StockLocationUncheckedUpdateWithoutPackagedStockInput>
  }

  export type StockLocationUpdateWithoutPackagedStockInput = {
    id?: StringFieldUpdateOperationsInput | string
    branchId?: StringFieldUpdateOperationsInput | string
    type?: EnumLocationTypeFieldUpdateOperationsInput | $Enums.LocationType
    isBoutique?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    shelfStock?: ShelfStockUpdateManyWithoutLocationNestedInput
    shipmentsIn?: ShipmentUpdateManyWithoutLocationNestedInput
  }

  export type StockLocationUncheckedUpdateWithoutPackagedStockInput = {
    id?: StringFieldUpdateOperationsInput | string
    branchId?: StringFieldUpdateOperationsInput | string
    type?: EnumLocationTypeFieldUpdateOperationsInput | $Enums.LocationType
    isBoutique?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    shelfStock?: ShelfStockUncheckedUpdateManyWithoutLocationNestedInput
    shipmentsIn?: ShipmentUncheckedUpdateManyWithoutLocationNestedInput
  }

  export type ProductVariantUpsertWithoutPackagedStockInput = {
    update: XOR<ProductVariantUpdateWithoutPackagedStockInput, ProductVariantUncheckedUpdateWithoutPackagedStockInput>
    create: XOR<ProductVariantCreateWithoutPackagedStockInput, ProductVariantUncheckedCreateWithoutPackagedStockInput>
    where?: ProductVariantWhereInput
  }

  export type ProductVariantUpdateToOneWithWhereWithoutPackagedStockInput = {
    where?: ProductVariantWhereInput
    data: XOR<ProductVariantUpdateWithoutPackagedStockInput, ProductVariantUncheckedUpdateWithoutPackagedStockInput>
  }

  export type ProductVariantUpdateWithoutPackagedStockInput = {
    id?: StringFieldUpdateOperationsInput | string
    sku?: StringFieldUpdateOperationsInput | string
    size?: StringFieldUpdateOperationsInput | string
    price?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    product?: ProductUpdateOneRequiredWithoutVariantsNestedInput
    shelfStock?: ShelfStockUpdateManyWithoutVariantNestedInput
    shipmentLines?: ShipmentLineUpdateManyWithoutVariantNestedInput
    movements?: InventoryMovementUpdateManyWithoutVariantNestedInput
    reservations?: InventoryReservationUpdateManyWithoutVariantNestedInput
  }

  export type ProductVariantUncheckedUpdateWithoutPackagedStockInput = {
    id?: StringFieldUpdateOperationsInput | string
    productId?: StringFieldUpdateOperationsInput | string
    sku?: StringFieldUpdateOperationsInput | string
    size?: StringFieldUpdateOperationsInput | string
    price?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    shelfStock?: ShelfStockUncheckedUpdateManyWithoutVariantNestedInput
    shipmentLines?: ShipmentLineUncheckedUpdateManyWithoutVariantNestedInput
    movements?: InventoryMovementUncheckedUpdateManyWithoutVariantNestedInput
    reservations?: InventoryReservationUncheckedUpdateManyWithoutVariantNestedInput
  }

  export type PackagingUnitUpsertWithoutPackagedStockInput = {
    update: XOR<PackagingUnitUpdateWithoutPackagedStockInput, PackagingUnitUncheckedUpdateWithoutPackagedStockInput>
    create: XOR<PackagingUnitCreateWithoutPackagedStockInput, PackagingUnitUncheckedCreateWithoutPackagedStockInput>
    where?: PackagingUnitWhereInput
  }

  export type PackagingUnitUpdateToOneWithWhereWithoutPackagedStockInput = {
    where?: PackagingUnitWhereInput
    data: XOR<PackagingUnitUpdateWithoutPackagedStockInput, PackagingUnitUncheckedUpdateWithoutPackagedStockInput>
  }

  export type PackagingUnitUpdateWithoutPackagedStockInput = {
    id?: StringFieldUpdateOperationsInput | string
    unitType?: EnumPackagingUnitTypeFieldUpdateOperationsInput | $Enums.PackagingUnitType
    name?: StringFieldUpdateOperationsInput | string
    countOfChild?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    product?: ProductUpdateOneRequiredWithoutPackagingUnitsNestedInput
    containsUnit?: PackagingUnitUpdateOneWithoutChildUnitsNestedInput
    childUnits?: PackagingUnitUpdateManyWithoutContainsUnitNestedInput
    shipments?: ShipmentUpdateManyWithoutPackagingUnitNestedInput
  }

  export type PackagingUnitUncheckedUpdateWithoutPackagedStockInput = {
    id?: StringFieldUpdateOperationsInput | string
    productId?: StringFieldUpdateOperationsInput | string
    unitType?: EnumPackagingUnitTypeFieldUpdateOperationsInput | $Enums.PackagingUnitType
    name?: StringFieldUpdateOperationsInput | string
    containsUnitId?: NullableStringFieldUpdateOperationsInput | string | null
    countOfChild?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    childUnits?: PackagingUnitUncheckedUpdateManyWithoutContainsUnitNestedInput
    shipments?: ShipmentUncheckedUpdateManyWithoutPackagingUnitNestedInput
  }

  export type StockLocationCreateWithoutShelfStockInput = {
    id?: string
    branchId: string
    type: $Enums.LocationType
    isBoutique?: boolean
    createdAt?: Date | string
    packagedStock?: PackagedStockCreateNestedManyWithoutLocationInput
    shipmentsIn?: ShipmentCreateNestedManyWithoutLocationInput
  }

  export type StockLocationUncheckedCreateWithoutShelfStockInput = {
    id?: string
    branchId: string
    type: $Enums.LocationType
    isBoutique?: boolean
    createdAt?: Date | string
    packagedStock?: PackagedStockUncheckedCreateNestedManyWithoutLocationInput
    shipmentsIn?: ShipmentUncheckedCreateNestedManyWithoutLocationInput
  }

  export type StockLocationCreateOrConnectWithoutShelfStockInput = {
    where: StockLocationWhereUniqueInput
    create: XOR<StockLocationCreateWithoutShelfStockInput, StockLocationUncheckedCreateWithoutShelfStockInput>
  }

  export type ProductVariantCreateWithoutShelfStockInput = {
    id?: string
    sku: string
    size: string
    price: Decimal | DecimalJsLike | number | string
    createdAt?: Date | string
    updatedAt?: Date | string
    product: ProductCreateNestedOneWithoutVariantsInput
    packagedStock?: PackagedStockCreateNestedManyWithoutVariantInput
    shipmentLines?: ShipmentLineCreateNestedManyWithoutVariantInput
    movements?: InventoryMovementCreateNestedManyWithoutVariantInput
    reservations?: InventoryReservationCreateNestedManyWithoutVariantInput
  }

  export type ProductVariantUncheckedCreateWithoutShelfStockInput = {
    id?: string
    productId: string
    sku: string
    size: string
    price: Decimal | DecimalJsLike | number | string
    createdAt?: Date | string
    updatedAt?: Date | string
    packagedStock?: PackagedStockUncheckedCreateNestedManyWithoutVariantInput
    shipmentLines?: ShipmentLineUncheckedCreateNestedManyWithoutVariantInput
    movements?: InventoryMovementUncheckedCreateNestedManyWithoutVariantInput
    reservations?: InventoryReservationUncheckedCreateNestedManyWithoutVariantInput
  }

  export type ProductVariantCreateOrConnectWithoutShelfStockInput = {
    where: ProductVariantWhereUniqueInput
    create: XOR<ProductVariantCreateWithoutShelfStockInput, ProductVariantUncheckedCreateWithoutShelfStockInput>
  }

  export type BoutiqueColorCountCreateWithoutShelfStockInput = {
    id?: string
    color: string
    pairCount?: number
    updatedAt?: Date | string
  }

  export type BoutiqueColorCountUncheckedCreateWithoutShelfStockInput = {
    id?: string
    color: string
    pairCount?: number
    updatedAt?: Date | string
  }

  export type BoutiqueColorCountCreateOrConnectWithoutShelfStockInput = {
    where: BoutiqueColorCountWhereUniqueInput
    create: XOR<BoutiqueColorCountCreateWithoutShelfStockInput, BoutiqueColorCountUncheckedCreateWithoutShelfStockInput>
  }

  export type BoutiqueColorCountCreateManyShelfStockInputEnvelope = {
    data: BoutiqueColorCountCreateManyShelfStockInput | BoutiqueColorCountCreateManyShelfStockInput[]
    skipDuplicates?: boolean
  }

  export type StockLocationUpsertWithoutShelfStockInput = {
    update: XOR<StockLocationUpdateWithoutShelfStockInput, StockLocationUncheckedUpdateWithoutShelfStockInput>
    create: XOR<StockLocationCreateWithoutShelfStockInput, StockLocationUncheckedCreateWithoutShelfStockInput>
    where?: StockLocationWhereInput
  }

  export type StockLocationUpdateToOneWithWhereWithoutShelfStockInput = {
    where?: StockLocationWhereInput
    data: XOR<StockLocationUpdateWithoutShelfStockInput, StockLocationUncheckedUpdateWithoutShelfStockInput>
  }

  export type StockLocationUpdateWithoutShelfStockInput = {
    id?: StringFieldUpdateOperationsInput | string
    branchId?: StringFieldUpdateOperationsInput | string
    type?: EnumLocationTypeFieldUpdateOperationsInput | $Enums.LocationType
    isBoutique?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    packagedStock?: PackagedStockUpdateManyWithoutLocationNestedInput
    shipmentsIn?: ShipmentUpdateManyWithoutLocationNestedInput
  }

  export type StockLocationUncheckedUpdateWithoutShelfStockInput = {
    id?: StringFieldUpdateOperationsInput | string
    branchId?: StringFieldUpdateOperationsInput | string
    type?: EnumLocationTypeFieldUpdateOperationsInput | $Enums.LocationType
    isBoutique?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    packagedStock?: PackagedStockUncheckedUpdateManyWithoutLocationNestedInput
    shipmentsIn?: ShipmentUncheckedUpdateManyWithoutLocationNestedInput
  }

  export type ProductVariantUpsertWithoutShelfStockInput = {
    update: XOR<ProductVariantUpdateWithoutShelfStockInput, ProductVariantUncheckedUpdateWithoutShelfStockInput>
    create: XOR<ProductVariantCreateWithoutShelfStockInput, ProductVariantUncheckedCreateWithoutShelfStockInput>
    where?: ProductVariantWhereInput
  }

  export type ProductVariantUpdateToOneWithWhereWithoutShelfStockInput = {
    where?: ProductVariantWhereInput
    data: XOR<ProductVariantUpdateWithoutShelfStockInput, ProductVariantUncheckedUpdateWithoutShelfStockInput>
  }

  export type ProductVariantUpdateWithoutShelfStockInput = {
    id?: StringFieldUpdateOperationsInput | string
    sku?: StringFieldUpdateOperationsInput | string
    size?: StringFieldUpdateOperationsInput | string
    price?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    product?: ProductUpdateOneRequiredWithoutVariantsNestedInput
    packagedStock?: PackagedStockUpdateManyWithoutVariantNestedInput
    shipmentLines?: ShipmentLineUpdateManyWithoutVariantNestedInput
    movements?: InventoryMovementUpdateManyWithoutVariantNestedInput
    reservations?: InventoryReservationUpdateManyWithoutVariantNestedInput
  }

  export type ProductVariantUncheckedUpdateWithoutShelfStockInput = {
    id?: StringFieldUpdateOperationsInput | string
    productId?: StringFieldUpdateOperationsInput | string
    sku?: StringFieldUpdateOperationsInput | string
    size?: StringFieldUpdateOperationsInput | string
    price?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    packagedStock?: PackagedStockUncheckedUpdateManyWithoutVariantNestedInput
    shipmentLines?: ShipmentLineUncheckedUpdateManyWithoutVariantNestedInput
    movements?: InventoryMovementUncheckedUpdateManyWithoutVariantNestedInput
    reservations?: InventoryReservationUncheckedUpdateManyWithoutVariantNestedInput
  }

  export type BoutiqueColorCountUpsertWithWhereUniqueWithoutShelfStockInput = {
    where: BoutiqueColorCountWhereUniqueInput
    update: XOR<BoutiqueColorCountUpdateWithoutShelfStockInput, BoutiqueColorCountUncheckedUpdateWithoutShelfStockInput>
    create: XOR<BoutiqueColorCountCreateWithoutShelfStockInput, BoutiqueColorCountUncheckedCreateWithoutShelfStockInput>
  }

  export type BoutiqueColorCountUpdateWithWhereUniqueWithoutShelfStockInput = {
    where: BoutiqueColorCountWhereUniqueInput
    data: XOR<BoutiqueColorCountUpdateWithoutShelfStockInput, BoutiqueColorCountUncheckedUpdateWithoutShelfStockInput>
  }

  export type BoutiqueColorCountUpdateManyWithWhereWithoutShelfStockInput = {
    where: BoutiqueColorCountScalarWhereInput
    data: XOR<BoutiqueColorCountUpdateManyMutationInput, BoutiqueColorCountUncheckedUpdateManyWithoutShelfStockInput>
  }

  export type BoutiqueColorCountScalarWhereInput = {
    AND?: BoutiqueColorCountScalarWhereInput | BoutiqueColorCountScalarWhereInput[]
    OR?: BoutiqueColorCountScalarWhereInput[]
    NOT?: BoutiqueColorCountScalarWhereInput | BoutiqueColorCountScalarWhereInput[]
    id?: UuidFilter<"BoutiqueColorCount"> | string
    shelfStockId?: UuidFilter<"BoutiqueColorCount"> | string
    color?: StringFilter<"BoutiqueColorCount"> | string
    pairCount?: IntFilter<"BoutiqueColorCount"> | number
    updatedAt?: DateTimeFilter<"BoutiqueColorCount"> | Date | string
  }

  export type ShelfStockCreateWithoutColorCountsInput = {
    id?: string
    pairCount?: number
    reservedPairs?: number
    lowStockThreshold?: number
    updatedAt?: Date | string
    location: StockLocationCreateNestedOneWithoutShelfStockInput
    variant: ProductVariantCreateNestedOneWithoutShelfStockInput
  }

  export type ShelfStockUncheckedCreateWithoutColorCountsInput = {
    id?: string
    locationId: string
    variantId: string
    pairCount?: number
    reservedPairs?: number
    lowStockThreshold?: number
    updatedAt?: Date | string
  }

  export type ShelfStockCreateOrConnectWithoutColorCountsInput = {
    where: ShelfStockWhereUniqueInput
    create: XOR<ShelfStockCreateWithoutColorCountsInput, ShelfStockUncheckedCreateWithoutColorCountsInput>
  }

  export type ShelfStockUpsertWithoutColorCountsInput = {
    update: XOR<ShelfStockUpdateWithoutColorCountsInput, ShelfStockUncheckedUpdateWithoutColorCountsInput>
    create: XOR<ShelfStockCreateWithoutColorCountsInput, ShelfStockUncheckedCreateWithoutColorCountsInput>
    where?: ShelfStockWhereInput
  }

  export type ShelfStockUpdateToOneWithWhereWithoutColorCountsInput = {
    where?: ShelfStockWhereInput
    data: XOR<ShelfStockUpdateWithoutColorCountsInput, ShelfStockUncheckedUpdateWithoutColorCountsInput>
  }

  export type ShelfStockUpdateWithoutColorCountsInput = {
    id?: StringFieldUpdateOperationsInput | string
    pairCount?: IntFieldUpdateOperationsInput | number
    reservedPairs?: IntFieldUpdateOperationsInput | number
    lowStockThreshold?: IntFieldUpdateOperationsInput | number
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    location?: StockLocationUpdateOneRequiredWithoutShelfStockNestedInput
    variant?: ProductVariantUpdateOneRequiredWithoutShelfStockNestedInput
  }

  export type ShelfStockUncheckedUpdateWithoutColorCountsInput = {
    id?: StringFieldUpdateOperationsInput | string
    locationId?: StringFieldUpdateOperationsInput | string
    variantId?: StringFieldUpdateOperationsInput | string
    pairCount?: IntFieldUpdateOperationsInput | number
    reservedPairs?: IntFieldUpdateOperationsInput | number
    lowStockThreshold?: IntFieldUpdateOperationsInput | number
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ProductCreateWithoutShipmentsInput = {
    id?: string
    name: string
    description?: string | null
    status?: $Enums.ProductStatus
    category?: $Enums.ProductCategory
    sizeRunMin?: number | null
    sizeRunMax?: number | null
    pairingRuleApplies?: boolean
    pairingLeniencyEnabled?: boolean
    leniencyScope?: $Enums.LeniencyScope
    createdAt?: Date | string
    updatedAt?: Date | string
    variants?: ProductVariantCreateNestedManyWithoutProductInput
    packagingUnits?: PackagingUnitCreateNestedManyWithoutProductInput
  }

  export type ProductUncheckedCreateWithoutShipmentsInput = {
    id?: string
    name: string
    description?: string | null
    status?: $Enums.ProductStatus
    category?: $Enums.ProductCategory
    sizeRunMin?: number | null
    sizeRunMax?: number | null
    pairingRuleApplies?: boolean
    pairingLeniencyEnabled?: boolean
    leniencyScope?: $Enums.LeniencyScope
    createdAt?: Date | string
    updatedAt?: Date | string
    variants?: ProductVariantUncheckedCreateNestedManyWithoutProductInput
    packagingUnits?: PackagingUnitUncheckedCreateNestedManyWithoutProductInput
  }

  export type ProductCreateOrConnectWithoutShipmentsInput = {
    where: ProductWhereUniqueInput
    create: XOR<ProductCreateWithoutShipmentsInput, ProductUncheckedCreateWithoutShipmentsInput>
  }

  export type StockLocationCreateWithoutShipmentsInInput = {
    id?: string
    branchId: string
    type: $Enums.LocationType
    isBoutique?: boolean
    createdAt?: Date | string
    packagedStock?: PackagedStockCreateNestedManyWithoutLocationInput
    shelfStock?: ShelfStockCreateNestedManyWithoutLocationInput
  }

  export type StockLocationUncheckedCreateWithoutShipmentsInInput = {
    id?: string
    branchId: string
    type: $Enums.LocationType
    isBoutique?: boolean
    createdAt?: Date | string
    packagedStock?: PackagedStockUncheckedCreateNestedManyWithoutLocationInput
    shelfStock?: ShelfStockUncheckedCreateNestedManyWithoutLocationInput
  }

  export type StockLocationCreateOrConnectWithoutShipmentsInInput = {
    where: StockLocationWhereUniqueInput
    create: XOR<StockLocationCreateWithoutShipmentsInInput, StockLocationUncheckedCreateWithoutShipmentsInInput>
  }

  export type PackagingUnitCreateWithoutShipmentsInput = {
    id?: string
    unitType: $Enums.PackagingUnitType
    name: string
    countOfChild: number
    createdAt?: Date | string
    product: ProductCreateNestedOneWithoutPackagingUnitsInput
    containsUnit?: PackagingUnitCreateNestedOneWithoutChildUnitsInput
    childUnits?: PackagingUnitCreateNestedManyWithoutContainsUnitInput
    packagedStock?: PackagedStockCreateNestedManyWithoutUnitInput
  }

  export type PackagingUnitUncheckedCreateWithoutShipmentsInput = {
    id?: string
    productId: string
    unitType: $Enums.PackagingUnitType
    name: string
    containsUnitId?: string | null
    countOfChild: number
    createdAt?: Date | string
    childUnits?: PackagingUnitUncheckedCreateNestedManyWithoutContainsUnitInput
    packagedStock?: PackagedStockUncheckedCreateNestedManyWithoutUnitInput
  }

  export type PackagingUnitCreateOrConnectWithoutShipmentsInput = {
    where: PackagingUnitWhereUniqueInput
    create: XOR<PackagingUnitCreateWithoutShipmentsInput, PackagingUnitUncheckedCreateWithoutShipmentsInput>
  }

  export type ShipmentLineCreateWithoutShipmentInput = {
    id?: string
    pairCount: number
    variant: ProductVariantCreateNestedOneWithoutShipmentLinesInput
  }

  export type ShipmentLineUncheckedCreateWithoutShipmentInput = {
    id?: string
    variantId: string
    pairCount: number
  }

  export type ShipmentLineCreateOrConnectWithoutShipmentInput = {
    where: ShipmentLineWhereUniqueInput
    create: XOR<ShipmentLineCreateWithoutShipmentInput, ShipmentLineUncheckedCreateWithoutShipmentInput>
  }

  export type ShipmentLineCreateManyShipmentInputEnvelope = {
    data: ShipmentLineCreateManyShipmentInput | ShipmentLineCreateManyShipmentInput[]
    skipDuplicates?: boolean
  }

  export type ProductUpsertWithoutShipmentsInput = {
    update: XOR<ProductUpdateWithoutShipmentsInput, ProductUncheckedUpdateWithoutShipmentsInput>
    create: XOR<ProductCreateWithoutShipmentsInput, ProductUncheckedCreateWithoutShipmentsInput>
    where?: ProductWhereInput
  }

  export type ProductUpdateToOneWithWhereWithoutShipmentsInput = {
    where?: ProductWhereInput
    data: XOR<ProductUpdateWithoutShipmentsInput, ProductUncheckedUpdateWithoutShipmentsInput>
  }

  export type ProductUpdateWithoutShipmentsInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumProductStatusFieldUpdateOperationsInput | $Enums.ProductStatus
    category?: EnumProductCategoryFieldUpdateOperationsInput | $Enums.ProductCategory
    sizeRunMin?: NullableIntFieldUpdateOperationsInput | number | null
    sizeRunMax?: NullableIntFieldUpdateOperationsInput | number | null
    pairingRuleApplies?: BoolFieldUpdateOperationsInput | boolean
    pairingLeniencyEnabled?: BoolFieldUpdateOperationsInput | boolean
    leniencyScope?: EnumLeniencyScopeFieldUpdateOperationsInput | $Enums.LeniencyScope
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    variants?: ProductVariantUpdateManyWithoutProductNestedInput
    packagingUnits?: PackagingUnitUpdateManyWithoutProductNestedInput
  }

  export type ProductUncheckedUpdateWithoutShipmentsInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumProductStatusFieldUpdateOperationsInput | $Enums.ProductStatus
    category?: EnumProductCategoryFieldUpdateOperationsInput | $Enums.ProductCategory
    sizeRunMin?: NullableIntFieldUpdateOperationsInput | number | null
    sizeRunMax?: NullableIntFieldUpdateOperationsInput | number | null
    pairingRuleApplies?: BoolFieldUpdateOperationsInput | boolean
    pairingLeniencyEnabled?: BoolFieldUpdateOperationsInput | boolean
    leniencyScope?: EnumLeniencyScopeFieldUpdateOperationsInput | $Enums.LeniencyScope
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    variants?: ProductVariantUncheckedUpdateManyWithoutProductNestedInput
    packagingUnits?: PackagingUnitUncheckedUpdateManyWithoutProductNestedInput
  }

  export type StockLocationUpsertWithoutShipmentsInInput = {
    update: XOR<StockLocationUpdateWithoutShipmentsInInput, StockLocationUncheckedUpdateWithoutShipmentsInInput>
    create: XOR<StockLocationCreateWithoutShipmentsInInput, StockLocationUncheckedCreateWithoutShipmentsInInput>
    where?: StockLocationWhereInput
  }

  export type StockLocationUpdateToOneWithWhereWithoutShipmentsInInput = {
    where?: StockLocationWhereInput
    data: XOR<StockLocationUpdateWithoutShipmentsInInput, StockLocationUncheckedUpdateWithoutShipmentsInInput>
  }

  export type StockLocationUpdateWithoutShipmentsInInput = {
    id?: StringFieldUpdateOperationsInput | string
    branchId?: StringFieldUpdateOperationsInput | string
    type?: EnumLocationTypeFieldUpdateOperationsInput | $Enums.LocationType
    isBoutique?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    packagedStock?: PackagedStockUpdateManyWithoutLocationNestedInput
    shelfStock?: ShelfStockUpdateManyWithoutLocationNestedInput
  }

  export type StockLocationUncheckedUpdateWithoutShipmentsInInput = {
    id?: StringFieldUpdateOperationsInput | string
    branchId?: StringFieldUpdateOperationsInput | string
    type?: EnumLocationTypeFieldUpdateOperationsInput | $Enums.LocationType
    isBoutique?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    packagedStock?: PackagedStockUncheckedUpdateManyWithoutLocationNestedInput
    shelfStock?: ShelfStockUncheckedUpdateManyWithoutLocationNestedInput
  }

  export type PackagingUnitUpsertWithoutShipmentsInput = {
    update: XOR<PackagingUnitUpdateWithoutShipmentsInput, PackagingUnitUncheckedUpdateWithoutShipmentsInput>
    create: XOR<PackagingUnitCreateWithoutShipmentsInput, PackagingUnitUncheckedCreateWithoutShipmentsInput>
    where?: PackagingUnitWhereInput
  }

  export type PackagingUnitUpdateToOneWithWhereWithoutShipmentsInput = {
    where?: PackagingUnitWhereInput
    data: XOR<PackagingUnitUpdateWithoutShipmentsInput, PackagingUnitUncheckedUpdateWithoutShipmentsInput>
  }

  export type PackagingUnitUpdateWithoutShipmentsInput = {
    id?: StringFieldUpdateOperationsInput | string
    unitType?: EnumPackagingUnitTypeFieldUpdateOperationsInput | $Enums.PackagingUnitType
    name?: StringFieldUpdateOperationsInput | string
    countOfChild?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    product?: ProductUpdateOneRequiredWithoutPackagingUnitsNestedInput
    containsUnit?: PackagingUnitUpdateOneWithoutChildUnitsNestedInput
    childUnits?: PackagingUnitUpdateManyWithoutContainsUnitNestedInput
    packagedStock?: PackagedStockUpdateManyWithoutUnitNestedInput
  }

  export type PackagingUnitUncheckedUpdateWithoutShipmentsInput = {
    id?: StringFieldUpdateOperationsInput | string
    productId?: StringFieldUpdateOperationsInput | string
    unitType?: EnumPackagingUnitTypeFieldUpdateOperationsInput | $Enums.PackagingUnitType
    name?: StringFieldUpdateOperationsInput | string
    containsUnitId?: NullableStringFieldUpdateOperationsInput | string | null
    countOfChild?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    childUnits?: PackagingUnitUncheckedUpdateManyWithoutContainsUnitNestedInput
    packagedStock?: PackagedStockUncheckedUpdateManyWithoutUnitNestedInput
  }

  export type ShipmentLineUpsertWithWhereUniqueWithoutShipmentInput = {
    where: ShipmentLineWhereUniqueInput
    update: XOR<ShipmentLineUpdateWithoutShipmentInput, ShipmentLineUncheckedUpdateWithoutShipmentInput>
    create: XOR<ShipmentLineCreateWithoutShipmentInput, ShipmentLineUncheckedCreateWithoutShipmentInput>
  }

  export type ShipmentLineUpdateWithWhereUniqueWithoutShipmentInput = {
    where: ShipmentLineWhereUniqueInput
    data: XOR<ShipmentLineUpdateWithoutShipmentInput, ShipmentLineUncheckedUpdateWithoutShipmentInput>
  }

  export type ShipmentLineUpdateManyWithWhereWithoutShipmentInput = {
    where: ShipmentLineScalarWhereInput
    data: XOR<ShipmentLineUpdateManyMutationInput, ShipmentLineUncheckedUpdateManyWithoutShipmentInput>
  }

  export type ShipmentCreateWithoutLinesInput = {
    id?: string
    status?: $Enums.ShipmentStatus
    reference?: string | null
    receivedBy: string
    receivedAt?: Date | string
    notes?: string | null
    product: ProductCreateNestedOneWithoutShipmentsInput
    location: StockLocationCreateNestedOneWithoutShipmentsInInput
    packagingUnit: PackagingUnitCreateNestedOneWithoutShipmentsInput
  }

  export type ShipmentUncheckedCreateWithoutLinesInput = {
    id?: string
    productId: string
    locationId: string
    packagingUnitId: string
    status?: $Enums.ShipmentStatus
    reference?: string | null
    receivedBy: string
    receivedAt?: Date | string
    notes?: string | null
  }

  export type ShipmentCreateOrConnectWithoutLinesInput = {
    where: ShipmentWhereUniqueInput
    create: XOR<ShipmentCreateWithoutLinesInput, ShipmentUncheckedCreateWithoutLinesInput>
  }

  export type ProductVariantCreateWithoutShipmentLinesInput = {
    id?: string
    sku: string
    size: string
    price: Decimal | DecimalJsLike | number | string
    createdAt?: Date | string
    updatedAt?: Date | string
    product: ProductCreateNestedOneWithoutVariantsInput
    shelfStock?: ShelfStockCreateNestedManyWithoutVariantInput
    packagedStock?: PackagedStockCreateNestedManyWithoutVariantInput
    movements?: InventoryMovementCreateNestedManyWithoutVariantInput
    reservations?: InventoryReservationCreateNestedManyWithoutVariantInput
  }

  export type ProductVariantUncheckedCreateWithoutShipmentLinesInput = {
    id?: string
    productId: string
    sku: string
    size: string
    price: Decimal | DecimalJsLike | number | string
    createdAt?: Date | string
    updatedAt?: Date | string
    shelfStock?: ShelfStockUncheckedCreateNestedManyWithoutVariantInput
    packagedStock?: PackagedStockUncheckedCreateNestedManyWithoutVariantInput
    movements?: InventoryMovementUncheckedCreateNestedManyWithoutVariantInput
    reservations?: InventoryReservationUncheckedCreateNestedManyWithoutVariantInput
  }

  export type ProductVariantCreateOrConnectWithoutShipmentLinesInput = {
    where: ProductVariantWhereUniqueInput
    create: XOR<ProductVariantCreateWithoutShipmentLinesInput, ProductVariantUncheckedCreateWithoutShipmentLinesInput>
  }

  export type ShipmentUpsertWithoutLinesInput = {
    update: XOR<ShipmentUpdateWithoutLinesInput, ShipmentUncheckedUpdateWithoutLinesInput>
    create: XOR<ShipmentCreateWithoutLinesInput, ShipmentUncheckedCreateWithoutLinesInput>
    where?: ShipmentWhereInput
  }

  export type ShipmentUpdateToOneWithWhereWithoutLinesInput = {
    where?: ShipmentWhereInput
    data: XOR<ShipmentUpdateWithoutLinesInput, ShipmentUncheckedUpdateWithoutLinesInput>
  }

  export type ShipmentUpdateWithoutLinesInput = {
    id?: StringFieldUpdateOperationsInput | string
    status?: EnumShipmentStatusFieldUpdateOperationsInput | $Enums.ShipmentStatus
    reference?: NullableStringFieldUpdateOperationsInput | string | null
    receivedBy?: StringFieldUpdateOperationsInput | string
    receivedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    notes?: NullableStringFieldUpdateOperationsInput | string | null
    product?: ProductUpdateOneRequiredWithoutShipmentsNestedInput
    location?: StockLocationUpdateOneRequiredWithoutShipmentsInNestedInput
    packagingUnit?: PackagingUnitUpdateOneRequiredWithoutShipmentsNestedInput
  }

  export type ShipmentUncheckedUpdateWithoutLinesInput = {
    id?: StringFieldUpdateOperationsInput | string
    productId?: StringFieldUpdateOperationsInput | string
    locationId?: StringFieldUpdateOperationsInput | string
    packagingUnitId?: StringFieldUpdateOperationsInput | string
    status?: EnumShipmentStatusFieldUpdateOperationsInput | $Enums.ShipmentStatus
    reference?: NullableStringFieldUpdateOperationsInput | string | null
    receivedBy?: StringFieldUpdateOperationsInput | string
    receivedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    notes?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type ProductVariantUpsertWithoutShipmentLinesInput = {
    update: XOR<ProductVariantUpdateWithoutShipmentLinesInput, ProductVariantUncheckedUpdateWithoutShipmentLinesInput>
    create: XOR<ProductVariantCreateWithoutShipmentLinesInput, ProductVariantUncheckedCreateWithoutShipmentLinesInput>
    where?: ProductVariantWhereInput
  }

  export type ProductVariantUpdateToOneWithWhereWithoutShipmentLinesInput = {
    where?: ProductVariantWhereInput
    data: XOR<ProductVariantUpdateWithoutShipmentLinesInput, ProductVariantUncheckedUpdateWithoutShipmentLinesInput>
  }

  export type ProductVariantUpdateWithoutShipmentLinesInput = {
    id?: StringFieldUpdateOperationsInput | string
    sku?: StringFieldUpdateOperationsInput | string
    size?: StringFieldUpdateOperationsInput | string
    price?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    product?: ProductUpdateOneRequiredWithoutVariantsNestedInput
    shelfStock?: ShelfStockUpdateManyWithoutVariantNestedInput
    packagedStock?: PackagedStockUpdateManyWithoutVariantNestedInput
    movements?: InventoryMovementUpdateManyWithoutVariantNestedInput
    reservations?: InventoryReservationUpdateManyWithoutVariantNestedInput
  }

  export type ProductVariantUncheckedUpdateWithoutShipmentLinesInput = {
    id?: StringFieldUpdateOperationsInput | string
    productId?: StringFieldUpdateOperationsInput | string
    sku?: StringFieldUpdateOperationsInput | string
    size?: StringFieldUpdateOperationsInput | string
    price?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    shelfStock?: ShelfStockUncheckedUpdateManyWithoutVariantNestedInput
    packagedStock?: PackagedStockUncheckedUpdateManyWithoutVariantNestedInput
    movements?: InventoryMovementUncheckedUpdateManyWithoutVariantNestedInput
    reservations?: InventoryReservationUncheckedUpdateManyWithoutVariantNestedInput
  }

  export type ProductVariantCreateWithoutMovementsInput = {
    id?: string
    sku: string
    size: string
    price: Decimal | DecimalJsLike | number | string
    createdAt?: Date | string
    updatedAt?: Date | string
    product: ProductCreateNestedOneWithoutVariantsInput
    shelfStock?: ShelfStockCreateNestedManyWithoutVariantInput
    packagedStock?: PackagedStockCreateNestedManyWithoutVariantInput
    shipmentLines?: ShipmentLineCreateNestedManyWithoutVariantInput
    reservations?: InventoryReservationCreateNestedManyWithoutVariantInput
  }

  export type ProductVariantUncheckedCreateWithoutMovementsInput = {
    id?: string
    productId: string
    sku: string
    size: string
    price: Decimal | DecimalJsLike | number | string
    createdAt?: Date | string
    updatedAt?: Date | string
    shelfStock?: ShelfStockUncheckedCreateNestedManyWithoutVariantInput
    packagedStock?: PackagedStockUncheckedCreateNestedManyWithoutVariantInput
    shipmentLines?: ShipmentLineUncheckedCreateNestedManyWithoutVariantInput
    reservations?: InventoryReservationUncheckedCreateNestedManyWithoutVariantInput
  }

  export type ProductVariantCreateOrConnectWithoutMovementsInput = {
    where: ProductVariantWhereUniqueInput
    create: XOR<ProductVariantCreateWithoutMovementsInput, ProductVariantUncheckedCreateWithoutMovementsInput>
  }

  export type ProductVariantUpsertWithoutMovementsInput = {
    update: XOR<ProductVariantUpdateWithoutMovementsInput, ProductVariantUncheckedUpdateWithoutMovementsInput>
    create: XOR<ProductVariantCreateWithoutMovementsInput, ProductVariantUncheckedCreateWithoutMovementsInput>
    where?: ProductVariantWhereInput
  }

  export type ProductVariantUpdateToOneWithWhereWithoutMovementsInput = {
    where?: ProductVariantWhereInput
    data: XOR<ProductVariantUpdateWithoutMovementsInput, ProductVariantUncheckedUpdateWithoutMovementsInput>
  }

  export type ProductVariantUpdateWithoutMovementsInput = {
    id?: StringFieldUpdateOperationsInput | string
    sku?: StringFieldUpdateOperationsInput | string
    size?: StringFieldUpdateOperationsInput | string
    price?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    product?: ProductUpdateOneRequiredWithoutVariantsNestedInput
    shelfStock?: ShelfStockUpdateManyWithoutVariantNestedInput
    packagedStock?: PackagedStockUpdateManyWithoutVariantNestedInput
    shipmentLines?: ShipmentLineUpdateManyWithoutVariantNestedInput
    reservations?: InventoryReservationUpdateManyWithoutVariantNestedInput
  }

  export type ProductVariantUncheckedUpdateWithoutMovementsInput = {
    id?: StringFieldUpdateOperationsInput | string
    productId?: StringFieldUpdateOperationsInput | string
    sku?: StringFieldUpdateOperationsInput | string
    size?: StringFieldUpdateOperationsInput | string
    price?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    shelfStock?: ShelfStockUncheckedUpdateManyWithoutVariantNestedInput
    packagedStock?: PackagedStockUncheckedUpdateManyWithoutVariantNestedInput
    shipmentLines?: ShipmentLineUncheckedUpdateManyWithoutVariantNestedInput
    reservations?: InventoryReservationUncheckedUpdateManyWithoutVariantNestedInput
  }

  export type ProductVariantCreateWithoutReservationsInput = {
    id?: string
    sku: string
    size: string
    price: Decimal | DecimalJsLike | number | string
    createdAt?: Date | string
    updatedAt?: Date | string
    product: ProductCreateNestedOneWithoutVariantsInput
    shelfStock?: ShelfStockCreateNestedManyWithoutVariantInput
    packagedStock?: PackagedStockCreateNestedManyWithoutVariantInput
    shipmentLines?: ShipmentLineCreateNestedManyWithoutVariantInput
    movements?: InventoryMovementCreateNestedManyWithoutVariantInput
  }

  export type ProductVariantUncheckedCreateWithoutReservationsInput = {
    id?: string
    productId: string
    sku: string
    size: string
    price: Decimal | DecimalJsLike | number | string
    createdAt?: Date | string
    updatedAt?: Date | string
    shelfStock?: ShelfStockUncheckedCreateNestedManyWithoutVariantInput
    packagedStock?: PackagedStockUncheckedCreateNestedManyWithoutVariantInput
    shipmentLines?: ShipmentLineUncheckedCreateNestedManyWithoutVariantInput
    movements?: InventoryMovementUncheckedCreateNestedManyWithoutVariantInput
  }

  export type ProductVariantCreateOrConnectWithoutReservationsInput = {
    where: ProductVariantWhereUniqueInput
    create: XOR<ProductVariantCreateWithoutReservationsInput, ProductVariantUncheckedCreateWithoutReservationsInput>
  }

  export type ProductVariantUpsertWithoutReservationsInput = {
    update: XOR<ProductVariantUpdateWithoutReservationsInput, ProductVariantUncheckedUpdateWithoutReservationsInput>
    create: XOR<ProductVariantCreateWithoutReservationsInput, ProductVariantUncheckedCreateWithoutReservationsInput>
    where?: ProductVariantWhereInput
  }

  export type ProductVariantUpdateToOneWithWhereWithoutReservationsInput = {
    where?: ProductVariantWhereInput
    data: XOR<ProductVariantUpdateWithoutReservationsInput, ProductVariantUncheckedUpdateWithoutReservationsInput>
  }

  export type ProductVariantUpdateWithoutReservationsInput = {
    id?: StringFieldUpdateOperationsInput | string
    sku?: StringFieldUpdateOperationsInput | string
    size?: StringFieldUpdateOperationsInput | string
    price?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    product?: ProductUpdateOneRequiredWithoutVariantsNestedInput
    shelfStock?: ShelfStockUpdateManyWithoutVariantNestedInput
    packagedStock?: PackagedStockUpdateManyWithoutVariantNestedInput
    shipmentLines?: ShipmentLineUpdateManyWithoutVariantNestedInput
    movements?: InventoryMovementUpdateManyWithoutVariantNestedInput
  }

  export type ProductVariantUncheckedUpdateWithoutReservationsInput = {
    id?: StringFieldUpdateOperationsInput | string
    productId?: StringFieldUpdateOperationsInput | string
    sku?: StringFieldUpdateOperationsInput | string
    size?: StringFieldUpdateOperationsInput | string
    price?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    shelfStock?: ShelfStockUncheckedUpdateManyWithoutVariantNestedInput
    packagedStock?: PackagedStockUncheckedUpdateManyWithoutVariantNestedInput
    shipmentLines?: ShipmentLineUncheckedUpdateManyWithoutVariantNestedInput
    movements?: InventoryMovementUncheckedUpdateManyWithoutVariantNestedInput
  }

  export type ProductVariantCreateManyProductInput = {
    id?: string
    sku: string
    size: string
    price: Decimal | DecimalJsLike | number | string
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type PackagingUnitCreateManyProductInput = {
    id?: string
    unitType: $Enums.PackagingUnitType
    name: string
    containsUnitId?: string | null
    countOfChild: number
    createdAt?: Date | string
  }

  export type ShipmentCreateManyProductInput = {
    id?: string
    locationId: string
    packagingUnitId: string
    status?: $Enums.ShipmentStatus
    reference?: string | null
    receivedBy: string
    receivedAt?: Date | string
    notes?: string | null
  }

  export type ProductVariantUpdateWithoutProductInput = {
    id?: StringFieldUpdateOperationsInput | string
    sku?: StringFieldUpdateOperationsInput | string
    size?: StringFieldUpdateOperationsInput | string
    price?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    shelfStock?: ShelfStockUpdateManyWithoutVariantNestedInput
    packagedStock?: PackagedStockUpdateManyWithoutVariantNestedInput
    shipmentLines?: ShipmentLineUpdateManyWithoutVariantNestedInput
    movements?: InventoryMovementUpdateManyWithoutVariantNestedInput
    reservations?: InventoryReservationUpdateManyWithoutVariantNestedInput
  }

  export type ProductVariantUncheckedUpdateWithoutProductInput = {
    id?: StringFieldUpdateOperationsInput | string
    sku?: StringFieldUpdateOperationsInput | string
    size?: StringFieldUpdateOperationsInput | string
    price?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    shelfStock?: ShelfStockUncheckedUpdateManyWithoutVariantNestedInput
    packagedStock?: PackagedStockUncheckedUpdateManyWithoutVariantNestedInput
    shipmentLines?: ShipmentLineUncheckedUpdateManyWithoutVariantNestedInput
    movements?: InventoryMovementUncheckedUpdateManyWithoutVariantNestedInput
    reservations?: InventoryReservationUncheckedUpdateManyWithoutVariantNestedInput
  }

  export type ProductVariantUncheckedUpdateManyWithoutProductInput = {
    id?: StringFieldUpdateOperationsInput | string
    sku?: StringFieldUpdateOperationsInput | string
    size?: StringFieldUpdateOperationsInput | string
    price?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type PackagingUnitUpdateWithoutProductInput = {
    id?: StringFieldUpdateOperationsInput | string
    unitType?: EnumPackagingUnitTypeFieldUpdateOperationsInput | $Enums.PackagingUnitType
    name?: StringFieldUpdateOperationsInput | string
    countOfChild?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    containsUnit?: PackagingUnitUpdateOneWithoutChildUnitsNestedInput
    childUnits?: PackagingUnitUpdateManyWithoutContainsUnitNestedInput
    packagedStock?: PackagedStockUpdateManyWithoutUnitNestedInput
    shipments?: ShipmentUpdateManyWithoutPackagingUnitNestedInput
  }

  export type PackagingUnitUncheckedUpdateWithoutProductInput = {
    id?: StringFieldUpdateOperationsInput | string
    unitType?: EnumPackagingUnitTypeFieldUpdateOperationsInput | $Enums.PackagingUnitType
    name?: StringFieldUpdateOperationsInput | string
    containsUnitId?: NullableStringFieldUpdateOperationsInput | string | null
    countOfChild?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    childUnits?: PackagingUnitUncheckedUpdateManyWithoutContainsUnitNestedInput
    packagedStock?: PackagedStockUncheckedUpdateManyWithoutUnitNestedInput
    shipments?: ShipmentUncheckedUpdateManyWithoutPackagingUnitNestedInput
  }

  export type PackagingUnitUncheckedUpdateManyWithoutProductInput = {
    id?: StringFieldUpdateOperationsInput | string
    unitType?: EnumPackagingUnitTypeFieldUpdateOperationsInput | $Enums.PackagingUnitType
    name?: StringFieldUpdateOperationsInput | string
    containsUnitId?: NullableStringFieldUpdateOperationsInput | string | null
    countOfChild?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ShipmentUpdateWithoutProductInput = {
    id?: StringFieldUpdateOperationsInput | string
    status?: EnumShipmentStatusFieldUpdateOperationsInput | $Enums.ShipmentStatus
    reference?: NullableStringFieldUpdateOperationsInput | string | null
    receivedBy?: StringFieldUpdateOperationsInput | string
    receivedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    notes?: NullableStringFieldUpdateOperationsInput | string | null
    location?: StockLocationUpdateOneRequiredWithoutShipmentsInNestedInput
    packagingUnit?: PackagingUnitUpdateOneRequiredWithoutShipmentsNestedInput
    lines?: ShipmentLineUpdateManyWithoutShipmentNestedInput
  }

  export type ShipmentUncheckedUpdateWithoutProductInput = {
    id?: StringFieldUpdateOperationsInput | string
    locationId?: StringFieldUpdateOperationsInput | string
    packagingUnitId?: StringFieldUpdateOperationsInput | string
    status?: EnumShipmentStatusFieldUpdateOperationsInput | $Enums.ShipmentStatus
    reference?: NullableStringFieldUpdateOperationsInput | string | null
    receivedBy?: StringFieldUpdateOperationsInput | string
    receivedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    notes?: NullableStringFieldUpdateOperationsInput | string | null
    lines?: ShipmentLineUncheckedUpdateManyWithoutShipmentNestedInput
  }

  export type ShipmentUncheckedUpdateManyWithoutProductInput = {
    id?: StringFieldUpdateOperationsInput | string
    locationId?: StringFieldUpdateOperationsInput | string
    packagingUnitId?: StringFieldUpdateOperationsInput | string
    status?: EnumShipmentStatusFieldUpdateOperationsInput | $Enums.ShipmentStatus
    reference?: NullableStringFieldUpdateOperationsInput | string | null
    receivedBy?: StringFieldUpdateOperationsInput | string
    receivedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    notes?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type ShelfStockCreateManyVariantInput = {
    id?: string
    locationId: string
    pairCount?: number
    reservedPairs?: number
    lowStockThreshold?: number
    updatedAt?: Date | string
  }

  export type PackagedStockCreateManyVariantInput = {
    id?: string
    locationId: string
    unitId: string
    unitCount?: number
    reservedUnits?: number
    updatedAt?: Date | string
  }

  export type ShipmentLineCreateManyVariantInput = {
    id?: string
    shipmentId: string
    pairCount: number
  }

  export type InventoryMovementCreateManyVariantInput = {
    id?: string
    locationId: string
    type: $Enums.MovementType
    quantity: number
    packagingUnitId?: string | null
    packagingQty?: number | null
    reason?: string | null
    performedBy: string
    referenceId?: string | null
    createdAt?: Date | string
  }

  export type InventoryReservationCreateManyVariantInput = {
    id?: string
    locationId: string
    quantity: number
    referenceId: string
    expiresAt: Date | string
    status?: $Enums.ReservationStatus
    createdBy: string
    releasedAt?: Date | string | null
    completedAt?: Date | string | null
    createdAt?: Date | string
  }

  export type ShelfStockUpdateWithoutVariantInput = {
    id?: StringFieldUpdateOperationsInput | string
    pairCount?: IntFieldUpdateOperationsInput | number
    reservedPairs?: IntFieldUpdateOperationsInput | number
    lowStockThreshold?: IntFieldUpdateOperationsInput | number
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    location?: StockLocationUpdateOneRequiredWithoutShelfStockNestedInput
    colorCounts?: BoutiqueColorCountUpdateManyWithoutShelfStockNestedInput
  }

  export type ShelfStockUncheckedUpdateWithoutVariantInput = {
    id?: StringFieldUpdateOperationsInput | string
    locationId?: StringFieldUpdateOperationsInput | string
    pairCount?: IntFieldUpdateOperationsInput | number
    reservedPairs?: IntFieldUpdateOperationsInput | number
    lowStockThreshold?: IntFieldUpdateOperationsInput | number
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    colorCounts?: BoutiqueColorCountUncheckedUpdateManyWithoutShelfStockNestedInput
  }

  export type ShelfStockUncheckedUpdateManyWithoutVariantInput = {
    id?: StringFieldUpdateOperationsInput | string
    locationId?: StringFieldUpdateOperationsInput | string
    pairCount?: IntFieldUpdateOperationsInput | number
    reservedPairs?: IntFieldUpdateOperationsInput | number
    lowStockThreshold?: IntFieldUpdateOperationsInput | number
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type PackagedStockUpdateWithoutVariantInput = {
    id?: StringFieldUpdateOperationsInput | string
    unitCount?: IntFieldUpdateOperationsInput | number
    reservedUnits?: IntFieldUpdateOperationsInput | number
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    location?: StockLocationUpdateOneRequiredWithoutPackagedStockNestedInput
    unit?: PackagingUnitUpdateOneRequiredWithoutPackagedStockNestedInput
  }

  export type PackagedStockUncheckedUpdateWithoutVariantInput = {
    id?: StringFieldUpdateOperationsInput | string
    locationId?: StringFieldUpdateOperationsInput | string
    unitId?: StringFieldUpdateOperationsInput | string
    unitCount?: IntFieldUpdateOperationsInput | number
    reservedUnits?: IntFieldUpdateOperationsInput | number
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type PackagedStockUncheckedUpdateManyWithoutVariantInput = {
    id?: StringFieldUpdateOperationsInput | string
    locationId?: StringFieldUpdateOperationsInput | string
    unitId?: StringFieldUpdateOperationsInput | string
    unitCount?: IntFieldUpdateOperationsInput | number
    reservedUnits?: IntFieldUpdateOperationsInput | number
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ShipmentLineUpdateWithoutVariantInput = {
    id?: StringFieldUpdateOperationsInput | string
    pairCount?: IntFieldUpdateOperationsInput | number
    shipment?: ShipmentUpdateOneRequiredWithoutLinesNestedInput
  }

  export type ShipmentLineUncheckedUpdateWithoutVariantInput = {
    id?: StringFieldUpdateOperationsInput | string
    shipmentId?: StringFieldUpdateOperationsInput | string
    pairCount?: IntFieldUpdateOperationsInput | number
  }

  export type ShipmentLineUncheckedUpdateManyWithoutVariantInput = {
    id?: StringFieldUpdateOperationsInput | string
    shipmentId?: StringFieldUpdateOperationsInput | string
    pairCount?: IntFieldUpdateOperationsInput | number
  }

  export type InventoryMovementUpdateWithoutVariantInput = {
    id?: StringFieldUpdateOperationsInput | string
    locationId?: StringFieldUpdateOperationsInput | string
    type?: EnumMovementTypeFieldUpdateOperationsInput | $Enums.MovementType
    quantity?: IntFieldUpdateOperationsInput | number
    packagingUnitId?: NullableStringFieldUpdateOperationsInput | string | null
    packagingQty?: NullableIntFieldUpdateOperationsInput | number | null
    reason?: NullableStringFieldUpdateOperationsInput | string | null
    performedBy?: StringFieldUpdateOperationsInput | string
    referenceId?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type InventoryMovementUncheckedUpdateWithoutVariantInput = {
    id?: StringFieldUpdateOperationsInput | string
    locationId?: StringFieldUpdateOperationsInput | string
    type?: EnumMovementTypeFieldUpdateOperationsInput | $Enums.MovementType
    quantity?: IntFieldUpdateOperationsInput | number
    packagingUnitId?: NullableStringFieldUpdateOperationsInput | string | null
    packagingQty?: NullableIntFieldUpdateOperationsInput | number | null
    reason?: NullableStringFieldUpdateOperationsInput | string | null
    performedBy?: StringFieldUpdateOperationsInput | string
    referenceId?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type InventoryMovementUncheckedUpdateManyWithoutVariantInput = {
    id?: StringFieldUpdateOperationsInput | string
    locationId?: StringFieldUpdateOperationsInput | string
    type?: EnumMovementTypeFieldUpdateOperationsInput | $Enums.MovementType
    quantity?: IntFieldUpdateOperationsInput | number
    packagingUnitId?: NullableStringFieldUpdateOperationsInput | string | null
    packagingQty?: NullableIntFieldUpdateOperationsInput | number | null
    reason?: NullableStringFieldUpdateOperationsInput | string | null
    performedBy?: StringFieldUpdateOperationsInput | string
    referenceId?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type InventoryReservationUpdateWithoutVariantInput = {
    id?: StringFieldUpdateOperationsInput | string
    locationId?: StringFieldUpdateOperationsInput | string
    quantity?: IntFieldUpdateOperationsInput | number
    referenceId?: StringFieldUpdateOperationsInput | string
    expiresAt?: DateTimeFieldUpdateOperationsInput | Date | string
    status?: EnumReservationStatusFieldUpdateOperationsInput | $Enums.ReservationStatus
    createdBy?: StringFieldUpdateOperationsInput | string
    releasedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    completedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type InventoryReservationUncheckedUpdateWithoutVariantInput = {
    id?: StringFieldUpdateOperationsInput | string
    locationId?: StringFieldUpdateOperationsInput | string
    quantity?: IntFieldUpdateOperationsInput | number
    referenceId?: StringFieldUpdateOperationsInput | string
    expiresAt?: DateTimeFieldUpdateOperationsInput | Date | string
    status?: EnumReservationStatusFieldUpdateOperationsInput | $Enums.ReservationStatus
    createdBy?: StringFieldUpdateOperationsInput | string
    releasedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    completedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type InventoryReservationUncheckedUpdateManyWithoutVariantInput = {
    id?: StringFieldUpdateOperationsInput | string
    locationId?: StringFieldUpdateOperationsInput | string
    quantity?: IntFieldUpdateOperationsInput | number
    referenceId?: StringFieldUpdateOperationsInput | string
    expiresAt?: DateTimeFieldUpdateOperationsInput | Date | string
    status?: EnumReservationStatusFieldUpdateOperationsInput | $Enums.ReservationStatus
    createdBy?: StringFieldUpdateOperationsInput | string
    releasedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    completedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type PackagingUnitCreateManyContainsUnitInput = {
    id?: string
    productId: string
    unitType: $Enums.PackagingUnitType
    name: string
    countOfChild: number
    createdAt?: Date | string
  }

  export type PackagedStockCreateManyUnitInput = {
    id?: string
    locationId: string
    variantId: string
    unitCount?: number
    reservedUnits?: number
    updatedAt?: Date | string
  }

  export type ShipmentCreateManyPackagingUnitInput = {
    id?: string
    productId: string
    locationId: string
    status?: $Enums.ShipmentStatus
    reference?: string | null
    receivedBy: string
    receivedAt?: Date | string
    notes?: string | null
  }

  export type PackagingUnitUpdateWithoutContainsUnitInput = {
    id?: StringFieldUpdateOperationsInput | string
    unitType?: EnumPackagingUnitTypeFieldUpdateOperationsInput | $Enums.PackagingUnitType
    name?: StringFieldUpdateOperationsInput | string
    countOfChild?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    product?: ProductUpdateOneRequiredWithoutPackagingUnitsNestedInput
    childUnits?: PackagingUnitUpdateManyWithoutContainsUnitNestedInput
    packagedStock?: PackagedStockUpdateManyWithoutUnitNestedInput
    shipments?: ShipmentUpdateManyWithoutPackagingUnitNestedInput
  }

  export type PackagingUnitUncheckedUpdateWithoutContainsUnitInput = {
    id?: StringFieldUpdateOperationsInput | string
    productId?: StringFieldUpdateOperationsInput | string
    unitType?: EnumPackagingUnitTypeFieldUpdateOperationsInput | $Enums.PackagingUnitType
    name?: StringFieldUpdateOperationsInput | string
    countOfChild?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    childUnits?: PackagingUnitUncheckedUpdateManyWithoutContainsUnitNestedInput
    packagedStock?: PackagedStockUncheckedUpdateManyWithoutUnitNestedInput
    shipments?: ShipmentUncheckedUpdateManyWithoutPackagingUnitNestedInput
  }

  export type PackagingUnitUncheckedUpdateManyWithoutContainsUnitInput = {
    id?: StringFieldUpdateOperationsInput | string
    productId?: StringFieldUpdateOperationsInput | string
    unitType?: EnumPackagingUnitTypeFieldUpdateOperationsInput | $Enums.PackagingUnitType
    name?: StringFieldUpdateOperationsInput | string
    countOfChild?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type PackagedStockUpdateWithoutUnitInput = {
    id?: StringFieldUpdateOperationsInput | string
    unitCount?: IntFieldUpdateOperationsInput | number
    reservedUnits?: IntFieldUpdateOperationsInput | number
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    location?: StockLocationUpdateOneRequiredWithoutPackagedStockNestedInput
    variant?: ProductVariantUpdateOneRequiredWithoutPackagedStockNestedInput
  }

  export type PackagedStockUncheckedUpdateWithoutUnitInput = {
    id?: StringFieldUpdateOperationsInput | string
    locationId?: StringFieldUpdateOperationsInput | string
    variantId?: StringFieldUpdateOperationsInput | string
    unitCount?: IntFieldUpdateOperationsInput | number
    reservedUnits?: IntFieldUpdateOperationsInput | number
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type PackagedStockUncheckedUpdateManyWithoutUnitInput = {
    id?: StringFieldUpdateOperationsInput | string
    locationId?: StringFieldUpdateOperationsInput | string
    variantId?: StringFieldUpdateOperationsInput | string
    unitCount?: IntFieldUpdateOperationsInput | number
    reservedUnits?: IntFieldUpdateOperationsInput | number
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ShipmentUpdateWithoutPackagingUnitInput = {
    id?: StringFieldUpdateOperationsInput | string
    status?: EnumShipmentStatusFieldUpdateOperationsInput | $Enums.ShipmentStatus
    reference?: NullableStringFieldUpdateOperationsInput | string | null
    receivedBy?: StringFieldUpdateOperationsInput | string
    receivedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    notes?: NullableStringFieldUpdateOperationsInput | string | null
    product?: ProductUpdateOneRequiredWithoutShipmentsNestedInput
    location?: StockLocationUpdateOneRequiredWithoutShipmentsInNestedInput
    lines?: ShipmentLineUpdateManyWithoutShipmentNestedInput
  }

  export type ShipmentUncheckedUpdateWithoutPackagingUnitInput = {
    id?: StringFieldUpdateOperationsInput | string
    productId?: StringFieldUpdateOperationsInput | string
    locationId?: StringFieldUpdateOperationsInput | string
    status?: EnumShipmentStatusFieldUpdateOperationsInput | $Enums.ShipmentStatus
    reference?: NullableStringFieldUpdateOperationsInput | string | null
    receivedBy?: StringFieldUpdateOperationsInput | string
    receivedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    notes?: NullableStringFieldUpdateOperationsInput | string | null
    lines?: ShipmentLineUncheckedUpdateManyWithoutShipmentNestedInput
  }

  export type ShipmentUncheckedUpdateManyWithoutPackagingUnitInput = {
    id?: StringFieldUpdateOperationsInput | string
    productId?: StringFieldUpdateOperationsInput | string
    locationId?: StringFieldUpdateOperationsInput | string
    status?: EnumShipmentStatusFieldUpdateOperationsInput | $Enums.ShipmentStatus
    reference?: NullableStringFieldUpdateOperationsInput | string | null
    receivedBy?: StringFieldUpdateOperationsInput | string
    receivedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    notes?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type PackagedStockCreateManyLocationInput = {
    id?: string
    variantId: string
    unitId: string
    unitCount?: number
    reservedUnits?: number
    updatedAt?: Date | string
  }

  export type ShelfStockCreateManyLocationInput = {
    id?: string
    variantId: string
    pairCount?: number
    reservedPairs?: number
    lowStockThreshold?: number
    updatedAt?: Date | string
  }

  export type ShipmentCreateManyLocationInput = {
    id?: string
    productId: string
    packagingUnitId: string
    status?: $Enums.ShipmentStatus
    reference?: string | null
    receivedBy: string
    receivedAt?: Date | string
    notes?: string | null
  }

  export type PackagedStockUpdateWithoutLocationInput = {
    id?: StringFieldUpdateOperationsInput | string
    unitCount?: IntFieldUpdateOperationsInput | number
    reservedUnits?: IntFieldUpdateOperationsInput | number
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    variant?: ProductVariantUpdateOneRequiredWithoutPackagedStockNestedInput
    unit?: PackagingUnitUpdateOneRequiredWithoutPackagedStockNestedInput
  }

  export type PackagedStockUncheckedUpdateWithoutLocationInput = {
    id?: StringFieldUpdateOperationsInput | string
    variantId?: StringFieldUpdateOperationsInput | string
    unitId?: StringFieldUpdateOperationsInput | string
    unitCount?: IntFieldUpdateOperationsInput | number
    reservedUnits?: IntFieldUpdateOperationsInput | number
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type PackagedStockUncheckedUpdateManyWithoutLocationInput = {
    id?: StringFieldUpdateOperationsInput | string
    variantId?: StringFieldUpdateOperationsInput | string
    unitId?: StringFieldUpdateOperationsInput | string
    unitCount?: IntFieldUpdateOperationsInput | number
    reservedUnits?: IntFieldUpdateOperationsInput | number
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ShelfStockUpdateWithoutLocationInput = {
    id?: StringFieldUpdateOperationsInput | string
    pairCount?: IntFieldUpdateOperationsInput | number
    reservedPairs?: IntFieldUpdateOperationsInput | number
    lowStockThreshold?: IntFieldUpdateOperationsInput | number
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    variant?: ProductVariantUpdateOneRequiredWithoutShelfStockNestedInput
    colorCounts?: BoutiqueColorCountUpdateManyWithoutShelfStockNestedInput
  }

  export type ShelfStockUncheckedUpdateWithoutLocationInput = {
    id?: StringFieldUpdateOperationsInput | string
    variantId?: StringFieldUpdateOperationsInput | string
    pairCount?: IntFieldUpdateOperationsInput | number
    reservedPairs?: IntFieldUpdateOperationsInput | number
    lowStockThreshold?: IntFieldUpdateOperationsInput | number
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    colorCounts?: BoutiqueColorCountUncheckedUpdateManyWithoutShelfStockNestedInput
  }

  export type ShelfStockUncheckedUpdateManyWithoutLocationInput = {
    id?: StringFieldUpdateOperationsInput | string
    variantId?: StringFieldUpdateOperationsInput | string
    pairCount?: IntFieldUpdateOperationsInput | number
    reservedPairs?: IntFieldUpdateOperationsInput | number
    lowStockThreshold?: IntFieldUpdateOperationsInput | number
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ShipmentUpdateWithoutLocationInput = {
    id?: StringFieldUpdateOperationsInput | string
    status?: EnumShipmentStatusFieldUpdateOperationsInput | $Enums.ShipmentStatus
    reference?: NullableStringFieldUpdateOperationsInput | string | null
    receivedBy?: StringFieldUpdateOperationsInput | string
    receivedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    notes?: NullableStringFieldUpdateOperationsInput | string | null
    product?: ProductUpdateOneRequiredWithoutShipmentsNestedInput
    packagingUnit?: PackagingUnitUpdateOneRequiredWithoutShipmentsNestedInput
    lines?: ShipmentLineUpdateManyWithoutShipmentNestedInput
  }

  export type ShipmentUncheckedUpdateWithoutLocationInput = {
    id?: StringFieldUpdateOperationsInput | string
    productId?: StringFieldUpdateOperationsInput | string
    packagingUnitId?: StringFieldUpdateOperationsInput | string
    status?: EnumShipmentStatusFieldUpdateOperationsInput | $Enums.ShipmentStatus
    reference?: NullableStringFieldUpdateOperationsInput | string | null
    receivedBy?: StringFieldUpdateOperationsInput | string
    receivedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    notes?: NullableStringFieldUpdateOperationsInput | string | null
    lines?: ShipmentLineUncheckedUpdateManyWithoutShipmentNestedInput
  }

  export type ShipmentUncheckedUpdateManyWithoutLocationInput = {
    id?: StringFieldUpdateOperationsInput | string
    productId?: StringFieldUpdateOperationsInput | string
    packagingUnitId?: StringFieldUpdateOperationsInput | string
    status?: EnumShipmentStatusFieldUpdateOperationsInput | $Enums.ShipmentStatus
    reference?: NullableStringFieldUpdateOperationsInput | string | null
    receivedBy?: StringFieldUpdateOperationsInput | string
    receivedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    notes?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type BoutiqueColorCountCreateManyShelfStockInput = {
    id?: string
    color: string
    pairCount?: number
    updatedAt?: Date | string
  }

  export type BoutiqueColorCountUpdateWithoutShelfStockInput = {
    id?: StringFieldUpdateOperationsInput | string
    color?: StringFieldUpdateOperationsInput | string
    pairCount?: IntFieldUpdateOperationsInput | number
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type BoutiqueColorCountUncheckedUpdateWithoutShelfStockInput = {
    id?: StringFieldUpdateOperationsInput | string
    color?: StringFieldUpdateOperationsInput | string
    pairCount?: IntFieldUpdateOperationsInput | number
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type BoutiqueColorCountUncheckedUpdateManyWithoutShelfStockInput = {
    id?: StringFieldUpdateOperationsInput | string
    color?: StringFieldUpdateOperationsInput | string
    pairCount?: IntFieldUpdateOperationsInput | number
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ShipmentLineCreateManyShipmentInput = {
    id?: string
    variantId: string
    pairCount: number
  }

  export type ShipmentLineUpdateWithoutShipmentInput = {
    id?: StringFieldUpdateOperationsInput | string
    pairCount?: IntFieldUpdateOperationsInput | number
    variant?: ProductVariantUpdateOneRequiredWithoutShipmentLinesNestedInput
  }

  export type ShipmentLineUncheckedUpdateWithoutShipmentInput = {
    id?: StringFieldUpdateOperationsInput | string
    variantId?: StringFieldUpdateOperationsInput | string
    pairCount?: IntFieldUpdateOperationsInput | number
  }

  export type ShipmentLineUncheckedUpdateManyWithoutShipmentInput = {
    id?: StringFieldUpdateOperationsInput | string
    variantId?: StringFieldUpdateOperationsInput | string
    pairCount?: IntFieldUpdateOperationsInput | number
  }



  /**
   * Batch Payload for updateMany & deleteMany & createMany
   */

  export type BatchPayload = {
    count: number
  }

  /**
   * DMMF
   */
  export const dmmf: runtime.BaseDMMF
}