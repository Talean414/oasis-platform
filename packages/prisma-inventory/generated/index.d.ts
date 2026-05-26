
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
 * Model BranchInventory
 * 
 */
export type BranchInventory = $Result.DefaultSelection<Prisma.$BranchInventoryPayload>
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
 * Model GlobalInventory
 * 
 */
export type GlobalInventory = $Result.DefaultSelection<Prisma.$GlobalInventoryPayload>
/**
 * Model ProductPackagingUnit
 * 
 */
export type ProductPackagingUnit = $Result.DefaultSelection<Prisma.$ProductPackagingUnitPayload>
/**
 * Model BranchPackagedInventory
 * 
 */
export type BranchPackagedInventory = $Result.DefaultSelection<Prisma.$BranchPackagedInventoryPayload>

/**
 * Enums
 */
export namespace $Enums {
  export const ProductStatus: {
  ACTIVE: 'ACTIVE',
  DISCONTINUED: 'DISCONTINUED'
};

export type ProductStatus = (typeof ProductStatus)[keyof typeof ProductStatus]


export const InventoryMovementType: {
  PURCHASE: 'PURCHASE',
  SALE: 'SALE',
  ADJUSTMENT: 'ADJUSTMENT',
  TRANSFER_IN: 'TRANSFER_IN',
  TRANSFER_OUT: 'TRANSFER_OUT',
  DAMAGE: 'DAMAGE',
  RETURN: 'RETURN'
};

export type InventoryMovementType = (typeof InventoryMovementType)[keyof typeof InventoryMovementType]


export const PackagingUnitType: {
  PIECE: 'PIECE',
  BOX: 'BOX',
  SACK: 'SACK',
  CARTON: 'CARTON',
  PACK: 'PACK',
  BUNDLE: 'BUNDLE'
};

export type PackagingUnitType = (typeof PackagingUnitType)[keyof typeof PackagingUnitType]


export const ReservationStatus: {
  ACTIVE: 'ACTIVE',
  RELEASED: 'RELEASED',
  COMPLETED: 'COMPLETED',
  EXPIRED: 'EXPIRED'
};

export type ReservationStatus = (typeof ReservationStatus)[keyof typeof ReservationStatus]

}

export type ProductStatus = $Enums.ProductStatus

export const ProductStatus: typeof $Enums.ProductStatus

export type InventoryMovementType = $Enums.InventoryMovementType

export const InventoryMovementType: typeof $Enums.InventoryMovementType

export type PackagingUnitType = $Enums.PackagingUnitType

export const PackagingUnitType: typeof $Enums.PackagingUnitType

export type ReservationStatus = $Enums.ReservationStatus

export const ReservationStatus: typeof $Enums.ReservationStatus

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
   * `prisma.branchInventory`: Exposes CRUD operations for the **BranchInventory** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more BranchInventories
    * const branchInventories = await prisma.branchInventory.findMany()
    * ```
    */
  get branchInventory(): Prisma.BranchInventoryDelegate<ExtArgs, ClientOptions>;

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

  /**
   * `prisma.globalInventory`: Exposes CRUD operations for the **GlobalInventory** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more GlobalInventories
    * const globalInventories = await prisma.globalInventory.findMany()
    * ```
    */
  get globalInventory(): Prisma.GlobalInventoryDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.productPackagingUnit`: Exposes CRUD operations for the **ProductPackagingUnit** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more ProductPackagingUnits
    * const productPackagingUnits = await prisma.productPackagingUnit.findMany()
    * ```
    */
  get productPackagingUnit(): Prisma.ProductPackagingUnitDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.branchPackagedInventory`: Exposes CRUD operations for the **BranchPackagedInventory** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more BranchPackagedInventories
    * const branchPackagedInventories = await prisma.branchPackagedInventory.findMany()
    * ```
    */
  get branchPackagedInventory(): Prisma.BranchPackagedInventoryDelegate<ExtArgs, ClientOptions>;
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
    BranchInventory: 'BranchInventory',
    InventoryMovement: 'InventoryMovement',
    InventoryReservation: 'InventoryReservation',
    GlobalInventory: 'GlobalInventory',
    ProductPackagingUnit: 'ProductPackagingUnit',
    BranchPackagedInventory: 'BranchPackagedInventory'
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
      modelProps: "product" | "branchInventory" | "inventoryMovement" | "inventoryReservation" | "globalInventory" | "productPackagingUnit" | "branchPackagedInventory"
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
      BranchInventory: {
        payload: Prisma.$BranchInventoryPayload<ExtArgs>
        fields: Prisma.BranchInventoryFieldRefs
        operations: {
          findUnique: {
            args: Prisma.BranchInventoryFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BranchInventoryPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.BranchInventoryFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BranchInventoryPayload>
          }
          findFirst: {
            args: Prisma.BranchInventoryFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BranchInventoryPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.BranchInventoryFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BranchInventoryPayload>
          }
          findMany: {
            args: Prisma.BranchInventoryFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BranchInventoryPayload>[]
          }
          create: {
            args: Prisma.BranchInventoryCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BranchInventoryPayload>
          }
          createMany: {
            args: Prisma.BranchInventoryCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.BranchInventoryCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BranchInventoryPayload>[]
          }
          delete: {
            args: Prisma.BranchInventoryDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BranchInventoryPayload>
          }
          update: {
            args: Prisma.BranchInventoryUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BranchInventoryPayload>
          }
          deleteMany: {
            args: Prisma.BranchInventoryDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.BranchInventoryUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.BranchInventoryUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BranchInventoryPayload>[]
          }
          upsert: {
            args: Prisma.BranchInventoryUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BranchInventoryPayload>
          }
          aggregate: {
            args: Prisma.BranchInventoryAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateBranchInventory>
          }
          groupBy: {
            args: Prisma.BranchInventoryGroupByArgs<ExtArgs>
            result: $Utils.Optional<BranchInventoryGroupByOutputType>[]
          }
          count: {
            args: Prisma.BranchInventoryCountArgs<ExtArgs>
            result: $Utils.Optional<BranchInventoryCountAggregateOutputType> | number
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
      GlobalInventory: {
        payload: Prisma.$GlobalInventoryPayload<ExtArgs>
        fields: Prisma.GlobalInventoryFieldRefs
        operations: {
          findUnique: {
            args: Prisma.GlobalInventoryFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$GlobalInventoryPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.GlobalInventoryFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$GlobalInventoryPayload>
          }
          findFirst: {
            args: Prisma.GlobalInventoryFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$GlobalInventoryPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.GlobalInventoryFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$GlobalInventoryPayload>
          }
          findMany: {
            args: Prisma.GlobalInventoryFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$GlobalInventoryPayload>[]
          }
          create: {
            args: Prisma.GlobalInventoryCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$GlobalInventoryPayload>
          }
          createMany: {
            args: Prisma.GlobalInventoryCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.GlobalInventoryCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$GlobalInventoryPayload>[]
          }
          delete: {
            args: Prisma.GlobalInventoryDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$GlobalInventoryPayload>
          }
          update: {
            args: Prisma.GlobalInventoryUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$GlobalInventoryPayload>
          }
          deleteMany: {
            args: Prisma.GlobalInventoryDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.GlobalInventoryUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.GlobalInventoryUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$GlobalInventoryPayload>[]
          }
          upsert: {
            args: Prisma.GlobalInventoryUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$GlobalInventoryPayload>
          }
          aggregate: {
            args: Prisma.GlobalInventoryAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateGlobalInventory>
          }
          groupBy: {
            args: Prisma.GlobalInventoryGroupByArgs<ExtArgs>
            result: $Utils.Optional<GlobalInventoryGroupByOutputType>[]
          }
          count: {
            args: Prisma.GlobalInventoryCountArgs<ExtArgs>
            result: $Utils.Optional<GlobalInventoryCountAggregateOutputType> | number
          }
        }
      }
      ProductPackagingUnit: {
        payload: Prisma.$ProductPackagingUnitPayload<ExtArgs>
        fields: Prisma.ProductPackagingUnitFieldRefs
        operations: {
          findUnique: {
            args: Prisma.ProductPackagingUnitFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProductPackagingUnitPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.ProductPackagingUnitFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProductPackagingUnitPayload>
          }
          findFirst: {
            args: Prisma.ProductPackagingUnitFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProductPackagingUnitPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.ProductPackagingUnitFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProductPackagingUnitPayload>
          }
          findMany: {
            args: Prisma.ProductPackagingUnitFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProductPackagingUnitPayload>[]
          }
          create: {
            args: Prisma.ProductPackagingUnitCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProductPackagingUnitPayload>
          }
          createMany: {
            args: Prisma.ProductPackagingUnitCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.ProductPackagingUnitCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProductPackagingUnitPayload>[]
          }
          delete: {
            args: Prisma.ProductPackagingUnitDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProductPackagingUnitPayload>
          }
          update: {
            args: Prisma.ProductPackagingUnitUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProductPackagingUnitPayload>
          }
          deleteMany: {
            args: Prisma.ProductPackagingUnitDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.ProductPackagingUnitUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.ProductPackagingUnitUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProductPackagingUnitPayload>[]
          }
          upsert: {
            args: Prisma.ProductPackagingUnitUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProductPackagingUnitPayload>
          }
          aggregate: {
            args: Prisma.ProductPackagingUnitAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateProductPackagingUnit>
          }
          groupBy: {
            args: Prisma.ProductPackagingUnitGroupByArgs<ExtArgs>
            result: $Utils.Optional<ProductPackagingUnitGroupByOutputType>[]
          }
          count: {
            args: Prisma.ProductPackagingUnitCountArgs<ExtArgs>
            result: $Utils.Optional<ProductPackagingUnitCountAggregateOutputType> | number
          }
        }
      }
      BranchPackagedInventory: {
        payload: Prisma.$BranchPackagedInventoryPayload<ExtArgs>
        fields: Prisma.BranchPackagedInventoryFieldRefs
        operations: {
          findUnique: {
            args: Prisma.BranchPackagedInventoryFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BranchPackagedInventoryPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.BranchPackagedInventoryFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BranchPackagedInventoryPayload>
          }
          findFirst: {
            args: Prisma.BranchPackagedInventoryFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BranchPackagedInventoryPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.BranchPackagedInventoryFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BranchPackagedInventoryPayload>
          }
          findMany: {
            args: Prisma.BranchPackagedInventoryFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BranchPackagedInventoryPayload>[]
          }
          create: {
            args: Prisma.BranchPackagedInventoryCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BranchPackagedInventoryPayload>
          }
          createMany: {
            args: Prisma.BranchPackagedInventoryCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.BranchPackagedInventoryCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BranchPackagedInventoryPayload>[]
          }
          delete: {
            args: Prisma.BranchPackagedInventoryDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BranchPackagedInventoryPayload>
          }
          update: {
            args: Prisma.BranchPackagedInventoryUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BranchPackagedInventoryPayload>
          }
          deleteMany: {
            args: Prisma.BranchPackagedInventoryDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.BranchPackagedInventoryUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.BranchPackagedInventoryUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BranchPackagedInventoryPayload>[]
          }
          upsert: {
            args: Prisma.BranchPackagedInventoryUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BranchPackagedInventoryPayload>
          }
          aggregate: {
            args: Prisma.BranchPackagedInventoryAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateBranchPackagedInventory>
          }
          groupBy: {
            args: Prisma.BranchPackagedInventoryGroupByArgs<ExtArgs>
            result: $Utils.Optional<BranchPackagedInventoryGroupByOutputType>[]
          }
          count: {
            args: Prisma.BranchPackagedInventoryCountArgs<ExtArgs>
            result: $Utils.Optional<BranchPackagedInventoryCountAggregateOutputType> | number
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
    branchInventory?: BranchInventoryOmit
    inventoryMovement?: InventoryMovementOmit
    inventoryReservation?: InventoryReservationOmit
    globalInventory?: GlobalInventoryOmit
    productPackagingUnit?: ProductPackagingUnitOmit
    branchPackagedInventory?: BranchPackagedInventoryOmit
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
    inventory: number
    movements: number
    productPackagingUnits: number
  }

  export type ProductCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    inventory?: boolean | ProductCountOutputTypeCountInventoryArgs
    movements?: boolean | ProductCountOutputTypeCountMovementsArgs
    productPackagingUnits?: boolean | ProductCountOutputTypeCountProductPackagingUnitsArgs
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
  export type ProductCountOutputTypeCountInventoryArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: BranchInventoryWhereInput
  }

  /**
   * ProductCountOutputType without action
   */
  export type ProductCountOutputTypeCountMovementsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: InventoryMovementWhereInput
  }

  /**
   * ProductCountOutputType without action
   */
  export type ProductCountOutputTypeCountProductPackagingUnitsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ProductPackagingUnitWhereInput
  }


  /**
   * Count Type BranchInventoryCountOutputType
   */

  export type BranchInventoryCountOutputType = {
    packagedInventory: number
  }

  export type BranchInventoryCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    packagedInventory?: boolean | BranchInventoryCountOutputTypeCountPackagedInventoryArgs
  }

  // Custom InputTypes
  /**
   * BranchInventoryCountOutputType without action
   */
  export type BranchInventoryCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BranchInventoryCountOutputType
     */
    select?: BranchInventoryCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * BranchInventoryCountOutputType without action
   */
  export type BranchInventoryCountOutputTypeCountPackagedInventoryArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: BranchPackagedInventoryWhereInput
  }


  /**
   * Count Type ProductPackagingUnitCountOutputType
   */

  export type ProductPackagingUnitCountOutputType = {
    branchPackagedInventories: number
  }

  export type ProductPackagingUnitCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    branchPackagedInventories?: boolean | ProductPackagingUnitCountOutputTypeCountBranchPackagedInventoriesArgs
  }

  // Custom InputTypes
  /**
   * ProductPackagingUnitCountOutputType without action
   */
  export type ProductPackagingUnitCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProductPackagingUnitCountOutputType
     */
    select?: ProductPackagingUnitCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * ProductPackagingUnitCountOutputType without action
   */
  export type ProductPackagingUnitCountOutputTypeCountBranchPackagedInventoriesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: BranchPackagedInventoryWhereInput
  }


  /**
   * Models
   */

  /**
   * Model Product
   */

  export type AggregateProduct = {
    _count: ProductCountAggregateOutputType | null
    _min: ProductMinAggregateOutputType | null
    _max: ProductMaxAggregateOutputType | null
  }

  export type ProductMinAggregateOutputType = {
    id: string | null
    sku: string | null
    name: string | null
    description: string | null
    status: $Enums.ProductStatus | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type ProductMaxAggregateOutputType = {
    id: string | null
    sku: string | null
    name: string | null
    description: string | null
    status: $Enums.ProductStatus | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type ProductCountAggregateOutputType = {
    id: number
    sku: number
    name: number
    description: number
    status: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type ProductMinAggregateInputType = {
    id?: true
    sku?: true
    name?: true
    description?: true
    status?: true
    createdAt?: true
    updatedAt?: true
  }

  export type ProductMaxAggregateInputType = {
    id?: true
    sku?: true
    name?: true
    description?: true
    status?: true
    createdAt?: true
    updatedAt?: true
  }

  export type ProductCountAggregateInputType = {
    id?: true
    sku?: true
    name?: true
    description?: true
    status?: true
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
    _min?: ProductMinAggregateInputType
    _max?: ProductMaxAggregateInputType
  }

  export type ProductGroupByOutputType = {
    id: string
    sku: string
    name: string
    description: string | null
    status: $Enums.ProductStatus
    createdAt: Date
    updatedAt: Date
    _count: ProductCountAggregateOutputType | null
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
    sku?: boolean
    name?: boolean
    description?: boolean
    status?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    inventory?: boolean | Product$inventoryArgs<ExtArgs>
    movements?: boolean | Product$movementsArgs<ExtArgs>
    globalInventory?: boolean | Product$globalInventoryArgs<ExtArgs>
    productPackagingUnits?: boolean | Product$productPackagingUnitsArgs<ExtArgs>
    _count?: boolean | ProductCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["product"]>

  export type ProductSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    sku?: boolean
    name?: boolean
    description?: boolean
    status?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["product"]>

  export type ProductSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    sku?: boolean
    name?: boolean
    description?: boolean
    status?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["product"]>

  export type ProductSelectScalar = {
    id?: boolean
    sku?: boolean
    name?: boolean
    description?: boolean
    status?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type ProductOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "sku" | "name" | "description" | "status" | "createdAt" | "updatedAt", ExtArgs["result"]["product"]>
  export type ProductInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    inventory?: boolean | Product$inventoryArgs<ExtArgs>
    movements?: boolean | Product$movementsArgs<ExtArgs>
    globalInventory?: boolean | Product$globalInventoryArgs<ExtArgs>
    productPackagingUnits?: boolean | Product$productPackagingUnitsArgs<ExtArgs>
    _count?: boolean | ProductCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type ProductIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}
  export type ProductIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $ProductPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Product"
    objects: {
      inventory: Prisma.$BranchInventoryPayload<ExtArgs>[]
      movements: Prisma.$InventoryMovementPayload<ExtArgs>[]
      globalInventory: Prisma.$GlobalInventoryPayload<ExtArgs> | null
      productPackagingUnits: Prisma.$ProductPackagingUnitPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      sku: string
      name: string
      description: string | null
      status: $Enums.ProductStatus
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
    inventory<T extends Product$inventoryArgs<ExtArgs> = {}>(args?: Subset<T, Product$inventoryArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$BranchInventoryPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    movements<T extends Product$movementsArgs<ExtArgs> = {}>(args?: Subset<T, Product$movementsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$InventoryMovementPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    globalInventory<T extends Product$globalInventoryArgs<ExtArgs> = {}>(args?: Subset<T, Product$globalInventoryArgs<ExtArgs>>): Prisma__GlobalInventoryClient<$Result.GetResult<Prisma.$GlobalInventoryPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
    productPackagingUnits<T extends Product$productPackagingUnitsArgs<ExtArgs> = {}>(args?: Subset<T, Product$productPackagingUnitsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ProductPackagingUnitPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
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
    readonly sku: FieldRef<"Product", 'String'>
    readonly name: FieldRef<"Product", 'String'>
    readonly description: FieldRef<"Product", 'String'>
    readonly status: FieldRef<"Product", 'ProductStatus'>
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
   * Product.inventory
   */
  export type Product$inventoryArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BranchInventory
     */
    select?: BranchInventorySelect<ExtArgs> | null
    /**
     * Omit specific fields from the BranchInventory
     */
    omit?: BranchInventoryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BranchInventoryInclude<ExtArgs> | null
    where?: BranchInventoryWhereInput
    orderBy?: BranchInventoryOrderByWithRelationInput | BranchInventoryOrderByWithRelationInput[]
    cursor?: BranchInventoryWhereUniqueInput
    take?: number
    skip?: number
    distinct?: BranchInventoryScalarFieldEnum | BranchInventoryScalarFieldEnum[]
  }

  /**
   * Product.movements
   */
  export type Product$movementsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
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
   * Product.globalInventory
   */
  export type Product$globalInventoryArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the GlobalInventory
     */
    select?: GlobalInventorySelect<ExtArgs> | null
    /**
     * Omit specific fields from the GlobalInventory
     */
    omit?: GlobalInventoryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: GlobalInventoryInclude<ExtArgs> | null
    where?: GlobalInventoryWhereInput
  }

  /**
   * Product.productPackagingUnits
   */
  export type Product$productPackagingUnitsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProductPackagingUnit
     */
    select?: ProductPackagingUnitSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProductPackagingUnit
     */
    omit?: ProductPackagingUnitOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProductPackagingUnitInclude<ExtArgs> | null
    where?: ProductPackagingUnitWhereInput
    orderBy?: ProductPackagingUnitOrderByWithRelationInput | ProductPackagingUnitOrderByWithRelationInput[]
    cursor?: ProductPackagingUnitWhereUniqueInput
    take?: number
    skip?: number
    distinct?: ProductPackagingUnitScalarFieldEnum | ProductPackagingUnitScalarFieldEnum[]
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
   * Model BranchInventory
   */

  export type AggregateBranchInventory = {
    _count: BranchInventoryCountAggregateOutputType | null
    _avg: BranchInventoryAvgAggregateOutputType | null
    _sum: BranchInventorySumAggregateOutputType | null
    _min: BranchInventoryMinAggregateOutputType | null
    _max: BranchInventoryMaxAggregateOutputType | null
  }

  export type BranchInventoryAvgAggregateOutputType = {
    availableQuantity: number | null
    reservedQuantity: number | null
    lowStockThreshold: number | null
  }

  export type BranchInventorySumAggregateOutputType = {
    availableQuantity: number | null
    reservedQuantity: number | null
    lowStockThreshold: number | null
  }

  export type BranchInventoryMinAggregateOutputType = {
    id: string | null
    branchId: string | null
    productId: string | null
    availableQuantity: number | null
    reservedQuantity: number | null
    lowStockThreshold: number | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type BranchInventoryMaxAggregateOutputType = {
    id: string | null
    branchId: string | null
    productId: string | null
    availableQuantity: number | null
    reservedQuantity: number | null
    lowStockThreshold: number | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type BranchInventoryCountAggregateOutputType = {
    id: number
    branchId: number
    productId: number
    availableQuantity: number
    reservedQuantity: number
    lowStockThreshold: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type BranchInventoryAvgAggregateInputType = {
    availableQuantity?: true
    reservedQuantity?: true
    lowStockThreshold?: true
  }

  export type BranchInventorySumAggregateInputType = {
    availableQuantity?: true
    reservedQuantity?: true
    lowStockThreshold?: true
  }

  export type BranchInventoryMinAggregateInputType = {
    id?: true
    branchId?: true
    productId?: true
    availableQuantity?: true
    reservedQuantity?: true
    lowStockThreshold?: true
    createdAt?: true
    updatedAt?: true
  }

  export type BranchInventoryMaxAggregateInputType = {
    id?: true
    branchId?: true
    productId?: true
    availableQuantity?: true
    reservedQuantity?: true
    lowStockThreshold?: true
    createdAt?: true
    updatedAt?: true
  }

  export type BranchInventoryCountAggregateInputType = {
    id?: true
    branchId?: true
    productId?: true
    availableQuantity?: true
    reservedQuantity?: true
    lowStockThreshold?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type BranchInventoryAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which BranchInventory to aggregate.
     */
    where?: BranchInventoryWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of BranchInventories to fetch.
     */
    orderBy?: BranchInventoryOrderByWithRelationInput | BranchInventoryOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: BranchInventoryWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` BranchInventories from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` BranchInventories.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned BranchInventories
    **/
    _count?: true | BranchInventoryCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: BranchInventoryAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: BranchInventorySumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: BranchInventoryMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: BranchInventoryMaxAggregateInputType
  }

  export type GetBranchInventoryAggregateType<T extends BranchInventoryAggregateArgs> = {
        [P in keyof T & keyof AggregateBranchInventory]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateBranchInventory[P]>
      : GetScalarType<T[P], AggregateBranchInventory[P]>
  }




  export type BranchInventoryGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: BranchInventoryWhereInput
    orderBy?: BranchInventoryOrderByWithAggregationInput | BranchInventoryOrderByWithAggregationInput[]
    by: BranchInventoryScalarFieldEnum[] | BranchInventoryScalarFieldEnum
    having?: BranchInventoryScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: BranchInventoryCountAggregateInputType | true
    _avg?: BranchInventoryAvgAggregateInputType
    _sum?: BranchInventorySumAggregateInputType
    _min?: BranchInventoryMinAggregateInputType
    _max?: BranchInventoryMaxAggregateInputType
  }

  export type BranchInventoryGroupByOutputType = {
    id: string
    branchId: string
    productId: string
    availableQuantity: number
    reservedQuantity: number
    lowStockThreshold: number
    createdAt: Date
    updatedAt: Date
    _count: BranchInventoryCountAggregateOutputType | null
    _avg: BranchInventoryAvgAggregateOutputType | null
    _sum: BranchInventorySumAggregateOutputType | null
    _min: BranchInventoryMinAggregateOutputType | null
    _max: BranchInventoryMaxAggregateOutputType | null
  }

  type GetBranchInventoryGroupByPayload<T extends BranchInventoryGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<BranchInventoryGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof BranchInventoryGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], BranchInventoryGroupByOutputType[P]>
            : GetScalarType<T[P], BranchInventoryGroupByOutputType[P]>
        }
      >
    >


  export type BranchInventorySelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    branchId?: boolean
    productId?: boolean
    availableQuantity?: boolean
    reservedQuantity?: boolean
    lowStockThreshold?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    product?: boolean | ProductDefaultArgs<ExtArgs>
    packagedInventory?: boolean | BranchInventory$packagedInventoryArgs<ExtArgs>
    _count?: boolean | BranchInventoryCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["branchInventory"]>

  export type BranchInventorySelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    branchId?: boolean
    productId?: boolean
    availableQuantity?: boolean
    reservedQuantity?: boolean
    lowStockThreshold?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    product?: boolean | ProductDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["branchInventory"]>

  export type BranchInventorySelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    branchId?: boolean
    productId?: boolean
    availableQuantity?: boolean
    reservedQuantity?: boolean
    lowStockThreshold?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    product?: boolean | ProductDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["branchInventory"]>

  export type BranchInventorySelectScalar = {
    id?: boolean
    branchId?: boolean
    productId?: boolean
    availableQuantity?: boolean
    reservedQuantity?: boolean
    lowStockThreshold?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type BranchInventoryOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "branchId" | "productId" | "availableQuantity" | "reservedQuantity" | "lowStockThreshold" | "createdAt" | "updatedAt", ExtArgs["result"]["branchInventory"]>
  export type BranchInventoryInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    product?: boolean | ProductDefaultArgs<ExtArgs>
    packagedInventory?: boolean | BranchInventory$packagedInventoryArgs<ExtArgs>
    _count?: boolean | BranchInventoryCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type BranchInventoryIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    product?: boolean | ProductDefaultArgs<ExtArgs>
  }
  export type BranchInventoryIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    product?: boolean | ProductDefaultArgs<ExtArgs>
  }

  export type $BranchInventoryPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "BranchInventory"
    objects: {
      product: Prisma.$ProductPayload<ExtArgs>
      packagedInventory: Prisma.$BranchPackagedInventoryPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      branchId: string
      productId: string
      availableQuantity: number
      reservedQuantity: number
      lowStockThreshold: number
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["branchInventory"]>
    composites: {}
  }

  type BranchInventoryGetPayload<S extends boolean | null | undefined | BranchInventoryDefaultArgs> = $Result.GetResult<Prisma.$BranchInventoryPayload, S>

  type BranchInventoryCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<BranchInventoryFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: BranchInventoryCountAggregateInputType | true
    }

  export interface BranchInventoryDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['BranchInventory'], meta: { name: 'BranchInventory' } }
    /**
     * Find zero or one BranchInventory that matches the filter.
     * @param {BranchInventoryFindUniqueArgs} args - Arguments to find a BranchInventory
     * @example
     * // Get one BranchInventory
     * const branchInventory = await prisma.branchInventory.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends BranchInventoryFindUniqueArgs>(args: SelectSubset<T, BranchInventoryFindUniqueArgs<ExtArgs>>): Prisma__BranchInventoryClient<$Result.GetResult<Prisma.$BranchInventoryPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one BranchInventory that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {BranchInventoryFindUniqueOrThrowArgs} args - Arguments to find a BranchInventory
     * @example
     * // Get one BranchInventory
     * const branchInventory = await prisma.branchInventory.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends BranchInventoryFindUniqueOrThrowArgs>(args: SelectSubset<T, BranchInventoryFindUniqueOrThrowArgs<ExtArgs>>): Prisma__BranchInventoryClient<$Result.GetResult<Prisma.$BranchInventoryPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first BranchInventory that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BranchInventoryFindFirstArgs} args - Arguments to find a BranchInventory
     * @example
     * // Get one BranchInventory
     * const branchInventory = await prisma.branchInventory.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends BranchInventoryFindFirstArgs>(args?: SelectSubset<T, BranchInventoryFindFirstArgs<ExtArgs>>): Prisma__BranchInventoryClient<$Result.GetResult<Prisma.$BranchInventoryPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first BranchInventory that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BranchInventoryFindFirstOrThrowArgs} args - Arguments to find a BranchInventory
     * @example
     * // Get one BranchInventory
     * const branchInventory = await prisma.branchInventory.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends BranchInventoryFindFirstOrThrowArgs>(args?: SelectSubset<T, BranchInventoryFindFirstOrThrowArgs<ExtArgs>>): Prisma__BranchInventoryClient<$Result.GetResult<Prisma.$BranchInventoryPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more BranchInventories that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BranchInventoryFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all BranchInventories
     * const branchInventories = await prisma.branchInventory.findMany()
     * 
     * // Get first 10 BranchInventories
     * const branchInventories = await prisma.branchInventory.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const branchInventoryWithIdOnly = await prisma.branchInventory.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends BranchInventoryFindManyArgs>(args?: SelectSubset<T, BranchInventoryFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$BranchInventoryPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a BranchInventory.
     * @param {BranchInventoryCreateArgs} args - Arguments to create a BranchInventory.
     * @example
     * // Create one BranchInventory
     * const BranchInventory = await prisma.branchInventory.create({
     *   data: {
     *     // ... data to create a BranchInventory
     *   }
     * })
     * 
     */
    create<T extends BranchInventoryCreateArgs>(args: SelectSubset<T, BranchInventoryCreateArgs<ExtArgs>>): Prisma__BranchInventoryClient<$Result.GetResult<Prisma.$BranchInventoryPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many BranchInventories.
     * @param {BranchInventoryCreateManyArgs} args - Arguments to create many BranchInventories.
     * @example
     * // Create many BranchInventories
     * const branchInventory = await prisma.branchInventory.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends BranchInventoryCreateManyArgs>(args?: SelectSubset<T, BranchInventoryCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many BranchInventories and returns the data saved in the database.
     * @param {BranchInventoryCreateManyAndReturnArgs} args - Arguments to create many BranchInventories.
     * @example
     * // Create many BranchInventories
     * const branchInventory = await prisma.branchInventory.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many BranchInventories and only return the `id`
     * const branchInventoryWithIdOnly = await prisma.branchInventory.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends BranchInventoryCreateManyAndReturnArgs>(args?: SelectSubset<T, BranchInventoryCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$BranchInventoryPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a BranchInventory.
     * @param {BranchInventoryDeleteArgs} args - Arguments to delete one BranchInventory.
     * @example
     * // Delete one BranchInventory
     * const BranchInventory = await prisma.branchInventory.delete({
     *   where: {
     *     // ... filter to delete one BranchInventory
     *   }
     * })
     * 
     */
    delete<T extends BranchInventoryDeleteArgs>(args: SelectSubset<T, BranchInventoryDeleteArgs<ExtArgs>>): Prisma__BranchInventoryClient<$Result.GetResult<Prisma.$BranchInventoryPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one BranchInventory.
     * @param {BranchInventoryUpdateArgs} args - Arguments to update one BranchInventory.
     * @example
     * // Update one BranchInventory
     * const branchInventory = await prisma.branchInventory.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends BranchInventoryUpdateArgs>(args: SelectSubset<T, BranchInventoryUpdateArgs<ExtArgs>>): Prisma__BranchInventoryClient<$Result.GetResult<Prisma.$BranchInventoryPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more BranchInventories.
     * @param {BranchInventoryDeleteManyArgs} args - Arguments to filter BranchInventories to delete.
     * @example
     * // Delete a few BranchInventories
     * const { count } = await prisma.branchInventory.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends BranchInventoryDeleteManyArgs>(args?: SelectSubset<T, BranchInventoryDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more BranchInventories.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BranchInventoryUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many BranchInventories
     * const branchInventory = await prisma.branchInventory.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends BranchInventoryUpdateManyArgs>(args: SelectSubset<T, BranchInventoryUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more BranchInventories and returns the data updated in the database.
     * @param {BranchInventoryUpdateManyAndReturnArgs} args - Arguments to update many BranchInventories.
     * @example
     * // Update many BranchInventories
     * const branchInventory = await prisma.branchInventory.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more BranchInventories and only return the `id`
     * const branchInventoryWithIdOnly = await prisma.branchInventory.updateManyAndReturn({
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
    updateManyAndReturn<T extends BranchInventoryUpdateManyAndReturnArgs>(args: SelectSubset<T, BranchInventoryUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$BranchInventoryPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one BranchInventory.
     * @param {BranchInventoryUpsertArgs} args - Arguments to update or create a BranchInventory.
     * @example
     * // Update or create a BranchInventory
     * const branchInventory = await prisma.branchInventory.upsert({
     *   create: {
     *     // ... data to create a BranchInventory
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the BranchInventory we want to update
     *   }
     * })
     */
    upsert<T extends BranchInventoryUpsertArgs>(args: SelectSubset<T, BranchInventoryUpsertArgs<ExtArgs>>): Prisma__BranchInventoryClient<$Result.GetResult<Prisma.$BranchInventoryPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of BranchInventories.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BranchInventoryCountArgs} args - Arguments to filter BranchInventories to count.
     * @example
     * // Count the number of BranchInventories
     * const count = await prisma.branchInventory.count({
     *   where: {
     *     // ... the filter for the BranchInventories we want to count
     *   }
     * })
    **/
    count<T extends BranchInventoryCountArgs>(
      args?: Subset<T, BranchInventoryCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], BranchInventoryCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a BranchInventory.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BranchInventoryAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends BranchInventoryAggregateArgs>(args: Subset<T, BranchInventoryAggregateArgs>): Prisma.PrismaPromise<GetBranchInventoryAggregateType<T>>

    /**
     * Group by BranchInventory.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BranchInventoryGroupByArgs} args - Group by arguments.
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
      T extends BranchInventoryGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: BranchInventoryGroupByArgs['orderBy'] }
        : { orderBy?: BranchInventoryGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, BranchInventoryGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetBranchInventoryGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the BranchInventory model
   */
  readonly fields: BranchInventoryFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for BranchInventory.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__BranchInventoryClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    product<T extends ProductDefaultArgs<ExtArgs> = {}>(args?: Subset<T, ProductDefaultArgs<ExtArgs>>): Prisma__ProductClient<$Result.GetResult<Prisma.$ProductPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    packagedInventory<T extends BranchInventory$packagedInventoryArgs<ExtArgs> = {}>(args?: Subset<T, BranchInventory$packagedInventoryArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$BranchPackagedInventoryPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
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
   * Fields of the BranchInventory model
   */
  interface BranchInventoryFieldRefs {
    readonly id: FieldRef<"BranchInventory", 'String'>
    readonly branchId: FieldRef<"BranchInventory", 'String'>
    readonly productId: FieldRef<"BranchInventory", 'String'>
    readonly availableQuantity: FieldRef<"BranchInventory", 'Int'>
    readonly reservedQuantity: FieldRef<"BranchInventory", 'Int'>
    readonly lowStockThreshold: FieldRef<"BranchInventory", 'Int'>
    readonly createdAt: FieldRef<"BranchInventory", 'DateTime'>
    readonly updatedAt: FieldRef<"BranchInventory", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * BranchInventory findUnique
   */
  export type BranchInventoryFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BranchInventory
     */
    select?: BranchInventorySelect<ExtArgs> | null
    /**
     * Omit specific fields from the BranchInventory
     */
    omit?: BranchInventoryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BranchInventoryInclude<ExtArgs> | null
    /**
     * Filter, which BranchInventory to fetch.
     */
    where: BranchInventoryWhereUniqueInput
  }

  /**
   * BranchInventory findUniqueOrThrow
   */
  export type BranchInventoryFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BranchInventory
     */
    select?: BranchInventorySelect<ExtArgs> | null
    /**
     * Omit specific fields from the BranchInventory
     */
    omit?: BranchInventoryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BranchInventoryInclude<ExtArgs> | null
    /**
     * Filter, which BranchInventory to fetch.
     */
    where: BranchInventoryWhereUniqueInput
  }

  /**
   * BranchInventory findFirst
   */
  export type BranchInventoryFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BranchInventory
     */
    select?: BranchInventorySelect<ExtArgs> | null
    /**
     * Omit specific fields from the BranchInventory
     */
    omit?: BranchInventoryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BranchInventoryInclude<ExtArgs> | null
    /**
     * Filter, which BranchInventory to fetch.
     */
    where?: BranchInventoryWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of BranchInventories to fetch.
     */
    orderBy?: BranchInventoryOrderByWithRelationInput | BranchInventoryOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for BranchInventories.
     */
    cursor?: BranchInventoryWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` BranchInventories from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` BranchInventories.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of BranchInventories.
     */
    distinct?: BranchInventoryScalarFieldEnum | BranchInventoryScalarFieldEnum[]
  }

  /**
   * BranchInventory findFirstOrThrow
   */
  export type BranchInventoryFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BranchInventory
     */
    select?: BranchInventorySelect<ExtArgs> | null
    /**
     * Omit specific fields from the BranchInventory
     */
    omit?: BranchInventoryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BranchInventoryInclude<ExtArgs> | null
    /**
     * Filter, which BranchInventory to fetch.
     */
    where?: BranchInventoryWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of BranchInventories to fetch.
     */
    orderBy?: BranchInventoryOrderByWithRelationInput | BranchInventoryOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for BranchInventories.
     */
    cursor?: BranchInventoryWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` BranchInventories from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` BranchInventories.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of BranchInventories.
     */
    distinct?: BranchInventoryScalarFieldEnum | BranchInventoryScalarFieldEnum[]
  }

  /**
   * BranchInventory findMany
   */
  export type BranchInventoryFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BranchInventory
     */
    select?: BranchInventorySelect<ExtArgs> | null
    /**
     * Omit specific fields from the BranchInventory
     */
    omit?: BranchInventoryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BranchInventoryInclude<ExtArgs> | null
    /**
     * Filter, which BranchInventories to fetch.
     */
    where?: BranchInventoryWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of BranchInventories to fetch.
     */
    orderBy?: BranchInventoryOrderByWithRelationInput | BranchInventoryOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing BranchInventories.
     */
    cursor?: BranchInventoryWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` BranchInventories from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` BranchInventories.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of BranchInventories.
     */
    distinct?: BranchInventoryScalarFieldEnum | BranchInventoryScalarFieldEnum[]
  }

  /**
   * BranchInventory create
   */
  export type BranchInventoryCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BranchInventory
     */
    select?: BranchInventorySelect<ExtArgs> | null
    /**
     * Omit specific fields from the BranchInventory
     */
    omit?: BranchInventoryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BranchInventoryInclude<ExtArgs> | null
    /**
     * The data needed to create a BranchInventory.
     */
    data: XOR<BranchInventoryCreateInput, BranchInventoryUncheckedCreateInput>
  }

  /**
   * BranchInventory createMany
   */
  export type BranchInventoryCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many BranchInventories.
     */
    data: BranchInventoryCreateManyInput | BranchInventoryCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * BranchInventory createManyAndReturn
   */
  export type BranchInventoryCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BranchInventory
     */
    select?: BranchInventorySelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the BranchInventory
     */
    omit?: BranchInventoryOmit<ExtArgs> | null
    /**
     * The data used to create many BranchInventories.
     */
    data: BranchInventoryCreateManyInput | BranchInventoryCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BranchInventoryIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * BranchInventory update
   */
  export type BranchInventoryUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BranchInventory
     */
    select?: BranchInventorySelect<ExtArgs> | null
    /**
     * Omit specific fields from the BranchInventory
     */
    omit?: BranchInventoryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BranchInventoryInclude<ExtArgs> | null
    /**
     * The data needed to update a BranchInventory.
     */
    data: XOR<BranchInventoryUpdateInput, BranchInventoryUncheckedUpdateInput>
    /**
     * Choose, which BranchInventory to update.
     */
    where: BranchInventoryWhereUniqueInput
  }

  /**
   * BranchInventory updateMany
   */
  export type BranchInventoryUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update BranchInventories.
     */
    data: XOR<BranchInventoryUpdateManyMutationInput, BranchInventoryUncheckedUpdateManyInput>
    /**
     * Filter which BranchInventories to update
     */
    where?: BranchInventoryWhereInput
    /**
     * Limit how many BranchInventories to update.
     */
    limit?: number
  }

  /**
   * BranchInventory updateManyAndReturn
   */
  export type BranchInventoryUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BranchInventory
     */
    select?: BranchInventorySelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the BranchInventory
     */
    omit?: BranchInventoryOmit<ExtArgs> | null
    /**
     * The data used to update BranchInventories.
     */
    data: XOR<BranchInventoryUpdateManyMutationInput, BranchInventoryUncheckedUpdateManyInput>
    /**
     * Filter which BranchInventories to update
     */
    where?: BranchInventoryWhereInput
    /**
     * Limit how many BranchInventories to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BranchInventoryIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * BranchInventory upsert
   */
  export type BranchInventoryUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BranchInventory
     */
    select?: BranchInventorySelect<ExtArgs> | null
    /**
     * Omit specific fields from the BranchInventory
     */
    omit?: BranchInventoryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BranchInventoryInclude<ExtArgs> | null
    /**
     * The filter to search for the BranchInventory to update in case it exists.
     */
    where: BranchInventoryWhereUniqueInput
    /**
     * In case the BranchInventory found by the `where` argument doesn't exist, create a new BranchInventory with this data.
     */
    create: XOR<BranchInventoryCreateInput, BranchInventoryUncheckedCreateInput>
    /**
     * In case the BranchInventory was found with the provided `where` argument, update it with this data.
     */
    update: XOR<BranchInventoryUpdateInput, BranchInventoryUncheckedUpdateInput>
  }

  /**
   * BranchInventory delete
   */
  export type BranchInventoryDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BranchInventory
     */
    select?: BranchInventorySelect<ExtArgs> | null
    /**
     * Omit specific fields from the BranchInventory
     */
    omit?: BranchInventoryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BranchInventoryInclude<ExtArgs> | null
    /**
     * Filter which BranchInventory to delete.
     */
    where: BranchInventoryWhereUniqueInput
  }

  /**
   * BranchInventory deleteMany
   */
  export type BranchInventoryDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which BranchInventories to delete
     */
    where?: BranchInventoryWhereInput
    /**
     * Limit how many BranchInventories to delete.
     */
    limit?: number
  }

  /**
   * BranchInventory.packagedInventory
   */
  export type BranchInventory$packagedInventoryArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BranchPackagedInventory
     */
    select?: BranchPackagedInventorySelect<ExtArgs> | null
    /**
     * Omit specific fields from the BranchPackagedInventory
     */
    omit?: BranchPackagedInventoryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BranchPackagedInventoryInclude<ExtArgs> | null
    where?: BranchPackagedInventoryWhereInput
    orderBy?: BranchPackagedInventoryOrderByWithRelationInput | BranchPackagedInventoryOrderByWithRelationInput[]
    cursor?: BranchPackagedInventoryWhereUniqueInput
    take?: number
    skip?: number
    distinct?: BranchPackagedInventoryScalarFieldEnum | BranchPackagedInventoryScalarFieldEnum[]
  }

  /**
   * BranchInventory without action
   */
  export type BranchInventoryDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BranchInventory
     */
    select?: BranchInventorySelect<ExtArgs> | null
    /**
     * Omit specific fields from the BranchInventory
     */
    omit?: BranchInventoryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BranchInventoryInclude<ExtArgs> | null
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
  }

  export type InventoryMovementSumAggregateOutputType = {
    quantity: number | null
  }

  export type InventoryMovementMinAggregateOutputType = {
    id: string | null
    branchId: string | null
    productId: string | null
    type: $Enums.InventoryMovementType | null
    quantity: number | null
    reason: string | null
    performedBy: string | null
    referenceId: string | null
    createdAt: Date | null
  }

  export type InventoryMovementMaxAggregateOutputType = {
    id: string | null
    branchId: string | null
    productId: string | null
    type: $Enums.InventoryMovementType | null
    quantity: number | null
    reason: string | null
    performedBy: string | null
    referenceId: string | null
    createdAt: Date | null
  }

  export type InventoryMovementCountAggregateOutputType = {
    id: number
    branchId: number
    productId: number
    type: number
    quantity: number
    reason: number
    performedBy: number
    referenceId: number
    createdAt: number
    _all: number
  }


  export type InventoryMovementAvgAggregateInputType = {
    quantity?: true
  }

  export type InventoryMovementSumAggregateInputType = {
    quantity?: true
  }

  export type InventoryMovementMinAggregateInputType = {
    id?: true
    branchId?: true
    productId?: true
    type?: true
    quantity?: true
    reason?: true
    performedBy?: true
    referenceId?: true
    createdAt?: true
  }

  export type InventoryMovementMaxAggregateInputType = {
    id?: true
    branchId?: true
    productId?: true
    type?: true
    quantity?: true
    reason?: true
    performedBy?: true
    referenceId?: true
    createdAt?: true
  }

  export type InventoryMovementCountAggregateInputType = {
    id?: true
    branchId?: true
    productId?: true
    type?: true
    quantity?: true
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
    branchId: string
    productId: string
    type: $Enums.InventoryMovementType
    quantity: number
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
    branchId?: boolean
    productId?: boolean
    type?: boolean
    quantity?: boolean
    reason?: boolean
    performedBy?: boolean
    referenceId?: boolean
    createdAt?: boolean
    product?: boolean | ProductDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["inventoryMovement"]>

  export type InventoryMovementSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    branchId?: boolean
    productId?: boolean
    type?: boolean
    quantity?: boolean
    reason?: boolean
    performedBy?: boolean
    referenceId?: boolean
    createdAt?: boolean
    product?: boolean | ProductDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["inventoryMovement"]>

  export type InventoryMovementSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    branchId?: boolean
    productId?: boolean
    type?: boolean
    quantity?: boolean
    reason?: boolean
    performedBy?: boolean
    referenceId?: boolean
    createdAt?: boolean
    product?: boolean | ProductDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["inventoryMovement"]>

  export type InventoryMovementSelectScalar = {
    id?: boolean
    branchId?: boolean
    productId?: boolean
    type?: boolean
    quantity?: boolean
    reason?: boolean
    performedBy?: boolean
    referenceId?: boolean
    createdAt?: boolean
  }

  export type InventoryMovementOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "branchId" | "productId" | "type" | "quantity" | "reason" | "performedBy" | "referenceId" | "createdAt", ExtArgs["result"]["inventoryMovement"]>
  export type InventoryMovementInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    product?: boolean | ProductDefaultArgs<ExtArgs>
  }
  export type InventoryMovementIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    product?: boolean | ProductDefaultArgs<ExtArgs>
  }
  export type InventoryMovementIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    product?: boolean | ProductDefaultArgs<ExtArgs>
  }

  export type $InventoryMovementPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "InventoryMovement"
    objects: {
      product: Prisma.$ProductPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      branchId: string
      productId: string
      type: $Enums.InventoryMovementType
      quantity: number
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
    product<T extends ProductDefaultArgs<ExtArgs> = {}>(args?: Subset<T, ProductDefaultArgs<ExtArgs>>): Prisma__ProductClient<$Result.GetResult<Prisma.$ProductPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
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
    readonly branchId: FieldRef<"InventoryMovement", 'String'>
    readonly productId: FieldRef<"InventoryMovement", 'String'>
    readonly type: FieldRef<"InventoryMovement", 'InventoryMovementType'>
    readonly quantity: FieldRef<"InventoryMovement", 'Int'>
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
    branchId: string | null
    productId: string | null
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
    branchId: string | null
    productId: string | null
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
    branchId: number
    productId: number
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
    branchId?: true
    productId?: true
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
    branchId?: true
    productId?: true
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
    branchId?: true
    productId?: true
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
    branchId: string
    productId: string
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
    branchId?: boolean
    productId?: boolean
    quantity?: boolean
    referenceId?: boolean
    expiresAt?: boolean
    status?: boolean
    createdBy?: boolean
    releasedAt?: boolean
    completedAt?: boolean
    createdAt?: boolean
  }, ExtArgs["result"]["inventoryReservation"]>

  export type InventoryReservationSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    branchId?: boolean
    productId?: boolean
    quantity?: boolean
    referenceId?: boolean
    expiresAt?: boolean
    status?: boolean
    createdBy?: boolean
    releasedAt?: boolean
    completedAt?: boolean
    createdAt?: boolean
  }, ExtArgs["result"]["inventoryReservation"]>

  export type InventoryReservationSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    branchId?: boolean
    productId?: boolean
    quantity?: boolean
    referenceId?: boolean
    expiresAt?: boolean
    status?: boolean
    createdBy?: boolean
    releasedAt?: boolean
    completedAt?: boolean
    createdAt?: boolean
  }, ExtArgs["result"]["inventoryReservation"]>

  export type InventoryReservationSelectScalar = {
    id?: boolean
    branchId?: boolean
    productId?: boolean
    quantity?: boolean
    referenceId?: boolean
    expiresAt?: boolean
    status?: boolean
    createdBy?: boolean
    releasedAt?: boolean
    completedAt?: boolean
    createdAt?: boolean
  }

  export type InventoryReservationOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "branchId" | "productId" | "quantity" | "referenceId" | "expiresAt" | "status" | "createdBy" | "releasedAt" | "completedAt" | "createdAt", ExtArgs["result"]["inventoryReservation"]>

  export type $InventoryReservationPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "InventoryReservation"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      id: string
      branchId: string
      productId: string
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
    readonly branchId: FieldRef<"InventoryReservation", 'String'>
    readonly productId: FieldRef<"InventoryReservation", 'String'>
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
  }


  /**
   * Model GlobalInventory
   */

  export type AggregateGlobalInventory = {
    _count: GlobalInventoryCountAggregateOutputType | null
    _avg: GlobalInventoryAvgAggregateOutputType | null
    _sum: GlobalInventorySumAggregateOutputType | null
    _min: GlobalInventoryMinAggregateOutputType | null
    _max: GlobalInventoryMaxAggregateOutputType | null
  }

  export type GlobalInventoryAvgAggregateOutputType = {
    totalAvailable: number | null
    totalReserved: number | null
    totalDamaged: number | null
    lowStockThreshold: number | null
  }

  export type GlobalInventorySumAggregateOutputType = {
    totalAvailable: number | null
    totalReserved: number | null
    totalDamaged: number | null
    lowStockThreshold: number | null
  }

  export type GlobalInventoryMinAggregateOutputType = {
    id: string | null
    productId: string | null
    totalAvailable: number | null
    totalReserved: number | null
    totalDamaged: number | null
    lowStockThreshold: number | null
    updatedAt: Date | null
  }

  export type GlobalInventoryMaxAggregateOutputType = {
    id: string | null
    productId: string | null
    totalAvailable: number | null
    totalReserved: number | null
    totalDamaged: number | null
    lowStockThreshold: number | null
    updatedAt: Date | null
  }

  export type GlobalInventoryCountAggregateOutputType = {
    id: number
    productId: number
    totalAvailable: number
    totalReserved: number
    totalDamaged: number
    lowStockThreshold: number
    updatedAt: number
    _all: number
  }


  export type GlobalInventoryAvgAggregateInputType = {
    totalAvailable?: true
    totalReserved?: true
    totalDamaged?: true
    lowStockThreshold?: true
  }

  export type GlobalInventorySumAggregateInputType = {
    totalAvailable?: true
    totalReserved?: true
    totalDamaged?: true
    lowStockThreshold?: true
  }

  export type GlobalInventoryMinAggregateInputType = {
    id?: true
    productId?: true
    totalAvailable?: true
    totalReserved?: true
    totalDamaged?: true
    lowStockThreshold?: true
    updatedAt?: true
  }

  export type GlobalInventoryMaxAggregateInputType = {
    id?: true
    productId?: true
    totalAvailable?: true
    totalReserved?: true
    totalDamaged?: true
    lowStockThreshold?: true
    updatedAt?: true
  }

  export type GlobalInventoryCountAggregateInputType = {
    id?: true
    productId?: true
    totalAvailable?: true
    totalReserved?: true
    totalDamaged?: true
    lowStockThreshold?: true
    updatedAt?: true
    _all?: true
  }

  export type GlobalInventoryAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which GlobalInventory to aggregate.
     */
    where?: GlobalInventoryWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of GlobalInventories to fetch.
     */
    orderBy?: GlobalInventoryOrderByWithRelationInput | GlobalInventoryOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: GlobalInventoryWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` GlobalInventories from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` GlobalInventories.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned GlobalInventories
    **/
    _count?: true | GlobalInventoryCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: GlobalInventoryAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: GlobalInventorySumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: GlobalInventoryMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: GlobalInventoryMaxAggregateInputType
  }

  export type GetGlobalInventoryAggregateType<T extends GlobalInventoryAggregateArgs> = {
        [P in keyof T & keyof AggregateGlobalInventory]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateGlobalInventory[P]>
      : GetScalarType<T[P], AggregateGlobalInventory[P]>
  }




  export type GlobalInventoryGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: GlobalInventoryWhereInput
    orderBy?: GlobalInventoryOrderByWithAggregationInput | GlobalInventoryOrderByWithAggregationInput[]
    by: GlobalInventoryScalarFieldEnum[] | GlobalInventoryScalarFieldEnum
    having?: GlobalInventoryScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: GlobalInventoryCountAggregateInputType | true
    _avg?: GlobalInventoryAvgAggregateInputType
    _sum?: GlobalInventorySumAggregateInputType
    _min?: GlobalInventoryMinAggregateInputType
    _max?: GlobalInventoryMaxAggregateInputType
  }

  export type GlobalInventoryGroupByOutputType = {
    id: string
    productId: string
    totalAvailable: number
    totalReserved: number
    totalDamaged: number
    lowStockThreshold: number
    updatedAt: Date
    _count: GlobalInventoryCountAggregateOutputType | null
    _avg: GlobalInventoryAvgAggregateOutputType | null
    _sum: GlobalInventorySumAggregateOutputType | null
    _min: GlobalInventoryMinAggregateOutputType | null
    _max: GlobalInventoryMaxAggregateOutputType | null
  }

  type GetGlobalInventoryGroupByPayload<T extends GlobalInventoryGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<GlobalInventoryGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof GlobalInventoryGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], GlobalInventoryGroupByOutputType[P]>
            : GetScalarType<T[P], GlobalInventoryGroupByOutputType[P]>
        }
      >
    >


  export type GlobalInventorySelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    productId?: boolean
    totalAvailable?: boolean
    totalReserved?: boolean
    totalDamaged?: boolean
    lowStockThreshold?: boolean
    updatedAt?: boolean
    product?: boolean | ProductDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["globalInventory"]>

  export type GlobalInventorySelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    productId?: boolean
    totalAvailable?: boolean
    totalReserved?: boolean
    totalDamaged?: boolean
    lowStockThreshold?: boolean
    updatedAt?: boolean
    product?: boolean | ProductDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["globalInventory"]>

  export type GlobalInventorySelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    productId?: boolean
    totalAvailable?: boolean
    totalReserved?: boolean
    totalDamaged?: boolean
    lowStockThreshold?: boolean
    updatedAt?: boolean
    product?: boolean | ProductDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["globalInventory"]>

  export type GlobalInventorySelectScalar = {
    id?: boolean
    productId?: boolean
    totalAvailable?: boolean
    totalReserved?: boolean
    totalDamaged?: boolean
    lowStockThreshold?: boolean
    updatedAt?: boolean
  }

  export type GlobalInventoryOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "productId" | "totalAvailable" | "totalReserved" | "totalDamaged" | "lowStockThreshold" | "updatedAt", ExtArgs["result"]["globalInventory"]>
  export type GlobalInventoryInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    product?: boolean | ProductDefaultArgs<ExtArgs>
  }
  export type GlobalInventoryIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    product?: boolean | ProductDefaultArgs<ExtArgs>
  }
  export type GlobalInventoryIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    product?: boolean | ProductDefaultArgs<ExtArgs>
  }

  export type $GlobalInventoryPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "GlobalInventory"
    objects: {
      product: Prisma.$ProductPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      productId: string
      totalAvailable: number
      totalReserved: number
      totalDamaged: number
      lowStockThreshold: number
      updatedAt: Date
    }, ExtArgs["result"]["globalInventory"]>
    composites: {}
  }

  type GlobalInventoryGetPayload<S extends boolean | null | undefined | GlobalInventoryDefaultArgs> = $Result.GetResult<Prisma.$GlobalInventoryPayload, S>

  type GlobalInventoryCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<GlobalInventoryFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: GlobalInventoryCountAggregateInputType | true
    }

  export interface GlobalInventoryDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['GlobalInventory'], meta: { name: 'GlobalInventory' } }
    /**
     * Find zero or one GlobalInventory that matches the filter.
     * @param {GlobalInventoryFindUniqueArgs} args - Arguments to find a GlobalInventory
     * @example
     * // Get one GlobalInventory
     * const globalInventory = await prisma.globalInventory.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends GlobalInventoryFindUniqueArgs>(args: SelectSubset<T, GlobalInventoryFindUniqueArgs<ExtArgs>>): Prisma__GlobalInventoryClient<$Result.GetResult<Prisma.$GlobalInventoryPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one GlobalInventory that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {GlobalInventoryFindUniqueOrThrowArgs} args - Arguments to find a GlobalInventory
     * @example
     * // Get one GlobalInventory
     * const globalInventory = await prisma.globalInventory.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends GlobalInventoryFindUniqueOrThrowArgs>(args: SelectSubset<T, GlobalInventoryFindUniqueOrThrowArgs<ExtArgs>>): Prisma__GlobalInventoryClient<$Result.GetResult<Prisma.$GlobalInventoryPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first GlobalInventory that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {GlobalInventoryFindFirstArgs} args - Arguments to find a GlobalInventory
     * @example
     * // Get one GlobalInventory
     * const globalInventory = await prisma.globalInventory.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends GlobalInventoryFindFirstArgs>(args?: SelectSubset<T, GlobalInventoryFindFirstArgs<ExtArgs>>): Prisma__GlobalInventoryClient<$Result.GetResult<Prisma.$GlobalInventoryPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first GlobalInventory that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {GlobalInventoryFindFirstOrThrowArgs} args - Arguments to find a GlobalInventory
     * @example
     * // Get one GlobalInventory
     * const globalInventory = await prisma.globalInventory.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends GlobalInventoryFindFirstOrThrowArgs>(args?: SelectSubset<T, GlobalInventoryFindFirstOrThrowArgs<ExtArgs>>): Prisma__GlobalInventoryClient<$Result.GetResult<Prisma.$GlobalInventoryPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more GlobalInventories that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {GlobalInventoryFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all GlobalInventories
     * const globalInventories = await prisma.globalInventory.findMany()
     * 
     * // Get first 10 GlobalInventories
     * const globalInventories = await prisma.globalInventory.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const globalInventoryWithIdOnly = await prisma.globalInventory.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends GlobalInventoryFindManyArgs>(args?: SelectSubset<T, GlobalInventoryFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$GlobalInventoryPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a GlobalInventory.
     * @param {GlobalInventoryCreateArgs} args - Arguments to create a GlobalInventory.
     * @example
     * // Create one GlobalInventory
     * const GlobalInventory = await prisma.globalInventory.create({
     *   data: {
     *     // ... data to create a GlobalInventory
     *   }
     * })
     * 
     */
    create<T extends GlobalInventoryCreateArgs>(args: SelectSubset<T, GlobalInventoryCreateArgs<ExtArgs>>): Prisma__GlobalInventoryClient<$Result.GetResult<Prisma.$GlobalInventoryPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many GlobalInventories.
     * @param {GlobalInventoryCreateManyArgs} args - Arguments to create many GlobalInventories.
     * @example
     * // Create many GlobalInventories
     * const globalInventory = await prisma.globalInventory.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends GlobalInventoryCreateManyArgs>(args?: SelectSubset<T, GlobalInventoryCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many GlobalInventories and returns the data saved in the database.
     * @param {GlobalInventoryCreateManyAndReturnArgs} args - Arguments to create many GlobalInventories.
     * @example
     * // Create many GlobalInventories
     * const globalInventory = await prisma.globalInventory.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many GlobalInventories and only return the `id`
     * const globalInventoryWithIdOnly = await prisma.globalInventory.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends GlobalInventoryCreateManyAndReturnArgs>(args?: SelectSubset<T, GlobalInventoryCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$GlobalInventoryPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a GlobalInventory.
     * @param {GlobalInventoryDeleteArgs} args - Arguments to delete one GlobalInventory.
     * @example
     * // Delete one GlobalInventory
     * const GlobalInventory = await prisma.globalInventory.delete({
     *   where: {
     *     // ... filter to delete one GlobalInventory
     *   }
     * })
     * 
     */
    delete<T extends GlobalInventoryDeleteArgs>(args: SelectSubset<T, GlobalInventoryDeleteArgs<ExtArgs>>): Prisma__GlobalInventoryClient<$Result.GetResult<Prisma.$GlobalInventoryPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one GlobalInventory.
     * @param {GlobalInventoryUpdateArgs} args - Arguments to update one GlobalInventory.
     * @example
     * // Update one GlobalInventory
     * const globalInventory = await prisma.globalInventory.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends GlobalInventoryUpdateArgs>(args: SelectSubset<T, GlobalInventoryUpdateArgs<ExtArgs>>): Prisma__GlobalInventoryClient<$Result.GetResult<Prisma.$GlobalInventoryPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more GlobalInventories.
     * @param {GlobalInventoryDeleteManyArgs} args - Arguments to filter GlobalInventories to delete.
     * @example
     * // Delete a few GlobalInventories
     * const { count } = await prisma.globalInventory.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends GlobalInventoryDeleteManyArgs>(args?: SelectSubset<T, GlobalInventoryDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more GlobalInventories.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {GlobalInventoryUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many GlobalInventories
     * const globalInventory = await prisma.globalInventory.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends GlobalInventoryUpdateManyArgs>(args: SelectSubset<T, GlobalInventoryUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more GlobalInventories and returns the data updated in the database.
     * @param {GlobalInventoryUpdateManyAndReturnArgs} args - Arguments to update many GlobalInventories.
     * @example
     * // Update many GlobalInventories
     * const globalInventory = await prisma.globalInventory.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more GlobalInventories and only return the `id`
     * const globalInventoryWithIdOnly = await prisma.globalInventory.updateManyAndReturn({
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
    updateManyAndReturn<T extends GlobalInventoryUpdateManyAndReturnArgs>(args: SelectSubset<T, GlobalInventoryUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$GlobalInventoryPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one GlobalInventory.
     * @param {GlobalInventoryUpsertArgs} args - Arguments to update or create a GlobalInventory.
     * @example
     * // Update or create a GlobalInventory
     * const globalInventory = await prisma.globalInventory.upsert({
     *   create: {
     *     // ... data to create a GlobalInventory
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the GlobalInventory we want to update
     *   }
     * })
     */
    upsert<T extends GlobalInventoryUpsertArgs>(args: SelectSubset<T, GlobalInventoryUpsertArgs<ExtArgs>>): Prisma__GlobalInventoryClient<$Result.GetResult<Prisma.$GlobalInventoryPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of GlobalInventories.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {GlobalInventoryCountArgs} args - Arguments to filter GlobalInventories to count.
     * @example
     * // Count the number of GlobalInventories
     * const count = await prisma.globalInventory.count({
     *   where: {
     *     // ... the filter for the GlobalInventories we want to count
     *   }
     * })
    **/
    count<T extends GlobalInventoryCountArgs>(
      args?: Subset<T, GlobalInventoryCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], GlobalInventoryCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a GlobalInventory.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {GlobalInventoryAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends GlobalInventoryAggregateArgs>(args: Subset<T, GlobalInventoryAggregateArgs>): Prisma.PrismaPromise<GetGlobalInventoryAggregateType<T>>

    /**
     * Group by GlobalInventory.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {GlobalInventoryGroupByArgs} args - Group by arguments.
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
      T extends GlobalInventoryGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: GlobalInventoryGroupByArgs['orderBy'] }
        : { orderBy?: GlobalInventoryGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, GlobalInventoryGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetGlobalInventoryGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the GlobalInventory model
   */
  readonly fields: GlobalInventoryFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for GlobalInventory.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__GlobalInventoryClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    product<T extends ProductDefaultArgs<ExtArgs> = {}>(args?: Subset<T, ProductDefaultArgs<ExtArgs>>): Prisma__ProductClient<$Result.GetResult<Prisma.$ProductPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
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
   * Fields of the GlobalInventory model
   */
  interface GlobalInventoryFieldRefs {
    readonly id: FieldRef<"GlobalInventory", 'String'>
    readonly productId: FieldRef<"GlobalInventory", 'String'>
    readonly totalAvailable: FieldRef<"GlobalInventory", 'Int'>
    readonly totalReserved: FieldRef<"GlobalInventory", 'Int'>
    readonly totalDamaged: FieldRef<"GlobalInventory", 'Int'>
    readonly lowStockThreshold: FieldRef<"GlobalInventory", 'Int'>
    readonly updatedAt: FieldRef<"GlobalInventory", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * GlobalInventory findUnique
   */
  export type GlobalInventoryFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the GlobalInventory
     */
    select?: GlobalInventorySelect<ExtArgs> | null
    /**
     * Omit specific fields from the GlobalInventory
     */
    omit?: GlobalInventoryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: GlobalInventoryInclude<ExtArgs> | null
    /**
     * Filter, which GlobalInventory to fetch.
     */
    where: GlobalInventoryWhereUniqueInput
  }

  /**
   * GlobalInventory findUniqueOrThrow
   */
  export type GlobalInventoryFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the GlobalInventory
     */
    select?: GlobalInventorySelect<ExtArgs> | null
    /**
     * Omit specific fields from the GlobalInventory
     */
    omit?: GlobalInventoryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: GlobalInventoryInclude<ExtArgs> | null
    /**
     * Filter, which GlobalInventory to fetch.
     */
    where: GlobalInventoryWhereUniqueInput
  }

  /**
   * GlobalInventory findFirst
   */
  export type GlobalInventoryFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the GlobalInventory
     */
    select?: GlobalInventorySelect<ExtArgs> | null
    /**
     * Omit specific fields from the GlobalInventory
     */
    omit?: GlobalInventoryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: GlobalInventoryInclude<ExtArgs> | null
    /**
     * Filter, which GlobalInventory to fetch.
     */
    where?: GlobalInventoryWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of GlobalInventories to fetch.
     */
    orderBy?: GlobalInventoryOrderByWithRelationInput | GlobalInventoryOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for GlobalInventories.
     */
    cursor?: GlobalInventoryWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` GlobalInventories from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` GlobalInventories.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of GlobalInventories.
     */
    distinct?: GlobalInventoryScalarFieldEnum | GlobalInventoryScalarFieldEnum[]
  }

  /**
   * GlobalInventory findFirstOrThrow
   */
  export type GlobalInventoryFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the GlobalInventory
     */
    select?: GlobalInventorySelect<ExtArgs> | null
    /**
     * Omit specific fields from the GlobalInventory
     */
    omit?: GlobalInventoryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: GlobalInventoryInclude<ExtArgs> | null
    /**
     * Filter, which GlobalInventory to fetch.
     */
    where?: GlobalInventoryWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of GlobalInventories to fetch.
     */
    orderBy?: GlobalInventoryOrderByWithRelationInput | GlobalInventoryOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for GlobalInventories.
     */
    cursor?: GlobalInventoryWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` GlobalInventories from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` GlobalInventories.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of GlobalInventories.
     */
    distinct?: GlobalInventoryScalarFieldEnum | GlobalInventoryScalarFieldEnum[]
  }

  /**
   * GlobalInventory findMany
   */
  export type GlobalInventoryFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the GlobalInventory
     */
    select?: GlobalInventorySelect<ExtArgs> | null
    /**
     * Omit specific fields from the GlobalInventory
     */
    omit?: GlobalInventoryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: GlobalInventoryInclude<ExtArgs> | null
    /**
     * Filter, which GlobalInventories to fetch.
     */
    where?: GlobalInventoryWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of GlobalInventories to fetch.
     */
    orderBy?: GlobalInventoryOrderByWithRelationInput | GlobalInventoryOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing GlobalInventories.
     */
    cursor?: GlobalInventoryWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` GlobalInventories from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` GlobalInventories.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of GlobalInventories.
     */
    distinct?: GlobalInventoryScalarFieldEnum | GlobalInventoryScalarFieldEnum[]
  }

  /**
   * GlobalInventory create
   */
  export type GlobalInventoryCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the GlobalInventory
     */
    select?: GlobalInventorySelect<ExtArgs> | null
    /**
     * Omit specific fields from the GlobalInventory
     */
    omit?: GlobalInventoryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: GlobalInventoryInclude<ExtArgs> | null
    /**
     * The data needed to create a GlobalInventory.
     */
    data: XOR<GlobalInventoryCreateInput, GlobalInventoryUncheckedCreateInput>
  }

  /**
   * GlobalInventory createMany
   */
  export type GlobalInventoryCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many GlobalInventories.
     */
    data: GlobalInventoryCreateManyInput | GlobalInventoryCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * GlobalInventory createManyAndReturn
   */
  export type GlobalInventoryCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the GlobalInventory
     */
    select?: GlobalInventorySelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the GlobalInventory
     */
    omit?: GlobalInventoryOmit<ExtArgs> | null
    /**
     * The data used to create many GlobalInventories.
     */
    data: GlobalInventoryCreateManyInput | GlobalInventoryCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: GlobalInventoryIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * GlobalInventory update
   */
  export type GlobalInventoryUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the GlobalInventory
     */
    select?: GlobalInventorySelect<ExtArgs> | null
    /**
     * Omit specific fields from the GlobalInventory
     */
    omit?: GlobalInventoryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: GlobalInventoryInclude<ExtArgs> | null
    /**
     * The data needed to update a GlobalInventory.
     */
    data: XOR<GlobalInventoryUpdateInput, GlobalInventoryUncheckedUpdateInput>
    /**
     * Choose, which GlobalInventory to update.
     */
    where: GlobalInventoryWhereUniqueInput
  }

  /**
   * GlobalInventory updateMany
   */
  export type GlobalInventoryUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update GlobalInventories.
     */
    data: XOR<GlobalInventoryUpdateManyMutationInput, GlobalInventoryUncheckedUpdateManyInput>
    /**
     * Filter which GlobalInventories to update
     */
    where?: GlobalInventoryWhereInput
    /**
     * Limit how many GlobalInventories to update.
     */
    limit?: number
  }

  /**
   * GlobalInventory updateManyAndReturn
   */
  export type GlobalInventoryUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the GlobalInventory
     */
    select?: GlobalInventorySelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the GlobalInventory
     */
    omit?: GlobalInventoryOmit<ExtArgs> | null
    /**
     * The data used to update GlobalInventories.
     */
    data: XOR<GlobalInventoryUpdateManyMutationInput, GlobalInventoryUncheckedUpdateManyInput>
    /**
     * Filter which GlobalInventories to update
     */
    where?: GlobalInventoryWhereInput
    /**
     * Limit how many GlobalInventories to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: GlobalInventoryIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * GlobalInventory upsert
   */
  export type GlobalInventoryUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the GlobalInventory
     */
    select?: GlobalInventorySelect<ExtArgs> | null
    /**
     * Omit specific fields from the GlobalInventory
     */
    omit?: GlobalInventoryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: GlobalInventoryInclude<ExtArgs> | null
    /**
     * The filter to search for the GlobalInventory to update in case it exists.
     */
    where: GlobalInventoryWhereUniqueInput
    /**
     * In case the GlobalInventory found by the `where` argument doesn't exist, create a new GlobalInventory with this data.
     */
    create: XOR<GlobalInventoryCreateInput, GlobalInventoryUncheckedCreateInput>
    /**
     * In case the GlobalInventory was found with the provided `where` argument, update it with this data.
     */
    update: XOR<GlobalInventoryUpdateInput, GlobalInventoryUncheckedUpdateInput>
  }

  /**
   * GlobalInventory delete
   */
  export type GlobalInventoryDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the GlobalInventory
     */
    select?: GlobalInventorySelect<ExtArgs> | null
    /**
     * Omit specific fields from the GlobalInventory
     */
    omit?: GlobalInventoryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: GlobalInventoryInclude<ExtArgs> | null
    /**
     * Filter which GlobalInventory to delete.
     */
    where: GlobalInventoryWhereUniqueInput
  }

  /**
   * GlobalInventory deleteMany
   */
  export type GlobalInventoryDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which GlobalInventories to delete
     */
    where?: GlobalInventoryWhereInput
    /**
     * Limit how many GlobalInventories to delete.
     */
    limit?: number
  }

  /**
   * GlobalInventory without action
   */
  export type GlobalInventoryDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the GlobalInventory
     */
    select?: GlobalInventorySelect<ExtArgs> | null
    /**
     * Omit specific fields from the GlobalInventory
     */
    omit?: GlobalInventoryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: GlobalInventoryInclude<ExtArgs> | null
  }


  /**
   * Model ProductPackagingUnit
   */

  export type AggregateProductPackagingUnit = {
    _count: ProductPackagingUnitCountAggregateOutputType | null
    _avg: ProductPackagingUnitAvgAggregateOutputType | null
    _sum: ProductPackagingUnitSumAggregateOutputType | null
    _min: ProductPackagingUnitMinAggregateOutputType | null
    _max: ProductPackagingUnitMaxAggregateOutputType | null
  }

  export type ProductPackagingUnitAvgAggregateOutputType = {
    quantityPerUnit: number | null
  }

  export type ProductPackagingUnitSumAggregateOutputType = {
    quantityPerUnit: number | null
  }

  export type ProductPackagingUnitMinAggregateOutputType = {
    id: string | null
    productId: string | null
    unitType: $Enums.PackagingUnitType | null
    unitName: string | null
    quantityPerUnit: number | null
    createdAt: Date | null
  }

  export type ProductPackagingUnitMaxAggregateOutputType = {
    id: string | null
    productId: string | null
    unitType: $Enums.PackagingUnitType | null
    unitName: string | null
    quantityPerUnit: number | null
    createdAt: Date | null
  }

  export type ProductPackagingUnitCountAggregateOutputType = {
    id: number
    productId: number
    unitType: number
    unitName: number
    quantityPerUnit: number
    createdAt: number
    _all: number
  }


  export type ProductPackagingUnitAvgAggregateInputType = {
    quantityPerUnit?: true
  }

  export type ProductPackagingUnitSumAggregateInputType = {
    quantityPerUnit?: true
  }

  export type ProductPackagingUnitMinAggregateInputType = {
    id?: true
    productId?: true
    unitType?: true
    unitName?: true
    quantityPerUnit?: true
    createdAt?: true
  }

  export type ProductPackagingUnitMaxAggregateInputType = {
    id?: true
    productId?: true
    unitType?: true
    unitName?: true
    quantityPerUnit?: true
    createdAt?: true
  }

  export type ProductPackagingUnitCountAggregateInputType = {
    id?: true
    productId?: true
    unitType?: true
    unitName?: true
    quantityPerUnit?: true
    createdAt?: true
    _all?: true
  }

  export type ProductPackagingUnitAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which ProductPackagingUnit to aggregate.
     */
    where?: ProductPackagingUnitWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ProductPackagingUnits to fetch.
     */
    orderBy?: ProductPackagingUnitOrderByWithRelationInput | ProductPackagingUnitOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: ProductPackagingUnitWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ProductPackagingUnits from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ProductPackagingUnits.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned ProductPackagingUnits
    **/
    _count?: true | ProductPackagingUnitCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: ProductPackagingUnitAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: ProductPackagingUnitSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: ProductPackagingUnitMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: ProductPackagingUnitMaxAggregateInputType
  }

  export type GetProductPackagingUnitAggregateType<T extends ProductPackagingUnitAggregateArgs> = {
        [P in keyof T & keyof AggregateProductPackagingUnit]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateProductPackagingUnit[P]>
      : GetScalarType<T[P], AggregateProductPackagingUnit[P]>
  }




  export type ProductPackagingUnitGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ProductPackagingUnitWhereInput
    orderBy?: ProductPackagingUnitOrderByWithAggregationInput | ProductPackagingUnitOrderByWithAggregationInput[]
    by: ProductPackagingUnitScalarFieldEnum[] | ProductPackagingUnitScalarFieldEnum
    having?: ProductPackagingUnitScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: ProductPackagingUnitCountAggregateInputType | true
    _avg?: ProductPackagingUnitAvgAggregateInputType
    _sum?: ProductPackagingUnitSumAggregateInputType
    _min?: ProductPackagingUnitMinAggregateInputType
    _max?: ProductPackagingUnitMaxAggregateInputType
  }

  export type ProductPackagingUnitGroupByOutputType = {
    id: string
    productId: string
    unitType: $Enums.PackagingUnitType
    unitName: string
    quantityPerUnit: number
    createdAt: Date
    _count: ProductPackagingUnitCountAggregateOutputType | null
    _avg: ProductPackagingUnitAvgAggregateOutputType | null
    _sum: ProductPackagingUnitSumAggregateOutputType | null
    _min: ProductPackagingUnitMinAggregateOutputType | null
    _max: ProductPackagingUnitMaxAggregateOutputType | null
  }

  type GetProductPackagingUnitGroupByPayload<T extends ProductPackagingUnitGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<ProductPackagingUnitGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof ProductPackagingUnitGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], ProductPackagingUnitGroupByOutputType[P]>
            : GetScalarType<T[P], ProductPackagingUnitGroupByOutputType[P]>
        }
      >
    >


  export type ProductPackagingUnitSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    productId?: boolean
    unitType?: boolean
    unitName?: boolean
    quantityPerUnit?: boolean
    createdAt?: boolean
    product?: boolean | ProductDefaultArgs<ExtArgs>
    branchPackagedInventories?: boolean | ProductPackagingUnit$branchPackagedInventoriesArgs<ExtArgs>
    _count?: boolean | ProductPackagingUnitCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["productPackagingUnit"]>

  export type ProductPackagingUnitSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    productId?: boolean
    unitType?: boolean
    unitName?: boolean
    quantityPerUnit?: boolean
    createdAt?: boolean
    product?: boolean | ProductDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["productPackagingUnit"]>

  export type ProductPackagingUnitSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    productId?: boolean
    unitType?: boolean
    unitName?: boolean
    quantityPerUnit?: boolean
    createdAt?: boolean
    product?: boolean | ProductDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["productPackagingUnit"]>

  export type ProductPackagingUnitSelectScalar = {
    id?: boolean
    productId?: boolean
    unitType?: boolean
    unitName?: boolean
    quantityPerUnit?: boolean
    createdAt?: boolean
  }

  export type ProductPackagingUnitOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "productId" | "unitType" | "unitName" | "quantityPerUnit" | "createdAt", ExtArgs["result"]["productPackagingUnit"]>
  export type ProductPackagingUnitInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    product?: boolean | ProductDefaultArgs<ExtArgs>
    branchPackagedInventories?: boolean | ProductPackagingUnit$branchPackagedInventoriesArgs<ExtArgs>
    _count?: boolean | ProductPackagingUnitCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type ProductPackagingUnitIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    product?: boolean | ProductDefaultArgs<ExtArgs>
  }
  export type ProductPackagingUnitIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    product?: boolean | ProductDefaultArgs<ExtArgs>
  }

  export type $ProductPackagingUnitPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "ProductPackagingUnit"
    objects: {
      product: Prisma.$ProductPayload<ExtArgs>
      branchPackagedInventories: Prisma.$BranchPackagedInventoryPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      productId: string
      unitType: $Enums.PackagingUnitType
      unitName: string
      quantityPerUnit: number
      createdAt: Date
    }, ExtArgs["result"]["productPackagingUnit"]>
    composites: {}
  }

  type ProductPackagingUnitGetPayload<S extends boolean | null | undefined | ProductPackagingUnitDefaultArgs> = $Result.GetResult<Prisma.$ProductPackagingUnitPayload, S>

  type ProductPackagingUnitCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<ProductPackagingUnitFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: ProductPackagingUnitCountAggregateInputType | true
    }

  export interface ProductPackagingUnitDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['ProductPackagingUnit'], meta: { name: 'ProductPackagingUnit' } }
    /**
     * Find zero or one ProductPackagingUnit that matches the filter.
     * @param {ProductPackagingUnitFindUniqueArgs} args - Arguments to find a ProductPackagingUnit
     * @example
     * // Get one ProductPackagingUnit
     * const productPackagingUnit = await prisma.productPackagingUnit.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends ProductPackagingUnitFindUniqueArgs>(args: SelectSubset<T, ProductPackagingUnitFindUniqueArgs<ExtArgs>>): Prisma__ProductPackagingUnitClient<$Result.GetResult<Prisma.$ProductPackagingUnitPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one ProductPackagingUnit that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {ProductPackagingUnitFindUniqueOrThrowArgs} args - Arguments to find a ProductPackagingUnit
     * @example
     * // Get one ProductPackagingUnit
     * const productPackagingUnit = await prisma.productPackagingUnit.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends ProductPackagingUnitFindUniqueOrThrowArgs>(args: SelectSubset<T, ProductPackagingUnitFindUniqueOrThrowArgs<ExtArgs>>): Prisma__ProductPackagingUnitClient<$Result.GetResult<Prisma.$ProductPackagingUnitPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first ProductPackagingUnit that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProductPackagingUnitFindFirstArgs} args - Arguments to find a ProductPackagingUnit
     * @example
     * // Get one ProductPackagingUnit
     * const productPackagingUnit = await prisma.productPackagingUnit.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends ProductPackagingUnitFindFirstArgs>(args?: SelectSubset<T, ProductPackagingUnitFindFirstArgs<ExtArgs>>): Prisma__ProductPackagingUnitClient<$Result.GetResult<Prisma.$ProductPackagingUnitPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first ProductPackagingUnit that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProductPackagingUnitFindFirstOrThrowArgs} args - Arguments to find a ProductPackagingUnit
     * @example
     * // Get one ProductPackagingUnit
     * const productPackagingUnit = await prisma.productPackagingUnit.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends ProductPackagingUnitFindFirstOrThrowArgs>(args?: SelectSubset<T, ProductPackagingUnitFindFirstOrThrowArgs<ExtArgs>>): Prisma__ProductPackagingUnitClient<$Result.GetResult<Prisma.$ProductPackagingUnitPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more ProductPackagingUnits that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProductPackagingUnitFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all ProductPackagingUnits
     * const productPackagingUnits = await prisma.productPackagingUnit.findMany()
     * 
     * // Get first 10 ProductPackagingUnits
     * const productPackagingUnits = await prisma.productPackagingUnit.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const productPackagingUnitWithIdOnly = await prisma.productPackagingUnit.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends ProductPackagingUnitFindManyArgs>(args?: SelectSubset<T, ProductPackagingUnitFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ProductPackagingUnitPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a ProductPackagingUnit.
     * @param {ProductPackagingUnitCreateArgs} args - Arguments to create a ProductPackagingUnit.
     * @example
     * // Create one ProductPackagingUnit
     * const ProductPackagingUnit = await prisma.productPackagingUnit.create({
     *   data: {
     *     // ... data to create a ProductPackagingUnit
     *   }
     * })
     * 
     */
    create<T extends ProductPackagingUnitCreateArgs>(args: SelectSubset<T, ProductPackagingUnitCreateArgs<ExtArgs>>): Prisma__ProductPackagingUnitClient<$Result.GetResult<Prisma.$ProductPackagingUnitPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many ProductPackagingUnits.
     * @param {ProductPackagingUnitCreateManyArgs} args - Arguments to create many ProductPackagingUnits.
     * @example
     * // Create many ProductPackagingUnits
     * const productPackagingUnit = await prisma.productPackagingUnit.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends ProductPackagingUnitCreateManyArgs>(args?: SelectSubset<T, ProductPackagingUnitCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many ProductPackagingUnits and returns the data saved in the database.
     * @param {ProductPackagingUnitCreateManyAndReturnArgs} args - Arguments to create many ProductPackagingUnits.
     * @example
     * // Create many ProductPackagingUnits
     * const productPackagingUnit = await prisma.productPackagingUnit.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many ProductPackagingUnits and only return the `id`
     * const productPackagingUnitWithIdOnly = await prisma.productPackagingUnit.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends ProductPackagingUnitCreateManyAndReturnArgs>(args?: SelectSubset<T, ProductPackagingUnitCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ProductPackagingUnitPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a ProductPackagingUnit.
     * @param {ProductPackagingUnitDeleteArgs} args - Arguments to delete one ProductPackagingUnit.
     * @example
     * // Delete one ProductPackagingUnit
     * const ProductPackagingUnit = await prisma.productPackagingUnit.delete({
     *   where: {
     *     // ... filter to delete one ProductPackagingUnit
     *   }
     * })
     * 
     */
    delete<T extends ProductPackagingUnitDeleteArgs>(args: SelectSubset<T, ProductPackagingUnitDeleteArgs<ExtArgs>>): Prisma__ProductPackagingUnitClient<$Result.GetResult<Prisma.$ProductPackagingUnitPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one ProductPackagingUnit.
     * @param {ProductPackagingUnitUpdateArgs} args - Arguments to update one ProductPackagingUnit.
     * @example
     * // Update one ProductPackagingUnit
     * const productPackagingUnit = await prisma.productPackagingUnit.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends ProductPackagingUnitUpdateArgs>(args: SelectSubset<T, ProductPackagingUnitUpdateArgs<ExtArgs>>): Prisma__ProductPackagingUnitClient<$Result.GetResult<Prisma.$ProductPackagingUnitPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more ProductPackagingUnits.
     * @param {ProductPackagingUnitDeleteManyArgs} args - Arguments to filter ProductPackagingUnits to delete.
     * @example
     * // Delete a few ProductPackagingUnits
     * const { count } = await prisma.productPackagingUnit.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends ProductPackagingUnitDeleteManyArgs>(args?: SelectSubset<T, ProductPackagingUnitDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more ProductPackagingUnits.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProductPackagingUnitUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many ProductPackagingUnits
     * const productPackagingUnit = await prisma.productPackagingUnit.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends ProductPackagingUnitUpdateManyArgs>(args: SelectSubset<T, ProductPackagingUnitUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more ProductPackagingUnits and returns the data updated in the database.
     * @param {ProductPackagingUnitUpdateManyAndReturnArgs} args - Arguments to update many ProductPackagingUnits.
     * @example
     * // Update many ProductPackagingUnits
     * const productPackagingUnit = await prisma.productPackagingUnit.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more ProductPackagingUnits and only return the `id`
     * const productPackagingUnitWithIdOnly = await prisma.productPackagingUnit.updateManyAndReturn({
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
    updateManyAndReturn<T extends ProductPackagingUnitUpdateManyAndReturnArgs>(args: SelectSubset<T, ProductPackagingUnitUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ProductPackagingUnitPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one ProductPackagingUnit.
     * @param {ProductPackagingUnitUpsertArgs} args - Arguments to update or create a ProductPackagingUnit.
     * @example
     * // Update or create a ProductPackagingUnit
     * const productPackagingUnit = await prisma.productPackagingUnit.upsert({
     *   create: {
     *     // ... data to create a ProductPackagingUnit
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the ProductPackagingUnit we want to update
     *   }
     * })
     */
    upsert<T extends ProductPackagingUnitUpsertArgs>(args: SelectSubset<T, ProductPackagingUnitUpsertArgs<ExtArgs>>): Prisma__ProductPackagingUnitClient<$Result.GetResult<Prisma.$ProductPackagingUnitPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of ProductPackagingUnits.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProductPackagingUnitCountArgs} args - Arguments to filter ProductPackagingUnits to count.
     * @example
     * // Count the number of ProductPackagingUnits
     * const count = await prisma.productPackagingUnit.count({
     *   where: {
     *     // ... the filter for the ProductPackagingUnits we want to count
     *   }
     * })
    **/
    count<T extends ProductPackagingUnitCountArgs>(
      args?: Subset<T, ProductPackagingUnitCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], ProductPackagingUnitCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a ProductPackagingUnit.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProductPackagingUnitAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends ProductPackagingUnitAggregateArgs>(args: Subset<T, ProductPackagingUnitAggregateArgs>): Prisma.PrismaPromise<GetProductPackagingUnitAggregateType<T>>

    /**
     * Group by ProductPackagingUnit.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProductPackagingUnitGroupByArgs} args - Group by arguments.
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
      T extends ProductPackagingUnitGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: ProductPackagingUnitGroupByArgs['orderBy'] }
        : { orderBy?: ProductPackagingUnitGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, ProductPackagingUnitGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetProductPackagingUnitGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the ProductPackagingUnit model
   */
  readonly fields: ProductPackagingUnitFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for ProductPackagingUnit.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__ProductPackagingUnitClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    product<T extends ProductDefaultArgs<ExtArgs> = {}>(args?: Subset<T, ProductDefaultArgs<ExtArgs>>): Prisma__ProductClient<$Result.GetResult<Prisma.$ProductPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    branchPackagedInventories<T extends ProductPackagingUnit$branchPackagedInventoriesArgs<ExtArgs> = {}>(args?: Subset<T, ProductPackagingUnit$branchPackagedInventoriesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$BranchPackagedInventoryPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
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
   * Fields of the ProductPackagingUnit model
   */
  interface ProductPackagingUnitFieldRefs {
    readonly id: FieldRef<"ProductPackagingUnit", 'String'>
    readonly productId: FieldRef<"ProductPackagingUnit", 'String'>
    readonly unitType: FieldRef<"ProductPackagingUnit", 'PackagingUnitType'>
    readonly unitName: FieldRef<"ProductPackagingUnit", 'String'>
    readonly quantityPerUnit: FieldRef<"ProductPackagingUnit", 'Int'>
    readonly createdAt: FieldRef<"ProductPackagingUnit", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * ProductPackagingUnit findUnique
   */
  export type ProductPackagingUnitFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProductPackagingUnit
     */
    select?: ProductPackagingUnitSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProductPackagingUnit
     */
    omit?: ProductPackagingUnitOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProductPackagingUnitInclude<ExtArgs> | null
    /**
     * Filter, which ProductPackagingUnit to fetch.
     */
    where: ProductPackagingUnitWhereUniqueInput
  }

  /**
   * ProductPackagingUnit findUniqueOrThrow
   */
  export type ProductPackagingUnitFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProductPackagingUnit
     */
    select?: ProductPackagingUnitSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProductPackagingUnit
     */
    omit?: ProductPackagingUnitOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProductPackagingUnitInclude<ExtArgs> | null
    /**
     * Filter, which ProductPackagingUnit to fetch.
     */
    where: ProductPackagingUnitWhereUniqueInput
  }

  /**
   * ProductPackagingUnit findFirst
   */
  export type ProductPackagingUnitFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProductPackagingUnit
     */
    select?: ProductPackagingUnitSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProductPackagingUnit
     */
    omit?: ProductPackagingUnitOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProductPackagingUnitInclude<ExtArgs> | null
    /**
     * Filter, which ProductPackagingUnit to fetch.
     */
    where?: ProductPackagingUnitWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ProductPackagingUnits to fetch.
     */
    orderBy?: ProductPackagingUnitOrderByWithRelationInput | ProductPackagingUnitOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for ProductPackagingUnits.
     */
    cursor?: ProductPackagingUnitWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ProductPackagingUnits from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ProductPackagingUnits.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ProductPackagingUnits.
     */
    distinct?: ProductPackagingUnitScalarFieldEnum | ProductPackagingUnitScalarFieldEnum[]
  }

  /**
   * ProductPackagingUnit findFirstOrThrow
   */
  export type ProductPackagingUnitFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProductPackagingUnit
     */
    select?: ProductPackagingUnitSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProductPackagingUnit
     */
    omit?: ProductPackagingUnitOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProductPackagingUnitInclude<ExtArgs> | null
    /**
     * Filter, which ProductPackagingUnit to fetch.
     */
    where?: ProductPackagingUnitWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ProductPackagingUnits to fetch.
     */
    orderBy?: ProductPackagingUnitOrderByWithRelationInput | ProductPackagingUnitOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for ProductPackagingUnits.
     */
    cursor?: ProductPackagingUnitWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ProductPackagingUnits from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ProductPackagingUnits.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ProductPackagingUnits.
     */
    distinct?: ProductPackagingUnitScalarFieldEnum | ProductPackagingUnitScalarFieldEnum[]
  }

  /**
   * ProductPackagingUnit findMany
   */
  export type ProductPackagingUnitFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProductPackagingUnit
     */
    select?: ProductPackagingUnitSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProductPackagingUnit
     */
    omit?: ProductPackagingUnitOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProductPackagingUnitInclude<ExtArgs> | null
    /**
     * Filter, which ProductPackagingUnits to fetch.
     */
    where?: ProductPackagingUnitWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ProductPackagingUnits to fetch.
     */
    orderBy?: ProductPackagingUnitOrderByWithRelationInput | ProductPackagingUnitOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing ProductPackagingUnits.
     */
    cursor?: ProductPackagingUnitWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ProductPackagingUnits from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ProductPackagingUnits.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ProductPackagingUnits.
     */
    distinct?: ProductPackagingUnitScalarFieldEnum | ProductPackagingUnitScalarFieldEnum[]
  }

  /**
   * ProductPackagingUnit create
   */
  export type ProductPackagingUnitCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProductPackagingUnit
     */
    select?: ProductPackagingUnitSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProductPackagingUnit
     */
    omit?: ProductPackagingUnitOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProductPackagingUnitInclude<ExtArgs> | null
    /**
     * The data needed to create a ProductPackagingUnit.
     */
    data: XOR<ProductPackagingUnitCreateInput, ProductPackagingUnitUncheckedCreateInput>
  }

  /**
   * ProductPackagingUnit createMany
   */
  export type ProductPackagingUnitCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many ProductPackagingUnits.
     */
    data: ProductPackagingUnitCreateManyInput | ProductPackagingUnitCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * ProductPackagingUnit createManyAndReturn
   */
  export type ProductPackagingUnitCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProductPackagingUnit
     */
    select?: ProductPackagingUnitSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the ProductPackagingUnit
     */
    omit?: ProductPackagingUnitOmit<ExtArgs> | null
    /**
     * The data used to create many ProductPackagingUnits.
     */
    data: ProductPackagingUnitCreateManyInput | ProductPackagingUnitCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProductPackagingUnitIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * ProductPackagingUnit update
   */
  export type ProductPackagingUnitUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProductPackagingUnit
     */
    select?: ProductPackagingUnitSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProductPackagingUnit
     */
    omit?: ProductPackagingUnitOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProductPackagingUnitInclude<ExtArgs> | null
    /**
     * The data needed to update a ProductPackagingUnit.
     */
    data: XOR<ProductPackagingUnitUpdateInput, ProductPackagingUnitUncheckedUpdateInput>
    /**
     * Choose, which ProductPackagingUnit to update.
     */
    where: ProductPackagingUnitWhereUniqueInput
  }

  /**
   * ProductPackagingUnit updateMany
   */
  export type ProductPackagingUnitUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update ProductPackagingUnits.
     */
    data: XOR<ProductPackagingUnitUpdateManyMutationInput, ProductPackagingUnitUncheckedUpdateManyInput>
    /**
     * Filter which ProductPackagingUnits to update
     */
    where?: ProductPackagingUnitWhereInput
    /**
     * Limit how many ProductPackagingUnits to update.
     */
    limit?: number
  }

  /**
   * ProductPackagingUnit updateManyAndReturn
   */
  export type ProductPackagingUnitUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProductPackagingUnit
     */
    select?: ProductPackagingUnitSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the ProductPackagingUnit
     */
    omit?: ProductPackagingUnitOmit<ExtArgs> | null
    /**
     * The data used to update ProductPackagingUnits.
     */
    data: XOR<ProductPackagingUnitUpdateManyMutationInput, ProductPackagingUnitUncheckedUpdateManyInput>
    /**
     * Filter which ProductPackagingUnits to update
     */
    where?: ProductPackagingUnitWhereInput
    /**
     * Limit how many ProductPackagingUnits to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProductPackagingUnitIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * ProductPackagingUnit upsert
   */
  export type ProductPackagingUnitUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProductPackagingUnit
     */
    select?: ProductPackagingUnitSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProductPackagingUnit
     */
    omit?: ProductPackagingUnitOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProductPackagingUnitInclude<ExtArgs> | null
    /**
     * The filter to search for the ProductPackagingUnit to update in case it exists.
     */
    where: ProductPackagingUnitWhereUniqueInput
    /**
     * In case the ProductPackagingUnit found by the `where` argument doesn't exist, create a new ProductPackagingUnit with this data.
     */
    create: XOR<ProductPackagingUnitCreateInput, ProductPackagingUnitUncheckedCreateInput>
    /**
     * In case the ProductPackagingUnit was found with the provided `where` argument, update it with this data.
     */
    update: XOR<ProductPackagingUnitUpdateInput, ProductPackagingUnitUncheckedUpdateInput>
  }

  /**
   * ProductPackagingUnit delete
   */
  export type ProductPackagingUnitDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProductPackagingUnit
     */
    select?: ProductPackagingUnitSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProductPackagingUnit
     */
    omit?: ProductPackagingUnitOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProductPackagingUnitInclude<ExtArgs> | null
    /**
     * Filter which ProductPackagingUnit to delete.
     */
    where: ProductPackagingUnitWhereUniqueInput
  }

  /**
   * ProductPackagingUnit deleteMany
   */
  export type ProductPackagingUnitDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which ProductPackagingUnits to delete
     */
    where?: ProductPackagingUnitWhereInput
    /**
     * Limit how many ProductPackagingUnits to delete.
     */
    limit?: number
  }

  /**
   * ProductPackagingUnit.branchPackagedInventories
   */
  export type ProductPackagingUnit$branchPackagedInventoriesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BranchPackagedInventory
     */
    select?: BranchPackagedInventorySelect<ExtArgs> | null
    /**
     * Omit specific fields from the BranchPackagedInventory
     */
    omit?: BranchPackagedInventoryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BranchPackagedInventoryInclude<ExtArgs> | null
    where?: BranchPackagedInventoryWhereInput
    orderBy?: BranchPackagedInventoryOrderByWithRelationInput | BranchPackagedInventoryOrderByWithRelationInput[]
    cursor?: BranchPackagedInventoryWhereUniqueInput
    take?: number
    skip?: number
    distinct?: BranchPackagedInventoryScalarFieldEnum | BranchPackagedInventoryScalarFieldEnum[]
  }

  /**
   * ProductPackagingUnit without action
   */
  export type ProductPackagingUnitDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProductPackagingUnit
     */
    select?: ProductPackagingUnitSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProductPackagingUnit
     */
    omit?: ProductPackagingUnitOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProductPackagingUnitInclude<ExtArgs> | null
  }


  /**
   * Model BranchPackagedInventory
   */

  export type AggregateBranchPackagedInventory = {
    _count: BranchPackagedInventoryCountAggregateOutputType | null
    _avg: BranchPackagedInventoryAvgAggregateOutputType | null
    _sum: BranchPackagedInventorySumAggregateOutputType | null
    _min: BranchPackagedInventoryMinAggregateOutputType | null
    _max: BranchPackagedInventoryMaxAggregateOutputType | null
  }

  export type BranchPackagedInventoryAvgAggregateOutputType = {
    quantity: number | null
  }

  export type BranchPackagedInventorySumAggregateOutputType = {
    quantity: number | null
  }

  export type BranchPackagedInventoryMinAggregateOutputType = {
    id: string | null
    branchId: string | null
    productId: string | null
    packagingUnitId: string | null
    branchInventoryId: string | null
    quantity: number | null
    updatedAt: Date | null
  }

  export type BranchPackagedInventoryMaxAggregateOutputType = {
    id: string | null
    branchId: string | null
    productId: string | null
    packagingUnitId: string | null
    branchInventoryId: string | null
    quantity: number | null
    updatedAt: Date | null
  }

  export type BranchPackagedInventoryCountAggregateOutputType = {
    id: number
    branchId: number
    productId: number
    packagingUnitId: number
    branchInventoryId: number
    quantity: number
    updatedAt: number
    _all: number
  }


  export type BranchPackagedInventoryAvgAggregateInputType = {
    quantity?: true
  }

  export type BranchPackagedInventorySumAggregateInputType = {
    quantity?: true
  }

  export type BranchPackagedInventoryMinAggregateInputType = {
    id?: true
    branchId?: true
    productId?: true
    packagingUnitId?: true
    branchInventoryId?: true
    quantity?: true
    updatedAt?: true
  }

  export type BranchPackagedInventoryMaxAggregateInputType = {
    id?: true
    branchId?: true
    productId?: true
    packagingUnitId?: true
    branchInventoryId?: true
    quantity?: true
    updatedAt?: true
  }

  export type BranchPackagedInventoryCountAggregateInputType = {
    id?: true
    branchId?: true
    productId?: true
    packagingUnitId?: true
    branchInventoryId?: true
    quantity?: true
    updatedAt?: true
    _all?: true
  }

  export type BranchPackagedInventoryAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which BranchPackagedInventory to aggregate.
     */
    where?: BranchPackagedInventoryWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of BranchPackagedInventories to fetch.
     */
    orderBy?: BranchPackagedInventoryOrderByWithRelationInput | BranchPackagedInventoryOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: BranchPackagedInventoryWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` BranchPackagedInventories from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` BranchPackagedInventories.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned BranchPackagedInventories
    **/
    _count?: true | BranchPackagedInventoryCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: BranchPackagedInventoryAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: BranchPackagedInventorySumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: BranchPackagedInventoryMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: BranchPackagedInventoryMaxAggregateInputType
  }

  export type GetBranchPackagedInventoryAggregateType<T extends BranchPackagedInventoryAggregateArgs> = {
        [P in keyof T & keyof AggregateBranchPackagedInventory]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateBranchPackagedInventory[P]>
      : GetScalarType<T[P], AggregateBranchPackagedInventory[P]>
  }




  export type BranchPackagedInventoryGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: BranchPackagedInventoryWhereInput
    orderBy?: BranchPackagedInventoryOrderByWithAggregationInput | BranchPackagedInventoryOrderByWithAggregationInput[]
    by: BranchPackagedInventoryScalarFieldEnum[] | BranchPackagedInventoryScalarFieldEnum
    having?: BranchPackagedInventoryScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: BranchPackagedInventoryCountAggregateInputType | true
    _avg?: BranchPackagedInventoryAvgAggregateInputType
    _sum?: BranchPackagedInventorySumAggregateInputType
    _min?: BranchPackagedInventoryMinAggregateInputType
    _max?: BranchPackagedInventoryMaxAggregateInputType
  }

  export type BranchPackagedInventoryGroupByOutputType = {
    id: string
    branchId: string
    productId: string
    packagingUnitId: string
    branchInventoryId: string
    quantity: number
    updatedAt: Date
    _count: BranchPackagedInventoryCountAggregateOutputType | null
    _avg: BranchPackagedInventoryAvgAggregateOutputType | null
    _sum: BranchPackagedInventorySumAggregateOutputType | null
    _min: BranchPackagedInventoryMinAggregateOutputType | null
    _max: BranchPackagedInventoryMaxAggregateOutputType | null
  }

  type GetBranchPackagedInventoryGroupByPayload<T extends BranchPackagedInventoryGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<BranchPackagedInventoryGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof BranchPackagedInventoryGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], BranchPackagedInventoryGroupByOutputType[P]>
            : GetScalarType<T[P], BranchPackagedInventoryGroupByOutputType[P]>
        }
      >
    >


  export type BranchPackagedInventorySelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    branchId?: boolean
    productId?: boolean
    packagingUnitId?: boolean
    branchInventoryId?: boolean
    quantity?: boolean
    updatedAt?: boolean
    branchInventory?: boolean | BranchInventoryDefaultArgs<ExtArgs>
    packagingUnit?: boolean | ProductPackagingUnitDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["branchPackagedInventory"]>

  export type BranchPackagedInventorySelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    branchId?: boolean
    productId?: boolean
    packagingUnitId?: boolean
    branchInventoryId?: boolean
    quantity?: boolean
    updatedAt?: boolean
    branchInventory?: boolean | BranchInventoryDefaultArgs<ExtArgs>
    packagingUnit?: boolean | ProductPackagingUnitDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["branchPackagedInventory"]>

  export type BranchPackagedInventorySelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    branchId?: boolean
    productId?: boolean
    packagingUnitId?: boolean
    branchInventoryId?: boolean
    quantity?: boolean
    updatedAt?: boolean
    branchInventory?: boolean | BranchInventoryDefaultArgs<ExtArgs>
    packagingUnit?: boolean | ProductPackagingUnitDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["branchPackagedInventory"]>

  export type BranchPackagedInventorySelectScalar = {
    id?: boolean
    branchId?: boolean
    productId?: boolean
    packagingUnitId?: boolean
    branchInventoryId?: boolean
    quantity?: boolean
    updatedAt?: boolean
  }

  export type BranchPackagedInventoryOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "branchId" | "productId" | "packagingUnitId" | "branchInventoryId" | "quantity" | "updatedAt", ExtArgs["result"]["branchPackagedInventory"]>
  export type BranchPackagedInventoryInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    branchInventory?: boolean | BranchInventoryDefaultArgs<ExtArgs>
    packagingUnit?: boolean | ProductPackagingUnitDefaultArgs<ExtArgs>
  }
  export type BranchPackagedInventoryIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    branchInventory?: boolean | BranchInventoryDefaultArgs<ExtArgs>
    packagingUnit?: boolean | ProductPackagingUnitDefaultArgs<ExtArgs>
  }
  export type BranchPackagedInventoryIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    branchInventory?: boolean | BranchInventoryDefaultArgs<ExtArgs>
    packagingUnit?: boolean | ProductPackagingUnitDefaultArgs<ExtArgs>
  }

  export type $BranchPackagedInventoryPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "BranchPackagedInventory"
    objects: {
      branchInventory: Prisma.$BranchInventoryPayload<ExtArgs>
      packagingUnit: Prisma.$ProductPackagingUnitPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      branchId: string
      productId: string
      packagingUnitId: string
      branchInventoryId: string
      quantity: number
      updatedAt: Date
    }, ExtArgs["result"]["branchPackagedInventory"]>
    composites: {}
  }

  type BranchPackagedInventoryGetPayload<S extends boolean | null | undefined | BranchPackagedInventoryDefaultArgs> = $Result.GetResult<Prisma.$BranchPackagedInventoryPayload, S>

  type BranchPackagedInventoryCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<BranchPackagedInventoryFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: BranchPackagedInventoryCountAggregateInputType | true
    }

  export interface BranchPackagedInventoryDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['BranchPackagedInventory'], meta: { name: 'BranchPackagedInventory' } }
    /**
     * Find zero or one BranchPackagedInventory that matches the filter.
     * @param {BranchPackagedInventoryFindUniqueArgs} args - Arguments to find a BranchPackagedInventory
     * @example
     * // Get one BranchPackagedInventory
     * const branchPackagedInventory = await prisma.branchPackagedInventory.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends BranchPackagedInventoryFindUniqueArgs>(args: SelectSubset<T, BranchPackagedInventoryFindUniqueArgs<ExtArgs>>): Prisma__BranchPackagedInventoryClient<$Result.GetResult<Prisma.$BranchPackagedInventoryPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one BranchPackagedInventory that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {BranchPackagedInventoryFindUniqueOrThrowArgs} args - Arguments to find a BranchPackagedInventory
     * @example
     * // Get one BranchPackagedInventory
     * const branchPackagedInventory = await prisma.branchPackagedInventory.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends BranchPackagedInventoryFindUniqueOrThrowArgs>(args: SelectSubset<T, BranchPackagedInventoryFindUniqueOrThrowArgs<ExtArgs>>): Prisma__BranchPackagedInventoryClient<$Result.GetResult<Prisma.$BranchPackagedInventoryPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first BranchPackagedInventory that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BranchPackagedInventoryFindFirstArgs} args - Arguments to find a BranchPackagedInventory
     * @example
     * // Get one BranchPackagedInventory
     * const branchPackagedInventory = await prisma.branchPackagedInventory.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends BranchPackagedInventoryFindFirstArgs>(args?: SelectSubset<T, BranchPackagedInventoryFindFirstArgs<ExtArgs>>): Prisma__BranchPackagedInventoryClient<$Result.GetResult<Prisma.$BranchPackagedInventoryPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first BranchPackagedInventory that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BranchPackagedInventoryFindFirstOrThrowArgs} args - Arguments to find a BranchPackagedInventory
     * @example
     * // Get one BranchPackagedInventory
     * const branchPackagedInventory = await prisma.branchPackagedInventory.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends BranchPackagedInventoryFindFirstOrThrowArgs>(args?: SelectSubset<T, BranchPackagedInventoryFindFirstOrThrowArgs<ExtArgs>>): Prisma__BranchPackagedInventoryClient<$Result.GetResult<Prisma.$BranchPackagedInventoryPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more BranchPackagedInventories that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BranchPackagedInventoryFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all BranchPackagedInventories
     * const branchPackagedInventories = await prisma.branchPackagedInventory.findMany()
     * 
     * // Get first 10 BranchPackagedInventories
     * const branchPackagedInventories = await prisma.branchPackagedInventory.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const branchPackagedInventoryWithIdOnly = await prisma.branchPackagedInventory.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends BranchPackagedInventoryFindManyArgs>(args?: SelectSubset<T, BranchPackagedInventoryFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$BranchPackagedInventoryPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a BranchPackagedInventory.
     * @param {BranchPackagedInventoryCreateArgs} args - Arguments to create a BranchPackagedInventory.
     * @example
     * // Create one BranchPackagedInventory
     * const BranchPackagedInventory = await prisma.branchPackagedInventory.create({
     *   data: {
     *     // ... data to create a BranchPackagedInventory
     *   }
     * })
     * 
     */
    create<T extends BranchPackagedInventoryCreateArgs>(args: SelectSubset<T, BranchPackagedInventoryCreateArgs<ExtArgs>>): Prisma__BranchPackagedInventoryClient<$Result.GetResult<Prisma.$BranchPackagedInventoryPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many BranchPackagedInventories.
     * @param {BranchPackagedInventoryCreateManyArgs} args - Arguments to create many BranchPackagedInventories.
     * @example
     * // Create many BranchPackagedInventories
     * const branchPackagedInventory = await prisma.branchPackagedInventory.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends BranchPackagedInventoryCreateManyArgs>(args?: SelectSubset<T, BranchPackagedInventoryCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many BranchPackagedInventories and returns the data saved in the database.
     * @param {BranchPackagedInventoryCreateManyAndReturnArgs} args - Arguments to create many BranchPackagedInventories.
     * @example
     * // Create many BranchPackagedInventories
     * const branchPackagedInventory = await prisma.branchPackagedInventory.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many BranchPackagedInventories and only return the `id`
     * const branchPackagedInventoryWithIdOnly = await prisma.branchPackagedInventory.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends BranchPackagedInventoryCreateManyAndReturnArgs>(args?: SelectSubset<T, BranchPackagedInventoryCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$BranchPackagedInventoryPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a BranchPackagedInventory.
     * @param {BranchPackagedInventoryDeleteArgs} args - Arguments to delete one BranchPackagedInventory.
     * @example
     * // Delete one BranchPackagedInventory
     * const BranchPackagedInventory = await prisma.branchPackagedInventory.delete({
     *   where: {
     *     // ... filter to delete one BranchPackagedInventory
     *   }
     * })
     * 
     */
    delete<T extends BranchPackagedInventoryDeleteArgs>(args: SelectSubset<T, BranchPackagedInventoryDeleteArgs<ExtArgs>>): Prisma__BranchPackagedInventoryClient<$Result.GetResult<Prisma.$BranchPackagedInventoryPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one BranchPackagedInventory.
     * @param {BranchPackagedInventoryUpdateArgs} args - Arguments to update one BranchPackagedInventory.
     * @example
     * // Update one BranchPackagedInventory
     * const branchPackagedInventory = await prisma.branchPackagedInventory.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends BranchPackagedInventoryUpdateArgs>(args: SelectSubset<T, BranchPackagedInventoryUpdateArgs<ExtArgs>>): Prisma__BranchPackagedInventoryClient<$Result.GetResult<Prisma.$BranchPackagedInventoryPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more BranchPackagedInventories.
     * @param {BranchPackagedInventoryDeleteManyArgs} args - Arguments to filter BranchPackagedInventories to delete.
     * @example
     * // Delete a few BranchPackagedInventories
     * const { count } = await prisma.branchPackagedInventory.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends BranchPackagedInventoryDeleteManyArgs>(args?: SelectSubset<T, BranchPackagedInventoryDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more BranchPackagedInventories.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BranchPackagedInventoryUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many BranchPackagedInventories
     * const branchPackagedInventory = await prisma.branchPackagedInventory.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends BranchPackagedInventoryUpdateManyArgs>(args: SelectSubset<T, BranchPackagedInventoryUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more BranchPackagedInventories and returns the data updated in the database.
     * @param {BranchPackagedInventoryUpdateManyAndReturnArgs} args - Arguments to update many BranchPackagedInventories.
     * @example
     * // Update many BranchPackagedInventories
     * const branchPackagedInventory = await prisma.branchPackagedInventory.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more BranchPackagedInventories and only return the `id`
     * const branchPackagedInventoryWithIdOnly = await prisma.branchPackagedInventory.updateManyAndReturn({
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
    updateManyAndReturn<T extends BranchPackagedInventoryUpdateManyAndReturnArgs>(args: SelectSubset<T, BranchPackagedInventoryUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$BranchPackagedInventoryPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one BranchPackagedInventory.
     * @param {BranchPackagedInventoryUpsertArgs} args - Arguments to update or create a BranchPackagedInventory.
     * @example
     * // Update or create a BranchPackagedInventory
     * const branchPackagedInventory = await prisma.branchPackagedInventory.upsert({
     *   create: {
     *     // ... data to create a BranchPackagedInventory
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the BranchPackagedInventory we want to update
     *   }
     * })
     */
    upsert<T extends BranchPackagedInventoryUpsertArgs>(args: SelectSubset<T, BranchPackagedInventoryUpsertArgs<ExtArgs>>): Prisma__BranchPackagedInventoryClient<$Result.GetResult<Prisma.$BranchPackagedInventoryPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of BranchPackagedInventories.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BranchPackagedInventoryCountArgs} args - Arguments to filter BranchPackagedInventories to count.
     * @example
     * // Count the number of BranchPackagedInventories
     * const count = await prisma.branchPackagedInventory.count({
     *   where: {
     *     // ... the filter for the BranchPackagedInventories we want to count
     *   }
     * })
    **/
    count<T extends BranchPackagedInventoryCountArgs>(
      args?: Subset<T, BranchPackagedInventoryCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], BranchPackagedInventoryCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a BranchPackagedInventory.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BranchPackagedInventoryAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends BranchPackagedInventoryAggregateArgs>(args: Subset<T, BranchPackagedInventoryAggregateArgs>): Prisma.PrismaPromise<GetBranchPackagedInventoryAggregateType<T>>

    /**
     * Group by BranchPackagedInventory.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BranchPackagedInventoryGroupByArgs} args - Group by arguments.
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
      T extends BranchPackagedInventoryGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: BranchPackagedInventoryGroupByArgs['orderBy'] }
        : { orderBy?: BranchPackagedInventoryGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, BranchPackagedInventoryGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetBranchPackagedInventoryGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the BranchPackagedInventory model
   */
  readonly fields: BranchPackagedInventoryFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for BranchPackagedInventory.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__BranchPackagedInventoryClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    branchInventory<T extends BranchInventoryDefaultArgs<ExtArgs> = {}>(args?: Subset<T, BranchInventoryDefaultArgs<ExtArgs>>): Prisma__BranchInventoryClient<$Result.GetResult<Prisma.$BranchInventoryPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    packagingUnit<T extends ProductPackagingUnitDefaultArgs<ExtArgs> = {}>(args?: Subset<T, ProductPackagingUnitDefaultArgs<ExtArgs>>): Prisma__ProductPackagingUnitClient<$Result.GetResult<Prisma.$ProductPackagingUnitPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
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
   * Fields of the BranchPackagedInventory model
   */
  interface BranchPackagedInventoryFieldRefs {
    readonly id: FieldRef<"BranchPackagedInventory", 'String'>
    readonly branchId: FieldRef<"BranchPackagedInventory", 'String'>
    readonly productId: FieldRef<"BranchPackagedInventory", 'String'>
    readonly packagingUnitId: FieldRef<"BranchPackagedInventory", 'String'>
    readonly branchInventoryId: FieldRef<"BranchPackagedInventory", 'String'>
    readonly quantity: FieldRef<"BranchPackagedInventory", 'Int'>
    readonly updatedAt: FieldRef<"BranchPackagedInventory", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * BranchPackagedInventory findUnique
   */
  export type BranchPackagedInventoryFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BranchPackagedInventory
     */
    select?: BranchPackagedInventorySelect<ExtArgs> | null
    /**
     * Omit specific fields from the BranchPackagedInventory
     */
    omit?: BranchPackagedInventoryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BranchPackagedInventoryInclude<ExtArgs> | null
    /**
     * Filter, which BranchPackagedInventory to fetch.
     */
    where: BranchPackagedInventoryWhereUniqueInput
  }

  /**
   * BranchPackagedInventory findUniqueOrThrow
   */
  export type BranchPackagedInventoryFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BranchPackagedInventory
     */
    select?: BranchPackagedInventorySelect<ExtArgs> | null
    /**
     * Omit specific fields from the BranchPackagedInventory
     */
    omit?: BranchPackagedInventoryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BranchPackagedInventoryInclude<ExtArgs> | null
    /**
     * Filter, which BranchPackagedInventory to fetch.
     */
    where: BranchPackagedInventoryWhereUniqueInput
  }

  /**
   * BranchPackagedInventory findFirst
   */
  export type BranchPackagedInventoryFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BranchPackagedInventory
     */
    select?: BranchPackagedInventorySelect<ExtArgs> | null
    /**
     * Omit specific fields from the BranchPackagedInventory
     */
    omit?: BranchPackagedInventoryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BranchPackagedInventoryInclude<ExtArgs> | null
    /**
     * Filter, which BranchPackagedInventory to fetch.
     */
    where?: BranchPackagedInventoryWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of BranchPackagedInventories to fetch.
     */
    orderBy?: BranchPackagedInventoryOrderByWithRelationInput | BranchPackagedInventoryOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for BranchPackagedInventories.
     */
    cursor?: BranchPackagedInventoryWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` BranchPackagedInventories from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` BranchPackagedInventories.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of BranchPackagedInventories.
     */
    distinct?: BranchPackagedInventoryScalarFieldEnum | BranchPackagedInventoryScalarFieldEnum[]
  }

  /**
   * BranchPackagedInventory findFirstOrThrow
   */
  export type BranchPackagedInventoryFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BranchPackagedInventory
     */
    select?: BranchPackagedInventorySelect<ExtArgs> | null
    /**
     * Omit specific fields from the BranchPackagedInventory
     */
    omit?: BranchPackagedInventoryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BranchPackagedInventoryInclude<ExtArgs> | null
    /**
     * Filter, which BranchPackagedInventory to fetch.
     */
    where?: BranchPackagedInventoryWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of BranchPackagedInventories to fetch.
     */
    orderBy?: BranchPackagedInventoryOrderByWithRelationInput | BranchPackagedInventoryOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for BranchPackagedInventories.
     */
    cursor?: BranchPackagedInventoryWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` BranchPackagedInventories from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` BranchPackagedInventories.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of BranchPackagedInventories.
     */
    distinct?: BranchPackagedInventoryScalarFieldEnum | BranchPackagedInventoryScalarFieldEnum[]
  }

  /**
   * BranchPackagedInventory findMany
   */
  export type BranchPackagedInventoryFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BranchPackagedInventory
     */
    select?: BranchPackagedInventorySelect<ExtArgs> | null
    /**
     * Omit specific fields from the BranchPackagedInventory
     */
    omit?: BranchPackagedInventoryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BranchPackagedInventoryInclude<ExtArgs> | null
    /**
     * Filter, which BranchPackagedInventories to fetch.
     */
    where?: BranchPackagedInventoryWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of BranchPackagedInventories to fetch.
     */
    orderBy?: BranchPackagedInventoryOrderByWithRelationInput | BranchPackagedInventoryOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing BranchPackagedInventories.
     */
    cursor?: BranchPackagedInventoryWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` BranchPackagedInventories from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` BranchPackagedInventories.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of BranchPackagedInventories.
     */
    distinct?: BranchPackagedInventoryScalarFieldEnum | BranchPackagedInventoryScalarFieldEnum[]
  }

  /**
   * BranchPackagedInventory create
   */
  export type BranchPackagedInventoryCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BranchPackagedInventory
     */
    select?: BranchPackagedInventorySelect<ExtArgs> | null
    /**
     * Omit specific fields from the BranchPackagedInventory
     */
    omit?: BranchPackagedInventoryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BranchPackagedInventoryInclude<ExtArgs> | null
    /**
     * The data needed to create a BranchPackagedInventory.
     */
    data: XOR<BranchPackagedInventoryCreateInput, BranchPackagedInventoryUncheckedCreateInput>
  }

  /**
   * BranchPackagedInventory createMany
   */
  export type BranchPackagedInventoryCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many BranchPackagedInventories.
     */
    data: BranchPackagedInventoryCreateManyInput | BranchPackagedInventoryCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * BranchPackagedInventory createManyAndReturn
   */
  export type BranchPackagedInventoryCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BranchPackagedInventory
     */
    select?: BranchPackagedInventorySelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the BranchPackagedInventory
     */
    omit?: BranchPackagedInventoryOmit<ExtArgs> | null
    /**
     * The data used to create many BranchPackagedInventories.
     */
    data: BranchPackagedInventoryCreateManyInput | BranchPackagedInventoryCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BranchPackagedInventoryIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * BranchPackagedInventory update
   */
  export type BranchPackagedInventoryUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BranchPackagedInventory
     */
    select?: BranchPackagedInventorySelect<ExtArgs> | null
    /**
     * Omit specific fields from the BranchPackagedInventory
     */
    omit?: BranchPackagedInventoryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BranchPackagedInventoryInclude<ExtArgs> | null
    /**
     * The data needed to update a BranchPackagedInventory.
     */
    data: XOR<BranchPackagedInventoryUpdateInput, BranchPackagedInventoryUncheckedUpdateInput>
    /**
     * Choose, which BranchPackagedInventory to update.
     */
    where: BranchPackagedInventoryWhereUniqueInput
  }

  /**
   * BranchPackagedInventory updateMany
   */
  export type BranchPackagedInventoryUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update BranchPackagedInventories.
     */
    data: XOR<BranchPackagedInventoryUpdateManyMutationInput, BranchPackagedInventoryUncheckedUpdateManyInput>
    /**
     * Filter which BranchPackagedInventories to update
     */
    where?: BranchPackagedInventoryWhereInput
    /**
     * Limit how many BranchPackagedInventories to update.
     */
    limit?: number
  }

  /**
   * BranchPackagedInventory updateManyAndReturn
   */
  export type BranchPackagedInventoryUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BranchPackagedInventory
     */
    select?: BranchPackagedInventorySelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the BranchPackagedInventory
     */
    omit?: BranchPackagedInventoryOmit<ExtArgs> | null
    /**
     * The data used to update BranchPackagedInventories.
     */
    data: XOR<BranchPackagedInventoryUpdateManyMutationInput, BranchPackagedInventoryUncheckedUpdateManyInput>
    /**
     * Filter which BranchPackagedInventories to update
     */
    where?: BranchPackagedInventoryWhereInput
    /**
     * Limit how many BranchPackagedInventories to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BranchPackagedInventoryIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * BranchPackagedInventory upsert
   */
  export type BranchPackagedInventoryUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BranchPackagedInventory
     */
    select?: BranchPackagedInventorySelect<ExtArgs> | null
    /**
     * Omit specific fields from the BranchPackagedInventory
     */
    omit?: BranchPackagedInventoryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BranchPackagedInventoryInclude<ExtArgs> | null
    /**
     * The filter to search for the BranchPackagedInventory to update in case it exists.
     */
    where: BranchPackagedInventoryWhereUniqueInput
    /**
     * In case the BranchPackagedInventory found by the `where` argument doesn't exist, create a new BranchPackagedInventory with this data.
     */
    create: XOR<BranchPackagedInventoryCreateInput, BranchPackagedInventoryUncheckedCreateInput>
    /**
     * In case the BranchPackagedInventory was found with the provided `where` argument, update it with this data.
     */
    update: XOR<BranchPackagedInventoryUpdateInput, BranchPackagedInventoryUncheckedUpdateInput>
  }

  /**
   * BranchPackagedInventory delete
   */
  export type BranchPackagedInventoryDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BranchPackagedInventory
     */
    select?: BranchPackagedInventorySelect<ExtArgs> | null
    /**
     * Omit specific fields from the BranchPackagedInventory
     */
    omit?: BranchPackagedInventoryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BranchPackagedInventoryInclude<ExtArgs> | null
    /**
     * Filter which BranchPackagedInventory to delete.
     */
    where: BranchPackagedInventoryWhereUniqueInput
  }

  /**
   * BranchPackagedInventory deleteMany
   */
  export type BranchPackagedInventoryDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which BranchPackagedInventories to delete
     */
    where?: BranchPackagedInventoryWhereInput
    /**
     * Limit how many BranchPackagedInventories to delete.
     */
    limit?: number
  }

  /**
   * BranchPackagedInventory without action
   */
  export type BranchPackagedInventoryDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BranchPackagedInventory
     */
    select?: BranchPackagedInventorySelect<ExtArgs> | null
    /**
     * Omit specific fields from the BranchPackagedInventory
     */
    omit?: BranchPackagedInventoryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BranchPackagedInventoryInclude<ExtArgs> | null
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
    sku: 'sku',
    name: 'name',
    description: 'description',
    status: 'status',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type ProductScalarFieldEnum = (typeof ProductScalarFieldEnum)[keyof typeof ProductScalarFieldEnum]


  export const BranchInventoryScalarFieldEnum: {
    id: 'id',
    branchId: 'branchId',
    productId: 'productId',
    availableQuantity: 'availableQuantity',
    reservedQuantity: 'reservedQuantity',
    lowStockThreshold: 'lowStockThreshold',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type BranchInventoryScalarFieldEnum = (typeof BranchInventoryScalarFieldEnum)[keyof typeof BranchInventoryScalarFieldEnum]


  export const InventoryMovementScalarFieldEnum: {
    id: 'id',
    branchId: 'branchId',
    productId: 'productId',
    type: 'type',
    quantity: 'quantity',
    reason: 'reason',
    performedBy: 'performedBy',
    referenceId: 'referenceId',
    createdAt: 'createdAt'
  };

  export type InventoryMovementScalarFieldEnum = (typeof InventoryMovementScalarFieldEnum)[keyof typeof InventoryMovementScalarFieldEnum]


  export const InventoryReservationScalarFieldEnum: {
    id: 'id',
    branchId: 'branchId',
    productId: 'productId',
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


  export const GlobalInventoryScalarFieldEnum: {
    id: 'id',
    productId: 'productId',
    totalAvailable: 'totalAvailable',
    totalReserved: 'totalReserved',
    totalDamaged: 'totalDamaged',
    lowStockThreshold: 'lowStockThreshold',
    updatedAt: 'updatedAt'
  };

  export type GlobalInventoryScalarFieldEnum = (typeof GlobalInventoryScalarFieldEnum)[keyof typeof GlobalInventoryScalarFieldEnum]


  export const ProductPackagingUnitScalarFieldEnum: {
    id: 'id',
    productId: 'productId',
    unitType: 'unitType',
    unitName: 'unitName',
    quantityPerUnit: 'quantityPerUnit',
    createdAt: 'createdAt'
  };

  export type ProductPackagingUnitScalarFieldEnum = (typeof ProductPackagingUnitScalarFieldEnum)[keyof typeof ProductPackagingUnitScalarFieldEnum]


  export const BranchPackagedInventoryScalarFieldEnum: {
    id: 'id',
    branchId: 'branchId',
    productId: 'productId',
    packagingUnitId: 'packagingUnitId',
    branchInventoryId: 'branchInventoryId',
    quantity: 'quantity',
    updatedAt: 'updatedAt'
  };

  export type BranchPackagedInventoryScalarFieldEnum = (typeof BranchPackagedInventoryScalarFieldEnum)[keyof typeof BranchPackagedInventoryScalarFieldEnum]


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
   * Reference to a field of type 'DateTime'
   */
  export type DateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime'>
    


  /**
   * Reference to a field of type 'DateTime[]'
   */
  export type ListDateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime[]'>
    


  /**
   * Reference to a field of type 'Int'
   */
  export type IntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int'>
    


  /**
   * Reference to a field of type 'Int[]'
   */
  export type ListIntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int[]'>
    


  /**
   * Reference to a field of type 'InventoryMovementType'
   */
  export type EnumInventoryMovementTypeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'InventoryMovementType'>
    


  /**
   * Reference to a field of type 'InventoryMovementType[]'
   */
  export type ListEnumInventoryMovementTypeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'InventoryMovementType[]'>
    


  /**
   * Reference to a field of type 'ReservationStatus'
   */
  export type EnumReservationStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'ReservationStatus'>
    


  /**
   * Reference to a field of type 'ReservationStatus[]'
   */
  export type ListEnumReservationStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'ReservationStatus[]'>
    


  /**
   * Reference to a field of type 'PackagingUnitType'
   */
  export type EnumPackagingUnitTypeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'PackagingUnitType'>
    


  /**
   * Reference to a field of type 'PackagingUnitType[]'
   */
  export type ListEnumPackagingUnitTypeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'PackagingUnitType[]'>
    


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
    sku?: StringFilter<"Product"> | string
    name?: StringFilter<"Product"> | string
    description?: StringNullableFilter<"Product"> | string | null
    status?: EnumProductStatusFilter<"Product"> | $Enums.ProductStatus
    createdAt?: DateTimeFilter<"Product"> | Date | string
    updatedAt?: DateTimeFilter<"Product"> | Date | string
    inventory?: BranchInventoryListRelationFilter
    movements?: InventoryMovementListRelationFilter
    globalInventory?: XOR<GlobalInventoryNullableScalarRelationFilter, GlobalInventoryWhereInput> | null
    productPackagingUnits?: ProductPackagingUnitListRelationFilter
  }

  export type ProductOrderByWithRelationInput = {
    id?: SortOrder
    sku?: SortOrder
    name?: SortOrder
    description?: SortOrderInput | SortOrder
    status?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    inventory?: BranchInventoryOrderByRelationAggregateInput
    movements?: InventoryMovementOrderByRelationAggregateInput
    globalInventory?: GlobalInventoryOrderByWithRelationInput
    productPackagingUnits?: ProductPackagingUnitOrderByRelationAggregateInput
  }

  export type ProductWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    sku?: string
    AND?: ProductWhereInput | ProductWhereInput[]
    OR?: ProductWhereInput[]
    NOT?: ProductWhereInput | ProductWhereInput[]
    name?: StringFilter<"Product"> | string
    description?: StringNullableFilter<"Product"> | string | null
    status?: EnumProductStatusFilter<"Product"> | $Enums.ProductStatus
    createdAt?: DateTimeFilter<"Product"> | Date | string
    updatedAt?: DateTimeFilter<"Product"> | Date | string
    inventory?: BranchInventoryListRelationFilter
    movements?: InventoryMovementListRelationFilter
    globalInventory?: XOR<GlobalInventoryNullableScalarRelationFilter, GlobalInventoryWhereInput> | null
    productPackagingUnits?: ProductPackagingUnitListRelationFilter
  }, "id" | "sku">

  export type ProductOrderByWithAggregationInput = {
    id?: SortOrder
    sku?: SortOrder
    name?: SortOrder
    description?: SortOrderInput | SortOrder
    status?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: ProductCountOrderByAggregateInput
    _max?: ProductMaxOrderByAggregateInput
    _min?: ProductMinOrderByAggregateInput
  }

  export type ProductScalarWhereWithAggregatesInput = {
    AND?: ProductScalarWhereWithAggregatesInput | ProductScalarWhereWithAggregatesInput[]
    OR?: ProductScalarWhereWithAggregatesInput[]
    NOT?: ProductScalarWhereWithAggregatesInput | ProductScalarWhereWithAggregatesInput[]
    id?: UuidWithAggregatesFilter<"Product"> | string
    sku?: StringWithAggregatesFilter<"Product"> | string
    name?: StringWithAggregatesFilter<"Product"> | string
    description?: StringNullableWithAggregatesFilter<"Product"> | string | null
    status?: EnumProductStatusWithAggregatesFilter<"Product"> | $Enums.ProductStatus
    createdAt?: DateTimeWithAggregatesFilter<"Product"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"Product"> | Date | string
  }

  export type BranchInventoryWhereInput = {
    AND?: BranchInventoryWhereInput | BranchInventoryWhereInput[]
    OR?: BranchInventoryWhereInput[]
    NOT?: BranchInventoryWhereInput | BranchInventoryWhereInput[]
    id?: UuidFilter<"BranchInventory"> | string
    branchId?: StringFilter<"BranchInventory"> | string
    productId?: UuidFilter<"BranchInventory"> | string
    availableQuantity?: IntFilter<"BranchInventory"> | number
    reservedQuantity?: IntFilter<"BranchInventory"> | number
    lowStockThreshold?: IntFilter<"BranchInventory"> | number
    createdAt?: DateTimeFilter<"BranchInventory"> | Date | string
    updatedAt?: DateTimeFilter<"BranchInventory"> | Date | string
    product?: XOR<ProductScalarRelationFilter, ProductWhereInput>
    packagedInventory?: BranchPackagedInventoryListRelationFilter
  }

  export type BranchInventoryOrderByWithRelationInput = {
    id?: SortOrder
    branchId?: SortOrder
    productId?: SortOrder
    availableQuantity?: SortOrder
    reservedQuantity?: SortOrder
    lowStockThreshold?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    product?: ProductOrderByWithRelationInput
    packagedInventory?: BranchPackagedInventoryOrderByRelationAggregateInput
  }

  export type BranchInventoryWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    branchId_productId?: BranchInventoryBranchIdProductIdCompoundUniqueInput
    AND?: BranchInventoryWhereInput | BranchInventoryWhereInput[]
    OR?: BranchInventoryWhereInput[]
    NOT?: BranchInventoryWhereInput | BranchInventoryWhereInput[]
    branchId?: StringFilter<"BranchInventory"> | string
    productId?: UuidFilter<"BranchInventory"> | string
    availableQuantity?: IntFilter<"BranchInventory"> | number
    reservedQuantity?: IntFilter<"BranchInventory"> | number
    lowStockThreshold?: IntFilter<"BranchInventory"> | number
    createdAt?: DateTimeFilter<"BranchInventory"> | Date | string
    updatedAt?: DateTimeFilter<"BranchInventory"> | Date | string
    product?: XOR<ProductScalarRelationFilter, ProductWhereInput>
    packagedInventory?: BranchPackagedInventoryListRelationFilter
  }, "id" | "branchId_productId">

  export type BranchInventoryOrderByWithAggregationInput = {
    id?: SortOrder
    branchId?: SortOrder
    productId?: SortOrder
    availableQuantity?: SortOrder
    reservedQuantity?: SortOrder
    lowStockThreshold?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: BranchInventoryCountOrderByAggregateInput
    _avg?: BranchInventoryAvgOrderByAggregateInput
    _max?: BranchInventoryMaxOrderByAggregateInput
    _min?: BranchInventoryMinOrderByAggregateInput
    _sum?: BranchInventorySumOrderByAggregateInput
  }

  export type BranchInventoryScalarWhereWithAggregatesInput = {
    AND?: BranchInventoryScalarWhereWithAggregatesInput | BranchInventoryScalarWhereWithAggregatesInput[]
    OR?: BranchInventoryScalarWhereWithAggregatesInput[]
    NOT?: BranchInventoryScalarWhereWithAggregatesInput | BranchInventoryScalarWhereWithAggregatesInput[]
    id?: UuidWithAggregatesFilter<"BranchInventory"> | string
    branchId?: StringWithAggregatesFilter<"BranchInventory"> | string
    productId?: UuidWithAggregatesFilter<"BranchInventory"> | string
    availableQuantity?: IntWithAggregatesFilter<"BranchInventory"> | number
    reservedQuantity?: IntWithAggregatesFilter<"BranchInventory"> | number
    lowStockThreshold?: IntWithAggregatesFilter<"BranchInventory"> | number
    createdAt?: DateTimeWithAggregatesFilter<"BranchInventory"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"BranchInventory"> | Date | string
  }

  export type InventoryMovementWhereInput = {
    AND?: InventoryMovementWhereInput | InventoryMovementWhereInput[]
    OR?: InventoryMovementWhereInput[]
    NOT?: InventoryMovementWhereInput | InventoryMovementWhereInput[]
    id?: UuidFilter<"InventoryMovement"> | string
    branchId?: StringFilter<"InventoryMovement"> | string
    productId?: UuidFilter<"InventoryMovement"> | string
    type?: EnumInventoryMovementTypeFilter<"InventoryMovement"> | $Enums.InventoryMovementType
    quantity?: IntFilter<"InventoryMovement"> | number
    reason?: StringNullableFilter<"InventoryMovement"> | string | null
    performedBy?: StringFilter<"InventoryMovement"> | string
    referenceId?: StringNullableFilter<"InventoryMovement"> | string | null
    createdAt?: DateTimeFilter<"InventoryMovement"> | Date | string
    product?: XOR<ProductScalarRelationFilter, ProductWhereInput>
  }

  export type InventoryMovementOrderByWithRelationInput = {
    id?: SortOrder
    branchId?: SortOrder
    productId?: SortOrder
    type?: SortOrder
    quantity?: SortOrder
    reason?: SortOrderInput | SortOrder
    performedBy?: SortOrder
    referenceId?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    product?: ProductOrderByWithRelationInput
  }

  export type InventoryMovementWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: InventoryMovementWhereInput | InventoryMovementWhereInput[]
    OR?: InventoryMovementWhereInput[]
    NOT?: InventoryMovementWhereInput | InventoryMovementWhereInput[]
    branchId?: StringFilter<"InventoryMovement"> | string
    productId?: UuidFilter<"InventoryMovement"> | string
    type?: EnumInventoryMovementTypeFilter<"InventoryMovement"> | $Enums.InventoryMovementType
    quantity?: IntFilter<"InventoryMovement"> | number
    reason?: StringNullableFilter<"InventoryMovement"> | string | null
    performedBy?: StringFilter<"InventoryMovement"> | string
    referenceId?: StringNullableFilter<"InventoryMovement"> | string | null
    createdAt?: DateTimeFilter<"InventoryMovement"> | Date | string
    product?: XOR<ProductScalarRelationFilter, ProductWhereInput>
  }, "id">

  export type InventoryMovementOrderByWithAggregationInput = {
    id?: SortOrder
    branchId?: SortOrder
    productId?: SortOrder
    type?: SortOrder
    quantity?: SortOrder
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
    branchId?: StringWithAggregatesFilter<"InventoryMovement"> | string
    productId?: UuidWithAggregatesFilter<"InventoryMovement"> | string
    type?: EnumInventoryMovementTypeWithAggregatesFilter<"InventoryMovement"> | $Enums.InventoryMovementType
    quantity?: IntWithAggregatesFilter<"InventoryMovement"> | number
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
    branchId?: StringFilter<"InventoryReservation"> | string
    productId?: UuidFilter<"InventoryReservation"> | string
    quantity?: IntFilter<"InventoryReservation"> | number
    referenceId?: StringFilter<"InventoryReservation"> | string
    expiresAt?: DateTimeFilter<"InventoryReservation"> | Date | string
    status?: EnumReservationStatusFilter<"InventoryReservation"> | $Enums.ReservationStatus
    createdBy?: StringFilter<"InventoryReservation"> | string
    releasedAt?: DateTimeNullableFilter<"InventoryReservation"> | Date | string | null
    completedAt?: DateTimeNullableFilter<"InventoryReservation"> | Date | string | null
    createdAt?: DateTimeFilter<"InventoryReservation"> | Date | string
  }

  export type InventoryReservationOrderByWithRelationInput = {
    id?: SortOrder
    branchId?: SortOrder
    productId?: SortOrder
    quantity?: SortOrder
    referenceId?: SortOrder
    expiresAt?: SortOrder
    status?: SortOrder
    createdBy?: SortOrder
    releasedAt?: SortOrderInput | SortOrder
    completedAt?: SortOrderInput | SortOrder
    createdAt?: SortOrder
  }

  export type InventoryReservationWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: InventoryReservationWhereInput | InventoryReservationWhereInput[]
    OR?: InventoryReservationWhereInput[]
    NOT?: InventoryReservationWhereInput | InventoryReservationWhereInput[]
    branchId?: StringFilter<"InventoryReservation"> | string
    productId?: UuidFilter<"InventoryReservation"> | string
    quantity?: IntFilter<"InventoryReservation"> | number
    referenceId?: StringFilter<"InventoryReservation"> | string
    expiresAt?: DateTimeFilter<"InventoryReservation"> | Date | string
    status?: EnumReservationStatusFilter<"InventoryReservation"> | $Enums.ReservationStatus
    createdBy?: StringFilter<"InventoryReservation"> | string
    releasedAt?: DateTimeNullableFilter<"InventoryReservation"> | Date | string | null
    completedAt?: DateTimeNullableFilter<"InventoryReservation"> | Date | string | null
    createdAt?: DateTimeFilter<"InventoryReservation"> | Date | string
  }, "id">

  export type InventoryReservationOrderByWithAggregationInput = {
    id?: SortOrder
    branchId?: SortOrder
    productId?: SortOrder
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
    branchId?: StringWithAggregatesFilter<"InventoryReservation"> | string
    productId?: UuidWithAggregatesFilter<"InventoryReservation"> | string
    quantity?: IntWithAggregatesFilter<"InventoryReservation"> | number
    referenceId?: StringWithAggregatesFilter<"InventoryReservation"> | string
    expiresAt?: DateTimeWithAggregatesFilter<"InventoryReservation"> | Date | string
    status?: EnumReservationStatusWithAggregatesFilter<"InventoryReservation"> | $Enums.ReservationStatus
    createdBy?: StringWithAggregatesFilter<"InventoryReservation"> | string
    releasedAt?: DateTimeNullableWithAggregatesFilter<"InventoryReservation"> | Date | string | null
    completedAt?: DateTimeNullableWithAggregatesFilter<"InventoryReservation"> | Date | string | null
    createdAt?: DateTimeWithAggregatesFilter<"InventoryReservation"> | Date | string
  }

  export type GlobalInventoryWhereInput = {
    AND?: GlobalInventoryWhereInput | GlobalInventoryWhereInput[]
    OR?: GlobalInventoryWhereInput[]
    NOT?: GlobalInventoryWhereInput | GlobalInventoryWhereInput[]
    id?: UuidFilter<"GlobalInventory"> | string
    productId?: UuidFilter<"GlobalInventory"> | string
    totalAvailable?: IntFilter<"GlobalInventory"> | number
    totalReserved?: IntFilter<"GlobalInventory"> | number
    totalDamaged?: IntFilter<"GlobalInventory"> | number
    lowStockThreshold?: IntFilter<"GlobalInventory"> | number
    updatedAt?: DateTimeFilter<"GlobalInventory"> | Date | string
    product?: XOR<ProductScalarRelationFilter, ProductWhereInput>
  }

  export type GlobalInventoryOrderByWithRelationInput = {
    id?: SortOrder
    productId?: SortOrder
    totalAvailable?: SortOrder
    totalReserved?: SortOrder
    totalDamaged?: SortOrder
    lowStockThreshold?: SortOrder
    updatedAt?: SortOrder
    product?: ProductOrderByWithRelationInput
  }

  export type GlobalInventoryWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    productId?: string
    AND?: GlobalInventoryWhereInput | GlobalInventoryWhereInput[]
    OR?: GlobalInventoryWhereInput[]
    NOT?: GlobalInventoryWhereInput | GlobalInventoryWhereInput[]
    totalAvailable?: IntFilter<"GlobalInventory"> | number
    totalReserved?: IntFilter<"GlobalInventory"> | number
    totalDamaged?: IntFilter<"GlobalInventory"> | number
    lowStockThreshold?: IntFilter<"GlobalInventory"> | number
    updatedAt?: DateTimeFilter<"GlobalInventory"> | Date | string
    product?: XOR<ProductScalarRelationFilter, ProductWhereInput>
  }, "id" | "productId">

  export type GlobalInventoryOrderByWithAggregationInput = {
    id?: SortOrder
    productId?: SortOrder
    totalAvailable?: SortOrder
    totalReserved?: SortOrder
    totalDamaged?: SortOrder
    lowStockThreshold?: SortOrder
    updatedAt?: SortOrder
    _count?: GlobalInventoryCountOrderByAggregateInput
    _avg?: GlobalInventoryAvgOrderByAggregateInput
    _max?: GlobalInventoryMaxOrderByAggregateInput
    _min?: GlobalInventoryMinOrderByAggregateInput
    _sum?: GlobalInventorySumOrderByAggregateInput
  }

  export type GlobalInventoryScalarWhereWithAggregatesInput = {
    AND?: GlobalInventoryScalarWhereWithAggregatesInput | GlobalInventoryScalarWhereWithAggregatesInput[]
    OR?: GlobalInventoryScalarWhereWithAggregatesInput[]
    NOT?: GlobalInventoryScalarWhereWithAggregatesInput | GlobalInventoryScalarWhereWithAggregatesInput[]
    id?: UuidWithAggregatesFilter<"GlobalInventory"> | string
    productId?: UuidWithAggregatesFilter<"GlobalInventory"> | string
    totalAvailable?: IntWithAggregatesFilter<"GlobalInventory"> | number
    totalReserved?: IntWithAggregatesFilter<"GlobalInventory"> | number
    totalDamaged?: IntWithAggregatesFilter<"GlobalInventory"> | number
    lowStockThreshold?: IntWithAggregatesFilter<"GlobalInventory"> | number
    updatedAt?: DateTimeWithAggregatesFilter<"GlobalInventory"> | Date | string
  }

  export type ProductPackagingUnitWhereInput = {
    AND?: ProductPackagingUnitWhereInput | ProductPackagingUnitWhereInput[]
    OR?: ProductPackagingUnitWhereInput[]
    NOT?: ProductPackagingUnitWhereInput | ProductPackagingUnitWhereInput[]
    id?: UuidFilter<"ProductPackagingUnit"> | string
    productId?: UuidFilter<"ProductPackagingUnit"> | string
    unitType?: EnumPackagingUnitTypeFilter<"ProductPackagingUnit"> | $Enums.PackagingUnitType
    unitName?: StringFilter<"ProductPackagingUnit"> | string
    quantityPerUnit?: IntFilter<"ProductPackagingUnit"> | number
    createdAt?: DateTimeFilter<"ProductPackagingUnit"> | Date | string
    product?: XOR<ProductScalarRelationFilter, ProductWhereInput>
    branchPackagedInventories?: BranchPackagedInventoryListRelationFilter
  }

  export type ProductPackagingUnitOrderByWithRelationInput = {
    id?: SortOrder
    productId?: SortOrder
    unitType?: SortOrder
    unitName?: SortOrder
    quantityPerUnit?: SortOrder
    createdAt?: SortOrder
    product?: ProductOrderByWithRelationInput
    branchPackagedInventories?: BranchPackagedInventoryOrderByRelationAggregateInput
  }

  export type ProductPackagingUnitWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: ProductPackagingUnitWhereInput | ProductPackagingUnitWhereInput[]
    OR?: ProductPackagingUnitWhereInput[]
    NOT?: ProductPackagingUnitWhereInput | ProductPackagingUnitWhereInput[]
    productId?: UuidFilter<"ProductPackagingUnit"> | string
    unitType?: EnumPackagingUnitTypeFilter<"ProductPackagingUnit"> | $Enums.PackagingUnitType
    unitName?: StringFilter<"ProductPackagingUnit"> | string
    quantityPerUnit?: IntFilter<"ProductPackagingUnit"> | number
    createdAt?: DateTimeFilter<"ProductPackagingUnit"> | Date | string
    product?: XOR<ProductScalarRelationFilter, ProductWhereInput>
    branchPackagedInventories?: BranchPackagedInventoryListRelationFilter
  }, "id">

  export type ProductPackagingUnitOrderByWithAggregationInput = {
    id?: SortOrder
    productId?: SortOrder
    unitType?: SortOrder
    unitName?: SortOrder
    quantityPerUnit?: SortOrder
    createdAt?: SortOrder
    _count?: ProductPackagingUnitCountOrderByAggregateInput
    _avg?: ProductPackagingUnitAvgOrderByAggregateInput
    _max?: ProductPackagingUnitMaxOrderByAggregateInput
    _min?: ProductPackagingUnitMinOrderByAggregateInput
    _sum?: ProductPackagingUnitSumOrderByAggregateInput
  }

  export type ProductPackagingUnitScalarWhereWithAggregatesInput = {
    AND?: ProductPackagingUnitScalarWhereWithAggregatesInput | ProductPackagingUnitScalarWhereWithAggregatesInput[]
    OR?: ProductPackagingUnitScalarWhereWithAggregatesInput[]
    NOT?: ProductPackagingUnitScalarWhereWithAggregatesInput | ProductPackagingUnitScalarWhereWithAggregatesInput[]
    id?: UuidWithAggregatesFilter<"ProductPackagingUnit"> | string
    productId?: UuidWithAggregatesFilter<"ProductPackagingUnit"> | string
    unitType?: EnumPackagingUnitTypeWithAggregatesFilter<"ProductPackagingUnit"> | $Enums.PackagingUnitType
    unitName?: StringWithAggregatesFilter<"ProductPackagingUnit"> | string
    quantityPerUnit?: IntWithAggregatesFilter<"ProductPackagingUnit"> | number
    createdAt?: DateTimeWithAggregatesFilter<"ProductPackagingUnit"> | Date | string
  }

  export type BranchPackagedInventoryWhereInput = {
    AND?: BranchPackagedInventoryWhereInput | BranchPackagedInventoryWhereInput[]
    OR?: BranchPackagedInventoryWhereInput[]
    NOT?: BranchPackagedInventoryWhereInput | BranchPackagedInventoryWhereInput[]
    id?: UuidFilter<"BranchPackagedInventory"> | string
    branchId?: StringFilter<"BranchPackagedInventory"> | string
    productId?: UuidFilter<"BranchPackagedInventory"> | string
    packagingUnitId?: UuidFilter<"BranchPackagedInventory"> | string
    branchInventoryId?: UuidFilter<"BranchPackagedInventory"> | string
    quantity?: IntFilter<"BranchPackagedInventory"> | number
    updatedAt?: DateTimeFilter<"BranchPackagedInventory"> | Date | string
    branchInventory?: XOR<BranchInventoryScalarRelationFilter, BranchInventoryWhereInput>
    packagingUnit?: XOR<ProductPackagingUnitScalarRelationFilter, ProductPackagingUnitWhereInput>
  }

  export type BranchPackagedInventoryOrderByWithRelationInput = {
    id?: SortOrder
    branchId?: SortOrder
    productId?: SortOrder
    packagingUnitId?: SortOrder
    branchInventoryId?: SortOrder
    quantity?: SortOrder
    updatedAt?: SortOrder
    branchInventory?: BranchInventoryOrderByWithRelationInput
    packagingUnit?: ProductPackagingUnitOrderByWithRelationInput
  }

  export type BranchPackagedInventoryWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    branchId_productId_packagingUnitId?: BranchPackagedInventoryBranchIdProductIdPackagingUnitIdCompoundUniqueInput
    AND?: BranchPackagedInventoryWhereInput | BranchPackagedInventoryWhereInput[]
    OR?: BranchPackagedInventoryWhereInput[]
    NOT?: BranchPackagedInventoryWhereInput | BranchPackagedInventoryWhereInput[]
    branchId?: StringFilter<"BranchPackagedInventory"> | string
    productId?: UuidFilter<"BranchPackagedInventory"> | string
    packagingUnitId?: UuidFilter<"BranchPackagedInventory"> | string
    branchInventoryId?: UuidFilter<"BranchPackagedInventory"> | string
    quantity?: IntFilter<"BranchPackagedInventory"> | number
    updatedAt?: DateTimeFilter<"BranchPackagedInventory"> | Date | string
    branchInventory?: XOR<BranchInventoryScalarRelationFilter, BranchInventoryWhereInput>
    packagingUnit?: XOR<ProductPackagingUnitScalarRelationFilter, ProductPackagingUnitWhereInput>
  }, "id" | "branchId_productId_packagingUnitId">

  export type BranchPackagedInventoryOrderByWithAggregationInput = {
    id?: SortOrder
    branchId?: SortOrder
    productId?: SortOrder
    packagingUnitId?: SortOrder
    branchInventoryId?: SortOrder
    quantity?: SortOrder
    updatedAt?: SortOrder
    _count?: BranchPackagedInventoryCountOrderByAggregateInput
    _avg?: BranchPackagedInventoryAvgOrderByAggregateInput
    _max?: BranchPackagedInventoryMaxOrderByAggregateInput
    _min?: BranchPackagedInventoryMinOrderByAggregateInput
    _sum?: BranchPackagedInventorySumOrderByAggregateInput
  }

  export type BranchPackagedInventoryScalarWhereWithAggregatesInput = {
    AND?: BranchPackagedInventoryScalarWhereWithAggregatesInput | BranchPackagedInventoryScalarWhereWithAggregatesInput[]
    OR?: BranchPackagedInventoryScalarWhereWithAggregatesInput[]
    NOT?: BranchPackagedInventoryScalarWhereWithAggregatesInput | BranchPackagedInventoryScalarWhereWithAggregatesInput[]
    id?: UuidWithAggregatesFilter<"BranchPackagedInventory"> | string
    branchId?: StringWithAggregatesFilter<"BranchPackagedInventory"> | string
    productId?: UuidWithAggregatesFilter<"BranchPackagedInventory"> | string
    packagingUnitId?: UuidWithAggregatesFilter<"BranchPackagedInventory"> | string
    branchInventoryId?: UuidWithAggregatesFilter<"BranchPackagedInventory"> | string
    quantity?: IntWithAggregatesFilter<"BranchPackagedInventory"> | number
    updatedAt?: DateTimeWithAggregatesFilter<"BranchPackagedInventory"> | Date | string
  }

  export type ProductCreateInput = {
    id?: string
    sku: string
    name: string
    description?: string | null
    status?: $Enums.ProductStatus
    createdAt?: Date | string
    updatedAt?: Date | string
    inventory?: BranchInventoryCreateNestedManyWithoutProductInput
    movements?: InventoryMovementCreateNestedManyWithoutProductInput
    globalInventory?: GlobalInventoryCreateNestedOneWithoutProductInput
    productPackagingUnits?: ProductPackagingUnitCreateNestedManyWithoutProductInput
  }

  export type ProductUncheckedCreateInput = {
    id?: string
    sku: string
    name: string
    description?: string | null
    status?: $Enums.ProductStatus
    createdAt?: Date | string
    updatedAt?: Date | string
    inventory?: BranchInventoryUncheckedCreateNestedManyWithoutProductInput
    movements?: InventoryMovementUncheckedCreateNestedManyWithoutProductInput
    globalInventory?: GlobalInventoryUncheckedCreateNestedOneWithoutProductInput
    productPackagingUnits?: ProductPackagingUnitUncheckedCreateNestedManyWithoutProductInput
  }

  export type ProductUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    sku?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumProductStatusFieldUpdateOperationsInput | $Enums.ProductStatus
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    inventory?: BranchInventoryUpdateManyWithoutProductNestedInput
    movements?: InventoryMovementUpdateManyWithoutProductNestedInput
    globalInventory?: GlobalInventoryUpdateOneWithoutProductNestedInput
    productPackagingUnits?: ProductPackagingUnitUpdateManyWithoutProductNestedInput
  }

  export type ProductUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    sku?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumProductStatusFieldUpdateOperationsInput | $Enums.ProductStatus
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    inventory?: BranchInventoryUncheckedUpdateManyWithoutProductNestedInput
    movements?: InventoryMovementUncheckedUpdateManyWithoutProductNestedInput
    globalInventory?: GlobalInventoryUncheckedUpdateOneWithoutProductNestedInput
    productPackagingUnits?: ProductPackagingUnitUncheckedUpdateManyWithoutProductNestedInput
  }

  export type ProductCreateManyInput = {
    id?: string
    sku: string
    name: string
    description?: string | null
    status?: $Enums.ProductStatus
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type ProductUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    sku?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumProductStatusFieldUpdateOperationsInput | $Enums.ProductStatus
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ProductUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    sku?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumProductStatusFieldUpdateOperationsInput | $Enums.ProductStatus
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type BranchInventoryCreateInput = {
    id?: string
    branchId: string
    availableQuantity?: number
    reservedQuantity?: number
    lowStockThreshold?: number
    createdAt?: Date | string
    updatedAt?: Date | string
    product: ProductCreateNestedOneWithoutInventoryInput
    packagedInventory?: BranchPackagedInventoryCreateNestedManyWithoutBranchInventoryInput
  }

  export type BranchInventoryUncheckedCreateInput = {
    id?: string
    branchId: string
    productId: string
    availableQuantity?: number
    reservedQuantity?: number
    lowStockThreshold?: number
    createdAt?: Date | string
    updatedAt?: Date | string
    packagedInventory?: BranchPackagedInventoryUncheckedCreateNestedManyWithoutBranchInventoryInput
  }

  export type BranchInventoryUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    branchId?: StringFieldUpdateOperationsInput | string
    availableQuantity?: IntFieldUpdateOperationsInput | number
    reservedQuantity?: IntFieldUpdateOperationsInput | number
    lowStockThreshold?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    product?: ProductUpdateOneRequiredWithoutInventoryNestedInput
    packagedInventory?: BranchPackagedInventoryUpdateManyWithoutBranchInventoryNestedInput
  }

  export type BranchInventoryUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    branchId?: StringFieldUpdateOperationsInput | string
    productId?: StringFieldUpdateOperationsInput | string
    availableQuantity?: IntFieldUpdateOperationsInput | number
    reservedQuantity?: IntFieldUpdateOperationsInput | number
    lowStockThreshold?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    packagedInventory?: BranchPackagedInventoryUncheckedUpdateManyWithoutBranchInventoryNestedInput
  }

  export type BranchInventoryCreateManyInput = {
    id?: string
    branchId: string
    productId: string
    availableQuantity?: number
    reservedQuantity?: number
    lowStockThreshold?: number
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type BranchInventoryUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    branchId?: StringFieldUpdateOperationsInput | string
    availableQuantity?: IntFieldUpdateOperationsInput | number
    reservedQuantity?: IntFieldUpdateOperationsInput | number
    lowStockThreshold?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type BranchInventoryUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    branchId?: StringFieldUpdateOperationsInput | string
    productId?: StringFieldUpdateOperationsInput | string
    availableQuantity?: IntFieldUpdateOperationsInput | number
    reservedQuantity?: IntFieldUpdateOperationsInput | number
    lowStockThreshold?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type InventoryMovementCreateInput = {
    id?: string
    branchId: string
    type: $Enums.InventoryMovementType
    quantity: number
    reason?: string | null
    performedBy: string
    referenceId?: string | null
    createdAt?: Date | string
    product: ProductCreateNestedOneWithoutMovementsInput
  }

  export type InventoryMovementUncheckedCreateInput = {
    id?: string
    branchId: string
    productId: string
    type: $Enums.InventoryMovementType
    quantity: number
    reason?: string | null
    performedBy: string
    referenceId?: string | null
    createdAt?: Date | string
  }

  export type InventoryMovementUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    branchId?: StringFieldUpdateOperationsInput | string
    type?: EnumInventoryMovementTypeFieldUpdateOperationsInput | $Enums.InventoryMovementType
    quantity?: IntFieldUpdateOperationsInput | number
    reason?: NullableStringFieldUpdateOperationsInput | string | null
    performedBy?: StringFieldUpdateOperationsInput | string
    referenceId?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    product?: ProductUpdateOneRequiredWithoutMovementsNestedInput
  }

  export type InventoryMovementUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    branchId?: StringFieldUpdateOperationsInput | string
    productId?: StringFieldUpdateOperationsInput | string
    type?: EnumInventoryMovementTypeFieldUpdateOperationsInput | $Enums.InventoryMovementType
    quantity?: IntFieldUpdateOperationsInput | number
    reason?: NullableStringFieldUpdateOperationsInput | string | null
    performedBy?: StringFieldUpdateOperationsInput | string
    referenceId?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type InventoryMovementCreateManyInput = {
    id?: string
    branchId: string
    productId: string
    type: $Enums.InventoryMovementType
    quantity: number
    reason?: string | null
    performedBy: string
    referenceId?: string | null
    createdAt?: Date | string
  }

  export type InventoryMovementUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    branchId?: StringFieldUpdateOperationsInput | string
    type?: EnumInventoryMovementTypeFieldUpdateOperationsInput | $Enums.InventoryMovementType
    quantity?: IntFieldUpdateOperationsInput | number
    reason?: NullableStringFieldUpdateOperationsInput | string | null
    performedBy?: StringFieldUpdateOperationsInput | string
    referenceId?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type InventoryMovementUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    branchId?: StringFieldUpdateOperationsInput | string
    productId?: StringFieldUpdateOperationsInput | string
    type?: EnumInventoryMovementTypeFieldUpdateOperationsInput | $Enums.InventoryMovementType
    quantity?: IntFieldUpdateOperationsInput | number
    reason?: NullableStringFieldUpdateOperationsInput | string | null
    performedBy?: StringFieldUpdateOperationsInput | string
    referenceId?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type InventoryReservationCreateInput = {
    id?: string
    branchId: string
    productId: string
    quantity: number
    referenceId: string
    expiresAt: Date | string
    status?: $Enums.ReservationStatus
    createdBy: string
    releasedAt?: Date | string | null
    completedAt?: Date | string | null
    createdAt?: Date | string
  }

  export type InventoryReservationUncheckedCreateInput = {
    id?: string
    branchId: string
    productId: string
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
    branchId?: StringFieldUpdateOperationsInput | string
    productId?: StringFieldUpdateOperationsInput | string
    quantity?: IntFieldUpdateOperationsInput | number
    referenceId?: StringFieldUpdateOperationsInput | string
    expiresAt?: DateTimeFieldUpdateOperationsInput | Date | string
    status?: EnumReservationStatusFieldUpdateOperationsInput | $Enums.ReservationStatus
    createdBy?: StringFieldUpdateOperationsInput | string
    releasedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    completedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type InventoryReservationUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    branchId?: StringFieldUpdateOperationsInput | string
    productId?: StringFieldUpdateOperationsInput | string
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
    branchId: string
    productId: string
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
    branchId?: StringFieldUpdateOperationsInput | string
    productId?: StringFieldUpdateOperationsInput | string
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
    branchId?: StringFieldUpdateOperationsInput | string
    productId?: StringFieldUpdateOperationsInput | string
    quantity?: IntFieldUpdateOperationsInput | number
    referenceId?: StringFieldUpdateOperationsInput | string
    expiresAt?: DateTimeFieldUpdateOperationsInput | Date | string
    status?: EnumReservationStatusFieldUpdateOperationsInput | $Enums.ReservationStatus
    createdBy?: StringFieldUpdateOperationsInput | string
    releasedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    completedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type GlobalInventoryCreateInput = {
    id?: string
    totalAvailable?: number
    totalReserved?: number
    totalDamaged?: number
    lowStockThreshold?: number
    updatedAt?: Date | string
    product: ProductCreateNestedOneWithoutGlobalInventoryInput
  }

  export type GlobalInventoryUncheckedCreateInput = {
    id?: string
    productId: string
    totalAvailable?: number
    totalReserved?: number
    totalDamaged?: number
    lowStockThreshold?: number
    updatedAt?: Date | string
  }

  export type GlobalInventoryUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    totalAvailable?: IntFieldUpdateOperationsInput | number
    totalReserved?: IntFieldUpdateOperationsInput | number
    totalDamaged?: IntFieldUpdateOperationsInput | number
    lowStockThreshold?: IntFieldUpdateOperationsInput | number
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    product?: ProductUpdateOneRequiredWithoutGlobalInventoryNestedInput
  }

  export type GlobalInventoryUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    productId?: StringFieldUpdateOperationsInput | string
    totalAvailable?: IntFieldUpdateOperationsInput | number
    totalReserved?: IntFieldUpdateOperationsInput | number
    totalDamaged?: IntFieldUpdateOperationsInput | number
    lowStockThreshold?: IntFieldUpdateOperationsInput | number
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type GlobalInventoryCreateManyInput = {
    id?: string
    productId: string
    totalAvailable?: number
    totalReserved?: number
    totalDamaged?: number
    lowStockThreshold?: number
    updatedAt?: Date | string
  }

  export type GlobalInventoryUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    totalAvailable?: IntFieldUpdateOperationsInput | number
    totalReserved?: IntFieldUpdateOperationsInput | number
    totalDamaged?: IntFieldUpdateOperationsInput | number
    lowStockThreshold?: IntFieldUpdateOperationsInput | number
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type GlobalInventoryUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    productId?: StringFieldUpdateOperationsInput | string
    totalAvailable?: IntFieldUpdateOperationsInput | number
    totalReserved?: IntFieldUpdateOperationsInput | number
    totalDamaged?: IntFieldUpdateOperationsInput | number
    lowStockThreshold?: IntFieldUpdateOperationsInput | number
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ProductPackagingUnitCreateInput = {
    id?: string
    unitType: $Enums.PackagingUnitType
    unitName: string
    quantityPerUnit: number
    createdAt?: Date | string
    product: ProductCreateNestedOneWithoutProductPackagingUnitsInput
    branchPackagedInventories?: BranchPackagedInventoryCreateNestedManyWithoutPackagingUnitInput
  }

  export type ProductPackagingUnitUncheckedCreateInput = {
    id?: string
    productId: string
    unitType: $Enums.PackagingUnitType
    unitName: string
    quantityPerUnit: number
    createdAt?: Date | string
    branchPackagedInventories?: BranchPackagedInventoryUncheckedCreateNestedManyWithoutPackagingUnitInput
  }

  export type ProductPackagingUnitUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    unitType?: EnumPackagingUnitTypeFieldUpdateOperationsInput | $Enums.PackagingUnitType
    unitName?: StringFieldUpdateOperationsInput | string
    quantityPerUnit?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    product?: ProductUpdateOneRequiredWithoutProductPackagingUnitsNestedInput
    branchPackagedInventories?: BranchPackagedInventoryUpdateManyWithoutPackagingUnitNestedInput
  }

  export type ProductPackagingUnitUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    productId?: StringFieldUpdateOperationsInput | string
    unitType?: EnumPackagingUnitTypeFieldUpdateOperationsInput | $Enums.PackagingUnitType
    unitName?: StringFieldUpdateOperationsInput | string
    quantityPerUnit?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    branchPackagedInventories?: BranchPackagedInventoryUncheckedUpdateManyWithoutPackagingUnitNestedInput
  }

  export type ProductPackagingUnitCreateManyInput = {
    id?: string
    productId: string
    unitType: $Enums.PackagingUnitType
    unitName: string
    quantityPerUnit: number
    createdAt?: Date | string
  }

  export type ProductPackagingUnitUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    unitType?: EnumPackagingUnitTypeFieldUpdateOperationsInput | $Enums.PackagingUnitType
    unitName?: StringFieldUpdateOperationsInput | string
    quantityPerUnit?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ProductPackagingUnitUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    productId?: StringFieldUpdateOperationsInput | string
    unitType?: EnumPackagingUnitTypeFieldUpdateOperationsInput | $Enums.PackagingUnitType
    unitName?: StringFieldUpdateOperationsInput | string
    quantityPerUnit?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type BranchPackagedInventoryCreateInput = {
    id?: string
    branchId: string
    productId: string
    quantity?: number
    updatedAt?: Date | string
    branchInventory: BranchInventoryCreateNestedOneWithoutPackagedInventoryInput
    packagingUnit: ProductPackagingUnitCreateNestedOneWithoutBranchPackagedInventoriesInput
  }

  export type BranchPackagedInventoryUncheckedCreateInput = {
    id?: string
    branchId: string
    productId: string
    packagingUnitId: string
    branchInventoryId: string
    quantity?: number
    updatedAt?: Date | string
  }

  export type BranchPackagedInventoryUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    branchId?: StringFieldUpdateOperationsInput | string
    productId?: StringFieldUpdateOperationsInput | string
    quantity?: IntFieldUpdateOperationsInput | number
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    branchInventory?: BranchInventoryUpdateOneRequiredWithoutPackagedInventoryNestedInput
    packagingUnit?: ProductPackagingUnitUpdateOneRequiredWithoutBranchPackagedInventoriesNestedInput
  }

  export type BranchPackagedInventoryUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    branchId?: StringFieldUpdateOperationsInput | string
    productId?: StringFieldUpdateOperationsInput | string
    packagingUnitId?: StringFieldUpdateOperationsInput | string
    branchInventoryId?: StringFieldUpdateOperationsInput | string
    quantity?: IntFieldUpdateOperationsInput | number
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type BranchPackagedInventoryCreateManyInput = {
    id?: string
    branchId: string
    productId: string
    packagingUnitId: string
    branchInventoryId: string
    quantity?: number
    updatedAt?: Date | string
  }

  export type BranchPackagedInventoryUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    branchId?: StringFieldUpdateOperationsInput | string
    productId?: StringFieldUpdateOperationsInput | string
    quantity?: IntFieldUpdateOperationsInput | number
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type BranchPackagedInventoryUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    branchId?: StringFieldUpdateOperationsInput | string
    productId?: StringFieldUpdateOperationsInput | string
    packagingUnitId?: StringFieldUpdateOperationsInput | string
    branchInventoryId?: StringFieldUpdateOperationsInput | string
    quantity?: IntFieldUpdateOperationsInput | number
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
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

  export type BranchInventoryListRelationFilter = {
    every?: BranchInventoryWhereInput
    some?: BranchInventoryWhereInput
    none?: BranchInventoryWhereInput
  }

  export type InventoryMovementListRelationFilter = {
    every?: InventoryMovementWhereInput
    some?: InventoryMovementWhereInput
    none?: InventoryMovementWhereInput
  }

  export type GlobalInventoryNullableScalarRelationFilter = {
    is?: GlobalInventoryWhereInput | null
    isNot?: GlobalInventoryWhereInput | null
  }

  export type ProductPackagingUnitListRelationFilter = {
    every?: ProductPackagingUnitWhereInput
    some?: ProductPackagingUnitWhereInput
    none?: ProductPackagingUnitWhereInput
  }

  export type SortOrderInput = {
    sort: SortOrder
    nulls?: NullsOrder
  }

  export type BranchInventoryOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type InventoryMovementOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type ProductPackagingUnitOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type ProductCountOrderByAggregateInput = {
    id?: SortOrder
    sku?: SortOrder
    name?: SortOrder
    description?: SortOrder
    status?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type ProductMaxOrderByAggregateInput = {
    id?: SortOrder
    sku?: SortOrder
    name?: SortOrder
    description?: SortOrder
    status?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type ProductMinOrderByAggregateInput = {
    id?: SortOrder
    sku?: SortOrder
    name?: SortOrder
    description?: SortOrder
    status?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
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

  export type ProductScalarRelationFilter = {
    is?: ProductWhereInput
    isNot?: ProductWhereInput
  }

  export type BranchPackagedInventoryListRelationFilter = {
    every?: BranchPackagedInventoryWhereInput
    some?: BranchPackagedInventoryWhereInput
    none?: BranchPackagedInventoryWhereInput
  }

  export type BranchPackagedInventoryOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type BranchInventoryBranchIdProductIdCompoundUniqueInput = {
    branchId: string
    productId: string
  }

  export type BranchInventoryCountOrderByAggregateInput = {
    id?: SortOrder
    branchId?: SortOrder
    productId?: SortOrder
    availableQuantity?: SortOrder
    reservedQuantity?: SortOrder
    lowStockThreshold?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type BranchInventoryAvgOrderByAggregateInput = {
    availableQuantity?: SortOrder
    reservedQuantity?: SortOrder
    lowStockThreshold?: SortOrder
  }

  export type BranchInventoryMaxOrderByAggregateInput = {
    id?: SortOrder
    branchId?: SortOrder
    productId?: SortOrder
    availableQuantity?: SortOrder
    reservedQuantity?: SortOrder
    lowStockThreshold?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type BranchInventoryMinOrderByAggregateInput = {
    id?: SortOrder
    branchId?: SortOrder
    productId?: SortOrder
    availableQuantity?: SortOrder
    reservedQuantity?: SortOrder
    lowStockThreshold?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type BranchInventorySumOrderByAggregateInput = {
    availableQuantity?: SortOrder
    reservedQuantity?: SortOrder
    lowStockThreshold?: SortOrder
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

  export type EnumInventoryMovementTypeFilter<$PrismaModel = never> = {
    equals?: $Enums.InventoryMovementType | EnumInventoryMovementTypeFieldRefInput<$PrismaModel>
    in?: $Enums.InventoryMovementType[] | ListEnumInventoryMovementTypeFieldRefInput<$PrismaModel>
    notIn?: $Enums.InventoryMovementType[] | ListEnumInventoryMovementTypeFieldRefInput<$PrismaModel>
    not?: NestedEnumInventoryMovementTypeFilter<$PrismaModel> | $Enums.InventoryMovementType
  }

  export type InventoryMovementCountOrderByAggregateInput = {
    id?: SortOrder
    branchId?: SortOrder
    productId?: SortOrder
    type?: SortOrder
    quantity?: SortOrder
    reason?: SortOrder
    performedBy?: SortOrder
    referenceId?: SortOrder
    createdAt?: SortOrder
  }

  export type InventoryMovementAvgOrderByAggregateInput = {
    quantity?: SortOrder
  }

  export type InventoryMovementMaxOrderByAggregateInput = {
    id?: SortOrder
    branchId?: SortOrder
    productId?: SortOrder
    type?: SortOrder
    quantity?: SortOrder
    reason?: SortOrder
    performedBy?: SortOrder
    referenceId?: SortOrder
    createdAt?: SortOrder
  }

  export type InventoryMovementMinOrderByAggregateInput = {
    id?: SortOrder
    branchId?: SortOrder
    productId?: SortOrder
    type?: SortOrder
    quantity?: SortOrder
    reason?: SortOrder
    performedBy?: SortOrder
    referenceId?: SortOrder
    createdAt?: SortOrder
  }

  export type InventoryMovementSumOrderByAggregateInput = {
    quantity?: SortOrder
  }

  export type EnumInventoryMovementTypeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.InventoryMovementType | EnumInventoryMovementTypeFieldRefInput<$PrismaModel>
    in?: $Enums.InventoryMovementType[] | ListEnumInventoryMovementTypeFieldRefInput<$PrismaModel>
    notIn?: $Enums.InventoryMovementType[] | ListEnumInventoryMovementTypeFieldRefInput<$PrismaModel>
    not?: NestedEnumInventoryMovementTypeWithAggregatesFilter<$PrismaModel> | $Enums.InventoryMovementType
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumInventoryMovementTypeFilter<$PrismaModel>
    _max?: NestedEnumInventoryMovementTypeFilter<$PrismaModel>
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
    branchId?: SortOrder
    productId?: SortOrder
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
    branchId?: SortOrder
    productId?: SortOrder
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
    branchId?: SortOrder
    productId?: SortOrder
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

  export type GlobalInventoryCountOrderByAggregateInput = {
    id?: SortOrder
    productId?: SortOrder
    totalAvailable?: SortOrder
    totalReserved?: SortOrder
    totalDamaged?: SortOrder
    lowStockThreshold?: SortOrder
    updatedAt?: SortOrder
  }

  export type GlobalInventoryAvgOrderByAggregateInput = {
    totalAvailable?: SortOrder
    totalReserved?: SortOrder
    totalDamaged?: SortOrder
    lowStockThreshold?: SortOrder
  }

  export type GlobalInventoryMaxOrderByAggregateInput = {
    id?: SortOrder
    productId?: SortOrder
    totalAvailable?: SortOrder
    totalReserved?: SortOrder
    totalDamaged?: SortOrder
    lowStockThreshold?: SortOrder
    updatedAt?: SortOrder
  }

  export type GlobalInventoryMinOrderByAggregateInput = {
    id?: SortOrder
    productId?: SortOrder
    totalAvailable?: SortOrder
    totalReserved?: SortOrder
    totalDamaged?: SortOrder
    lowStockThreshold?: SortOrder
    updatedAt?: SortOrder
  }

  export type GlobalInventorySumOrderByAggregateInput = {
    totalAvailable?: SortOrder
    totalReserved?: SortOrder
    totalDamaged?: SortOrder
    lowStockThreshold?: SortOrder
  }

  export type EnumPackagingUnitTypeFilter<$PrismaModel = never> = {
    equals?: $Enums.PackagingUnitType | EnumPackagingUnitTypeFieldRefInput<$PrismaModel>
    in?: $Enums.PackagingUnitType[] | ListEnumPackagingUnitTypeFieldRefInput<$PrismaModel>
    notIn?: $Enums.PackagingUnitType[] | ListEnumPackagingUnitTypeFieldRefInput<$PrismaModel>
    not?: NestedEnumPackagingUnitTypeFilter<$PrismaModel> | $Enums.PackagingUnitType
  }

  export type ProductPackagingUnitCountOrderByAggregateInput = {
    id?: SortOrder
    productId?: SortOrder
    unitType?: SortOrder
    unitName?: SortOrder
    quantityPerUnit?: SortOrder
    createdAt?: SortOrder
  }

  export type ProductPackagingUnitAvgOrderByAggregateInput = {
    quantityPerUnit?: SortOrder
  }

  export type ProductPackagingUnitMaxOrderByAggregateInput = {
    id?: SortOrder
    productId?: SortOrder
    unitType?: SortOrder
    unitName?: SortOrder
    quantityPerUnit?: SortOrder
    createdAt?: SortOrder
  }

  export type ProductPackagingUnitMinOrderByAggregateInput = {
    id?: SortOrder
    productId?: SortOrder
    unitType?: SortOrder
    unitName?: SortOrder
    quantityPerUnit?: SortOrder
    createdAt?: SortOrder
  }

  export type ProductPackagingUnitSumOrderByAggregateInput = {
    quantityPerUnit?: SortOrder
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

  export type BranchInventoryScalarRelationFilter = {
    is?: BranchInventoryWhereInput
    isNot?: BranchInventoryWhereInput
  }

  export type ProductPackagingUnitScalarRelationFilter = {
    is?: ProductPackagingUnitWhereInput
    isNot?: ProductPackagingUnitWhereInput
  }

  export type BranchPackagedInventoryBranchIdProductIdPackagingUnitIdCompoundUniqueInput = {
    branchId: string
    productId: string
    packagingUnitId: string
  }

  export type BranchPackagedInventoryCountOrderByAggregateInput = {
    id?: SortOrder
    branchId?: SortOrder
    productId?: SortOrder
    packagingUnitId?: SortOrder
    branchInventoryId?: SortOrder
    quantity?: SortOrder
    updatedAt?: SortOrder
  }

  export type BranchPackagedInventoryAvgOrderByAggregateInput = {
    quantity?: SortOrder
  }

  export type BranchPackagedInventoryMaxOrderByAggregateInput = {
    id?: SortOrder
    branchId?: SortOrder
    productId?: SortOrder
    packagingUnitId?: SortOrder
    branchInventoryId?: SortOrder
    quantity?: SortOrder
    updatedAt?: SortOrder
  }

  export type BranchPackagedInventoryMinOrderByAggregateInput = {
    id?: SortOrder
    branchId?: SortOrder
    productId?: SortOrder
    packagingUnitId?: SortOrder
    branchInventoryId?: SortOrder
    quantity?: SortOrder
    updatedAt?: SortOrder
  }

  export type BranchPackagedInventorySumOrderByAggregateInput = {
    quantity?: SortOrder
  }

  export type BranchInventoryCreateNestedManyWithoutProductInput = {
    create?: XOR<BranchInventoryCreateWithoutProductInput, BranchInventoryUncheckedCreateWithoutProductInput> | BranchInventoryCreateWithoutProductInput[] | BranchInventoryUncheckedCreateWithoutProductInput[]
    connectOrCreate?: BranchInventoryCreateOrConnectWithoutProductInput | BranchInventoryCreateOrConnectWithoutProductInput[]
    createMany?: BranchInventoryCreateManyProductInputEnvelope
    connect?: BranchInventoryWhereUniqueInput | BranchInventoryWhereUniqueInput[]
  }

  export type InventoryMovementCreateNestedManyWithoutProductInput = {
    create?: XOR<InventoryMovementCreateWithoutProductInput, InventoryMovementUncheckedCreateWithoutProductInput> | InventoryMovementCreateWithoutProductInput[] | InventoryMovementUncheckedCreateWithoutProductInput[]
    connectOrCreate?: InventoryMovementCreateOrConnectWithoutProductInput | InventoryMovementCreateOrConnectWithoutProductInput[]
    createMany?: InventoryMovementCreateManyProductInputEnvelope
    connect?: InventoryMovementWhereUniqueInput | InventoryMovementWhereUniqueInput[]
  }

  export type GlobalInventoryCreateNestedOneWithoutProductInput = {
    create?: XOR<GlobalInventoryCreateWithoutProductInput, GlobalInventoryUncheckedCreateWithoutProductInput>
    connectOrCreate?: GlobalInventoryCreateOrConnectWithoutProductInput
    connect?: GlobalInventoryWhereUniqueInput
  }

  export type ProductPackagingUnitCreateNestedManyWithoutProductInput = {
    create?: XOR<ProductPackagingUnitCreateWithoutProductInput, ProductPackagingUnitUncheckedCreateWithoutProductInput> | ProductPackagingUnitCreateWithoutProductInput[] | ProductPackagingUnitUncheckedCreateWithoutProductInput[]
    connectOrCreate?: ProductPackagingUnitCreateOrConnectWithoutProductInput | ProductPackagingUnitCreateOrConnectWithoutProductInput[]
    createMany?: ProductPackagingUnitCreateManyProductInputEnvelope
    connect?: ProductPackagingUnitWhereUniqueInput | ProductPackagingUnitWhereUniqueInput[]
  }

  export type BranchInventoryUncheckedCreateNestedManyWithoutProductInput = {
    create?: XOR<BranchInventoryCreateWithoutProductInput, BranchInventoryUncheckedCreateWithoutProductInput> | BranchInventoryCreateWithoutProductInput[] | BranchInventoryUncheckedCreateWithoutProductInput[]
    connectOrCreate?: BranchInventoryCreateOrConnectWithoutProductInput | BranchInventoryCreateOrConnectWithoutProductInput[]
    createMany?: BranchInventoryCreateManyProductInputEnvelope
    connect?: BranchInventoryWhereUniqueInput | BranchInventoryWhereUniqueInput[]
  }

  export type InventoryMovementUncheckedCreateNestedManyWithoutProductInput = {
    create?: XOR<InventoryMovementCreateWithoutProductInput, InventoryMovementUncheckedCreateWithoutProductInput> | InventoryMovementCreateWithoutProductInput[] | InventoryMovementUncheckedCreateWithoutProductInput[]
    connectOrCreate?: InventoryMovementCreateOrConnectWithoutProductInput | InventoryMovementCreateOrConnectWithoutProductInput[]
    createMany?: InventoryMovementCreateManyProductInputEnvelope
    connect?: InventoryMovementWhereUniqueInput | InventoryMovementWhereUniqueInput[]
  }

  export type GlobalInventoryUncheckedCreateNestedOneWithoutProductInput = {
    create?: XOR<GlobalInventoryCreateWithoutProductInput, GlobalInventoryUncheckedCreateWithoutProductInput>
    connectOrCreate?: GlobalInventoryCreateOrConnectWithoutProductInput
    connect?: GlobalInventoryWhereUniqueInput
  }

  export type ProductPackagingUnitUncheckedCreateNestedManyWithoutProductInput = {
    create?: XOR<ProductPackagingUnitCreateWithoutProductInput, ProductPackagingUnitUncheckedCreateWithoutProductInput> | ProductPackagingUnitCreateWithoutProductInput[] | ProductPackagingUnitUncheckedCreateWithoutProductInput[]
    connectOrCreate?: ProductPackagingUnitCreateOrConnectWithoutProductInput | ProductPackagingUnitCreateOrConnectWithoutProductInput[]
    createMany?: ProductPackagingUnitCreateManyProductInputEnvelope
    connect?: ProductPackagingUnitWhereUniqueInput | ProductPackagingUnitWhereUniqueInput[]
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

  export type DateTimeFieldUpdateOperationsInput = {
    set?: Date | string
  }

  export type BranchInventoryUpdateManyWithoutProductNestedInput = {
    create?: XOR<BranchInventoryCreateWithoutProductInput, BranchInventoryUncheckedCreateWithoutProductInput> | BranchInventoryCreateWithoutProductInput[] | BranchInventoryUncheckedCreateWithoutProductInput[]
    connectOrCreate?: BranchInventoryCreateOrConnectWithoutProductInput | BranchInventoryCreateOrConnectWithoutProductInput[]
    upsert?: BranchInventoryUpsertWithWhereUniqueWithoutProductInput | BranchInventoryUpsertWithWhereUniqueWithoutProductInput[]
    createMany?: BranchInventoryCreateManyProductInputEnvelope
    set?: BranchInventoryWhereUniqueInput | BranchInventoryWhereUniqueInput[]
    disconnect?: BranchInventoryWhereUniqueInput | BranchInventoryWhereUniqueInput[]
    delete?: BranchInventoryWhereUniqueInput | BranchInventoryWhereUniqueInput[]
    connect?: BranchInventoryWhereUniqueInput | BranchInventoryWhereUniqueInput[]
    update?: BranchInventoryUpdateWithWhereUniqueWithoutProductInput | BranchInventoryUpdateWithWhereUniqueWithoutProductInput[]
    updateMany?: BranchInventoryUpdateManyWithWhereWithoutProductInput | BranchInventoryUpdateManyWithWhereWithoutProductInput[]
    deleteMany?: BranchInventoryScalarWhereInput | BranchInventoryScalarWhereInput[]
  }

  export type InventoryMovementUpdateManyWithoutProductNestedInput = {
    create?: XOR<InventoryMovementCreateWithoutProductInput, InventoryMovementUncheckedCreateWithoutProductInput> | InventoryMovementCreateWithoutProductInput[] | InventoryMovementUncheckedCreateWithoutProductInput[]
    connectOrCreate?: InventoryMovementCreateOrConnectWithoutProductInput | InventoryMovementCreateOrConnectWithoutProductInput[]
    upsert?: InventoryMovementUpsertWithWhereUniqueWithoutProductInput | InventoryMovementUpsertWithWhereUniqueWithoutProductInput[]
    createMany?: InventoryMovementCreateManyProductInputEnvelope
    set?: InventoryMovementWhereUniqueInput | InventoryMovementWhereUniqueInput[]
    disconnect?: InventoryMovementWhereUniqueInput | InventoryMovementWhereUniqueInput[]
    delete?: InventoryMovementWhereUniqueInput | InventoryMovementWhereUniqueInput[]
    connect?: InventoryMovementWhereUniqueInput | InventoryMovementWhereUniqueInput[]
    update?: InventoryMovementUpdateWithWhereUniqueWithoutProductInput | InventoryMovementUpdateWithWhereUniqueWithoutProductInput[]
    updateMany?: InventoryMovementUpdateManyWithWhereWithoutProductInput | InventoryMovementUpdateManyWithWhereWithoutProductInput[]
    deleteMany?: InventoryMovementScalarWhereInput | InventoryMovementScalarWhereInput[]
  }

  export type GlobalInventoryUpdateOneWithoutProductNestedInput = {
    create?: XOR<GlobalInventoryCreateWithoutProductInput, GlobalInventoryUncheckedCreateWithoutProductInput>
    connectOrCreate?: GlobalInventoryCreateOrConnectWithoutProductInput
    upsert?: GlobalInventoryUpsertWithoutProductInput
    disconnect?: GlobalInventoryWhereInput | boolean
    delete?: GlobalInventoryWhereInput | boolean
    connect?: GlobalInventoryWhereUniqueInput
    update?: XOR<XOR<GlobalInventoryUpdateToOneWithWhereWithoutProductInput, GlobalInventoryUpdateWithoutProductInput>, GlobalInventoryUncheckedUpdateWithoutProductInput>
  }

  export type ProductPackagingUnitUpdateManyWithoutProductNestedInput = {
    create?: XOR<ProductPackagingUnitCreateWithoutProductInput, ProductPackagingUnitUncheckedCreateWithoutProductInput> | ProductPackagingUnitCreateWithoutProductInput[] | ProductPackagingUnitUncheckedCreateWithoutProductInput[]
    connectOrCreate?: ProductPackagingUnitCreateOrConnectWithoutProductInput | ProductPackagingUnitCreateOrConnectWithoutProductInput[]
    upsert?: ProductPackagingUnitUpsertWithWhereUniqueWithoutProductInput | ProductPackagingUnitUpsertWithWhereUniqueWithoutProductInput[]
    createMany?: ProductPackagingUnitCreateManyProductInputEnvelope
    set?: ProductPackagingUnitWhereUniqueInput | ProductPackagingUnitWhereUniqueInput[]
    disconnect?: ProductPackagingUnitWhereUniqueInput | ProductPackagingUnitWhereUniqueInput[]
    delete?: ProductPackagingUnitWhereUniqueInput | ProductPackagingUnitWhereUniqueInput[]
    connect?: ProductPackagingUnitWhereUniqueInput | ProductPackagingUnitWhereUniqueInput[]
    update?: ProductPackagingUnitUpdateWithWhereUniqueWithoutProductInput | ProductPackagingUnitUpdateWithWhereUniqueWithoutProductInput[]
    updateMany?: ProductPackagingUnitUpdateManyWithWhereWithoutProductInput | ProductPackagingUnitUpdateManyWithWhereWithoutProductInput[]
    deleteMany?: ProductPackagingUnitScalarWhereInput | ProductPackagingUnitScalarWhereInput[]
  }

  export type BranchInventoryUncheckedUpdateManyWithoutProductNestedInput = {
    create?: XOR<BranchInventoryCreateWithoutProductInput, BranchInventoryUncheckedCreateWithoutProductInput> | BranchInventoryCreateWithoutProductInput[] | BranchInventoryUncheckedCreateWithoutProductInput[]
    connectOrCreate?: BranchInventoryCreateOrConnectWithoutProductInput | BranchInventoryCreateOrConnectWithoutProductInput[]
    upsert?: BranchInventoryUpsertWithWhereUniqueWithoutProductInput | BranchInventoryUpsertWithWhereUniqueWithoutProductInput[]
    createMany?: BranchInventoryCreateManyProductInputEnvelope
    set?: BranchInventoryWhereUniqueInput | BranchInventoryWhereUniqueInput[]
    disconnect?: BranchInventoryWhereUniqueInput | BranchInventoryWhereUniqueInput[]
    delete?: BranchInventoryWhereUniqueInput | BranchInventoryWhereUniqueInput[]
    connect?: BranchInventoryWhereUniqueInput | BranchInventoryWhereUniqueInput[]
    update?: BranchInventoryUpdateWithWhereUniqueWithoutProductInput | BranchInventoryUpdateWithWhereUniqueWithoutProductInput[]
    updateMany?: BranchInventoryUpdateManyWithWhereWithoutProductInput | BranchInventoryUpdateManyWithWhereWithoutProductInput[]
    deleteMany?: BranchInventoryScalarWhereInput | BranchInventoryScalarWhereInput[]
  }

  export type InventoryMovementUncheckedUpdateManyWithoutProductNestedInput = {
    create?: XOR<InventoryMovementCreateWithoutProductInput, InventoryMovementUncheckedCreateWithoutProductInput> | InventoryMovementCreateWithoutProductInput[] | InventoryMovementUncheckedCreateWithoutProductInput[]
    connectOrCreate?: InventoryMovementCreateOrConnectWithoutProductInput | InventoryMovementCreateOrConnectWithoutProductInput[]
    upsert?: InventoryMovementUpsertWithWhereUniqueWithoutProductInput | InventoryMovementUpsertWithWhereUniqueWithoutProductInput[]
    createMany?: InventoryMovementCreateManyProductInputEnvelope
    set?: InventoryMovementWhereUniqueInput | InventoryMovementWhereUniqueInput[]
    disconnect?: InventoryMovementWhereUniqueInput | InventoryMovementWhereUniqueInput[]
    delete?: InventoryMovementWhereUniqueInput | InventoryMovementWhereUniqueInput[]
    connect?: InventoryMovementWhereUniqueInput | InventoryMovementWhereUniqueInput[]
    update?: InventoryMovementUpdateWithWhereUniqueWithoutProductInput | InventoryMovementUpdateWithWhereUniqueWithoutProductInput[]
    updateMany?: InventoryMovementUpdateManyWithWhereWithoutProductInput | InventoryMovementUpdateManyWithWhereWithoutProductInput[]
    deleteMany?: InventoryMovementScalarWhereInput | InventoryMovementScalarWhereInput[]
  }

  export type GlobalInventoryUncheckedUpdateOneWithoutProductNestedInput = {
    create?: XOR<GlobalInventoryCreateWithoutProductInput, GlobalInventoryUncheckedCreateWithoutProductInput>
    connectOrCreate?: GlobalInventoryCreateOrConnectWithoutProductInput
    upsert?: GlobalInventoryUpsertWithoutProductInput
    disconnect?: GlobalInventoryWhereInput | boolean
    delete?: GlobalInventoryWhereInput | boolean
    connect?: GlobalInventoryWhereUniqueInput
    update?: XOR<XOR<GlobalInventoryUpdateToOneWithWhereWithoutProductInput, GlobalInventoryUpdateWithoutProductInput>, GlobalInventoryUncheckedUpdateWithoutProductInput>
  }

  export type ProductPackagingUnitUncheckedUpdateManyWithoutProductNestedInput = {
    create?: XOR<ProductPackagingUnitCreateWithoutProductInput, ProductPackagingUnitUncheckedCreateWithoutProductInput> | ProductPackagingUnitCreateWithoutProductInput[] | ProductPackagingUnitUncheckedCreateWithoutProductInput[]
    connectOrCreate?: ProductPackagingUnitCreateOrConnectWithoutProductInput | ProductPackagingUnitCreateOrConnectWithoutProductInput[]
    upsert?: ProductPackagingUnitUpsertWithWhereUniqueWithoutProductInput | ProductPackagingUnitUpsertWithWhereUniqueWithoutProductInput[]
    createMany?: ProductPackagingUnitCreateManyProductInputEnvelope
    set?: ProductPackagingUnitWhereUniqueInput | ProductPackagingUnitWhereUniqueInput[]
    disconnect?: ProductPackagingUnitWhereUniqueInput | ProductPackagingUnitWhereUniqueInput[]
    delete?: ProductPackagingUnitWhereUniqueInput | ProductPackagingUnitWhereUniqueInput[]
    connect?: ProductPackagingUnitWhereUniqueInput | ProductPackagingUnitWhereUniqueInput[]
    update?: ProductPackagingUnitUpdateWithWhereUniqueWithoutProductInput | ProductPackagingUnitUpdateWithWhereUniqueWithoutProductInput[]
    updateMany?: ProductPackagingUnitUpdateManyWithWhereWithoutProductInput | ProductPackagingUnitUpdateManyWithWhereWithoutProductInput[]
    deleteMany?: ProductPackagingUnitScalarWhereInput | ProductPackagingUnitScalarWhereInput[]
  }

  export type ProductCreateNestedOneWithoutInventoryInput = {
    create?: XOR<ProductCreateWithoutInventoryInput, ProductUncheckedCreateWithoutInventoryInput>
    connectOrCreate?: ProductCreateOrConnectWithoutInventoryInput
    connect?: ProductWhereUniqueInput
  }

  export type BranchPackagedInventoryCreateNestedManyWithoutBranchInventoryInput = {
    create?: XOR<BranchPackagedInventoryCreateWithoutBranchInventoryInput, BranchPackagedInventoryUncheckedCreateWithoutBranchInventoryInput> | BranchPackagedInventoryCreateWithoutBranchInventoryInput[] | BranchPackagedInventoryUncheckedCreateWithoutBranchInventoryInput[]
    connectOrCreate?: BranchPackagedInventoryCreateOrConnectWithoutBranchInventoryInput | BranchPackagedInventoryCreateOrConnectWithoutBranchInventoryInput[]
    createMany?: BranchPackagedInventoryCreateManyBranchInventoryInputEnvelope
    connect?: BranchPackagedInventoryWhereUniqueInput | BranchPackagedInventoryWhereUniqueInput[]
  }

  export type BranchPackagedInventoryUncheckedCreateNestedManyWithoutBranchInventoryInput = {
    create?: XOR<BranchPackagedInventoryCreateWithoutBranchInventoryInput, BranchPackagedInventoryUncheckedCreateWithoutBranchInventoryInput> | BranchPackagedInventoryCreateWithoutBranchInventoryInput[] | BranchPackagedInventoryUncheckedCreateWithoutBranchInventoryInput[]
    connectOrCreate?: BranchPackagedInventoryCreateOrConnectWithoutBranchInventoryInput | BranchPackagedInventoryCreateOrConnectWithoutBranchInventoryInput[]
    createMany?: BranchPackagedInventoryCreateManyBranchInventoryInputEnvelope
    connect?: BranchPackagedInventoryWhereUniqueInput | BranchPackagedInventoryWhereUniqueInput[]
  }

  export type IntFieldUpdateOperationsInput = {
    set?: number
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type ProductUpdateOneRequiredWithoutInventoryNestedInput = {
    create?: XOR<ProductCreateWithoutInventoryInput, ProductUncheckedCreateWithoutInventoryInput>
    connectOrCreate?: ProductCreateOrConnectWithoutInventoryInput
    upsert?: ProductUpsertWithoutInventoryInput
    connect?: ProductWhereUniqueInput
    update?: XOR<XOR<ProductUpdateToOneWithWhereWithoutInventoryInput, ProductUpdateWithoutInventoryInput>, ProductUncheckedUpdateWithoutInventoryInput>
  }

  export type BranchPackagedInventoryUpdateManyWithoutBranchInventoryNestedInput = {
    create?: XOR<BranchPackagedInventoryCreateWithoutBranchInventoryInput, BranchPackagedInventoryUncheckedCreateWithoutBranchInventoryInput> | BranchPackagedInventoryCreateWithoutBranchInventoryInput[] | BranchPackagedInventoryUncheckedCreateWithoutBranchInventoryInput[]
    connectOrCreate?: BranchPackagedInventoryCreateOrConnectWithoutBranchInventoryInput | BranchPackagedInventoryCreateOrConnectWithoutBranchInventoryInput[]
    upsert?: BranchPackagedInventoryUpsertWithWhereUniqueWithoutBranchInventoryInput | BranchPackagedInventoryUpsertWithWhereUniqueWithoutBranchInventoryInput[]
    createMany?: BranchPackagedInventoryCreateManyBranchInventoryInputEnvelope
    set?: BranchPackagedInventoryWhereUniqueInput | BranchPackagedInventoryWhereUniqueInput[]
    disconnect?: BranchPackagedInventoryWhereUniqueInput | BranchPackagedInventoryWhereUniqueInput[]
    delete?: BranchPackagedInventoryWhereUniqueInput | BranchPackagedInventoryWhereUniqueInput[]
    connect?: BranchPackagedInventoryWhereUniqueInput | BranchPackagedInventoryWhereUniqueInput[]
    update?: BranchPackagedInventoryUpdateWithWhereUniqueWithoutBranchInventoryInput | BranchPackagedInventoryUpdateWithWhereUniqueWithoutBranchInventoryInput[]
    updateMany?: BranchPackagedInventoryUpdateManyWithWhereWithoutBranchInventoryInput | BranchPackagedInventoryUpdateManyWithWhereWithoutBranchInventoryInput[]
    deleteMany?: BranchPackagedInventoryScalarWhereInput | BranchPackagedInventoryScalarWhereInput[]
  }

  export type BranchPackagedInventoryUncheckedUpdateManyWithoutBranchInventoryNestedInput = {
    create?: XOR<BranchPackagedInventoryCreateWithoutBranchInventoryInput, BranchPackagedInventoryUncheckedCreateWithoutBranchInventoryInput> | BranchPackagedInventoryCreateWithoutBranchInventoryInput[] | BranchPackagedInventoryUncheckedCreateWithoutBranchInventoryInput[]
    connectOrCreate?: BranchPackagedInventoryCreateOrConnectWithoutBranchInventoryInput | BranchPackagedInventoryCreateOrConnectWithoutBranchInventoryInput[]
    upsert?: BranchPackagedInventoryUpsertWithWhereUniqueWithoutBranchInventoryInput | BranchPackagedInventoryUpsertWithWhereUniqueWithoutBranchInventoryInput[]
    createMany?: BranchPackagedInventoryCreateManyBranchInventoryInputEnvelope
    set?: BranchPackagedInventoryWhereUniqueInput | BranchPackagedInventoryWhereUniqueInput[]
    disconnect?: BranchPackagedInventoryWhereUniqueInput | BranchPackagedInventoryWhereUniqueInput[]
    delete?: BranchPackagedInventoryWhereUniqueInput | BranchPackagedInventoryWhereUniqueInput[]
    connect?: BranchPackagedInventoryWhereUniqueInput | BranchPackagedInventoryWhereUniqueInput[]
    update?: BranchPackagedInventoryUpdateWithWhereUniqueWithoutBranchInventoryInput | BranchPackagedInventoryUpdateWithWhereUniqueWithoutBranchInventoryInput[]
    updateMany?: BranchPackagedInventoryUpdateManyWithWhereWithoutBranchInventoryInput | BranchPackagedInventoryUpdateManyWithWhereWithoutBranchInventoryInput[]
    deleteMany?: BranchPackagedInventoryScalarWhereInput | BranchPackagedInventoryScalarWhereInput[]
  }

  export type ProductCreateNestedOneWithoutMovementsInput = {
    create?: XOR<ProductCreateWithoutMovementsInput, ProductUncheckedCreateWithoutMovementsInput>
    connectOrCreate?: ProductCreateOrConnectWithoutMovementsInput
    connect?: ProductWhereUniqueInput
  }

  export type EnumInventoryMovementTypeFieldUpdateOperationsInput = {
    set?: $Enums.InventoryMovementType
  }

  export type ProductUpdateOneRequiredWithoutMovementsNestedInput = {
    create?: XOR<ProductCreateWithoutMovementsInput, ProductUncheckedCreateWithoutMovementsInput>
    connectOrCreate?: ProductCreateOrConnectWithoutMovementsInput
    upsert?: ProductUpsertWithoutMovementsInput
    connect?: ProductWhereUniqueInput
    update?: XOR<XOR<ProductUpdateToOneWithWhereWithoutMovementsInput, ProductUpdateWithoutMovementsInput>, ProductUncheckedUpdateWithoutMovementsInput>
  }

  export type EnumReservationStatusFieldUpdateOperationsInput = {
    set?: $Enums.ReservationStatus
  }

  export type NullableDateTimeFieldUpdateOperationsInput = {
    set?: Date | string | null
  }

  export type ProductCreateNestedOneWithoutGlobalInventoryInput = {
    create?: XOR<ProductCreateWithoutGlobalInventoryInput, ProductUncheckedCreateWithoutGlobalInventoryInput>
    connectOrCreate?: ProductCreateOrConnectWithoutGlobalInventoryInput
    connect?: ProductWhereUniqueInput
  }

  export type ProductUpdateOneRequiredWithoutGlobalInventoryNestedInput = {
    create?: XOR<ProductCreateWithoutGlobalInventoryInput, ProductUncheckedCreateWithoutGlobalInventoryInput>
    connectOrCreate?: ProductCreateOrConnectWithoutGlobalInventoryInput
    upsert?: ProductUpsertWithoutGlobalInventoryInput
    connect?: ProductWhereUniqueInput
    update?: XOR<XOR<ProductUpdateToOneWithWhereWithoutGlobalInventoryInput, ProductUpdateWithoutGlobalInventoryInput>, ProductUncheckedUpdateWithoutGlobalInventoryInput>
  }

  export type ProductCreateNestedOneWithoutProductPackagingUnitsInput = {
    create?: XOR<ProductCreateWithoutProductPackagingUnitsInput, ProductUncheckedCreateWithoutProductPackagingUnitsInput>
    connectOrCreate?: ProductCreateOrConnectWithoutProductPackagingUnitsInput
    connect?: ProductWhereUniqueInput
  }

  export type BranchPackagedInventoryCreateNestedManyWithoutPackagingUnitInput = {
    create?: XOR<BranchPackagedInventoryCreateWithoutPackagingUnitInput, BranchPackagedInventoryUncheckedCreateWithoutPackagingUnitInput> | BranchPackagedInventoryCreateWithoutPackagingUnitInput[] | BranchPackagedInventoryUncheckedCreateWithoutPackagingUnitInput[]
    connectOrCreate?: BranchPackagedInventoryCreateOrConnectWithoutPackagingUnitInput | BranchPackagedInventoryCreateOrConnectWithoutPackagingUnitInput[]
    createMany?: BranchPackagedInventoryCreateManyPackagingUnitInputEnvelope
    connect?: BranchPackagedInventoryWhereUniqueInput | BranchPackagedInventoryWhereUniqueInput[]
  }

  export type BranchPackagedInventoryUncheckedCreateNestedManyWithoutPackagingUnitInput = {
    create?: XOR<BranchPackagedInventoryCreateWithoutPackagingUnitInput, BranchPackagedInventoryUncheckedCreateWithoutPackagingUnitInput> | BranchPackagedInventoryCreateWithoutPackagingUnitInput[] | BranchPackagedInventoryUncheckedCreateWithoutPackagingUnitInput[]
    connectOrCreate?: BranchPackagedInventoryCreateOrConnectWithoutPackagingUnitInput | BranchPackagedInventoryCreateOrConnectWithoutPackagingUnitInput[]
    createMany?: BranchPackagedInventoryCreateManyPackagingUnitInputEnvelope
    connect?: BranchPackagedInventoryWhereUniqueInput | BranchPackagedInventoryWhereUniqueInput[]
  }

  export type EnumPackagingUnitTypeFieldUpdateOperationsInput = {
    set?: $Enums.PackagingUnitType
  }

  export type ProductUpdateOneRequiredWithoutProductPackagingUnitsNestedInput = {
    create?: XOR<ProductCreateWithoutProductPackagingUnitsInput, ProductUncheckedCreateWithoutProductPackagingUnitsInput>
    connectOrCreate?: ProductCreateOrConnectWithoutProductPackagingUnitsInput
    upsert?: ProductUpsertWithoutProductPackagingUnitsInput
    connect?: ProductWhereUniqueInput
    update?: XOR<XOR<ProductUpdateToOneWithWhereWithoutProductPackagingUnitsInput, ProductUpdateWithoutProductPackagingUnitsInput>, ProductUncheckedUpdateWithoutProductPackagingUnitsInput>
  }

  export type BranchPackagedInventoryUpdateManyWithoutPackagingUnitNestedInput = {
    create?: XOR<BranchPackagedInventoryCreateWithoutPackagingUnitInput, BranchPackagedInventoryUncheckedCreateWithoutPackagingUnitInput> | BranchPackagedInventoryCreateWithoutPackagingUnitInput[] | BranchPackagedInventoryUncheckedCreateWithoutPackagingUnitInput[]
    connectOrCreate?: BranchPackagedInventoryCreateOrConnectWithoutPackagingUnitInput | BranchPackagedInventoryCreateOrConnectWithoutPackagingUnitInput[]
    upsert?: BranchPackagedInventoryUpsertWithWhereUniqueWithoutPackagingUnitInput | BranchPackagedInventoryUpsertWithWhereUniqueWithoutPackagingUnitInput[]
    createMany?: BranchPackagedInventoryCreateManyPackagingUnitInputEnvelope
    set?: BranchPackagedInventoryWhereUniqueInput | BranchPackagedInventoryWhereUniqueInput[]
    disconnect?: BranchPackagedInventoryWhereUniqueInput | BranchPackagedInventoryWhereUniqueInput[]
    delete?: BranchPackagedInventoryWhereUniqueInput | BranchPackagedInventoryWhereUniqueInput[]
    connect?: BranchPackagedInventoryWhereUniqueInput | BranchPackagedInventoryWhereUniqueInput[]
    update?: BranchPackagedInventoryUpdateWithWhereUniqueWithoutPackagingUnitInput | BranchPackagedInventoryUpdateWithWhereUniqueWithoutPackagingUnitInput[]
    updateMany?: BranchPackagedInventoryUpdateManyWithWhereWithoutPackagingUnitInput | BranchPackagedInventoryUpdateManyWithWhereWithoutPackagingUnitInput[]
    deleteMany?: BranchPackagedInventoryScalarWhereInput | BranchPackagedInventoryScalarWhereInput[]
  }

  export type BranchPackagedInventoryUncheckedUpdateManyWithoutPackagingUnitNestedInput = {
    create?: XOR<BranchPackagedInventoryCreateWithoutPackagingUnitInput, BranchPackagedInventoryUncheckedCreateWithoutPackagingUnitInput> | BranchPackagedInventoryCreateWithoutPackagingUnitInput[] | BranchPackagedInventoryUncheckedCreateWithoutPackagingUnitInput[]
    connectOrCreate?: BranchPackagedInventoryCreateOrConnectWithoutPackagingUnitInput | BranchPackagedInventoryCreateOrConnectWithoutPackagingUnitInput[]
    upsert?: BranchPackagedInventoryUpsertWithWhereUniqueWithoutPackagingUnitInput | BranchPackagedInventoryUpsertWithWhereUniqueWithoutPackagingUnitInput[]
    createMany?: BranchPackagedInventoryCreateManyPackagingUnitInputEnvelope
    set?: BranchPackagedInventoryWhereUniqueInput | BranchPackagedInventoryWhereUniqueInput[]
    disconnect?: BranchPackagedInventoryWhereUniqueInput | BranchPackagedInventoryWhereUniqueInput[]
    delete?: BranchPackagedInventoryWhereUniqueInput | BranchPackagedInventoryWhereUniqueInput[]
    connect?: BranchPackagedInventoryWhereUniqueInput | BranchPackagedInventoryWhereUniqueInput[]
    update?: BranchPackagedInventoryUpdateWithWhereUniqueWithoutPackagingUnitInput | BranchPackagedInventoryUpdateWithWhereUniqueWithoutPackagingUnitInput[]
    updateMany?: BranchPackagedInventoryUpdateManyWithWhereWithoutPackagingUnitInput | BranchPackagedInventoryUpdateManyWithWhereWithoutPackagingUnitInput[]
    deleteMany?: BranchPackagedInventoryScalarWhereInput | BranchPackagedInventoryScalarWhereInput[]
  }

  export type BranchInventoryCreateNestedOneWithoutPackagedInventoryInput = {
    create?: XOR<BranchInventoryCreateWithoutPackagedInventoryInput, BranchInventoryUncheckedCreateWithoutPackagedInventoryInput>
    connectOrCreate?: BranchInventoryCreateOrConnectWithoutPackagedInventoryInput
    connect?: BranchInventoryWhereUniqueInput
  }

  export type ProductPackagingUnitCreateNestedOneWithoutBranchPackagedInventoriesInput = {
    create?: XOR<ProductPackagingUnitCreateWithoutBranchPackagedInventoriesInput, ProductPackagingUnitUncheckedCreateWithoutBranchPackagedInventoriesInput>
    connectOrCreate?: ProductPackagingUnitCreateOrConnectWithoutBranchPackagedInventoriesInput
    connect?: ProductPackagingUnitWhereUniqueInput
  }

  export type BranchInventoryUpdateOneRequiredWithoutPackagedInventoryNestedInput = {
    create?: XOR<BranchInventoryCreateWithoutPackagedInventoryInput, BranchInventoryUncheckedCreateWithoutPackagedInventoryInput>
    connectOrCreate?: BranchInventoryCreateOrConnectWithoutPackagedInventoryInput
    upsert?: BranchInventoryUpsertWithoutPackagedInventoryInput
    connect?: BranchInventoryWhereUniqueInput
    update?: XOR<XOR<BranchInventoryUpdateToOneWithWhereWithoutPackagedInventoryInput, BranchInventoryUpdateWithoutPackagedInventoryInput>, BranchInventoryUncheckedUpdateWithoutPackagedInventoryInput>
  }

  export type ProductPackagingUnitUpdateOneRequiredWithoutBranchPackagedInventoriesNestedInput = {
    create?: XOR<ProductPackagingUnitCreateWithoutBranchPackagedInventoriesInput, ProductPackagingUnitUncheckedCreateWithoutBranchPackagedInventoriesInput>
    connectOrCreate?: ProductPackagingUnitCreateOrConnectWithoutBranchPackagedInventoriesInput
    upsert?: ProductPackagingUnitUpsertWithoutBranchPackagedInventoriesInput
    connect?: ProductPackagingUnitWhereUniqueInput
    update?: XOR<XOR<ProductPackagingUnitUpdateToOneWithWhereWithoutBranchPackagedInventoriesInput, ProductPackagingUnitUpdateWithoutBranchPackagedInventoriesInput>, ProductPackagingUnitUncheckedUpdateWithoutBranchPackagedInventoriesInput>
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

  export type NestedEnumProductStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.ProductStatus | EnumProductStatusFieldRefInput<$PrismaModel>
    in?: $Enums.ProductStatus[] | ListEnumProductStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.ProductStatus[] | ListEnumProductStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumProductStatusWithAggregatesFilter<$PrismaModel> | $Enums.ProductStatus
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumProductStatusFilter<$PrismaModel>
    _max?: NestedEnumProductStatusFilter<$PrismaModel>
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

  export type NestedEnumInventoryMovementTypeFilter<$PrismaModel = never> = {
    equals?: $Enums.InventoryMovementType | EnumInventoryMovementTypeFieldRefInput<$PrismaModel>
    in?: $Enums.InventoryMovementType[] | ListEnumInventoryMovementTypeFieldRefInput<$PrismaModel>
    notIn?: $Enums.InventoryMovementType[] | ListEnumInventoryMovementTypeFieldRefInput<$PrismaModel>
    not?: NestedEnumInventoryMovementTypeFilter<$PrismaModel> | $Enums.InventoryMovementType
  }

  export type NestedEnumInventoryMovementTypeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.InventoryMovementType | EnumInventoryMovementTypeFieldRefInput<$PrismaModel>
    in?: $Enums.InventoryMovementType[] | ListEnumInventoryMovementTypeFieldRefInput<$PrismaModel>
    notIn?: $Enums.InventoryMovementType[] | ListEnumInventoryMovementTypeFieldRefInput<$PrismaModel>
    not?: NestedEnumInventoryMovementTypeWithAggregatesFilter<$PrismaModel> | $Enums.InventoryMovementType
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumInventoryMovementTypeFilter<$PrismaModel>
    _max?: NestedEnumInventoryMovementTypeFilter<$PrismaModel>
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

  export type NestedEnumPackagingUnitTypeFilter<$PrismaModel = never> = {
    equals?: $Enums.PackagingUnitType | EnumPackagingUnitTypeFieldRefInput<$PrismaModel>
    in?: $Enums.PackagingUnitType[] | ListEnumPackagingUnitTypeFieldRefInput<$PrismaModel>
    notIn?: $Enums.PackagingUnitType[] | ListEnumPackagingUnitTypeFieldRefInput<$PrismaModel>
    not?: NestedEnumPackagingUnitTypeFilter<$PrismaModel> | $Enums.PackagingUnitType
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

  export type BranchInventoryCreateWithoutProductInput = {
    id?: string
    branchId: string
    availableQuantity?: number
    reservedQuantity?: number
    lowStockThreshold?: number
    createdAt?: Date | string
    updatedAt?: Date | string
    packagedInventory?: BranchPackagedInventoryCreateNestedManyWithoutBranchInventoryInput
  }

  export type BranchInventoryUncheckedCreateWithoutProductInput = {
    id?: string
    branchId: string
    availableQuantity?: number
    reservedQuantity?: number
    lowStockThreshold?: number
    createdAt?: Date | string
    updatedAt?: Date | string
    packagedInventory?: BranchPackagedInventoryUncheckedCreateNestedManyWithoutBranchInventoryInput
  }

  export type BranchInventoryCreateOrConnectWithoutProductInput = {
    where: BranchInventoryWhereUniqueInput
    create: XOR<BranchInventoryCreateWithoutProductInput, BranchInventoryUncheckedCreateWithoutProductInput>
  }

  export type BranchInventoryCreateManyProductInputEnvelope = {
    data: BranchInventoryCreateManyProductInput | BranchInventoryCreateManyProductInput[]
    skipDuplicates?: boolean
  }

  export type InventoryMovementCreateWithoutProductInput = {
    id?: string
    branchId: string
    type: $Enums.InventoryMovementType
    quantity: number
    reason?: string | null
    performedBy: string
    referenceId?: string | null
    createdAt?: Date | string
  }

  export type InventoryMovementUncheckedCreateWithoutProductInput = {
    id?: string
    branchId: string
    type: $Enums.InventoryMovementType
    quantity: number
    reason?: string | null
    performedBy: string
    referenceId?: string | null
    createdAt?: Date | string
  }

  export type InventoryMovementCreateOrConnectWithoutProductInput = {
    where: InventoryMovementWhereUniqueInput
    create: XOR<InventoryMovementCreateWithoutProductInput, InventoryMovementUncheckedCreateWithoutProductInput>
  }

  export type InventoryMovementCreateManyProductInputEnvelope = {
    data: InventoryMovementCreateManyProductInput | InventoryMovementCreateManyProductInput[]
    skipDuplicates?: boolean
  }

  export type GlobalInventoryCreateWithoutProductInput = {
    id?: string
    totalAvailable?: number
    totalReserved?: number
    totalDamaged?: number
    lowStockThreshold?: number
    updatedAt?: Date | string
  }

  export type GlobalInventoryUncheckedCreateWithoutProductInput = {
    id?: string
    totalAvailable?: number
    totalReserved?: number
    totalDamaged?: number
    lowStockThreshold?: number
    updatedAt?: Date | string
  }

  export type GlobalInventoryCreateOrConnectWithoutProductInput = {
    where: GlobalInventoryWhereUniqueInput
    create: XOR<GlobalInventoryCreateWithoutProductInput, GlobalInventoryUncheckedCreateWithoutProductInput>
  }

  export type ProductPackagingUnitCreateWithoutProductInput = {
    id?: string
    unitType: $Enums.PackagingUnitType
    unitName: string
    quantityPerUnit: number
    createdAt?: Date | string
    branchPackagedInventories?: BranchPackagedInventoryCreateNestedManyWithoutPackagingUnitInput
  }

  export type ProductPackagingUnitUncheckedCreateWithoutProductInput = {
    id?: string
    unitType: $Enums.PackagingUnitType
    unitName: string
    quantityPerUnit: number
    createdAt?: Date | string
    branchPackagedInventories?: BranchPackagedInventoryUncheckedCreateNestedManyWithoutPackagingUnitInput
  }

  export type ProductPackagingUnitCreateOrConnectWithoutProductInput = {
    where: ProductPackagingUnitWhereUniqueInput
    create: XOR<ProductPackagingUnitCreateWithoutProductInput, ProductPackagingUnitUncheckedCreateWithoutProductInput>
  }

  export type ProductPackagingUnitCreateManyProductInputEnvelope = {
    data: ProductPackagingUnitCreateManyProductInput | ProductPackagingUnitCreateManyProductInput[]
    skipDuplicates?: boolean
  }

  export type BranchInventoryUpsertWithWhereUniqueWithoutProductInput = {
    where: BranchInventoryWhereUniqueInput
    update: XOR<BranchInventoryUpdateWithoutProductInput, BranchInventoryUncheckedUpdateWithoutProductInput>
    create: XOR<BranchInventoryCreateWithoutProductInput, BranchInventoryUncheckedCreateWithoutProductInput>
  }

  export type BranchInventoryUpdateWithWhereUniqueWithoutProductInput = {
    where: BranchInventoryWhereUniqueInput
    data: XOR<BranchInventoryUpdateWithoutProductInput, BranchInventoryUncheckedUpdateWithoutProductInput>
  }

  export type BranchInventoryUpdateManyWithWhereWithoutProductInput = {
    where: BranchInventoryScalarWhereInput
    data: XOR<BranchInventoryUpdateManyMutationInput, BranchInventoryUncheckedUpdateManyWithoutProductInput>
  }

  export type BranchInventoryScalarWhereInput = {
    AND?: BranchInventoryScalarWhereInput | BranchInventoryScalarWhereInput[]
    OR?: BranchInventoryScalarWhereInput[]
    NOT?: BranchInventoryScalarWhereInput | BranchInventoryScalarWhereInput[]
    id?: UuidFilter<"BranchInventory"> | string
    branchId?: StringFilter<"BranchInventory"> | string
    productId?: UuidFilter<"BranchInventory"> | string
    availableQuantity?: IntFilter<"BranchInventory"> | number
    reservedQuantity?: IntFilter<"BranchInventory"> | number
    lowStockThreshold?: IntFilter<"BranchInventory"> | number
    createdAt?: DateTimeFilter<"BranchInventory"> | Date | string
    updatedAt?: DateTimeFilter<"BranchInventory"> | Date | string
  }

  export type InventoryMovementUpsertWithWhereUniqueWithoutProductInput = {
    where: InventoryMovementWhereUniqueInput
    update: XOR<InventoryMovementUpdateWithoutProductInput, InventoryMovementUncheckedUpdateWithoutProductInput>
    create: XOR<InventoryMovementCreateWithoutProductInput, InventoryMovementUncheckedCreateWithoutProductInput>
  }

  export type InventoryMovementUpdateWithWhereUniqueWithoutProductInput = {
    where: InventoryMovementWhereUniqueInput
    data: XOR<InventoryMovementUpdateWithoutProductInput, InventoryMovementUncheckedUpdateWithoutProductInput>
  }

  export type InventoryMovementUpdateManyWithWhereWithoutProductInput = {
    where: InventoryMovementScalarWhereInput
    data: XOR<InventoryMovementUpdateManyMutationInput, InventoryMovementUncheckedUpdateManyWithoutProductInput>
  }

  export type InventoryMovementScalarWhereInput = {
    AND?: InventoryMovementScalarWhereInput | InventoryMovementScalarWhereInput[]
    OR?: InventoryMovementScalarWhereInput[]
    NOT?: InventoryMovementScalarWhereInput | InventoryMovementScalarWhereInput[]
    id?: UuidFilter<"InventoryMovement"> | string
    branchId?: StringFilter<"InventoryMovement"> | string
    productId?: UuidFilter<"InventoryMovement"> | string
    type?: EnumInventoryMovementTypeFilter<"InventoryMovement"> | $Enums.InventoryMovementType
    quantity?: IntFilter<"InventoryMovement"> | number
    reason?: StringNullableFilter<"InventoryMovement"> | string | null
    performedBy?: StringFilter<"InventoryMovement"> | string
    referenceId?: StringNullableFilter<"InventoryMovement"> | string | null
    createdAt?: DateTimeFilter<"InventoryMovement"> | Date | string
  }

  export type GlobalInventoryUpsertWithoutProductInput = {
    update: XOR<GlobalInventoryUpdateWithoutProductInput, GlobalInventoryUncheckedUpdateWithoutProductInput>
    create: XOR<GlobalInventoryCreateWithoutProductInput, GlobalInventoryUncheckedCreateWithoutProductInput>
    where?: GlobalInventoryWhereInput
  }

  export type GlobalInventoryUpdateToOneWithWhereWithoutProductInput = {
    where?: GlobalInventoryWhereInput
    data: XOR<GlobalInventoryUpdateWithoutProductInput, GlobalInventoryUncheckedUpdateWithoutProductInput>
  }

  export type GlobalInventoryUpdateWithoutProductInput = {
    id?: StringFieldUpdateOperationsInput | string
    totalAvailable?: IntFieldUpdateOperationsInput | number
    totalReserved?: IntFieldUpdateOperationsInput | number
    totalDamaged?: IntFieldUpdateOperationsInput | number
    lowStockThreshold?: IntFieldUpdateOperationsInput | number
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type GlobalInventoryUncheckedUpdateWithoutProductInput = {
    id?: StringFieldUpdateOperationsInput | string
    totalAvailable?: IntFieldUpdateOperationsInput | number
    totalReserved?: IntFieldUpdateOperationsInput | number
    totalDamaged?: IntFieldUpdateOperationsInput | number
    lowStockThreshold?: IntFieldUpdateOperationsInput | number
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ProductPackagingUnitUpsertWithWhereUniqueWithoutProductInput = {
    where: ProductPackagingUnitWhereUniqueInput
    update: XOR<ProductPackagingUnitUpdateWithoutProductInput, ProductPackagingUnitUncheckedUpdateWithoutProductInput>
    create: XOR<ProductPackagingUnitCreateWithoutProductInput, ProductPackagingUnitUncheckedCreateWithoutProductInput>
  }

  export type ProductPackagingUnitUpdateWithWhereUniqueWithoutProductInput = {
    where: ProductPackagingUnitWhereUniqueInput
    data: XOR<ProductPackagingUnitUpdateWithoutProductInput, ProductPackagingUnitUncheckedUpdateWithoutProductInput>
  }

  export type ProductPackagingUnitUpdateManyWithWhereWithoutProductInput = {
    where: ProductPackagingUnitScalarWhereInput
    data: XOR<ProductPackagingUnitUpdateManyMutationInput, ProductPackagingUnitUncheckedUpdateManyWithoutProductInput>
  }

  export type ProductPackagingUnitScalarWhereInput = {
    AND?: ProductPackagingUnitScalarWhereInput | ProductPackagingUnitScalarWhereInput[]
    OR?: ProductPackagingUnitScalarWhereInput[]
    NOT?: ProductPackagingUnitScalarWhereInput | ProductPackagingUnitScalarWhereInput[]
    id?: UuidFilter<"ProductPackagingUnit"> | string
    productId?: UuidFilter<"ProductPackagingUnit"> | string
    unitType?: EnumPackagingUnitTypeFilter<"ProductPackagingUnit"> | $Enums.PackagingUnitType
    unitName?: StringFilter<"ProductPackagingUnit"> | string
    quantityPerUnit?: IntFilter<"ProductPackagingUnit"> | number
    createdAt?: DateTimeFilter<"ProductPackagingUnit"> | Date | string
  }

  export type ProductCreateWithoutInventoryInput = {
    id?: string
    sku: string
    name: string
    description?: string | null
    status?: $Enums.ProductStatus
    createdAt?: Date | string
    updatedAt?: Date | string
    movements?: InventoryMovementCreateNestedManyWithoutProductInput
    globalInventory?: GlobalInventoryCreateNestedOneWithoutProductInput
    productPackagingUnits?: ProductPackagingUnitCreateNestedManyWithoutProductInput
  }

  export type ProductUncheckedCreateWithoutInventoryInput = {
    id?: string
    sku: string
    name: string
    description?: string | null
    status?: $Enums.ProductStatus
    createdAt?: Date | string
    updatedAt?: Date | string
    movements?: InventoryMovementUncheckedCreateNestedManyWithoutProductInput
    globalInventory?: GlobalInventoryUncheckedCreateNestedOneWithoutProductInput
    productPackagingUnits?: ProductPackagingUnitUncheckedCreateNestedManyWithoutProductInput
  }

  export type ProductCreateOrConnectWithoutInventoryInput = {
    where: ProductWhereUniqueInput
    create: XOR<ProductCreateWithoutInventoryInput, ProductUncheckedCreateWithoutInventoryInput>
  }

  export type BranchPackagedInventoryCreateWithoutBranchInventoryInput = {
    id?: string
    branchId: string
    productId: string
    quantity?: number
    updatedAt?: Date | string
    packagingUnit: ProductPackagingUnitCreateNestedOneWithoutBranchPackagedInventoriesInput
  }

  export type BranchPackagedInventoryUncheckedCreateWithoutBranchInventoryInput = {
    id?: string
    branchId: string
    productId: string
    packagingUnitId: string
    quantity?: number
    updatedAt?: Date | string
  }

  export type BranchPackagedInventoryCreateOrConnectWithoutBranchInventoryInput = {
    where: BranchPackagedInventoryWhereUniqueInput
    create: XOR<BranchPackagedInventoryCreateWithoutBranchInventoryInput, BranchPackagedInventoryUncheckedCreateWithoutBranchInventoryInput>
  }

  export type BranchPackagedInventoryCreateManyBranchInventoryInputEnvelope = {
    data: BranchPackagedInventoryCreateManyBranchInventoryInput | BranchPackagedInventoryCreateManyBranchInventoryInput[]
    skipDuplicates?: boolean
  }

  export type ProductUpsertWithoutInventoryInput = {
    update: XOR<ProductUpdateWithoutInventoryInput, ProductUncheckedUpdateWithoutInventoryInput>
    create: XOR<ProductCreateWithoutInventoryInput, ProductUncheckedCreateWithoutInventoryInput>
    where?: ProductWhereInput
  }

  export type ProductUpdateToOneWithWhereWithoutInventoryInput = {
    where?: ProductWhereInput
    data: XOR<ProductUpdateWithoutInventoryInput, ProductUncheckedUpdateWithoutInventoryInput>
  }

  export type ProductUpdateWithoutInventoryInput = {
    id?: StringFieldUpdateOperationsInput | string
    sku?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumProductStatusFieldUpdateOperationsInput | $Enums.ProductStatus
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    movements?: InventoryMovementUpdateManyWithoutProductNestedInput
    globalInventory?: GlobalInventoryUpdateOneWithoutProductNestedInput
    productPackagingUnits?: ProductPackagingUnitUpdateManyWithoutProductNestedInput
  }

  export type ProductUncheckedUpdateWithoutInventoryInput = {
    id?: StringFieldUpdateOperationsInput | string
    sku?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumProductStatusFieldUpdateOperationsInput | $Enums.ProductStatus
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    movements?: InventoryMovementUncheckedUpdateManyWithoutProductNestedInput
    globalInventory?: GlobalInventoryUncheckedUpdateOneWithoutProductNestedInput
    productPackagingUnits?: ProductPackagingUnitUncheckedUpdateManyWithoutProductNestedInput
  }

  export type BranchPackagedInventoryUpsertWithWhereUniqueWithoutBranchInventoryInput = {
    where: BranchPackagedInventoryWhereUniqueInput
    update: XOR<BranchPackagedInventoryUpdateWithoutBranchInventoryInput, BranchPackagedInventoryUncheckedUpdateWithoutBranchInventoryInput>
    create: XOR<BranchPackagedInventoryCreateWithoutBranchInventoryInput, BranchPackagedInventoryUncheckedCreateWithoutBranchInventoryInput>
  }

  export type BranchPackagedInventoryUpdateWithWhereUniqueWithoutBranchInventoryInput = {
    where: BranchPackagedInventoryWhereUniqueInput
    data: XOR<BranchPackagedInventoryUpdateWithoutBranchInventoryInput, BranchPackagedInventoryUncheckedUpdateWithoutBranchInventoryInput>
  }

  export type BranchPackagedInventoryUpdateManyWithWhereWithoutBranchInventoryInput = {
    where: BranchPackagedInventoryScalarWhereInput
    data: XOR<BranchPackagedInventoryUpdateManyMutationInput, BranchPackagedInventoryUncheckedUpdateManyWithoutBranchInventoryInput>
  }

  export type BranchPackagedInventoryScalarWhereInput = {
    AND?: BranchPackagedInventoryScalarWhereInput | BranchPackagedInventoryScalarWhereInput[]
    OR?: BranchPackagedInventoryScalarWhereInput[]
    NOT?: BranchPackagedInventoryScalarWhereInput | BranchPackagedInventoryScalarWhereInput[]
    id?: UuidFilter<"BranchPackagedInventory"> | string
    branchId?: StringFilter<"BranchPackagedInventory"> | string
    productId?: UuidFilter<"BranchPackagedInventory"> | string
    packagingUnitId?: UuidFilter<"BranchPackagedInventory"> | string
    branchInventoryId?: UuidFilter<"BranchPackagedInventory"> | string
    quantity?: IntFilter<"BranchPackagedInventory"> | number
    updatedAt?: DateTimeFilter<"BranchPackagedInventory"> | Date | string
  }

  export type ProductCreateWithoutMovementsInput = {
    id?: string
    sku: string
    name: string
    description?: string | null
    status?: $Enums.ProductStatus
    createdAt?: Date | string
    updatedAt?: Date | string
    inventory?: BranchInventoryCreateNestedManyWithoutProductInput
    globalInventory?: GlobalInventoryCreateNestedOneWithoutProductInput
    productPackagingUnits?: ProductPackagingUnitCreateNestedManyWithoutProductInput
  }

  export type ProductUncheckedCreateWithoutMovementsInput = {
    id?: string
    sku: string
    name: string
    description?: string | null
    status?: $Enums.ProductStatus
    createdAt?: Date | string
    updatedAt?: Date | string
    inventory?: BranchInventoryUncheckedCreateNestedManyWithoutProductInput
    globalInventory?: GlobalInventoryUncheckedCreateNestedOneWithoutProductInput
    productPackagingUnits?: ProductPackagingUnitUncheckedCreateNestedManyWithoutProductInput
  }

  export type ProductCreateOrConnectWithoutMovementsInput = {
    where: ProductWhereUniqueInput
    create: XOR<ProductCreateWithoutMovementsInput, ProductUncheckedCreateWithoutMovementsInput>
  }

  export type ProductUpsertWithoutMovementsInput = {
    update: XOR<ProductUpdateWithoutMovementsInput, ProductUncheckedUpdateWithoutMovementsInput>
    create: XOR<ProductCreateWithoutMovementsInput, ProductUncheckedCreateWithoutMovementsInput>
    where?: ProductWhereInput
  }

  export type ProductUpdateToOneWithWhereWithoutMovementsInput = {
    where?: ProductWhereInput
    data: XOR<ProductUpdateWithoutMovementsInput, ProductUncheckedUpdateWithoutMovementsInput>
  }

  export type ProductUpdateWithoutMovementsInput = {
    id?: StringFieldUpdateOperationsInput | string
    sku?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumProductStatusFieldUpdateOperationsInput | $Enums.ProductStatus
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    inventory?: BranchInventoryUpdateManyWithoutProductNestedInput
    globalInventory?: GlobalInventoryUpdateOneWithoutProductNestedInput
    productPackagingUnits?: ProductPackagingUnitUpdateManyWithoutProductNestedInput
  }

  export type ProductUncheckedUpdateWithoutMovementsInput = {
    id?: StringFieldUpdateOperationsInput | string
    sku?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumProductStatusFieldUpdateOperationsInput | $Enums.ProductStatus
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    inventory?: BranchInventoryUncheckedUpdateManyWithoutProductNestedInput
    globalInventory?: GlobalInventoryUncheckedUpdateOneWithoutProductNestedInput
    productPackagingUnits?: ProductPackagingUnitUncheckedUpdateManyWithoutProductNestedInput
  }

  export type ProductCreateWithoutGlobalInventoryInput = {
    id?: string
    sku: string
    name: string
    description?: string | null
    status?: $Enums.ProductStatus
    createdAt?: Date | string
    updatedAt?: Date | string
    inventory?: BranchInventoryCreateNestedManyWithoutProductInput
    movements?: InventoryMovementCreateNestedManyWithoutProductInput
    productPackagingUnits?: ProductPackagingUnitCreateNestedManyWithoutProductInput
  }

  export type ProductUncheckedCreateWithoutGlobalInventoryInput = {
    id?: string
    sku: string
    name: string
    description?: string | null
    status?: $Enums.ProductStatus
    createdAt?: Date | string
    updatedAt?: Date | string
    inventory?: BranchInventoryUncheckedCreateNestedManyWithoutProductInput
    movements?: InventoryMovementUncheckedCreateNestedManyWithoutProductInput
    productPackagingUnits?: ProductPackagingUnitUncheckedCreateNestedManyWithoutProductInput
  }

  export type ProductCreateOrConnectWithoutGlobalInventoryInput = {
    where: ProductWhereUniqueInput
    create: XOR<ProductCreateWithoutGlobalInventoryInput, ProductUncheckedCreateWithoutGlobalInventoryInput>
  }

  export type ProductUpsertWithoutGlobalInventoryInput = {
    update: XOR<ProductUpdateWithoutGlobalInventoryInput, ProductUncheckedUpdateWithoutGlobalInventoryInput>
    create: XOR<ProductCreateWithoutGlobalInventoryInput, ProductUncheckedCreateWithoutGlobalInventoryInput>
    where?: ProductWhereInput
  }

  export type ProductUpdateToOneWithWhereWithoutGlobalInventoryInput = {
    where?: ProductWhereInput
    data: XOR<ProductUpdateWithoutGlobalInventoryInput, ProductUncheckedUpdateWithoutGlobalInventoryInput>
  }

  export type ProductUpdateWithoutGlobalInventoryInput = {
    id?: StringFieldUpdateOperationsInput | string
    sku?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumProductStatusFieldUpdateOperationsInput | $Enums.ProductStatus
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    inventory?: BranchInventoryUpdateManyWithoutProductNestedInput
    movements?: InventoryMovementUpdateManyWithoutProductNestedInput
    productPackagingUnits?: ProductPackagingUnitUpdateManyWithoutProductNestedInput
  }

  export type ProductUncheckedUpdateWithoutGlobalInventoryInput = {
    id?: StringFieldUpdateOperationsInput | string
    sku?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumProductStatusFieldUpdateOperationsInput | $Enums.ProductStatus
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    inventory?: BranchInventoryUncheckedUpdateManyWithoutProductNestedInput
    movements?: InventoryMovementUncheckedUpdateManyWithoutProductNestedInput
    productPackagingUnits?: ProductPackagingUnitUncheckedUpdateManyWithoutProductNestedInput
  }

  export type ProductCreateWithoutProductPackagingUnitsInput = {
    id?: string
    sku: string
    name: string
    description?: string | null
    status?: $Enums.ProductStatus
    createdAt?: Date | string
    updatedAt?: Date | string
    inventory?: BranchInventoryCreateNestedManyWithoutProductInput
    movements?: InventoryMovementCreateNestedManyWithoutProductInput
    globalInventory?: GlobalInventoryCreateNestedOneWithoutProductInput
  }

  export type ProductUncheckedCreateWithoutProductPackagingUnitsInput = {
    id?: string
    sku: string
    name: string
    description?: string | null
    status?: $Enums.ProductStatus
    createdAt?: Date | string
    updatedAt?: Date | string
    inventory?: BranchInventoryUncheckedCreateNestedManyWithoutProductInput
    movements?: InventoryMovementUncheckedCreateNestedManyWithoutProductInput
    globalInventory?: GlobalInventoryUncheckedCreateNestedOneWithoutProductInput
  }

  export type ProductCreateOrConnectWithoutProductPackagingUnitsInput = {
    where: ProductWhereUniqueInput
    create: XOR<ProductCreateWithoutProductPackagingUnitsInput, ProductUncheckedCreateWithoutProductPackagingUnitsInput>
  }

  export type BranchPackagedInventoryCreateWithoutPackagingUnitInput = {
    id?: string
    branchId: string
    productId: string
    quantity?: number
    updatedAt?: Date | string
    branchInventory: BranchInventoryCreateNestedOneWithoutPackagedInventoryInput
  }

  export type BranchPackagedInventoryUncheckedCreateWithoutPackagingUnitInput = {
    id?: string
    branchId: string
    productId: string
    branchInventoryId: string
    quantity?: number
    updatedAt?: Date | string
  }

  export type BranchPackagedInventoryCreateOrConnectWithoutPackagingUnitInput = {
    where: BranchPackagedInventoryWhereUniqueInput
    create: XOR<BranchPackagedInventoryCreateWithoutPackagingUnitInput, BranchPackagedInventoryUncheckedCreateWithoutPackagingUnitInput>
  }

  export type BranchPackagedInventoryCreateManyPackagingUnitInputEnvelope = {
    data: BranchPackagedInventoryCreateManyPackagingUnitInput | BranchPackagedInventoryCreateManyPackagingUnitInput[]
    skipDuplicates?: boolean
  }

  export type ProductUpsertWithoutProductPackagingUnitsInput = {
    update: XOR<ProductUpdateWithoutProductPackagingUnitsInput, ProductUncheckedUpdateWithoutProductPackagingUnitsInput>
    create: XOR<ProductCreateWithoutProductPackagingUnitsInput, ProductUncheckedCreateWithoutProductPackagingUnitsInput>
    where?: ProductWhereInput
  }

  export type ProductUpdateToOneWithWhereWithoutProductPackagingUnitsInput = {
    where?: ProductWhereInput
    data: XOR<ProductUpdateWithoutProductPackagingUnitsInput, ProductUncheckedUpdateWithoutProductPackagingUnitsInput>
  }

  export type ProductUpdateWithoutProductPackagingUnitsInput = {
    id?: StringFieldUpdateOperationsInput | string
    sku?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumProductStatusFieldUpdateOperationsInput | $Enums.ProductStatus
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    inventory?: BranchInventoryUpdateManyWithoutProductNestedInput
    movements?: InventoryMovementUpdateManyWithoutProductNestedInput
    globalInventory?: GlobalInventoryUpdateOneWithoutProductNestedInput
  }

  export type ProductUncheckedUpdateWithoutProductPackagingUnitsInput = {
    id?: StringFieldUpdateOperationsInput | string
    sku?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumProductStatusFieldUpdateOperationsInput | $Enums.ProductStatus
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    inventory?: BranchInventoryUncheckedUpdateManyWithoutProductNestedInput
    movements?: InventoryMovementUncheckedUpdateManyWithoutProductNestedInput
    globalInventory?: GlobalInventoryUncheckedUpdateOneWithoutProductNestedInput
  }

  export type BranchPackagedInventoryUpsertWithWhereUniqueWithoutPackagingUnitInput = {
    where: BranchPackagedInventoryWhereUniqueInput
    update: XOR<BranchPackagedInventoryUpdateWithoutPackagingUnitInput, BranchPackagedInventoryUncheckedUpdateWithoutPackagingUnitInput>
    create: XOR<BranchPackagedInventoryCreateWithoutPackagingUnitInput, BranchPackagedInventoryUncheckedCreateWithoutPackagingUnitInput>
  }

  export type BranchPackagedInventoryUpdateWithWhereUniqueWithoutPackagingUnitInput = {
    where: BranchPackagedInventoryWhereUniqueInput
    data: XOR<BranchPackagedInventoryUpdateWithoutPackagingUnitInput, BranchPackagedInventoryUncheckedUpdateWithoutPackagingUnitInput>
  }

  export type BranchPackagedInventoryUpdateManyWithWhereWithoutPackagingUnitInput = {
    where: BranchPackagedInventoryScalarWhereInput
    data: XOR<BranchPackagedInventoryUpdateManyMutationInput, BranchPackagedInventoryUncheckedUpdateManyWithoutPackagingUnitInput>
  }

  export type BranchInventoryCreateWithoutPackagedInventoryInput = {
    id?: string
    branchId: string
    availableQuantity?: number
    reservedQuantity?: number
    lowStockThreshold?: number
    createdAt?: Date | string
    updatedAt?: Date | string
    product: ProductCreateNestedOneWithoutInventoryInput
  }

  export type BranchInventoryUncheckedCreateWithoutPackagedInventoryInput = {
    id?: string
    branchId: string
    productId: string
    availableQuantity?: number
    reservedQuantity?: number
    lowStockThreshold?: number
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type BranchInventoryCreateOrConnectWithoutPackagedInventoryInput = {
    where: BranchInventoryWhereUniqueInput
    create: XOR<BranchInventoryCreateWithoutPackagedInventoryInput, BranchInventoryUncheckedCreateWithoutPackagedInventoryInput>
  }

  export type ProductPackagingUnitCreateWithoutBranchPackagedInventoriesInput = {
    id?: string
    unitType: $Enums.PackagingUnitType
    unitName: string
    quantityPerUnit: number
    createdAt?: Date | string
    product: ProductCreateNestedOneWithoutProductPackagingUnitsInput
  }

  export type ProductPackagingUnitUncheckedCreateWithoutBranchPackagedInventoriesInput = {
    id?: string
    productId: string
    unitType: $Enums.PackagingUnitType
    unitName: string
    quantityPerUnit: number
    createdAt?: Date | string
  }

  export type ProductPackagingUnitCreateOrConnectWithoutBranchPackagedInventoriesInput = {
    where: ProductPackagingUnitWhereUniqueInput
    create: XOR<ProductPackagingUnitCreateWithoutBranchPackagedInventoriesInput, ProductPackagingUnitUncheckedCreateWithoutBranchPackagedInventoriesInput>
  }

  export type BranchInventoryUpsertWithoutPackagedInventoryInput = {
    update: XOR<BranchInventoryUpdateWithoutPackagedInventoryInput, BranchInventoryUncheckedUpdateWithoutPackagedInventoryInput>
    create: XOR<BranchInventoryCreateWithoutPackagedInventoryInput, BranchInventoryUncheckedCreateWithoutPackagedInventoryInput>
    where?: BranchInventoryWhereInput
  }

  export type BranchInventoryUpdateToOneWithWhereWithoutPackagedInventoryInput = {
    where?: BranchInventoryWhereInput
    data: XOR<BranchInventoryUpdateWithoutPackagedInventoryInput, BranchInventoryUncheckedUpdateWithoutPackagedInventoryInput>
  }

  export type BranchInventoryUpdateWithoutPackagedInventoryInput = {
    id?: StringFieldUpdateOperationsInput | string
    branchId?: StringFieldUpdateOperationsInput | string
    availableQuantity?: IntFieldUpdateOperationsInput | number
    reservedQuantity?: IntFieldUpdateOperationsInput | number
    lowStockThreshold?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    product?: ProductUpdateOneRequiredWithoutInventoryNestedInput
  }

  export type BranchInventoryUncheckedUpdateWithoutPackagedInventoryInput = {
    id?: StringFieldUpdateOperationsInput | string
    branchId?: StringFieldUpdateOperationsInput | string
    productId?: StringFieldUpdateOperationsInput | string
    availableQuantity?: IntFieldUpdateOperationsInput | number
    reservedQuantity?: IntFieldUpdateOperationsInput | number
    lowStockThreshold?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ProductPackagingUnitUpsertWithoutBranchPackagedInventoriesInput = {
    update: XOR<ProductPackagingUnitUpdateWithoutBranchPackagedInventoriesInput, ProductPackagingUnitUncheckedUpdateWithoutBranchPackagedInventoriesInput>
    create: XOR<ProductPackagingUnitCreateWithoutBranchPackagedInventoriesInput, ProductPackagingUnitUncheckedCreateWithoutBranchPackagedInventoriesInput>
    where?: ProductPackagingUnitWhereInput
  }

  export type ProductPackagingUnitUpdateToOneWithWhereWithoutBranchPackagedInventoriesInput = {
    where?: ProductPackagingUnitWhereInput
    data: XOR<ProductPackagingUnitUpdateWithoutBranchPackagedInventoriesInput, ProductPackagingUnitUncheckedUpdateWithoutBranchPackagedInventoriesInput>
  }

  export type ProductPackagingUnitUpdateWithoutBranchPackagedInventoriesInput = {
    id?: StringFieldUpdateOperationsInput | string
    unitType?: EnumPackagingUnitTypeFieldUpdateOperationsInput | $Enums.PackagingUnitType
    unitName?: StringFieldUpdateOperationsInput | string
    quantityPerUnit?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    product?: ProductUpdateOneRequiredWithoutProductPackagingUnitsNestedInput
  }

  export type ProductPackagingUnitUncheckedUpdateWithoutBranchPackagedInventoriesInput = {
    id?: StringFieldUpdateOperationsInput | string
    productId?: StringFieldUpdateOperationsInput | string
    unitType?: EnumPackagingUnitTypeFieldUpdateOperationsInput | $Enums.PackagingUnitType
    unitName?: StringFieldUpdateOperationsInput | string
    quantityPerUnit?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type BranchInventoryCreateManyProductInput = {
    id?: string
    branchId: string
    availableQuantity?: number
    reservedQuantity?: number
    lowStockThreshold?: number
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type InventoryMovementCreateManyProductInput = {
    id?: string
    branchId: string
    type: $Enums.InventoryMovementType
    quantity: number
    reason?: string | null
    performedBy: string
    referenceId?: string | null
    createdAt?: Date | string
  }

  export type ProductPackagingUnitCreateManyProductInput = {
    id?: string
    unitType: $Enums.PackagingUnitType
    unitName: string
    quantityPerUnit: number
    createdAt?: Date | string
  }

  export type BranchInventoryUpdateWithoutProductInput = {
    id?: StringFieldUpdateOperationsInput | string
    branchId?: StringFieldUpdateOperationsInput | string
    availableQuantity?: IntFieldUpdateOperationsInput | number
    reservedQuantity?: IntFieldUpdateOperationsInput | number
    lowStockThreshold?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    packagedInventory?: BranchPackagedInventoryUpdateManyWithoutBranchInventoryNestedInput
  }

  export type BranchInventoryUncheckedUpdateWithoutProductInput = {
    id?: StringFieldUpdateOperationsInput | string
    branchId?: StringFieldUpdateOperationsInput | string
    availableQuantity?: IntFieldUpdateOperationsInput | number
    reservedQuantity?: IntFieldUpdateOperationsInput | number
    lowStockThreshold?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    packagedInventory?: BranchPackagedInventoryUncheckedUpdateManyWithoutBranchInventoryNestedInput
  }

  export type BranchInventoryUncheckedUpdateManyWithoutProductInput = {
    id?: StringFieldUpdateOperationsInput | string
    branchId?: StringFieldUpdateOperationsInput | string
    availableQuantity?: IntFieldUpdateOperationsInput | number
    reservedQuantity?: IntFieldUpdateOperationsInput | number
    lowStockThreshold?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type InventoryMovementUpdateWithoutProductInput = {
    id?: StringFieldUpdateOperationsInput | string
    branchId?: StringFieldUpdateOperationsInput | string
    type?: EnumInventoryMovementTypeFieldUpdateOperationsInput | $Enums.InventoryMovementType
    quantity?: IntFieldUpdateOperationsInput | number
    reason?: NullableStringFieldUpdateOperationsInput | string | null
    performedBy?: StringFieldUpdateOperationsInput | string
    referenceId?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type InventoryMovementUncheckedUpdateWithoutProductInput = {
    id?: StringFieldUpdateOperationsInput | string
    branchId?: StringFieldUpdateOperationsInput | string
    type?: EnumInventoryMovementTypeFieldUpdateOperationsInput | $Enums.InventoryMovementType
    quantity?: IntFieldUpdateOperationsInput | number
    reason?: NullableStringFieldUpdateOperationsInput | string | null
    performedBy?: StringFieldUpdateOperationsInput | string
    referenceId?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type InventoryMovementUncheckedUpdateManyWithoutProductInput = {
    id?: StringFieldUpdateOperationsInput | string
    branchId?: StringFieldUpdateOperationsInput | string
    type?: EnumInventoryMovementTypeFieldUpdateOperationsInput | $Enums.InventoryMovementType
    quantity?: IntFieldUpdateOperationsInput | number
    reason?: NullableStringFieldUpdateOperationsInput | string | null
    performedBy?: StringFieldUpdateOperationsInput | string
    referenceId?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ProductPackagingUnitUpdateWithoutProductInput = {
    id?: StringFieldUpdateOperationsInput | string
    unitType?: EnumPackagingUnitTypeFieldUpdateOperationsInput | $Enums.PackagingUnitType
    unitName?: StringFieldUpdateOperationsInput | string
    quantityPerUnit?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    branchPackagedInventories?: BranchPackagedInventoryUpdateManyWithoutPackagingUnitNestedInput
  }

  export type ProductPackagingUnitUncheckedUpdateWithoutProductInput = {
    id?: StringFieldUpdateOperationsInput | string
    unitType?: EnumPackagingUnitTypeFieldUpdateOperationsInput | $Enums.PackagingUnitType
    unitName?: StringFieldUpdateOperationsInput | string
    quantityPerUnit?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    branchPackagedInventories?: BranchPackagedInventoryUncheckedUpdateManyWithoutPackagingUnitNestedInput
  }

  export type ProductPackagingUnitUncheckedUpdateManyWithoutProductInput = {
    id?: StringFieldUpdateOperationsInput | string
    unitType?: EnumPackagingUnitTypeFieldUpdateOperationsInput | $Enums.PackagingUnitType
    unitName?: StringFieldUpdateOperationsInput | string
    quantityPerUnit?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type BranchPackagedInventoryCreateManyBranchInventoryInput = {
    id?: string
    branchId: string
    productId: string
    packagingUnitId: string
    quantity?: number
    updatedAt?: Date | string
  }

  export type BranchPackagedInventoryUpdateWithoutBranchInventoryInput = {
    id?: StringFieldUpdateOperationsInput | string
    branchId?: StringFieldUpdateOperationsInput | string
    productId?: StringFieldUpdateOperationsInput | string
    quantity?: IntFieldUpdateOperationsInput | number
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    packagingUnit?: ProductPackagingUnitUpdateOneRequiredWithoutBranchPackagedInventoriesNestedInput
  }

  export type BranchPackagedInventoryUncheckedUpdateWithoutBranchInventoryInput = {
    id?: StringFieldUpdateOperationsInput | string
    branchId?: StringFieldUpdateOperationsInput | string
    productId?: StringFieldUpdateOperationsInput | string
    packagingUnitId?: StringFieldUpdateOperationsInput | string
    quantity?: IntFieldUpdateOperationsInput | number
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type BranchPackagedInventoryUncheckedUpdateManyWithoutBranchInventoryInput = {
    id?: StringFieldUpdateOperationsInput | string
    branchId?: StringFieldUpdateOperationsInput | string
    productId?: StringFieldUpdateOperationsInput | string
    packagingUnitId?: StringFieldUpdateOperationsInput | string
    quantity?: IntFieldUpdateOperationsInput | number
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type BranchPackagedInventoryCreateManyPackagingUnitInput = {
    id?: string
    branchId: string
    productId: string
    branchInventoryId: string
    quantity?: number
    updatedAt?: Date | string
  }

  export type BranchPackagedInventoryUpdateWithoutPackagingUnitInput = {
    id?: StringFieldUpdateOperationsInput | string
    branchId?: StringFieldUpdateOperationsInput | string
    productId?: StringFieldUpdateOperationsInput | string
    quantity?: IntFieldUpdateOperationsInput | number
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    branchInventory?: BranchInventoryUpdateOneRequiredWithoutPackagedInventoryNestedInput
  }

  export type BranchPackagedInventoryUncheckedUpdateWithoutPackagingUnitInput = {
    id?: StringFieldUpdateOperationsInput | string
    branchId?: StringFieldUpdateOperationsInput | string
    productId?: StringFieldUpdateOperationsInput | string
    branchInventoryId?: StringFieldUpdateOperationsInput | string
    quantity?: IntFieldUpdateOperationsInput | number
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type BranchPackagedInventoryUncheckedUpdateManyWithoutPackagingUnitInput = {
    id?: StringFieldUpdateOperationsInput | string
    branchId?: StringFieldUpdateOperationsInput | string
    productId?: StringFieldUpdateOperationsInput | string
    branchInventoryId?: StringFieldUpdateOperationsInput | string
    quantity?: IntFieldUpdateOperationsInput | number
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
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