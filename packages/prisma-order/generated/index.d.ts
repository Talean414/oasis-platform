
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
 * Model Order
 * 
 */
export type Order = $Result.DefaultSelection<Prisma.$OrderPayload>
/**
 * Model OrderItem
 * 
 */
export type OrderItem = $Result.DefaultSelection<Prisma.$OrderItemPayload>
/**
 * Model OrderPayment
 * 
 */
export type OrderPayment = $Result.DefaultSelection<Prisma.$OrderPaymentPayload>
/**
 * Model OrderApproval
 * 
 */
export type OrderApproval = $Result.DefaultSelection<Prisma.$OrderApprovalPayload>
/**
 * Model OrderDiscount
 * 
 */
export type OrderDiscount = $Result.DefaultSelection<Prisma.$OrderDiscountPayload>
/**
 * Model BranchDiscountThreshold
 * 
 */
export type BranchDiscountThreshold = $Result.DefaultSelection<Prisma.$BranchDiscountThresholdPayload>

/**
 * Enums
 */
export namespace $Enums {
  export const OrderType: {
  WHOLESALE: 'WHOLESALE',
  RETAIL: 'RETAIL'
};

export type OrderType = (typeof OrderType)[keyof typeof OrderType]


export const PaymentMethod: {
  CASH: 'CASH',
  MPESA: 'MPESA'
};

export type PaymentMethod = (typeof PaymentMethod)[keyof typeof PaymentMethod]


export const OrderStatus: {
  PENDING: 'PENDING',
  ON_HOLD: 'ON_HOLD',
  APPROVED: 'APPROVED',
  REJECTED: 'REJECTED',
  COMPLETED: 'COMPLETED',
  CANCELLED: 'CANCELLED'
};

export type OrderStatus = (typeof OrderStatus)[keyof typeof OrderStatus]


export const DiscountScope: {
  LINE: 'LINE',
  ORDER: 'ORDER'
};

export type DiscountScope = (typeof DiscountScope)[keyof typeof DiscountScope]


export const DiscountKind: {
  PERCENT: 'PERCENT',
  AMOUNT: 'AMOUNT'
};

export type DiscountKind = (typeof DiscountKind)[keyof typeof DiscountKind]


export const DiscountStatus: {
  PENDING: 'PENDING',
  APPROVED: 'APPROVED',
  REJECTED: 'REJECTED'
};

export type DiscountStatus = (typeof DiscountStatus)[keyof typeof DiscountStatus]

}

export type OrderType = $Enums.OrderType

export const OrderType: typeof $Enums.OrderType

export type PaymentMethod = $Enums.PaymentMethod

export const PaymentMethod: typeof $Enums.PaymentMethod

export type OrderStatus = $Enums.OrderStatus

export const OrderStatus: typeof $Enums.OrderStatus

export type DiscountScope = $Enums.DiscountScope

export const DiscountScope: typeof $Enums.DiscountScope

export type DiscountKind = $Enums.DiscountKind

export const DiscountKind: typeof $Enums.DiscountKind

export type DiscountStatus = $Enums.DiscountStatus

export const DiscountStatus: typeof $Enums.DiscountStatus

/**
 * ##  Prisma Client ʲˢ
 *
 * Type-safe database client for TypeScript & Node.js
 * @example
 * ```
 * const prisma = new PrismaClient({
 *   adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL })
 * })
 * // Fetch zero or more Orders
 * const orders = await prisma.order.findMany()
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
   * // Fetch zero or more Orders
   * const orders = await prisma.order.findMany()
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
   * `prisma.order`: Exposes CRUD operations for the **Order** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Orders
    * const orders = await prisma.order.findMany()
    * ```
    */
  get order(): Prisma.OrderDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.orderItem`: Exposes CRUD operations for the **OrderItem** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more OrderItems
    * const orderItems = await prisma.orderItem.findMany()
    * ```
    */
  get orderItem(): Prisma.OrderItemDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.orderPayment`: Exposes CRUD operations for the **OrderPayment** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more OrderPayments
    * const orderPayments = await prisma.orderPayment.findMany()
    * ```
    */
  get orderPayment(): Prisma.OrderPaymentDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.orderApproval`: Exposes CRUD operations for the **OrderApproval** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more OrderApprovals
    * const orderApprovals = await prisma.orderApproval.findMany()
    * ```
    */
  get orderApproval(): Prisma.OrderApprovalDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.orderDiscount`: Exposes CRUD operations for the **OrderDiscount** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more OrderDiscounts
    * const orderDiscounts = await prisma.orderDiscount.findMany()
    * ```
    */
  get orderDiscount(): Prisma.OrderDiscountDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.branchDiscountThreshold`: Exposes CRUD operations for the **BranchDiscountThreshold** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more BranchDiscountThresholds
    * const branchDiscountThresholds = await prisma.branchDiscountThreshold.findMany()
    * ```
    */
  get branchDiscountThreshold(): Prisma.BranchDiscountThresholdDelegate<ExtArgs, ClientOptions>;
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
    Order: 'Order',
    OrderItem: 'OrderItem',
    OrderPayment: 'OrderPayment',
    OrderApproval: 'OrderApproval',
    OrderDiscount: 'OrderDiscount',
    BranchDiscountThreshold: 'BranchDiscountThreshold'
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
      modelProps: "order" | "orderItem" | "orderPayment" | "orderApproval" | "orderDiscount" | "branchDiscountThreshold"
      txIsolationLevel: Prisma.TransactionIsolationLevel
    }
    model: {
      Order: {
        payload: Prisma.$OrderPayload<ExtArgs>
        fields: Prisma.OrderFieldRefs
        operations: {
          findUnique: {
            args: Prisma.OrderFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OrderPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.OrderFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OrderPayload>
          }
          findFirst: {
            args: Prisma.OrderFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OrderPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.OrderFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OrderPayload>
          }
          findMany: {
            args: Prisma.OrderFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OrderPayload>[]
          }
          create: {
            args: Prisma.OrderCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OrderPayload>
          }
          createMany: {
            args: Prisma.OrderCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.OrderCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OrderPayload>[]
          }
          delete: {
            args: Prisma.OrderDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OrderPayload>
          }
          update: {
            args: Prisma.OrderUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OrderPayload>
          }
          deleteMany: {
            args: Prisma.OrderDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.OrderUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.OrderUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OrderPayload>[]
          }
          upsert: {
            args: Prisma.OrderUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OrderPayload>
          }
          aggregate: {
            args: Prisma.OrderAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateOrder>
          }
          groupBy: {
            args: Prisma.OrderGroupByArgs<ExtArgs>
            result: $Utils.Optional<OrderGroupByOutputType>[]
          }
          count: {
            args: Prisma.OrderCountArgs<ExtArgs>
            result: $Utils.Optional<OrderCountAggregateOutputType> | number
          }
        }
      }
      OrderItem: {
        payload: Prisma.$OrderItemPayload<ExtArgs>
        fields: Prisma.OrderItemFieldRefs
        operations: {
          findUnique: {
            args: Prisma.OrderItemFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OrderItemPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.OrderItemFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OrderItemPayload>
          }
          findFirst: {
            args: Prisma.OrderItemFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OrderItemPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.OrderItemFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OrderItemPayload>
          }
          findMany: {
            args: Prisma.OrderItemFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OrderItemPayload>[]
          }
          create: {
            args: Prisma.OrderItemCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OrderItemPayload>
          }
          createMany: {
            args: Prisma.OrderItemCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.OrderItemCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OrderItemPayload>[]
          }
          delete: {
            args: Prisma.OrderItemDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OrderItemPayload>
          }
          update: {
            args: Prisma.OrderItemUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OrderItemPayload>
          }
          deleteMany: {
            args: Prisma.OrderItemDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.OrderItemUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.OrderItemUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OrderItemPayload>[]
          }
          upsert: {
            args: Prisma.OrderItemUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OrderItemPayload>
          }
          aggregate: {
            args: Prisma.OrderItemAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateOrderItem>
          }
          groupBy: {
            args: Prisma.OrderItemGroupByArgs<ExtArgs>
            result: $Utils.Optional<OrderItemGroupByOutputType>[]
          }
          count: {
            args: Prisma.OrderItemCountArgs<ExtArgs>
            result: $Utils.Optional<OrderItemCountAggregateOutputType> | number
          }
        }
      }
      OrderPayment: {
        payload: Prisma.$OrderPaymentPayload<ExtArgs>
        fields: Prisma.OrderPaymentFieldRefs
        operations: {
          findUnique: {
            args: Prisma.OrderPaymentFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OrderPaymentPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.OrderPaymentFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OrderPaymentPayload>
          }
          findFirst: {
            args: Prisma.OrderPaymentFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OrderPaymentPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.OrderPaymentFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OrderPaymentPayload>
          }
          findMany: {
            args: Prisma.OrderPaymentFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OrderPaymentPayload>[]
          }
          create: {
            args: Prisma.OrderPaymentCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OrderPaymentPayload>
          }
          createMany: {
            args: Prisma.OrderPaymentCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.OrderPaymentCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OrderPaymentPayload>[]
          }
          delete: {
            args: Prisma.OrderPaymentDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OrderPaymentPayload>
          }
          update: {
            args: Prisma.OrderPaymentUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OrderPaymentPayload>
          }
          deleteMany: {
            args: Prisma.OrderPaymentDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.OrderPaymentUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.OrderPaymentUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OrderPaymentPayload>[]
          }
          upsert: {
            args: Prisma.OrderPaymentUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OrderPaymentPayload>
          }
          aggregate: {
            args: Prisma.OrderPaymentAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateOrderPayment>
          }
          groupBy: {
            args: Prisma.OrderPaymentGroupByArgs<ExtArgs>
            result: $Utils.Optional<OrderPaymentGroupByOutputType>[]
          }
          count: {
            args: Prisma.OrderPaymentCountArgs<ExtArgs>
            result: $Utils.Optional<OrderPaymentCountAggregateOutputType> | number
          }
        }
      }
      OrderApproval: {
        payload: Prisma.$OrderApprovalPayload<ExtArgs>
        fields: Prisma.OrderApprovalFieldRefs
        operations: {
          findUnique: {
            args: Prisma.OrderApprovalFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OrderApprovalPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.OrderApprovalFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OrderApprovalPayload>
          }
          findFirst: {
            args: Prisma.OrderApprovalFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OrderApprovalPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.OrderApprovalFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OrderApprovalPayload>
          }
          findMany: {
            args: Prisma.OrderApprovalFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OrderApprovalPayload>[]
          }
          create: {
            args: Prisma.OrderApprovalCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OrderApprovalPayload>
          }
          createMany: {
            args: Prisma.OrderApprovalCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.OrderApprovalCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OrderApprovalPayload>[]
          }
          delete: {
            args: Prisma.OrderApprovalDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OrderApprovalPayload>
          }
          update: {
            args: Prisma.OrderApprovalUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OrderApprovalPayload>
          }
          deleteMany: {
            args: Prisma.OrderApprovalDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.OrderApprovalUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.OrderApprovalUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OrderApprovalPayload>[]
          }
          upsert: {
            args: Prisma.OrderApprovalUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OrderApprovalPayload>
          }
          aggregate: {
            args: Prisma.OrderApprovalAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateOrderApproval>
          }
          groupBy: {
            args: Prisma.OrderApprovalGroupByArgs<ExtArgs>
            result: $Utils.Optional<OrderApprovalGroupByOutputType>[]
          }
          count: {
            args: Prisma.OrderApprovalCountArgs<ExtArgs>
            result: $Utils.Optional<OrderApprovalCountAggregateOutputType> | number
          }
        }
      }
      OrderDiscount: {
        payload: Prisma.$OrderDiscountPayload<ExtArgs>
        fields: Prisma.OrderDiscountFieldRefs
        operations: {
          findUnique: {
            args: Prisma.OrderDiscountFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OrderDiscountPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.OrderDiscountFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OrderDiscountPayload>
          }
          findFirst: {
            args: Prisma.OrderDiscountFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OrderDiscountPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.OrderDiscountFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OrderDiscountPayload>
          }
          findMany: {
            args: Prisma.OrderDiscountFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OrderDiscountPayload>[]
          }
          create: {
            args: Prisma.OrderDiscountCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OrderDiscountPayload>
          }
          createMany: {
            args: Prisma.OrderDiscountCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.OrderDiscountCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OrderDiscountPayload>[]
          }
          delete: {
            args: Prisma.OrderDiscountDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OrderDiscountPayload>
          }
          update: {
            args: Prisma.OrderDiscountUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OrderDiscountPayload>
          }
          deleteMany: {
            args: Prisma.OrderDiscountDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.OrderDiscountUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.OrderDiscountUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OrderDiscountPayload>[]
          }
          upsert: {
            args: Prisma.OrderDiscountUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OrderDiscountPayload>
          }
          aggregate: {
            args: Prisma.OrderDiscountAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateOrderDiscount>
          }
          groupBy: {
            args: Prisma.OrderDiscountGroupByArgs<ExtArgs>
            result: $Utils.Optional<OrderDiscountGroupByOutputType>[]
          }
          count: {
            args: Prisma.OrderDiscountCountArgs<ExtArgs>
            result: $Utils.Optional<OrderDiscountCountAggregateOutputType> | number
          }
        }
      }
      BranchDiscountThreshold: {
        payload: Prisma.$BranchDiscountThresholdPayload<ExtArgs>
        fields: Prisma.BranchDiscountThresholdFieldRefs
        operations: {
          findUnique: {
            args: Prisma.BranchDiscountThresholdFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BranchDiscountThresholdPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.BranchDiscountThresholdFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BranchDiscountThresholdPayload>
          }
          findFirst: {
            args: Prisma.BranchDiscountThresholdFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BranchDiscountThresholdPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.BranchDiscountThresholdFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BranchDiscountThresholdPayload>
          }
          findMany: {
            args: Prisma.BranchDiscountThresholdFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BranchDiscountThresholdPayload>[]
          }
          create: {
            args: Prisma.BranchDiscountThresholdCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BranchDiscountThresholdPayload>
          }
          createMany: {
            args: Prisma.BranchDiscountThresholdCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.BranchDiscountThresholdCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BranchDiscountThresholdPayload>[]
          }
          delete: {
            args: Prisma.BranchDiscountThresholdDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BranchDiscountThresholdPayload>
          }
          update: {
            args: Prisma.BranchDiscountThresholdUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BranchDiscountThresholdPayload>
          }
          deleteMany: {
            args: Prisma.BranchDiscountThresholdDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.BranchDiscountThresholdUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.BranchDiscountThresholdUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BranchDiscountThresholdPayload>[]
          }
          upsert: {
            args: Prisma.BranchDiscountThresholdUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BranchDiscountThresholdPayload>
          }
          aggregate: {
            args: Prisma.BranchDiscountThresholdAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateBranchDiscountThreshold>
          }
          groupBy: {
            args: Prisma.BranchDiscountThresholdGroupByArgs<ExtArgs>
            result: $Utils.Optional<BranchDiscountThresholdGroupByOutputType>[]
          }
          count: {
            args: Prisma.BranchDiscountThresholdCountArgs<ExtArgs>
            result: $Utils.Optional<BranchDiscountThresholdCountAggregateOutputType> | number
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
    order?: OrderOmit
    orderItem?: OrderItemOmit
    orderPayment?: OrderPaymentOmit
    orderApproval?: OrderApprovalOmit
    orderDiscount?: OrderDiscountOmit
    branchDiscountThreshold?: BranchDiscountThresholdOmit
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
   * Count Type OrderCountOutputType
   */

  export type OrderCountOutputType = {
    items: number
    orderApprovals: number
    payments: number
    discounts: number
  }

  export type OrderCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    items?: boolean | OrderCountOutputTypeCountItemsArgs
    orderApprovals?: boolean | OrderCountOutputTypeCountOrderApprovalsArgs
    payments?: boolean | OrderCountOutputTypeCountPaymentsArgs
    discounts?: boolean | OrderCountOutputTypeCountDiscountsArgs
  }

  // Custom InputTypes
  /**
   * OrderCountOutputType without action
   */
  export type OrderCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OrderCountOutputType
     */
    select?: OrderCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * OrderCountOutputType without action
   */
  export type OrderCountOutputTypeCountItemsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: OrderItemWhereInput
  }

  /**
   * OrderCountOutputType without action
   */
  export type OrderCountOutputTypeCountOrderApprovalsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: OrderApprovalWhereInput
  }

  /**
   * OrderCountOutputType without action
   */
  export type OrderCountOutputTypeCountPaymentsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: OrderPaymentWhereInput
  }

  /**
   * OrderCountOutputType without action
   */
  export type OrderCountOutputTypeCountDiscountsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: OrderDiscountWhereInput
  }


  /**
   * Models
   */

  /**
   * Model Order
   */

  export type AggregateOrder = {
    _count: OrderCountAggregateOutputType | null
    _avg: OrderAvgAggregateOutputType | null
    _sum: OrderSumAggregateOutputType | null
    _min: OrderMinAggregateOutputType | null
    _max: OrderMaxAggregateOutputType | null
  }

  export type OrderAvgAggregateOutputType = {
    subtotal: Decimal | null
    total: Decimal | null
    vatRate: Decimal | null
    vatAmount: Decimal | null
    discountTotal: Decimal | null
  }

  export type OrderSumAggregateOutputType = {
    subtotal: Decimal | null
    total: Decimal | null
    vatRate: Decimal | null
    vatAmount: Decimal | null
    discountTotal: Decimal | null
  }

  export type OrderMinAggregateOutputType = {
    id: string | null
    branchId: string | null
    employeeId: string | null
    orderType: $Enums.OrderType | null
    status: $Enums.OrderStatus | null
    subtotal: Decimal | null
    total: Decimal | null
    vatRate: Decimal | null
    vatAmount: Decimal | null
    discountTotal: Decimal | null
    notes: string | null
    reservationReference: string | null
    exchangeOfOrderId: string | null
    mpesaStkResultDesc: string | null
    mpesaStkStatus: string | null
    mpesaCheckoutRequestId: string | null
    mpesaMerchantRequestId: string | null
    mpesaPhone: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type OrderMaxAggregateOutputType = {
    id: string | null
    branchId: string | null
    employeeId: string | null
    orderType: $Enums.OrderType | null
    status: $Enums.OrderStatus | null
    subtotal: Decimal | null
    total: Decimal | null
    vatRate: Decimal | null
    vatAmount: Decimal | null
    discountTotal: Decimal | null
    notes: string | null
    reservationReference: string | null
    exchangeOfOrderId: string | null
    mpesaStkResultDesc: string | null
    mpesaStkStatus: string | null
    mpesaCheckoutRequestId: string | null
    mpesaMerchantRequestId: string | null
    mpesaPhone: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type OrderCountAggregateOutputType = {
    id: number
    branchId: number
    employeeId: number
    orderType: number
    status: number
    subtotal: number
    total: number
    vatRate: number
    vatAmount: number
    discountTotal: number
    notes: number
    reservationReference: number
    exchangeOfOrderId: number
    mpesaStkResultDesc: number
    mpesaStkStatus: number
    mpesaCheckoutRequestId: number
    mpesaMerchantRequestId: number
    mpesaPhone: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type OrderAvgAggregateInputType = {
    subtotal?: true
    total?: true
    vatRate?: true
    vatAmount?: true
    discountTotal?: true
    mpesaStkResultCode?: true
  }

  export type OrderSumAggregateInputType = {
    subtotal?: true
    total?: true
    vatRate?: true
    vatAmount?: true
    discountTotal?: true
  }

  export type OrderMinAggregateInputType = {
    id?: true
    branchId?: true
    employeeId?: true
    orderType?: true
    status?: true
    subtotal?: true
    total?: true
    vatRate?: true
    vatAmount?: true
    discountTotal?: true
    notes?: true
    reservationReference?: true
    exchangeOfOrderId?: true
    mpesaStkResultDesc?: true
    mpesaStkStatus?: true
    mpesaCheckoutRequestId?: true
    mpesaMerchantRequestId?: true
    mpesaPhone?: true
    createdAt?: true
    updatedAt?: true
  }

  export type OrderMaxAggregateInputType = {
    id?: true
    branchId?: true
    employeeId?: true
    orderType?: true
    status?: true
    subtotal?: true
    total?: true
    vatRate?: true
    vatAmount?: true
    discountTotal?: true
    notes?: true
    reservationReference?: true
    exchangeOfOrderId?: true
    mpesaStkResultDesc?: true
    mpesaStkStatus?: true
    mpesaCheckoutRequestId?: true
    mpesaMerchantRequestId?: true
    mpesaPhone?: true
    createdAt?: true
    updatedAt?: true
  }

  export type OrderCountAggregateInputType = {
    id?: true
    branchId?: true
    employeeId?: true
    orderType?: true
    status?: true
    subtotal?: true
    total?: true
    vatRate?: true
    vatAmount?: true
    discountTotal?: true
    notes?: true
    reservationReference?: true
    exchangeOfOrderId?: true
    mpesaStkResultDesc?: true
    mpesaStkStatus?: true
    mpesaCheckoutRequestId?: true
    mpesaMerchantRequestId?: true
    mpesaPhone?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type OrderAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Order to aggregate.
     */
    where?: OrderWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Orders to fetch.
     */
    orderBy?: OrderOrderByWithRelationInput | OrderOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: OrderWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Orders from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Orders.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Orders
    **/
    _count?: true | OrderCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: OrderAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: OrderSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: OrderMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: OrderMaxAggregateInputType
  }

  export type GetOrderAggregateType<T extends OrderAggregateArgs> = {
        [P in keyof T & keyof AggregateOrder]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateOrder[P]>
      : GetScalarType<T[P], AggregateOrder[P]>
  }




  export type OrderGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: OrderWhereInput
    orderBy?: OrderOrderByWithAggregationInput | OrderOrderByWithAggregationInput[]
    by: OrderScalarFieldEnum[] | OrderScalarFieldEnum
    having?: OrderScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: OrderCountAggregateInputType | true
    _avg?: OrderAvgAggregateInputType
    _sum?: OrderSumAggregateInputType
    _min?: OrderMinAggregateInputType
    _max?: OrderMaxAggregateInputType
  }

  export type OrderGroupByOutputType = {
    id: string
    branchId: string
    employeeId: string
    orderType: $Enums.OrderType
    status: $Enums.OrderStatus
    subtotal: Decimal
    total: Decimal
    vatRate: Decimal
    vatAmount: Decimal
    discountTotal: Decimal
    notes: string | null
    reservationReference: string | null
    exchangeOfOrderId: string | null
    mpesaStkResultDesc: string | null
    mpesaStkStatus: string | null
    mpesaCheckoutRequestId: string | null
    mpesaMerchantRequestId: string | null
    mpesaPhone: string | null
    createdAt: Date
    updatedAt: Date
    _count: OrderCountAggregateOutputType | null
    _avg: OrderAvgAggregateOutputType | null
    _sum: OrderSumAggregateOutputType | null
    _min: OrderMinAggregateOutputType | null
    _max: OrderMaxAggregateOutputType | null
  }

  type GetOrderGroupByPayload<T extends OrderGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<OrderGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof OrderGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], OrderGroupByOutputType[P]>
            : GetScalarType<T[P], OrderGroupByOutputType[P]>
        }
      >
    >


  export type OrderSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    branchId?: boolean
    employeeId?: boolean
    orderType?: boolean
    status?: boolean
    subtotal?: boolean
    total?: boolean
    vatRate?: boolean
    vatAmount?: boolean
    discountTotal?: boolean
    notes?: boolean
    reservationReference?: boolean
    exchangeOfOrderId?: boolean
    mpesaStkResultCode?: boolean
    mpesaStkResultDesc?: boolean
    mpesaStkStatus?: boolean
    mpesaCheckoutRequestId?: boolean
    mpesaMerchantRequestId?: boolean
    mpesaPhone?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    items?: boolean | Order$itemsArgs<ExtArgs>
    orderApprovals?: boolean | Order$orderApprovalsArgs<ExtArgs>
    payments?: boolean | Order$paymentsArgs<ExtArgs>
    discounts?: boolean | Order$discountsArgs<ExtArgs>
    _count?: boolean | OrderCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["order"]>

  export type OrderSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    branchId?: boolean
    employeeId?: boolean
    orderType?: boolean
    status?: boolean
    subtotal?: boolean
    total?: boolean
    vatRate?: boolean
    vatAmount?: boolean
    discountTotal?: boolean
    notes?: boolean
    reservationReference?: boolean
    exchangeOfOrderId?: boolean
    mpesaStkResultCode?: boolean
    mpesaStkResultDesc?: boolean
    mpesaStkStatus?: boolean
    mpesaCheckoutRequestId?: boolean
    mpesaMerchantRequestId?: boolean
    mpesaPhone?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["order"]>

  export type OrderSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    branchId?: boolean
    employeeId?: boolean
    orderType?: boolean
    status?: boolean
    subtotal?: boolean
    total?: boolean
    vatRate?: boolean
    vatAmount?: boolean
    discountTotal?: boolean
    notes?: boolean
    reservationReference?: boolean
    exchangeOfOrderId?: boolean
    mpesaStkResultCode?: boolean
    mpesaStkResultDesc?: boolean
    mpesaStkStatus?: boolean
    mpesaCheckoutRequestId?: boolean
    mpesaMerchantRequestId?: boolean
    mpesaPhone?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["order"]>

  export type OrderSelectScalar = {
    id?: boolean
    branchId?: boolean
    employeeId?: boolean
    orderType?: boolean
    status?: boolean
    subtotal?: boolean
    total?: boolean
    vatRate?: boolean
    vatAmount?: boolean
    discountTotal?: boolean
    notes?: boolean
    reservationReference?: boolean
    exchangeOfOrderId?: boolean
    mpesaStkResultCode?: boolean
    mpesaStkResultDesc?: boolean
    mpesaStkStatus?: boolean
    mpesaCheckoutRequestId?: boolean
    mpesaMerchantRequestId?: boolean
    mpesaPhone?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type OrderOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "branchId" | "employeeId" | "orderType" | "status" | "subtotal" | "total" | "vatRate" | "vatAmount" | "discountTotal" | "notes" | "reservationReference" | "exchangeOfOrderId" | "mpesaPhone" | "mpesaMerchantRequestId" | "mpesaCheckoutRequestId" | "mpesaStkStatus" | "mpesaStkResultCode" | "mpesaStkResultDesc" | "createdAt" | "updatedAt", ExtArgs["result"]["order"]>
  export type OrderInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    items?: boolean | Order$itemsArgs<ExtArgs>
    orderApprovals?: boolean | Order$orderApprovalsArgs<ExtArgs>
    payments?: boolean | Order$paymentsArgs<ExtArgs>
    discounts?: boolean | Order$discountsArgs<ExtArgs>
    _count?: boolean | OrderCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type OrderIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}
  export type OrderIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $OrderPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Order"
    objects: {
      items: Prisma.$OrderItemPayload<ExtArgs>[]
      orderApprovals: Prisma.$OrderApprovalPayload<ExtArgs>[]
      payments: Prisma.$OrderPaymentPayload<ExtArgs>[]
      discounts: Prisma.$OrderDiscountPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      branchId: string
      employeeId: string
      orderType: $Enums.OrderType
      status: $Enums.OrderStatus
      subtotal: Prisma.Decimal
      total: Prisma.Decimal
      vatRate: Prisma.Decimal
      vatAmount: Prisma.Decimal
      discountTotal: Prisma.Decimal
      notes: string | null
      reservationReference: string | null
      exchangeOfOrderId: string | null
      mpesaStkResultCode: number | null
      mpesaStkResultDesc: string | null
    mpesaStkResultDesc: string | null
      mpesaStkStatus: string | null
    mpesaStkStatus: string | null
      mpesaCheckoutRequestId: string | null
    mpesaCheckoutRequestId: string | null
      mpesaMerchantRequestId: string | null
    mpesaMerchantRequestId: string | null
      mpesaPhone: string | null
    mpesaPhone: string | null
    exchangeOfOrderId: string | null
    mpesaStkResultDesc: string | null
    mpesaStkStatus: string | null
    mpesaCheckoutRequestId: string | null
    mpesaMerchantRequestId: string | null
    mpesaPhone: string | null
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["order"]>
    composites: {}
  }

  type OrderGetPayload<S extends boolean | null | undefined | OrderDefaultArgs> = $Result.GetResult<Prisma.$OrderPayload, S>

  type OrderCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<OrderFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: OrderCountAggregateInputType | true
    }

  export interface OrderDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Order'], meta: { name: 'Order' } }
    /**
     * Find zero or one Order that matches the filter.
     * @param {OrderFindUniqueArgs} args - Arguments to find a Order
     * @example
     * // Get one Order
     * const order = await prisma.order.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends OrderFindUniqueArgs>(args: SelectSubset<T, OrderFindUniqueArgs<ExtArgs>>): Prisma__OrderClient<$Result.GetResult<Prisma.$OrderPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Order that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {OrderFindUniqueOrThrowArgs} args - Arguments to find a Order
     * @example
     * // Get one Order
     * const order = await prisma.order.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends OrderFindUniqueOrThrowArgs>(args: SelectSubset<T, OrderFindUniqueOrThrowArgs<ExtArgs>>): Prisma__OrderClient<$Result.GetResult<Prisma.$OrderPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Order that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OrderFindFirstArgs} args - Arguments to find a Order
     * @example
     * // Get one Order
     * const order = await prisma.order.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends OrderFindFirstArgs>(args?: SelectSubset<T, OrderFindFirstArgs<ExtArgs>>): Prisma__OrderClient<$Result.GetResult<Prisma.$OrderPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Order that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OrderFindFirstOrThrowArgs} args - Arguments to find a Order
     * @example
     * // Get one Order
     * const order = await prisma.order.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends OrderFindFirstOrThrowArgs>(args?: SelectSubset<T, OrderFindFirstOrThrowArgs<ExtArgs>>): Prisma__OrderClient<$Result.GetResult<Prisma.$OrderPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Orders that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OrderFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Orders
     * const orders = await prisma.order.findMany()
     * 
     * // Get first 10 Orders
     * const orders = await prisma.order.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const orderWithIdOnly = await prisma.order.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends OrderFindManyArgs>(args?: SelectSubset<T, OrderFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$OrderPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Order.
     * @param {OrderCreateArgs} args - Arguments to create a Order.
     * @example
     * // Create one Order
     * const Order = await prisma.order.create({
     *   data: {
     *     // ... data to create a Order
     *   }
     * })
     * 
     */
    create<T extends OrderCreateArgs>(args: SelectSubset<T, OrderCreateArgs<ExtArgs>>): Prisma__OrderClient<$Result.GetResult<Prisma.$OrderPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Orders.
     * @param {OrderCreateManyArgs} args - Arguments to create many Orders.
     * @example
     * // Create many Orders
     * const order = await prisma.order.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends OrderCreateManyArgs>(args?: SelectSubset<T, OrderCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Orders and returns the data saved in the database.
     * @param {OrderCreateManyAndReturnArgs} args - Arguments to create many Orders.
     * @example
     * // Create many Orders
     * const order = await prisma.order.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Orders and only return the `id`
     * const orderWithIdOnly = await prisma.order.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends OrderCreateManyAndReturnArgs>(args?: SelectSubset<T, OrderCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$OrderPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Order.
     * @param {OrderDeleteArgs} args - Arguments to delete one Order.
     * @example
     * // Delete one Order
     * const Order = await prisma.order.delete({
     *   where: {
     *     // ... filter to delete one Order
     *   }
     * })
     * 
     */
    delete<T extends OrderDeleteArgs>(args: SelectSubset<T, OrderDeleteArgs<ExtArgs>>): Prisma__OrderClient<$Result.GetResult<Prisma.$OrderPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Order.
     * @param {OrderUpdateArgs} args - Arguments to update one Order.
     * @example
     * // Update one Order
     * const order = await prisma.order.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends OrderUpdateArgs>(args: SelectSubset<T, OrderUpdateArgs<ExtArgs>>): Prisma__OrderClient<$Result.GetResult<Prisma.$OrderPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Orders.
     * @param {OrderDeleteManyArgs} args - Arguments to filter Orders to delete.
     * @example
     * // Delete a few Orders
     * const { count } = await prisma.order.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends OrderDeleteManyArgs>(args?: SelectSubset<T, OrderDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Orders.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OrderUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Orders
     * const order = await prisma.order.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends OrderUpdateManyArgs>(args: SelectSubset<T, OrderUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Orders and returns the data updated in the database.
     * @param {OrderUpdateManyAndReturnArgs} args - Arguments to update many Orders.
     * @example
     * // Update many Orders
     * const order = await prisma.order.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Orders and only return the `id`
     * const orderWithIdOnly = await prisma.order.updateManyAndReturn({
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
    updateManyAndReturn<T extends OrderUpdateManyAndReturnArgs>(args: SelectSubset<T, OrderUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$OrderPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Order.
     * @param {OrderUpsertArgs} args - Arguments to update or create a Order.
     * @example
     * // Update or create a Order
     * const order = await prisma.order.upsert({
     *   create: {
     *     // ... data to create a Order
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Order we want to update
     *   }
     * })
     */
    upsert<T extends OrderUpsertArgs>(args: SelectSubset<T, OrderUpsertArgs<ExtArgs>>): Prisma__OrderClient<$Result.GetResult<Prisma.$OrderPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Orders.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OrderCountArgs} args - Arguments to filter Orders to count.
     * @example
     * // Count the number of Orders
     * const count = await prisma.order.count({
     *   where: {
     *     // ... the filter for the Orders we want to count
     *   }
     * })
    **/
    count<T extends OrderCountArgs>(
      args?: Subset<T, OrderCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], OrderCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Order.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OrderAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends OrderAggregateArgs>(args: Subset<T, OrderAggregateArgs>): Prisma.PrismaPromise<GetOrderAggregateType<T>>

    /**
     * Group by Order.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OrderGroupByArgs} args - Group by arguments.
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
      T extends OrderGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: OrderGroupByArgs['orderBy'] }
        : { orderBy?: OrderGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, OrderGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetOrderGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Order model
   */
  readonly fields: OrderFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Order.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__OrderClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    items<T extends Order$itemsArgs<ExtArgs> = {}>(args?: Subset<T, Order$itemsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$OrderItemPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    orderApprovals<T extends Order$orderApprovalsArgs<ExtArgs> = {}>(args?: Subset<T, Order$orderApprovalsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$OrderApprovalPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    payments<T extends Order$paymentsArgs<ExtArgs> = {}>(args?: Subset<T, Order$paymentsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$OrderPaymentPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    discounts<T extends Order$discountsArgs<ExtArgs> = {}>(args?: Subset<T, Order$discountsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$OrderDiscountPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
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
   * Fields of the Order model
   */
  interface OrderFieldRefs {
    readonly id: FieldRef<"Order", 'String'>
    readonly branchId: FieldRef<"Order", 'String'>
    readonly employeeId: FieldRef<"Order", 'String'>
    readonly orderType: FieldRef<"Order", 'OrderType'>
    readonly status: FieldRef<"Order", 'OrderStatus'>
    readonly subtotal: FieldRef<"Order", 'Decimal'>
    readonly total: FieldRef<"Order", 'Decimal'>
    readonly vatRate: FieldRef<"Order", 'Decimal'>
    readonly vatAmount: FieldRef<"Order", 'Decimal'>
    readonly discountTotal: FieldRef<"Order", 'Decimal'>
    readonly notes: FieldRef<"Order", 'String'>
    readonly reservationReference: FieldRef<"Order", 'String'>
    readonly exchangeOfOrderId: FieldRef<"Order", 'String'>
    readonly mpesaStkResultCode: FieldRef<"Order", 'Int'>
    readonly mpesaStkResultDesc: FieldRef<"Order", 'String'>
    readonly mpesaStkStatus: FieldRef<"Order", 'String'>
    readonly mpesaCheckoutRequestId: FieldRef<"Order", 'String'>
    readonly mpesaMerchantRequestId: FieldRef<"Order", 'String'>
    readonly mpesaPhone: FieldRef<"Order", 'String'>
    readonly createdAt: FieldRef<"Order", 'DateTime'>
    readonly updatedAt: FieldRef<"Order", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * Order findUnique
   */
  export type OrderFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Order
     */
    select?: OrderSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Order
     */
    omit?: OrderOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OrderInclude<ExtArgs> | null
    /**
     * Filter, which Order to fetch.
     */
    where: OrderWhereUniqueInput
  }

  /**
   * Order findUniqueOrThrow
   */
  export type OrderFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Order
     */
    select?: OrderSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Order
     */
    omit?: OrderOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OrderInclude<ExtArgs> | null
    /**
     * Filter, which Order to fetch.
     */
    where: OrderWhereUniqueInput
  }

  /**
   * Order findFirst
   */
  export type OrderFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Order
     */
    select?: OrderSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Order
     */
    omit?: OrderOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OrderInclude<ExtArgs> | null
    /**
     * Filter, which Order to fetch.
     */
    where?: OrderWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Orders to fetch.
     */
    orderBy?: OrderOrderByWithRelationInput | OrderOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Orders.
     */
    cursor?: OrderWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Orders from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Orders.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Orders.
     */
    distinct?: OrderScalarFieldEnum | OrderScalarFieldEnum[]
  }

  /**
   * Order findFirstOrThrow
   */
  export type OrderFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Order
     */
    select?: OrderSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Order
     */
    omit?: OrderOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OrderInclude<ExtArgs> | null
    /**
     * Filter, which Order to fetch.
     */
    where?: OrderWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Orders to fetch.
     */
    orderBy?: OrderOrderByWithRelationInput | OrderOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Orders.
     */
    cursor?: OrderWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Orders from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Orders.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Orders.
     */
    distinct?: OrderScalarFieldEnum | OrderScalarFieldEnum[]
  }

  /**
   * Order findMany
   */
  export type OrderFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Order
     */
    select?: OrderSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Order
     */
    omit?: OrderOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OrderInclude<ExtArgs> | null
    /**
     * Filter, which Orders to fetch.
     */
    where?: OrderWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Orders to fetch.
     */
    orderBy?: OrderOrderByWithRelationInput | OrderOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Orders.
     */
    cursor?: OrderWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Orders from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Orders.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Orders.
     */
    distinct?: OrderScalarFieldEnum | OrderScalarFieldEnum[]
  }

  /**
   * Order create
   */
  export type OrderCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Order
     */
    select?: OrderSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Order
     */
    omit?: OrderOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OrderInclude<ExtArgs> | null
    /**
     * The data needed to create a Order.
     */
    data: XOR<OrderCreateInput, OrderUncheckedCreateInput>
  }

  /**
   * Order createMany
   */
  export type OrderCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Orders.
     */
    data: OrderCreateManyInput | OrderCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Order createManyAndReturn
   */
  export type OrderCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Order
     */
    select?: OrderSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Order
     */
    omit?: OrderOmit<ExtArgs> | null
    /**
     * The data used to create many Orders.
     */
    data: OrderCreateManyInput | OrderCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Order update
   */
  export type OrderUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Order
     */
    select?: OrderSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Order
     */
    omit?: OrderOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OrderInclude<ExtArgs> | null
    /**
     * The data needed to update a Order.
     */
    data: XOR<OrderUpdateInput, OrderUncheckedUpdateInput>
    /**
     * Choose, which Order to update.
     */
    where: OrderWhereUniqueInput
  }

  /**
   * Order updateMany
   */
  export type OrderUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Orders.
     */
    data: XOR<OrderUpdateManyMutationInput, OrderUncheckedUpdateManyInput>
    /**
     * Filter which Orders to update
     */
    where?: OrderWhereInput
    /**
     * Limit how many Orders to update.
     */
    limit?: number
  }

  /**
   * Order updateManyAndReturn
   */
  export type OrderUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Order
     */
    select?: OrderSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Order
     */
    omit?: OrderOmit<ExtArgs> | null
    /**
     * The data used to update Orders.
     */
    data: XOR<OrderUpdateManyMutationInput, OrderUncheckedUpdateManyInput>
    /**
     * Filter which Orders to update
     */
    where?: OrderWhereInput
    /**
     * Limit how many Orders to update.
     */
    limit?: number
  }

  /**
   * Order upsert
   */
  export type OrderUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Order
     */
    select?: OrderSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Order
     */
    omit?: OrderOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OrderInclude<ExtArgs> | null
    /**
     * The filter to search for the Order to update in case it exists.
     */
    where: OrderWhereUniqueInput
    /**
     * In case the Order found by the `where` argument doesn't exist, create a new Order with this data.
     */
    create: XOR<OrderCreateInput, OrderUncheckedCreateInput>
    /**
     * In case the Order was found with the provided `where` argument, update it with this data.
     */
    update: XOR<OrderUpdateInput, OrderUncheckedUpdateInput>
  }

  /**
   * Order delete
   */
  export type OrderDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Order
     */
    select?: OrderSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Order
     */
    omit?: OrderOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OrderInclude<ExtArgs> | null
    /**
     * Filter which Order to delete.
     */
    where: OrderWhereUniqueInput
  }

  /**
   * Order deleteMany
   */
  export type OrderDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Orders to delete
     */
    where?: OrderWhereInput
    /**
     * Limit how many Orders to delete.
     */
    limit?: number
  }

  /**
   * Order.items
   */
  export type Order$itemsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OrderItem
     */
    select?: OrderItemSelect<ExtArgs> | null
    /**
     * Omit specific fields from the OrderItem
     */
    omit?: OrderItemOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OrderItemInclude<ExtArgs> | null
    where?: OrderItemWhereInput
    orderBy?: OrderItemOrderByWithRelationInput | OrderItemOrderByWithRelationInput[]
    cursor?: OrderItemWhereUniqueInput
    take?: number
    skip?: number
    distinct?: OrderItemScalarFieldEnum | OrderItemScalarFieldEnum[]
  }

  /**
   * Order.orderApprovals
   */
  export type Order$orderApprovalsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OrderApproval
     */
    select?: OrderApprovalSelect<ExtArgs> | null
    /**
     * Omit specific fields from the OrderApproval
     */
    omit?: OrderApprovalOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OrderApprovalInclude<ExtArgs> | null
    where?: OrderApprovalWhereInput
    orderBy?: OrderApprovalOrderByWithRelationInput | OrderApprovalOrderByWithRelationInput[]
    cursor?: OrderApprovalWhereUniqueInput
    take?: number
    skip?: number
    distinct?: OrderApprovalScalarFieldEnum | OrderApprovalScalarFieldEnum[]
  }

  /**
   * Order.payments
   */
  export type Order$paymentsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OrderPayment
     */
    select?: OrderPaymentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the OrderPayment
     */
    omit?: OrderPaymentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OrderPaymentInclude<ExtArgs> | null
    where?: OrderPaymentWhereInput
    orderBy?: OrderPaymentOrderByWithRelationInput | OrderPaymentOrderByWithRelationInput[]
    cursor?: OrderPaymentWhereUniqueInput
    take?: number
    skip?: number
    distinct?: OrderPaymentScalarFieldEnum | OrderPaymentScalarFieldEnum[]
  }

  /**
   * Order.discounts
   */
  export type Order$discountsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OrderDiscount
     */
    select?: OrderDiscountSelect<ExtArgs> | null
    /**
     * Omit specific fields from the OrderDiscount
     */
    omit?: OrderDiscountOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OrderDiscountInclude<ExtArgs> | null
    where?: OrderDiscountWhereInput
    orderBy?: OrderDiscountOrderByWithRelationInput | OrderDiscountOrderByWithRelationInput[]
    cursor?: OrderDiscountWhereUniqueInput
    take?: number
    skip?: number
    distinct?: OrderDiscountScalarFieldEnum | OrderDiscountScalarFieldEnum[]
  }

  /**
   * Order without action
   */
  export type OrderDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Order
     */
    select?: OrderSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Order
     */
    omit?: OrderOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OrderInclude<ExtArgs> | null
  }


  /**
   * Model OrderItem
   */

  export type AggregateOrderItem = {
    _count: OrderItemCountAggregateOutputType | null
    _avg: OrderItemAvgAggregateOutputType | null
    _sum: OrderItemSumAggregateOutputType | null
    _min: OrderItemMinAggregateOutputType | null
    _max: OrderItemMaxAggregateOutputType | null
  }

  export type OrderItemAvgAggregateOutputType = {
    quantity: number | null
    wholesalePrice: Decimal | null
    retailPrice: Decimal | null
    selectedPrice: Decimal | null
    total: Decimal | null
  }

  export type OrderItemSumAggregateOutputType = {
    quantity: number | null
    wholesalePrice: Decimal | null
    retailPrice: Decimal | null
    selectedPrice: Decimal | null
    total: Decimal | null
  }

  export type OrderItemMinAggregateOutputType = {
    id: string | null
    orderId: string | null
    productId: string | null
    productSku: string | null
    productName: string | null
    variantId: string | null
    variantSku: string | null
    overrideReason: string | null
    exchangedQuantity: number | null
    mpesaStkResultCode: number | null
    size: string | null
    quantity: number | null
    wholesalePrice: Decimal | null
    retailPrice: Decimal | null
    selectedPrice: Decimal | null
    total: Decimal | null
    createdAt: Date | null
  }

  export type OrderItemMaxAggregateOutputType = {
    id: string | null
    orderId: string | null
    productId: string | null
    productSku: string | null
    productName: string | null
    variantId: string | null
    variantSku: string | null
    overrideReason: string | null
    exchangedQuantity: number | null
    mpesaStkResultCode: number | null
    size: string | null
    quantity: number | null
    wholesalePrice: Decimal | null
    retailPrice: Decimal | null
    selectedPrice: Decimal | null
    total: Decimal | null
    createdAt: Date | null
  }

  export type OrderItemCountAggregateOutputType = {
    id: number
    orderId: number
    productId: number
    productSku: number
    productName: number
    variantId: number
    variantSku: number
    overrideReason: number
    exchangedQuantity: number

    mpesaStkResultCode: number
    size: number
    quantity: number
    wholesalePrice: number
    retailPrice: number
    selectedPrice: number
    total: number
    createdAt: number
    _all: number
  }


  export type OrderItemAvgAggregateInputType = {
    quantity?: true
    wholesalePrice?: true
    retailPrice?: true
    exchangedQuantity?: true
    mpesaStkResultCode?: true
    selectedPrice?: true
    total?: true
  }

  export type OrderItemSumAggregateInputType = {
    quantity?: true
    wholesalePrice?: true
    retailPrice?: true
    selectedPrice?: true
    total?: true
  }

  export type OrderItemMinAggregateInputType = {
    id?: true
    orderId?: true
    productId?: true
    productSku?: true
    productName?: true
    variantId?: true
    variantSku?: true
    overrideReason?: true
    exchangedQuantity?: true
    mpesaStkResultCode?: true
    size?: true
    quantity?: true
    wholesalePrice?: true
    retailPrice?: true
    selectedPrice?: true
    total?: true
    createdAt?: true
  }

  export type OrderItemMaxAggregateInputType = {
    id?: true
    orderId?: true
    productId?: true
    productSku?: true
    productName?: true
    variantId?: true
    variantSku?: true
    overrideReason?: true
    exchangedQuantity?: true
    mpesaStkResultCode?: true
    size?: true
    quantity?: true
    wholesalePrice?: true
    retailPrice?: true
    selectedPrice?: true
    total?: true
    createdAt?: true
  }

  export type OrderItemCountAggregateInputType = {
    id?: true
    orderId?: true
    productId?: true
    productSku?: true
    productName?: true
    variantId?: true
    variantSku?: true
    overrideReason?: true
    exchangedQuantity?: true
    mpesaStkResultCode?: true
    size?: true
    quantity?: true
    wholesalePrice?: true
    retailPrice?: true
    selectedPrice?: true
    total?: true
    createdAt?: true
    _all?: true
  }

  export type OrderItemAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which OrderItem to aggregate.
     */
    where?: OrderItemWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of OrderItems to fetch.
     */
    orderBy?: OrderItemOrderByWithRelationInput | OrderItemOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: OrderItemWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` OrderItems from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` OrderItems.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned OrderItems
    **/
    _count?: true | OrderItemCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: OrderItemAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: OrderItemSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: OrderItemMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: OrderItemMaxAggregateInputType
  }

  export type GetOrderItemAggregateType<T extends OrderItemAggregateArgs> = {
        [P in keyof T & keyof AggregateOrderItem]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateOrderItem[P]>
      : GetScalarType<T[P], AggregateOrderItem[P]>
  }




  export type OrderItemGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: OrderItemWhereInput
    orderBy?: OrderItemOrderByWithAggregationInput | OrderItemOrderByWithAggregationInput[]
    by: OrderItemScalarFieldEnum[] | OrderItemScalarFieldEnum
    having?: OrderItemScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: OrderItemCountAggregateInputType | true
    _avg?: OrderItemAvgAggregateInputType
    _sum?: OrderItemSumAggregateInputType
    _min?: OrderItemMinAggregateInputType
    _max?: OrderItemMaxAggregateInputType
  }

  export type OrderItemGroupByOutputType = {
    id: string
    orderId: string
    productId: string
    productSku: string
    productName: string
    variantId: string | null
    variantSku: string | null
    overrideReason: string | null
    exchangedQuantity: number | null
    mpesaStkResultCode: number | null
    size: string | null
    quantity: number
    wholesalePrice: Decimal
    retailPrice: Decimal | null
    selectedPrice: Decimal
    total: Decimal
    createdAt: Date
    _count: OrderItemCountAggregateOutputType | null
    _avg: OrderItemAvgAggregateOutputType | null
    _sum: OrderItemSumAggregateOutputType | null
    _min: OrderItemMinAggregateOutputType | null
    _max: OrderItemMaxAggregateOutputType | null
  }

  type GetOrderItemGroupByPayload<T extends OrderItemGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<OrderItemGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof OrderItemGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], OrderItemGroupByOutputType[P]>
            : GetScalarType<T[P], OrderItemGroupByOutputType[P]>
        }
      >
    >


  export type OrderItemSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    orderId?: boolean
    productId?: boolean
    productSku?: boolean
    productName?: boolean
    variantId?: boolean
    variantSku?: boolean
    overrideReason?: boolean
    exchangedQuantity?: boolean
    size?: boolean
    quantity?: boolean
    wholesalePrice?: boolean
    retailPrice?: boolean
    selectedPrice?: boolean
    total?: boolean
    createdAt?: boolean
    order?: boolean | OrderDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["orderItem"]>

  export type OrderItemSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    orderId?: boolean
    productId?: boolean
    productSku?: boolean
    productName?: boolean
    variantId?: boolean
    variantSku?: boolean
    overrideReason?: boolean
    exchangedQuantity?: boolean
    size?: boolean
    quantity?: boolean
    wholesalePrice?: boolean
    retailPrice?: boolean
    selectedPrice?: boolean
    total?: boolean
    createdAt?: boolean
    order?: boolean | OrderDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["orderItem"]>

  export type OrderItemSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    orderId?: boolean
    productId?: boolean
    productSku?: boolean
    productName?: boolean
    variantId?: boolean
    variantSku?: boolean
    overrideReason?: boolean
    exchangedQuantity?: boolean
    size?: boolean
    quantity?: boolean
    wholesalePrice?: boolean
    retailPrice?: boolean
    selectedPrice?: boolean
    total?: boolean
    createdAt?: boolean
    order?: boolean | OrderDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["orderItem"]>

  export type OrderItemSelectScalar = {
    id?: boolean
    orderId?: boolean
    productId?: boolean
    productSku?: boolean
    productName?: boolean
    variantId?: boolean
    variantSku?: boolean
    overrideReason?: boolean
    exchangedQuantity?: boolean
    size?: boolean
    quantity?: boolean
    wholesalePrice?: boolean
    retailPrice?: boolean
    selectedPrice?: boolean
    total?: boolean
    createdAt?: boolean
  }

  export type OrderItemOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "orderId" | "productId" | "productSku" | "productName" | "variantId" | "variantSku" | "overrideReason" | "exchangedQuantity" | "size" | "quantity" | "wholesalePrice" | "retailPrice" | "selectedPrice" | "total" | "createdAt", ExtArgs["result"]["orderItem"]>
  export type OrderItemInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    order?: boolean | OrderDefaultArgs<ExtArgs>
  }
  export type OrderItemIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    order?: boolean | OrderDefaultArgs<ExtArgs>
  }
  export type OrderItemIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    order?: boolean | OrderDefaultArgs<ExtArgs>
  }

  export type $OrderItemPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "OrderItem"
    objects: {
      order: Prisma.$OrderPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      orderId: string
      productId: string
      productSku: string
      productName: string
      variantId: string | null
      variantSku: string | null
      overrideReason: string | null
      exchangedQuantity: number | null
    mpesaStkResultCode: number | null
    exchangedQuantity: number | null
    mpesaStkResultCode: number | null
      size: string | null
      quantity: number
      wholesalePrice: Prisma.Decimal
      retailPrice: Prisma.Decimal | null
      selectedPrice: Prisma.Decimal
      total: Prisma.Decimal
      createdAt: Date
    }, ExtArgs["result"]["orderItem"]>
    composites: {}
  }

  type OrderItemGetPayload<S extends boolean | null | undefined | OrderItemDefaultArgs> = $Result.GetResult<Prisma.$OrderItemPayload, S>

  type OrderItemCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<OrderItemFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: OrderItemCountAggregateInputType | true
    }

  export interface OrderItemDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['OrderItem'], meta: { name: 'OrderItem' } }
    /**
     * Find zero or one OrderItem that matches the filter.
     * @param {OrderItemFindUniqueArgs} args - Arguments to find a OrderItem
     * @example
     * // Get one OrderItem
     * const orderItem = await prisma.orderItem.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends OrderItemFindUniqueArgs>(args: SelectSubset<T, OrderItemFindUniqueArgs<ExtArgs>>): Prisma__OrderItemClient<$Result.GetResult<Prisma.$OrderItemPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one OrderItem that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {OrderItemFindUniqueOrThrowArgs} args - Arguments to find a OrderItem
     * @example
     * // Get one OrderItem
     * const orderItem = await prisma.orderItem.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends OrderItemFindUniqueOrThrowArgs>(args: SelectSubset<T, OrderItemFindUniqueOrThrowArgs<ExtArgs>>): Prisma__OrderItemClient<$Result.GetResult<Prisma.$OrderItemPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first OrderItem that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OrderItemFindFirstArgs} args - Arguments to find a OrderItem
     * @example
     * // Get one OrderItem
     * const orderItem = await prisma.orderItem.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends OrderItemFindFirstArgs>(args?: SelectSubset<T, OrderItemFindFirstArgs<ExtArgs>>): Prisma__OrderItemClient<$Result.GetResult<Prisma.$OrderItemPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first OrderItem that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OrderItemFindFirstOrThrowArgs} args - Arguments to find a OrderItem
     * @example
     * // Get one OrderItem
     * const orderItem = await prisma.orderItem.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends OrderItemFindFirstOrThrowArgs>(args?: SelectSubset<T, OrderItemFindFirstOrThrowArgs<ExtArgs>>): Prisma__OrderItemClient<$Result.GetResult<Prisma.$OrderItemPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more OrderItems that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OrderItemFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all OrderItems
     * const orderItems = await prisma.orderItem.findMany()
     * 
     * // Get first 10 OrderItems
     * const orderItems = await prisma.orderItem.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const orderItemWithIdOnly = await prisma.orderItem.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends OrderItemFindManyArgs>(args?: SelectSubset<T, OrderItemFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$OrderItemPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a OrderItem.
     * @param {OrderItemCreateArgs} args - Arguments to create a OrderItem.
     * @example
     * // Create one OrderItem
     * const OrderItem = await prisma.orderItem.create({
     *   data: {
     *     // ... data to create a OrderItem
     *   }
     * })
     * 
     */
    create<T extends OrderItemCreateArgs>(args: SelectSubset<T, OrderItemCreateArgs<ExtArgs>>): Prisma__OrderItemClient<$Result.GetResult<Prisma.$OrderItemPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many OrderItems.
     * @param {OrderItemCreateManyArgs} args - Arguments to create many OrderItems.
     * @example
     * // Create many OrderItems
     * const orderItem = await prisma.orderItem.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends OrderItemCreateManyArgs>(args?: SelectSubset<T, OrderItemCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many OrderItems and returns the data saved in the database.
     * @param {OrderItemCreateManyAndReturnArgs} args - Arguments to create many OrderItems.
     * @example
     * // Create many OrderItems
     * const orderItem = await prisma.orderItem.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many OrderItems and only return the `id`
     * const orderItemWithIdOnly = await prisma.orderItem.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends OrderItemCreateManyAndReturnArgs>(args?: SelectSubset<T, OrderItemCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$OrderItemPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a OrderItem.
     * @param {OrderItemDeleteArgs} args - Arguments to delete one OrderItem.
     * @example
     * // Delete one OrderItem
     * const OrderItem = await prisma.orderItem.delete({
     *   where: {
     *     // ... filter to delete one OrderItem
     *   }
     * })
     * 
     */
    delete<T extends OrderItemDeleteArgs>(args: SelectSubset<T, OrderItemDeleteArgs<ExtArgs>>): Prisma__OrderItemClient<$Result.GetResult<Prisma.$OrderItemPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one OrderItem.
     * @param {OrderItemUpdateArgs} args - Arguments to update one OrderItem.
     * @example
     * // Update one OrderItem
     * const orderItem = await prisma.orderItem.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends OrderItemUpdateArgs>(args: SelectSubset<T, OrderItemUpdateArgs<ExtArgs>>): Prisma__OrderItemClient<$Result.GetResult<Prisma.$OrderItemPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more OrderItems.
     * @param {OrderItemDeleteManyArgs} args - Arguments to filter OrderItems to delete.
     * @example
     * // Delete a few OrderItems
     * const { count } = await prisma.orderItem.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends OrderItemDeleteManyArgs>(args?: SelectSubset<T, OrderItemDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more OrderItems.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OrderItemUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many OrderItems
     * const orderItem = await prisma.orderItem.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends OrderItemUpdateManyArgs>(args: SelectSubset<T, OrderItemUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more OrderItems and returns the data updated in the database.
     * @param {OrderItemUpdateManyAndReturnArgs} args - Arguments to update many OrderItems.
     * @example
     * // Update many OrderItems
     * const orderItem = await prisma.orderItem.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more OrderItems and only return the `id`
     * const orderItemWithIdOnly = await prisma.orderItem.updateManyAndReturn({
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
    updateManyAndReturn<T extends OrderItemUpdateManyAndReturnArgs>(args: SelectSubset<T, OrderItemUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$OrderItemPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one OrderItem.
     * @param {OrderItemUpsertArgs} args - Arguments to update or create a OrderItem.
     * @example
     * // Update or create a OrderItem
     * const orderItem = await prisma.orderItem.upsert({
     *   create: {
     *     // ... data to create a OrderItem
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the OrderItem we want to update
     *   }
     * })
     */
    upsert<T extends OrderItemUpsertArgs>(args: SelectSubset<T, OrderItemUpsertArgs<ExtArgs>>): Prisma__OrderItemClient<$Result.GetResult<Prisma.$OrderItemPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of OrderItems.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OrderItemCountArgs} args - Arguments to filter OrderItems to count.
     * @example
     * // Count the number of OrderItems
     * const count = await prisma.orderItem.count({
     *   where: {
     *     // ... the filter for the OrderItems we want to count
     *   }
     * })
    **/
    count<T extends OrderItemCountArgs>(
      args?: Subset<T, OrderItemCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], OrderItemCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a OrderItem.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OrderItemAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends OrderItemAggregateArgs>(args: Subset<T, OrderItemAggregateArgs>): Prisma.PrismaPromise<GetOrderItemAggregateType<T>>

    /**
     * Group by OrderItem.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OrderItemGroupByArgs} args - Group by arguments.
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
      T extends OrderItemGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: OrderItemGroupByArgs['orderBy'] }
        : { orderBy?: OrderItemGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, OrderItemGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetOrderItemGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the OrderItem model
   */
  readonly fields: OrderItemFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for OrderItem.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__OrderItemClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    order<T extends OrderDefaultArgs<ExtArgs> = {}>(args?: Subset<T, OrderDefaultArgs<ExtArgs>>): Prisma__OrderClient<$Result.GetResult<Prisma.$OrderPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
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
   * Fields of the OrderItem model
   */
  interface OrderItemFieldRefs {
    readonly id: FieldRef<"OrderItem", 'String'>
    readonly orderId: FieldRef<"OrderItem", 'String'>
    readonly productId: FieldRef<"OrderItem", 'String'>
    readonly productSku: FieldRef<"OrderItem", 'String'>
    readonly productName: FieldRef<"OrderItem", 'String'>
    readonly variantId: FieldRef<"OrderItem", 'String'>
    readonly variantSku: FieldRef<"OrderItem", 'String'>
    readonly overrideReason: FieldRef<"OrderItem", 'String'>
    readonly exchangedQuantity: FieldRef<"OrderItem", 'Int'>
    readonly size: FieldRef<"OrderItem", 'String'>
    readonly quantity: FieldRef<"OrderItem", 'Int'>
    readonly wholesalePrice: FieldRef<"OrderItem", 'Decimal'>
    readonly retailPrice: FieldRef<"OrderItem", 'Decimal'>
    readonly selectedPrice: FieldRef<"OrderItem", 'Decimal'>
    readonly total: FieldRef<"OrderItem", 'Decimal'>
    readonly createdAt: FieldRef<"OrderItem", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * OrderItem findUnique
   */
  export type OrderItemFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OrderItem
     */
    select?: OrderItemSelect<ExtArgs> | null
    /**
     * Omit specific fields from the OrderItem
     */
    omit?: OrderItemOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OrderItemInclude<ExtArgs> | null
    /**
     * Filter, which OrderItem to fetch.
     */
    where: OrderItemWhereUniqueInput
  }

  /**
   * OrderItem findUniqueOrThrow
   */
  export type OrderItemFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OrderItem
     */
    select?: OrderItemSelect<ExtArgs> | null
    /**
     * Omit specific fields from the OrderItem
     */
    omit?: OrderItemOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OrderItemInclude<ExtArgs> | null
    /**
     * Filter, which OrderItem to fetch.
     */
    where: OrderItemWhereUniqueInput
  }

  /**
   * OrderItem findFirst
   */
  export type OrderItemFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OrderItem
     */
    select?: OrderItemSelect<ExtArgs> | null
    /**
     * Omit specific fields from the OrderItem
     */
    omit?: OrderItemOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OrderItemInclude<ExtArgs> | null
    /**
     * Filter, which OrderItem to fetch.
     */
    where?: OrderItemWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of OrderItems to fetch.
     */
    orderBy?: OrderItemOrderByWithRelationInput | OrderItemOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for OrderItems.
     */
    cursor?: OrderItemWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` OrderItems from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` OrderItems.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of OrderItems.
     */
    distinct?: OrderItemScalarFieldEnum | OrderItemScalarFieldEnum[]
  }

  /**
   * OrderItem findFirstOrThrow
   */
  export type OrderItemFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OrderItem
     */
    select?: OrderItemSelect<ExtArgs> | null
    /**
     * Omit specific fields from the OrderItem
     */
    omit?: OrderItemOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OrderItemInclude<ExtArgs> | null
    /**
     * Filter, which OrderItem to fetch.
     */
    where?: OrderItemWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of OrderItems to fetch.
     */
    orderBy?: OrderItemOrderByWithRelationInput | OrderItemOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for OrderItems.
     */
    cursor?: OrderItemWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` OrderItems from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` OrderItems.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of OrderItems.
     */
    distinct?: OrderItemScalarFieldEnum | OrderItemScalarFieldEnum[]
  }

  /**
   * OrderItem findMany
   */
  export type OrderItemFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OrderItem
     */
    select?: OrderItemSelect<ExtArgs> | null
    /**
     * Omit specific fields from the OrderItem
     */
    omit?: OrderItemOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OrderItemInclude<ExtArgs> | null
    /**
     * Filter, which OrderItems to fetch.
     */
    where?: OrderItemWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of OrderItems to fetch.
     */
    orderBy?: OrderItemOrderByWithRelationInput | OrderItemOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing OrderItems.
     */
    cursor?: OrderItemWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` OrderItems from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` OrderItems.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of OrderItems.
     */
    distinct?: OrderItemScalarFieldEnum | OrderItemScalarFieldEnum[]
  }

  /**
   * OrderItem create
   */
  export type OrderItemCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OrderItem
     */
    select?: OrderItemSelect<ExtArgs> | null
    /**
     * Omit specific fields from the OrderItem
     */
    omit?: OrderItemOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OrderItemInclude<ExtArgs> | null
    /**
     * The data needed to create a OrderItem.
     */
    data: XOR<OrderItemCreateInput, OrderItemUncheckedCreateInput>
  }

  /**
   * OrderItem createMany
   */
  export type OrderItemCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many OrderItems.
     */
    data: OrderItemCreateManyInput | OrderItemCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * OrderItem createManyAndReturn
   */
  export type OrderItemCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OrderItem
     */
    select?: OrderItemSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the OrderItem
     */
    omit?: OrderItemOmit<ExtArgs> | null
    /**
     * The data used to create many OrderItems.
     */
    data: OrderItemCreateManyInput | OrderItemCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OrderItemIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * OrderItem update
   */
  export type OrderItemUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OrderItem
     */
    select?: OrderItemSelect<ExtArgs> | null
    /**
     * Omit specific fields from the OrderItem
     */
    omit?: OrderItemOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OrderItemInclude<ExtArgs> | null
    /**
     * The data needed to update a OrderItem.
     */
    data: XOR<OrderItemUpdateInput, OrderItemUncheckedUpdateInput>
    /**
     * Choose, which OrderItem to update.
     */
    where: OrderItemWhereUniqueInput
  }

  /**
   * OrderItem updateMany
   */
  export type OrderItemUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update OrderItems.
     */
    data: XOR<OrderItemUpdateManyMutationInput, OrderItemUncheckedUpdateManyInput>
    /**
     * Filter which OrderItems to update
     */
    where?: OrderItemWhereInput
    /**
     * Limit how many OrderItems to update.
     */
    limit?: number
  }

  /**
   * OrderItem updateManyAndReturn
   */
  export type OrderItemUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OrderItem
     */
    select?: OrderItemSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the OrderItem
     */
    omit?: OrderItemOmit<ExtArgs> | null
    /**
     * The data used to update OrderItems.
     */
    data: XOR<OrderItemUpdateManyMutationInput, OrderItemUncheckedUpdateManyInput>
    /**
     * Filter which OrderItems to update
     */
    where?: OrderItemWhereInput
    /**
     * Limit how many OrderItems to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OrderItemIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * OrderItem upsert
   */
  export type OrderItemUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OrderItem
     */
    select?: OrderItemSelect<ExtArgs> | null
    /**
     * Omit specific fields from the OrderItem
     */
    omit?: OrderItemOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OrderItemInclude<ExtArgs> | null
    /**
     * The filter to search for the OrderItem to update in case it exists.
     */
    where: OrderItemWhereUniqueInput
    /**
     * In case the OrderItem found by the `where` argument doesn't exist, create a new OrderItem with this data.
     */
    create: XOR<OrderItemCreateInput, OrderItemUncheckedCreateInput>
    /**
     * In case the OrderItem was found with the provided `where` argument, update it with this data.
     */
    update: XOR<OrderItemUpdateInput, OrderItemUncheckedUpdateInput>
  }

  /**
   * OrderItem delete
   */
  export type OrderItemDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OrderItem
     */
    select?: OrderItemSelect<ExtArgs> | null
    /**
     * Omit specific fields from the OrderItem
     */
    omit?: OrderItemOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OrderItemInclude<ExtArgs> | null
    /**
     * Filter which OrderItem to delete.
     */
    where: OrderItemWhereUniqueInput
  }

  /**
   * OrderItem deleteMany
   */
  export type OrderItemDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which OrderItems to delete
     */
    where?: OrderItemWhereInput
    /**
     * Limit how many OrderItems to delete.
     */
    limit?: number
  }

  /**
   * OrderItem without action
   */
  export type OrderItemDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OrderItem
     */
    select?: OrderItemSelect<ExtArgs> | null
    /**
     * Omit specific fields from the OrderItem
     */
    omit?: OrderItemOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OrderItemInclude<ExtArgs> | null
  }


  /**
   * Model OrderPayment
   */

  export type AggregateOrderPayment = {
    _count: OrderPaymentCountAggregateOutputType | null
    _avg: OrderPaymentAvgAggregateOutputType | null
    _sum: OrderPaymentSumAggregateOutputType | null
    _min: OrderPaymentMinAggregateOutputType | null
    _max: OrderPaymentMaxAggregateOutputType | null
  }

  export type OrderPaymentAvgAggregateOutputType = {
    amountTendered: Decimal | null
    amountApplied: Decimal | null
    changeGiven: Decimal | null
  }

  export type OrderPaymentSumAggregateOutputType = {
    amountTendered: Decimal | null
    amountApplied: Decimal | null
    changeGiven: Decimal | null
  }

  export type OrderPaymentMinAggregateOutputType = {
    id: string | null
    orderId: string | null
    method: $Enums.PaymentMethod | null
    amountTendered: Decimal | null
    amountApplied: Decimal | null
    changeGiven: Decimal | null
    recordedBy: string | null
    createdAt: Date | null
  }

  export type OrderPaymentMaxAggregateOutputType = {
    id: string | null
    orderId: string | null
    method: $Enums.PaymentMethod | null
    amountTendered: Decimal | null
    amountApplied: Decimal | null
    changeGiven: Decimal | null
    recordedBy: string | null
    createdAt: Date | null
  }

  export type OrderPaymentCountAggregateOutputType = {
    id: number
    orderId: number
    method: number
    amountTendered: number
    amountApplied: number
    changeGiven: number
    recordedBy: number
    createdAt: number
    _all: number
  }


  export type OrderPaymentAvgAggregateInputType = {
    amountTendered?: true
    amountApplied?: true
    changeGiven?: true
  }

  export type OrderPaymentSumAggregateInputType = {
    amountTendered?: true
    amountApplied?: true
    changeGiven?: true
  }

  export type OrderPaymentMinAggregateInputType = {
    id?: true
    orderId?: true
    method?: true
    amountTendered?: true
    amountApplied?: true
    changeGiven?: true
    recordedBy?: true
    createdAt?: true
  }

  export type OrderPaymentMaxAggregateInputType = {
    id?: true
    orderId?: true
    method?: true
    amountTendered?: true
    amountApplied?: true
    changeGiven?: true
    recordedBy?: true
    createdAt?: true
  }

  export type OrderPaymentCountAggregateInputType = {
    id?: true
    orderId?: true
    method?: true
    amountTendered?: true
    amountApplied?: true
    changeGiven?: true
    recordedBy?: true
    createdAt?: true
    _all?: true
  }

  export type OrderPaymentAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which OrderPayment to aggregate.
     */
    where?: OrderPaymentWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of OrderPayments to fetch.
     */
    orderBy?: OrderPaymentOrderByWithRelationInput | OrderPaymentOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: OrderPaymentWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` OrderPayments from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` OrderPayments.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned OrderPayments
    **/
    _count?: true | OrderPaymentCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: OrderPaymentAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: OrderPaymentSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: OrderPaymentMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: OrderPaymentMaxAggregateInputType
  }

  export type GetOrderPaymentAggregateType<T extends OrderPaymentAggregateArgs> = {
        [P in keyof T & keyof AggregateOrderPayment]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateOrderPayment[P]>
      : GetScalarType<T[P], AggregateOrderPayment[P]>
  }




  export type OrderPaymentGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: OrderPaymentWhereInput
    orderBy?: OrderPaymentOrderByWithAggregationInput | OrderPaymentOrderByWithAggregationInput[]
    by: OrderPaymentScalarFieldEnum[] | OrderPaymentScalarFieldEnum
    having?: OrderPaymentScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: OrderPaymentCountAggregateInputType | true
    _avg?: OrderPaymentAvgAggregateInputType
    _sum?: OrderPaymentSumAggregateInputType
    _min?: OrderPaymentMinAggregateInputType
    _max?: OrderPaymentMaxAggregateInputType
  }

  export type OrderPaymentGroupByOutputType = {
    id: string
    orderId: string
    method: $Enums.PaymentMethod
    amountTendered: Decimal
    amountApplied: Decimal
    changeGiven: Decimal
    recordedBy: string
    createdAt: Date
    _count: OrderPaymentCountAggregateOutputType | null
    _avg: OrderPaymentAvgAggregateOutputType | null
    _sum: OrderPaymentSumAggregateOutputType | null
    _min: OrderPaymentMinAggregateOutputType | null
    _max: OrderPaymentMaxAggregateOutputType | null
  }

  type GetOrderPaymentGroupByPayload<T extends OrderPaymentGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<OrderPaymentGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof OrderPaymentGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], OrderPaymentGroupByOutputType[P]>
            : GetScalarType<T[P], OrderPaymentGroupByOutputType[P]>
        }
      >
    >


  export type OrderPaymentSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    orderId?: boolean
    method?: boolean
    amountTendered?: boolean
    amountApplied?: boolean
    changeGiven?: boolean
    recordedBy?: boolean
    createdAt?: boolean
    order?: boolean | OrderDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["orderPayment"]>

  export type OrderPaymentSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    orderId?: boolean
    method?: boolean
    amountTendered?: boolean
    amountApplied?: boolean
    changeGiven?: boolean
    recordedBy?: boolean
    createdAt?: boolean
    order?: boolean | OrderDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["orderPayment"]>

  export type OrderPaymentSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    orderId?: boolean
    method?: boolean
    amountTendered?: boolean
    amountApplied?: boolean
    changeGiven?: boolean
    recordedBy?: boolean
    createdAt?: boolean
    order?: boolean | OrderDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["orderPayment"]>

  export type OrderPaymentSelectScalar = {
    id?: boolean
    orderId?: boolean
    method?: boolean
    amountTendered?: boolean
    amountApplied?: boolean
    changeGiven?: boolean
    recordedBy?: boolean
    createdAt?: boolean
  }

  export type OrderPaymentOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "orderId" | "method" | "amountTendered" | "amountApplied" | "changeGiven" | "recordedBy" | "createdAt", ExtArgs["result"]["orderPayment"]>
  export type OrderPaymentInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    order?: boolean | OrderDefaultArgs<ExtArgs>
  }
  export type OrderPaymentIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    order?: boolean | OrderDefaultArgs<ExtArgs>
  }
  export type OrderPaymentIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    order?: boolean | OrderDefaultArgs<ExtArgs>
  }

  export type $OrderPaymentPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "OrderPayment"
    objects: {
      order: Prisma.$OrderPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      orderId: string
      method: $Enums.PaymentMethod
      amountTendered: Prisma.Decimal
      amountApplied: Prisma.Decimal
      changeGiven: Prisma.Decimal
      recordedBy: string
      createdAt: Date
    }, ExtArgs["result"]["orderPayment"]>
    composites: {}
  }

  type OrderPaymentGetPayload<S extends boolean | null | undefined | OrderPaymentDefaultArgs> = $Result.GetResult<Prisma.$OrderPaymentPayload, S>

  type OrderPaymentCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<OrderPaymentFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: OrderPaymentCountAggregateInputType | true
    }

  export interface OrderPaymentDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['OrderPayment'], meta: { name: 'OrderPayment' } }
    /**
     * Find zero or one OrderPayment that matches the filter.
     * @param {OrderPaymentFindUniqueArgs} args - Arguments to find a OrderPayment
     * @example
     * // Get one OrderPayment
     * const orderPayment = await prisma.orderPayment.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends OrderPaymentFindUniqueArgs>(args: SelectSubset<T, OrderPaymentFindUniqueArgs<ExtArgs>>): Prisma__OrderPaymentClient<$Result.GetResult<Prisma.$OrderPaymentPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one OrderPayment that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {OrderPaymentFindUniqueOrThrowArgs} args - Arguments to find a OrderPayment
     * @example
     * // Get one OrderPayment
     * const orderPayment = await prisma.orderPayment.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends OrderPaymentFindUniqueOrThrowArgs>(args: SelectSubset<T, OrderPaymentFindUniqueOrThrowArgs<ExtArgs>>): Prisma__OrderPaymentClient<$Result.GetResult<Prisma.$OrderPaymentPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first OrderPayment that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OrderPaymentFindFirstArgs} args - Arguments to find a OrderPayment
     * @example
     * // Get one OrderPayment
     * const orderPayment = await prisma.orderPayment.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends OrderPaymentFindFirstArgs>(args?: SelectSubset<T, OrderPaymentFindFirstArgs<ExtArgs>>): Prisma__OrderPaymentClient<$Result.GetResult<Prisma.$OrderPaymentPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first OrderPayment that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OrderPaymentFindFirstOrThrowArgs} args - Arguments to find a OrderPayment
     * @example
     * // Get one OrderPayment
     * const orderPayment = await prisma.orderPayment.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends OrderPaymentFindFirstOrThrowArgs>(args?: SelectSubset<T, OrderPaymentFindFirstOrThrowArgs<ExtArgs>>): Prisma__OrderPaymentClient<$Result.GetResult<Prisma.$OrderPaymentPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more OrderPayments that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OrderPaymentFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all OrderPayments
     * const orderPayments = await prisma.orderPayment.findMany()
     * 
     * // Get first 10 OrderPayments
     * const orderPayments = await prisma.orderPayment.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const orderPaymentWithIdOnly = await prisma.orderPayment.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends OrderPaymentFindManyArgs>(args?: SelectSubset<T, OrderPaymentFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$OrderPaymentPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a OrderPayment.
     * @param {OrderPaymentCreateArgs} args - Arguments to create a OrderPayment.
     * @example
     * // Create one OrderPayment
     * const OrderPayment = await prisma.orderPayment.create({
     *   data: {
     *     // ... data to create a OrderPayment
     *   }
     * })
     * 
     */
    create<T extends OrderPaymentCreateArgs>(args: SelectSubset<T, OrderPaymentCreateArgs<ExtArgs>>): Prisma__OrderPaymentClient<$Result.GetResult<Prisma.$OrderPaymentPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many OrderPayments.
     * @param {OrderPaymentCreateManyArgs} args - Arguments to create many OrderPayments.
     * @example
     * // Create many OrderPayments
     * const orderPayment = await prisma.orderPayment.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends OrderPaymentCreateManyArgs>(args?: SelectSubset<T, OrderPaymentCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many OrderPayments and returns the data saved in the database.
     * @param {OrderPaymentCreateManyAndReturnArgs} args - Arguments to create many OrderPayments.
     * @example
     * // Create many OrderPayments
     * const orderPayment = await prisma.orderPayment.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many OrderPayments and only return the `id`
     * const orderPaymentWithIdOnly = await prisma.orderPayment.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends OrderPaymentCreateManyAndReturnArgs>(args?: SelectSubset<T, OrderPaymentCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$OrderPaymentPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a OrderPayment.
     * @param {OrderPaymentDeleteArgs} args - Arguments to delete one OrderPayment.
     * @example
     * // Delete one OrderPayment
     * const OrderPayment = await prisma.orderPayment.delete({
     *   where: {
     *     // ... filter to delete one OrderPayment
     *   }
     * })
     * 
     */
    delete<T extends OrderPaymentDeleteArgs>(args: SelectSubset<T, OrderPaymentDeleteArgs<ExtArgs>>): Prisma__OrderPaymentClient<$Result.GetResult<Prisma.$OrderPaymentPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one OrderPayment.
     * @param {OrderPaymentUpdateArgs} args - Arguments to update one OrderPayment.
     * @example
     * // Update one OrderPayment
     * const orderPayment = await prisma.orderPayment.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends OrderPaymentUpdateArgs>(args: SelectSubset<T, OrderPaymentUpdateArgs<ExtArgs>>): Prisma__OrderPaymentClient<$Result.GetResult<Prisma.$OrderPaymentPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more OrderPayments.
     * @param {OrderPaymentDeleteManyArgs} args - Arguments to filter OrderPayments to delete.
     * @example
     * // Delete a few OrderPayments
     * const { count } = await prisma.orderPayment.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends OrderPaymentDeleteManyArgs>(args?: SelectSubset<T, OrderPaymentDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more OrderPayments.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OrderPaymentUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many OrderPayments
     * const orderPayment = await prisma.orderPayment.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends OrderPaymentUpdateManyArgs>(args: SelectSubset<T, OrderPaymentUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more OrderPayments and returns the data updated in the database.
     * @param {OrderPaymentUpdateManyAndReturnArgs} args - Arguments to update many OrderPayments.
     * @example
     * // Update many OrderPayments
     * const orderPayment = await prisma.orderPayment.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more OrderPayments and only return the `id`
     * const orderPaymentWithIdOnly = await prisma.orderPayment.updateManyAndReturn({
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
    updateManyAndReturn<T extends OrderPaymentUpdateManyAndReturnArgs>(args: SelectSubset<T, OrderPaymentUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$OrderPaymentPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one OrderPayment.
     * @param {OrderPaymentUpsertArgs} args - Arguments to update or create a OrderPayment.
     * @example
     * // Update or create a OrderPayment
     * const orderPayment = await prisma.orderPayment.upsert({
     *   create: {
     *     // ... data to create a OrderPayment
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the OrderPayment we want to update
     *   }
     * })
     */
    upsert<T extends OrderPaymentUpsertArgs>(args: SelectSubset<T, OrderPaymentUpsertArgs<ExtArgs>>): Prisma__OrderPaymentClient<$Result.GetResult<Prisma.$OrderPaymentPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of OrderPayments.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OrderPaymentCountArgs} args - Arguments to filter OrderPayments to count.
     * @example
     * // Count the number of OrderPayments
     * const count = await prisma.orderPayment.count({
     *   where: {
     *     // ... the filter for the OrderPayments we want to count
     *   }
     * })
    **/
    count<T extends OrderPaymentCountArgs>(
      args?: Subset<T, OrderPaymentCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], OrderPaymentCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a OrderPayment.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OrderPaymentAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends OrderPaymentAggregateArgs>(args: Subset<T, OrderPaymentAggregateArgs>): Prisma.PrismaPromise<GetOrderPaymentAggregateType<T>>

    /**
     * Group by OrderPayment.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OrderPaymentGroupByArgs} args - Group by arguments.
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
      T extends OrderPaymentGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: OrderPaymentGroupByArgs['orderBy'] }
        : { orderBy?: OrderPaymentGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, OrderPaymentGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetOrderPaymentGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the OrderPayment model
   */
  readonly fields: OrderPaymentFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for OrderPayment.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__OrderPaymentClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    order<T extends OrderDefaultArgs<ExtArgs> = {}>(args?: Subset<T, OrderDefaultArgs<ExtArgs>>): Prisma__OrderClient<$Result.GetResult<Prisma.$OrderPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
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
   * Fields of the OrderPayment model
   */
  interface OrderPaymentFieldRefs {
    readonly id: FieldRef<"OrderPayment", 'String'>
    readonly orderId: FieldRef<"OrderPayment", 'String'>
    readonly method: FieldRef<"OrderPayment", 'PaymentMethod'>
    readonly amountTendered: FieldRef<"OrderPayment", 'Decimal'>
    readonly amountApplied: FieldRef<"OrderPayment", 'Decimal'>
    readonly changeGiven: FieldRef<"OrderPayment", 'Decimal'>
    readonly recordedBy: FieldRef<"OrderPayment", 'String'>
    readonly createdAt: FieldRef<"OrderPayment", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * OrderPayment findUnique
   */
  export type OrderPaymentFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OrderPayment
     */
    select?: OrderPaymentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the OrderPayment
     */
    omit?: OrderPaymentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OrderPaymentInclude<ExtArgs> | null
    /**
     * Filter, which OrderPayment to fetch.
     */
    where: OrderPaymentWhereUniqueInput
  }

  /**
   * OrderPayment findUniqueOrThrow
   */
  export type OrderPaymentFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OrderPayment
     */
    select?: OrderPaymentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the OrderPayment
     */
    omit?: OrderPaymentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OrderPaymentInclude<ExtArgs> | null
    /**
     * Filter, which OrderPayment to fetch.
     */
    where: OrderPaymentWhereUniqueInput
  }

  /**
   * OrderPayment findFirst
   */
  export type OrderPaymentFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OrderPayment
     */
    select?: OrderPaymentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the OrderPayment
     */
    omit?: OrderPaymentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OrderPaymentInclude<ExtArgs> | null
    /**
     * Filter, which OrderPayment to fetch.
     */
    where?: OrderPaymentWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of OrderPayments to fetch.
     */
    orderBy?: OrderPaymentOrderByWithRelationInput | OrderPaymentOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for OrderPayments.
     */
    cursor?: OrderPaymentWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` OrderPayments from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` OrderPayments.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of OrderPayments.
     */
    distinct?: OrderPaymentScalarFieldEnum | OrderPaymentScalarFieldEnum[]
  }

  /**
   * OrderPayment findFirstOrThrow
   */
  export type OrderPaymentFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OrderPayment
     */
    select?: OrderPaymentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the OrderPayment
     */
    omit?: OrderPaymentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OrderPaymentInclude<ExtArgs> | null
    /**
     * Filter, which OrderPayment to fetch.
     */
    where?: OrderPaymentWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of OrderPayments to fetch.
     */
    orderBy?: OrderPaymentOrderByWithRelationInput | OrderPaymentOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for OrderPayments.
     */
    cursor?: OrderPaymentWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` OrderPayments from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` OrderPayments.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of OrderPayments.
     */
    distinct?: OrderPaymentScalarFieldEnum | OrderPaymentScalarFieldEnum[]
  }

  /**
   * OrderPayment findMany
   */
  export type OrderPaymentFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OrderPayment
     */
    select?: OrderPaymentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the OrderPayment
     */
    omit?: OrderPaymentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OrderPaymentInclude<ExtArgs> | null
    /**
     * Filter, which OrderPayments to fetch.
     */
    where?: OrderPaymentWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of OrderPayments to fetch.
     */
    orderBy?: OrderPaymentOrderByWithRelationInput | OrderPaymentOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing OrderPayments.
     */
    cursor?: OrderPaymentWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` OrderPayments from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` OrderPayments.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of OrderPayments.
     */
    distinct?: OrderPaymentScalarFieldEnum | OrderPaymentScalarFieldEnum[]
  }

  /**
   * OrderPayment create
   */
  export type OrderPaymentCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OrderPayment
     */
    select?: OrderPaymentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the OrderPayment
     */
    omit?: OrderPaymentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OrderPaymentInclude<ExtArgs> | null
    /**
     * The data needed to create a OrderPayment.
     */
    data: XOR<OrderPaymentCreateInput, OrderPaymentUncheckedCreateInput>
  }

  /**
   * OrderPayment createMany
   */
  export type OrderPaymentCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many OrderPayments.
     */
    data: OrderPaymentCreateManyInput | OrderPaymentCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * OrderPayment createManyAndReturn
   */
  export type OrderPaymentCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OrderPayment
     */
    select?: OrderPaymentSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the OrderPayment
     */
    omit?: OrderPaymentOmit<ExtArgs> | null
    /**
     * The data used to create many OrderPayments.
     */
    data: OrderPaymentCreateManyInput | OrderPaymentCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OrderPaymentIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * OrderPayment update
   */
  export type OrderPaymentUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OrderPayment
     */
    select?: OrderPaymentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the OrderPayment
     */
    omit?: OrderPaymentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OrderPaymentInclude<ExtArgs> | null
    /**
     * The data needed to update a OrderPayment.
     */
    data: XOR<OrderPaymentUpdateInput, OrderPaymentUncheckedUpdateInput>
    /**
     * Choose, which OrderPayment to update.
     */
    where: OrderPaymentWhereUniqueInput
  }

  /**
   * OrderPayment updateMany
   */
  export type OrderPaymentUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update OrderPayments.
     */
    data: XOR<OrderPaymentUpdateManyMutationInput, OrderPaymentUncheckedUpdateManyInput>
    /**
     * Filter which OrderPayments to update
     */
    where?: OrderPaymentWhereInput
    /**
     * Limit how many OrderPayments to update.
     */
    limit?: number
  }

  /**
   * OrderPayment updateManyAndReturn
   */
  export type OrderPaymentUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OrderPayment
     */
    select?: OrderPaymentSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the OrderPayment
     */
    omit?: OrderPaymentOmit<ExtArgs> | null
    /**
     * The data used to update OrderPayments.
     */
    data: XOR<OrderPaymentUpdateManyMutationInput, OrderPaymentUncheckedUpdateManyInput>
    /**
     * Filter which OrderPayments to update
     */
    where?: OrderPaymentWhereInput
    /**
     * Limit how many OrderPayments to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OrderPaymentIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * OrderPayment upsert
   */
  export type OrderPaymentUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OrderPayment
     */
    select?: OrderPaymentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the OrderPayment
     */
    omit?: OrderPaymentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OrderPaymentInclude<ExtArgs> | null
    /**
     * The filter to search for the OrderPayment to update in case it exists.
     */
    where: OrderPaymentWhereUniqueInput
    /**
     * In case the OrderPayment found by the `where` argument doesn't exist, create a new OrderPayment with this data.
     */
    create: XOR<OrderPaymentCreateInput, OrderPaymentUncheckedCreateInput>
    /**
     * In case the OrderPayment was found with the provided `where` argument, update it with this data.
     */
    update: XOR<OrderPaymentUpdateInput, OrderPaymentUncheckedUpdateInput>
  }

  /**
   * OrderPayment delete
   */
  export type OrderPaymentDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OrderPayment
     */
    select?: OrderPaymentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the OrderPayment
     */
    omit?: OrderPaymentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OrderPaymentInclude<ExtArgs> | null
    /**
     * Filter which OrderPayment to delete.
     */
    where: OrderPaymentWhereUniqueInput
  }

  /**
   * OrderPayment deleteMany
   */
  export type OrderPaymentDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which OrderPayments to delete
     */
    where?: OrderPaymentWhereInput
    /**
     * Limit how many OrderPayments to delete.
     */
    limit?: number
  }

  /**
   * OrderPayment without action
   */
  export type OrderPaymentDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OrderPayment
     */
    select?: OrderPaymentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the OrderPayment
     */
    omit?: OrderPaymentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OrderPaymentInclude<ExtArgs> | null
  }


  /**
   * Model OrderApproval
   */

  export type AggregateOrderApproval = {
    _count: OrderApprovalCountAggregateOutputType | null
    _min: OrderApprovalMinAggregateOutputType | null
    _max: OrderApprovalMaxAggregateOutputType | null
  }

  export type OrderApprovalMinAggregateOutputType = {
    id: string | null
    orderId: string | null
    approvedBy: string | null
    previousStatus: $Enums.OrderStatus | null
    newStatus: $Enums.OrderStatus | null
    reason: string | null
    createdAt: Date | null
  }

  export type OrderApprovalMaxAggregateOutputType = {
    id: string | null
    orderId: string | null
    approvedBy: string | null
    previousStatus: $Enums.OrderStatus | null
    newStatus: $Enums.OrderStatus | null
    reason: string | null
    createdAt: Date | null
  }

  export type OrderApprovalCountAggregateOutputType = {
    id: number
    orderId: number
    approvedBy: number
    previousStatus: number
    newStatus: number
    reason: number
    createdAt: number
    _all: number
  }


  export type OrderApprovalMinAggregateInputType = {
    id?: true
    orderId?: true
    approvedBy?: true
    previousStatus?: true
    newStatus?: true
    reason?: true
    createdAt?: true
  }

  export type OrderApprovalMaxAggregateInputType = {
    id?: true
    orderId?: true
    approvedBy?: true
    previousStatus?: true
    newStatus?: true
    reason?: true
    createdAt?: true
  }

  export type OrderApprovalCountAggregateInputType = {
    id?: true
    orderId?: true
    approvedBy?: true
    previousStatus?: true
    newStatus?: true
    reason?: true
    createdAt?: true
    _all?: true
  }

  export type OrderApprovalAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which OrderApproval to aggregate.
     */
    where?: OrderApprovalWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of OrderApprovals to fetch.
     */
    orderBy?: OrderApprovalOrderByWithRelationInput | OrderApprovalOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: OrderApprovalWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` OrderApprovals from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` OrderApprovals.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned OrderApprovals
    **/
    _count?: true | OrderApprovalCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: OrderApprovalMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: OrderApprovalMaxAggregateInputType
  }

  export type GetOrderApprovalAggregateType<T extends OrderApprovalAggregateArgs> = {
        [P in keyof T & keyof AggregateOrderApproval]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateOrderApproval[P]>
      : GetScalarType<T[P], AggregateOrderApproval[P]>
  }




  export type OrderApprovalGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: OrderApprovalWhereInput
    orderBy?: OrderApprovalOrderByWithAggregationInput | OrderApprovalOrderByWithAggregationInput[]
    by: OrderApprovalScalarFieldEnum[] | OrderApprovalScalarFieldEnum
    having?: OrderApprovalScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: OrderApprovalCountAggregateInputType | true
    _min?: OrderApprovalMinAggregateInputType
    _max?: OrderApprovalMaxAggregateInputType
  }

  export type OrderApprovalGroupByOutputType = {
    id: string
    orderId: string
    approvedBy: string
    previousStatus: $Enums.OrderStatus
    newStatus: $Enums.OrderStatus
    reason: string | null
    createdAt: Date
    _count: OrderApprovalCountAggregateOutputType | null
    _min: OrderApprovalMinAggregateOutputType | null
    _max: OrderApprovalMaxAggregateOutputType | null
  }

  type GetOrderApprovalGroupByPayload<T extends OrderApprovalGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<OrderApprovalGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof OrderApprovalGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], OrderApprovalGroupByOutputType[P]>
            : GetScalarType<T[P], OrderApprovalGroupByOutputType[P]>
        }
      >
    >


  export type OrderApprovalSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    orderId?: boolean
    approvedBy?: boolean
    previousStatus?: boolean
    newStatus?: boolean
    reason?: boolean
    createdAt?: boolean
    order?: boolean | OrderDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["orderApproval"]>

  export type OrderApprovalSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    orderId?: boolean
    approvedBy?: boolean
    previousStatus?: boolean
    newStatus?: boolean
    reason?: boolean
    createdAt?: boolean
    order?: boolean | OrderDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["orderApproval"]>

  export type OrderApprovalSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    orderId?: boolean
    approvedBy?: boolean
    previousStatus?: boolean
    newStatus?: boolean
    reason?: boolean
    createdAt?: boolean
    order?: boolean | OrderDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["orderApproval"]>

  export type OrderApprovalSelectScalar = {
    id?: boolean
    orderId?: boolean
    approvedBy?: boolean
    previousStatus?: boolean
    newStatus?: boolean
    reason?: boolean
    createdAt?: boolean
  }

  export type OrderApprovalOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "orderId" | "approvedBy" | "previousStatus" | "newStatus" | "reason" | "createdAt", ExtArgs["result"]["orderApproval"]>
  export type OrderApprovalInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    order?: boolean | OrderDefaultArgs<ExtArgs>
  }
  export type OrderApprovalIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    order?: boolean | OrderDefaultArgs<ExtArgs>
  }
  export type OrderApprovalIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    order?: boolean | OrderDefaultArgs<ExtArgs>
  }

  export type $OrderApprovalPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "OrderApproval"
    objects: {
      order: Prisma.$OrderPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      orderId: string
      approvedBy: string
      previousStatus: $Enums.OrderStatus
      newStatus: $Enums.OrderStatus
      reason: string | null
      createdAt: Date
    }, ExtArgs["result"]["orderApproval"]>
    composites: {}
  }

  type OrderApprovalGetPayload<S extends boolean | null | undefined | OrderApprovalDefaultArgs> = $Result.GetResult<Prisma.$OrderApprovalPayload, S>

  type OrderApprovalCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<OrderApprovalFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: OrderApprovalCountAggregateInputType | true
    }

  export interface OrderApprovalDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['OrderApproval'], meta: { name: 'OrderApproval' } }
    /**
     * Find zero or one OrderApproval that matches the filter.
     * @param {OrderApprovalFindUniqueArgs} args - Arguments to find a OrderApproval
     * @example
     * // Get one OrderApproval
     * const orderApproval = await prisma.orderApproval.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends OrderApprovalFindUniqueArgs>(args: SelectSubset<T, OrderApprovalFindUniqueArgs<ExtArgs>>): Prisma__OrderApprovalClient<$Result.GetResult<Prisma.$OrderApprovalPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one OrderApproval that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {OrderApprovalFindUniqueOrThrowArgs} args - Arguments to find a OrderApproval
     * @example
     * // Get one OrderApproval
     * const orderApproval = await prisma.orderApproval.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends OrderApprovalFindUniqueOrThrowArgs>(args: SelectSubset<T, OrderApprovalFindUniqueOrThrowArgs<ExtArgs>>): Prisma__OrderApprovalClient<$Result.GetResult<Prisma.$OrderApprovalPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first OrderApproval that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OrderApprovalFindFirstArgs} args - Arguments to find a OrderApproval
     * @example
     * // Get one OrderApproval
     * const orderApproval = await prisma.orderApproval.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends OrderApprovalFindFirstArgs>(args?: SelectSubset<T, OrderApprovalFindFirstArgs<ExtArgs>>): Prisma__OrderApprovalClient<$Result.GetResult<Prisma.$OrderApprovalPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first OrderApproval that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OrderApprovalFindFirstOrThrowArgs} args - Arguments to find a OrderApproval
     * @example
     * // Get one OrderApproval
     * const orderApproval = await prisma.orderApproval.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends OrderApprovalFindFirstOrThrowArgs>(args?: SelectSubset<T, OrderApprovalFindFirstOrThrowArgs<ExtArgs>>): Prisma__OrderApprovalClient<$Result.GetResult<Prisma.$OrderApprovalPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more OrderApprovals that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OrderApprovalFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all OrderApprovals
     * const orderApprovals = await prisma.orderApproval.findMany()
     * 
     * // Get first 10 OrderApprovals
     * const orderApprovals = await prisma.orderApproval.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const orderApprovalWithIdOnly = await prisma.orderApproval.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends OrderApprovalFindManyArgs>(args?: SelectSubset<T, OrderApprovalFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$OrderApprovalPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a OrderApproval.
     * @param {OrderApprovalCreateArgs} args - Arguments to create a OrderApproval.
     * @example
     * // Create one OrderApproval
     * const OrderApproval = await prisma.orderApproval.create({
     *   data: {
     *     // ... data to create a OrderApproval
     *   }
     * })
     * 
     */
    create<T extends OrderApprovalCreateArgs>(args: SelectSubset<T, OrderApprovalCreateArgs<ExtArgs>>): Prisma__OrderApprovalClient<$Result.GetResult<Prisma.$OrderApprovalPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many OrderApprovals.
     * @param {OrderApprovalCreateManyArgs} args - Arguments to create many OrderApprovals.
     * @example
     * // Create many OrderApprovals
     * const orderApproval = await prisma.orderApproval.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends OrderApprovalCreateManyArgs>(args?: SelectSubset<T, OrderApprovalCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many OrderApprovals and returns the data saved in the database.
     * @param {OrderApprovalCreateManyAndReturnArgs} args - Arguments to create many OrderApprovals.
     * @example
     * // Create many OrderApprovals
     * const orderApproval = await prisma.orderApproval.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many OrderApprovals and only return the `id`
     * const orderApprovalWithIdOnly = await prisma.orderApproval.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends OrderApprovalCreateManyAndReturnArgs>(args?: SelectSubset<T, OrderApprovalCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$OrderApprovalPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a OrderApproval.
     * @param {OrderApprovalDeleteArgs} args - Arguments to delete one OrderApproval.
     * @example
     * // Delete one OrderApproval
     * const OrderApproval = await prisma.orderApproval.delete({
     *   where: {
     *     // ... filter to delete one OrderApproval
     *   }
     * })
     * 
     */
    delete<T extends OrderApprovalDeleteArgs>(args: SelectSubset<T, OrderApprovalDeleteArgs<ExtArgs>>): Prisma__OrderApprovalClient<$Result.GetResult<Prisma.$OrderApprovalPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one OrderApproval.
     * @param {OrderApprovalUpdateArgs} args - Arguments to update one OrderApproval.
     * @example
     * // Update one OrderApproval
     * const orderApproval = await prisma.orderApproval.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends OrderApprovalUpdateArgs>(args: SelectSubset<T, OrderApprovalUpdateArgs<ExtArgs>>): Prisma__OrderApprovalClient<$Result.GetResult<Prisma.$OrderApprovalPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more OrderApprovals.
     * @param {OrderApprovalDeleteManyArgs} args - Arguments to filter OrderApprovals to delete.
     * @example
     * // Delete a few OrderApprovals
     * const { count } = await prisma.orderApproval.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends OrderApprovalDeleteManyArgs>(args?: SelectSubset<T, OrderApprovalDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more OrderApprovals.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OrderApprovalUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many OrderApprovals
     * const orderApproval = await prisma.orderApproval.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends OrderApprovalUpdateManyArgs>(args: SelectSubset<T, OrderApprovalUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more OrderApprovals and returns the data updated in the database.
     * @param {OrderApprovalUpdateManyAndReturnArgs} args - Arguments to update many OrderApprovals.
     * @example
     * // Update many OrderApprovals
     * const orderApproval = await prisma.orderApproval.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more OrderApprovals and only return the `id`
     * const orderApprovalWithIdOnly = await prisma.orderApproval.updateManyAndReturn({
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
    updateManyAndReturn<T extends OrderApprovalUpdateManyAndReturnArgs>(args: SelectSubset<T, OrderApprovalUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$OrderApprovalPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one OrderApproval.
     * @param {OrderApprovalUpsertArgs} args - Arguments to update or create a OrderApproval.
     * @example
     * // Update or create a OrderApproval
     * const orderApproval = await prisma.orderApproval.upsert({
     *   create: {
     *     // ... data to create a OrderApproval
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the OrderApproval we want to update
     *   }
     * })
     */
    upsert<T extends OrderApprovalUpsertArgs>(args: SelectSubset<T, OrderApprovalUpsertArgs<ExtArgs>>): Prisma__OrderApprovalClient<$Result.GetResult<Prisma.$OrderApprovalPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of OrderApprovals.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OrderApprovalCountArgs} args - Arguments to filter OrderApprovals to count.
     * @example
     * // Count the number of OrderApprovals
     * const count = await prisma.orderApproval.count({
     *   where: {
     *     // ... the filter for the OrderApprovals we want to count
     *   }
     * })
    **/
    count<T extends OrderApprovalCountArgs>(
      args?: Subset<T, OrderApprovalCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], OrderApprovalCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a OrderApproval.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OrderApprovalAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends OrderApprovalAggregateArgs>(args: Subset<T, OrderApprovalAggregateArgs>): Prisma.PrismaPromise<GetOrderApprovalAggregateType<T>>

    /**
     * Group by OrderApproval.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OrderApprovalGroupByArgs} args - Group by arguments.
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
      T extends OrderApprovalGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: OrderApprovalGroupByArgs['orderBy'] }
        : { orderBy?: OrderApprovalGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, OrderApprovalGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetOrderApprovalGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the OrderApproval model
   */
  readonly fields: OrderApprovalFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for OrderApproval.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__OrderApprovalClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    order<T extends OrderDefaultArgs<ExtArgs> = {}>(args?: Subset<T, OrderDefaultArgs<ExtArgs>>): Prisma__OrderClient<$Result.GetResult<Prisma.$OrderPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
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
   * Fields of the OrderApproval model
   */
  interface OrderApprovalFieldRefs {
    readonly id: FieldRef<"OrderApproval", 'String'>
    readonly orderId: FieldRef<"OrderApproval", 'String'>
    readonly approvedBy: FieldRef<"OrderApproval", 'String'>
    readonly previousStatus: FieldRef<"OrderApproval", 'OrderStatus'>
    readonly newStatus: FieldRef<"OrderApproval", 'OrderStatus'>
    readonly reason: FieldRef<"OrderApproval", 'String'>
    readonly createdAt: FieldRef<"OrderApproval", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * OrderApproval findUnique
   */
  export type OrderApprovalFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OrderApproval
     */
    select?: OrderApprovalSelect<ExtArgs> | null
    /**
     * Omit specific fields from the OrderApproval
     */
    omit?: OrderApprovalOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OrderApprovalInclude<ExtArgs> | null
    /**
     * Filter, which OrderApproval to fetch.
     */
    where: OrderApprovalWhereUniqueInput
  }

  /**
   * OrderApproval findUniqueOrThrow
   */
  export type OrderApprovalFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OrderApproval
     */
    select?: OrderApprovalSelect<ExtArgs> | null
    /**
     * Omit specific fields from the OrderApproval
     */
    omit?: OrderApprovalOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OrderApprovalInclude<ExtArgs> | null
    /**
     * Filter, which OrderApproval to fetch.
     */
    where: OrderApprovalWhereUniqueInput
  }

  /**
   * OrderApproval findFirst
   */
  export type OrderApprovalFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OrderApproval
     */
    select?: OrderApprovalSelect<ExtArgs> | null
    /**
     * Omit specific fields from the OrderApproval
     */
    omit?: OrderApprovalOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OrderApprovalInclude<ExtArgs> | null
    /**
     * Filter, which OrderApproval to fetch.
     */
    where?: OrderApprovalWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of OrderApprovals to fetch.
     */
    orderBy?: OrderApprovalOrderByWithRelationInput | OrderApprovalOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for OrderApprovals.
     */
    cursor?: OrderApprovalWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` OrderApprovals from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` OrderApprovals.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of OrderApprovals.
     */
    distinct?: OrderApprovalScalarFieldEnum | OrderApprovalScalarFieldEnum[]
  }

  /**
   * OrderApproval findFirstOrThrow
   */
  export type OrderApprovalFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OrderApproval
     */
    select?: OrderApprovalSelect<ExtArgs> | null
    /**
     * Omit specific fields from the OrderApproval
     */
    omit?: OrderApprovalOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OrderApprovalInclude<ExtArgs> | null
    /**
     * Filter, which OrderApproval to fetch.
     */
    where?: OrderApprovalWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of OrderApprovals to fetch.
     */
    orderBy?: OrderApprovalOrderByWithRelationInput | OrderApprovalOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for OrderApprovals.
     */
    cursor?: OrderApprovalWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` OrderApprovals from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` OrderApprovals.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of OrderApprovals.
     */
    distinct?: OrderApprovalScalarFieldEnum | OrderApprovalScalarFieldEnum[]
  }

  /**
   * OrderApproval findMany
   */
  export type OrderApprovalFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OrderApproval
     */
    select?: OrderApprovalSelect<ExtArgs> | null
    /**
     * Omit specific fields from the OrderApproval
     */
    omit?: OrderApprovalOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OrderApprovalInclude<ExtArgs> | null
    /**
     * Filter, which OrderApprovals to fetch.
     */
    where?: OrderApprovalWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of OrderApprovals to fetch.
     */
    orderBy?: OrderApprovalOrderByWithRelationInput | OrderApprovalOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing OrderApprovals.
     */
    cursor?: OrderApprovalWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` OrderApprovals from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` OrderApprovals.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of OrderApprovals.
     */
    distinct?: OrderApprovalScalarFieldEnum | OrderApprovalScalarFieldEnum[]
  }

  /**
   * OrderApproval create
   */
  export type OrderApprovalCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OrderApproval
     */
    select?: OrderApprovalSelect<ExtArgs> | null
    /**
     * Omit specific fields from the OrderApproval
     */
    omit?: OrderApprovalOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OrderApprovalInclude<ExtArgs> | null
    /**
     * The data needed to create a OrderApproval.
     */
    data: XOR<OrderApprovalCreateInput, OrderApprovalUncheckedCreateInput>
  }

  /**
   * OrderApproval createMany
   */
  export type OrderApprovalCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many OrderApprovals.
     */
    data: OrderApprovalCreateManyInput | OrderApprovalCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * OrderApproval createManyAndReturn
   */
  export type OrderApprovalCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OrderApproval
     */
    select?: OrderApprovalSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the OrderApproval
     */
    omit?: OrderApprovalOmit<ExtArgs> | null
    /**
     * The data used to create many OrderApprovals.
     */
    data: OrderApprovalCreateManyInput | OrderApprovalCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OrderApprovalIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * OrderApproval update
   */
  export type OrderApprovalUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OrderApproval
     */
    select?: OrderApprovalSelect<ExtArgs> | null
    /**
     * Omit specific fields from the OrderApproval
     */
    omit?: OrderApprovalOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OrderApprovalInclude<ExtArgs> | null
    /**
     * The data needed to update a OrderApproval.
     */
    data: XOR<OrderApprovalUpdateInput, OrderApprovalUncheckedUpdateInput>
    /**
     * Choose, which OrderApproval to update.
     */
    where: OrderApprovalWhereUniqueInput
  }

  /**
   * OrderApproval updateMany
   */
  export type OrderApprovalUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update OrderApprovals.
     */
    data: XOR<OrderApprovalUpdateManyMutationInput, OrderApprovalUncheckedUpdateManyInput>
    /**
     * Filter which OrderApprovals to update
     */
    where?: OrderApprovalWhereInput
    /**
     * Limit how many OrderApprovals to update.
     */
    limit?: number
  }

  /**
   * OrderApproval updateManyAndReturn
   */
  export type OrderApprovalUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OrderApproval
     */
    select?: OrderApprovalSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the OrderApproval
     */
    omit?: OrderApprovalOmit<ExtArgs> | null
    /**
     * The data used to update OrderApprovals.
     */
    data: XOR<OrderApprovalUpdateManyMutationInput, OrderApprovalUncheckedUpdateManyInput>
    /**
     * Filter which OrderApprovals to update
     */
    where?: OrderApprovalWhereInput
    /**
     * Limit how many OrderApprovals to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OrderApprovalIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * OrderApproval upsert
   */
  export type OrderApprovalUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OrderApproval
     */
    select?: OrderApprovalSelect<ExtArgs> | null
    /**
     * Omit specific fields from the OrderApproval
     */
    omit?: OrderApprovalOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OrderApprovalInclude<ExtArgs> | null
    /**
     * The filter to search for the OrderApproval to update in case it exists.
     */
    where: OrderApprovalWhereUniqueInput
    /**
     * In case the OrderApproval found by the `where` argument doesn't exist, create a new OrderApproval with this data.
     */
    create: XOR<OrderApprovalCreateInput, OrderApprovalUncheckedCreateInput>
    /**
     * In case the OrderApproval was found with the provided `where` argument, update it with this data.
     */
    update: XOR<OrderApprovalUpdateInput, OrderApprovalUncheckedUpdateInput>
  }

  /**
   * OrderApproval delete
   */
  export type OrderApprovalDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OrderApproval
     */
    select?: OrderApprovalSelect<ExtArgs> | null
    /**
     * Omit specific fields from the OrderApproval
     */
    omit?: OrderApprovalOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OrderApprovalInclude<ExtArgs> | null
    /**
     * Filter which OrderApproval to delete.
     */
    where: OrderApprovalWhereUniqueInput
  }

  /**
   * OrderApproval deleteMany
   */
  export type OrderApprovalDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which OrderApprovals to delete
     */
    where?: OrderApprovalWhereInput
    /**
     * Limit how many OrderApprovals to delete.
     */
    limit?: number
  }

  /**
   * OrderApproval without action
   */
  export type OrderApprovalDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OrderApproval
     */
    select?: OrderApprovalSelect<ExtArgs> | null
    /**
     * Omit specific fields from the OrderApproval
     */
    omit?: OrderApprovalOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OrderApprovalInclude<ExtArgs> | null
  }


  /**
   * Model OrderDiscount
   */

  export type AggregateOrderDiscount = {
    _count: OrderDiscountCountAggregateOutputType | null
    _avg: OrderDiscountAvgAggregateOutputType | null
    _sum: OrderDiscountSumAggregateOutputType | null
    _min: OrderDiscountMinAggregateOutputType | null
    _max: OrderDiscountMaxAggregateOutputType | null
  }

  export type OrderDiscountAvgAggregateOutputType = {
    value: Decimal | null
    amount: Decimal | null
  }

  export type OrderDiscountSumAggregateOutputType = {
    value: Decimal | null
    amount: Decimal | null
  }

  export type OrderDiscountMinAggregateOutputType = {
    id: string | null
    orderId: string | null
    orderItemId: string | null
    scope: $Enums.DiscountScope | null
    kind: $Enums.DiscountKind | null
    value: Decimal | null
    amount: Decimal | null
    status: $Enums.DiscountStatus | null
    withinThreshold: boolean | null
    reason: string | null
    requestedBy: string | null
    decidedBy: string | null
    decidedAt: Date | null
    decisionNote: string | null
    reviewedBy: string | null
    reviewedAt: Date | null
    reviewNote: string | null
    createdAt: Date | null
  }

  export type OrderDiscountMaxAggregateOutputType = {
    id: string | null
    orderId: string | null
    orderItemId: string | null
    scope: $Enums.DiscountScope | null
    kind: $Enums.DiscountKind | null
    value: Decimal | null
    amount: Decimal | null
    status: $Enums.DiscountStatus | null
    withinThreshold: boolean | null
    reason: string | null
    requestedBy: string | null
    decidedBy: string | null
    decidedAt: Date | null
    decisionNote: string | null
    reviewedBy: string | null
    reviewedAt: Date | null
    reviewNote: string | null
    createdAt: Date | null
  }

  export type OrderDiscountCountAggregateOutputType = {
    id: number
    orderId: number
    orderItemId: number
    scope: number
    kind: number
    value: number
    amount: number
    status: number
    withinThreshold: number
    reason: number
    requestedBy: number
    decidedBy: number
    decidedAt: number
    decisionNote: number
    reviewedBy: number
    reviewedAt: number
    reviewNote: number
    createdAt: number
    _all: number
  }


  export type OrderDiscountAvgAggregateInputType = {
    value?: true
    amount?: true
  }

  export type OrderDiscountSumAggregateInputType = {
    value?: true
    amount?: true
  }

  export type OrderDiscountMinAggregateInputType = {
    id?: true
    orderId?: true
    orderItemId?: true
    scope?: true
    kind?: true
    value?: true
    amount?: true
    status?: true
    withinThreshold?: true
    reason?: true
    requestedBy?: true
    decidedBy?: true
    decidedAt?: true
    decisionNote?: true
    reviewedBy?: true
    reviewedAt?: true
    reviewNote?: true
    createdAt?: true
  }

  export type OrderDiscountMaxAggregateInputType = {
    id?: true
    orderId?: true
    orderItemId?: true
    scope?: true
    kind?: true
    value?: true
    amount?: true
    status?: true
    withinThreshold?: true
    reason?: true
    requestedBy?: true
    decidedBy?: true
    decidedAt?: true
    decisionNote?: true
    reviewedBy?: true
    reviewedAt?: true
    reviewNote?: true
    createdAt?: true
  }

  export type OrderDiscountCountAggregateInputType = {
    id?: true
    orderId?: true
    orderItemId?: true
    scope?: true
    kind?: true
    value?: true
    amount?: true
    status?: true
    withinThreshold?: true
    reason?: true
    requestedBy?: true
    decidedBy?: true
    decidedAt?: true
    decisionNote?: true
    reviewedBy?: true
    reviewedAt?: true
    reviewNote?: true
    createdAt?: true
    _all?: true
  }

  export type OrderDiscountAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which OrderDiscount to aggregate.
     */
    where?: OrderDiscountWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of OrderDiscounts to fetch.
     */
    orderBy?: OrderDiscountOrderByWithRelationInput | OrderDiscountOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: OrderDiscountWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` OrderDiscounts from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` OrderDiscounts.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned OrderDiscounts
    **/
    _count?: true | OrderDiscountCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: OrderDiscountAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: OrderDiscountSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: OrderDiscountMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: OrderDiscountMaxAggregateInputType
  }

  export type GetOrderDiscountAggregateType<T extends OrderDiscountAggregateArgs> = {
        [P in keyof T & keyof AggregateOrderDiscount]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateOrderDiscount[P]>
      : GetScalarType<T[P], AggregateOrderDiscount[P]>
  }




  export type OrderDiscountGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: OrderDiscountWhereInput
    orderBy?: OrderDiscountOrderByWithAggregationInput | OrderDiscountOrderByWithAggregationInput[]
    by: OrderDiscountScalarFieldEnum[] | OrderDiscountScalarFieldEnum
    having?: OrderDiscountScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: OrderDiscountCountAggregateInputType | true
    _avg?: OrderDiscountAvgAggregateInputType
    _sum?: OrderDiscountSumAggregateInputType
    _min?: OrderDiscountMinAggregateInputType
    _max?: OrderDiscountMaxAggregateInputType
  }

  export type OrderDiscountGroupByOutputType = {
    id: string
    orderId: string
    orderItemId: string | null
    scope: $Enums.DiscountScope
    kind: $Enums.DiscountKind
    value: Decimal
    amount: Decimal
    status: $Enums.DiscountStatus
    withinThreshold: boolean
    reason: string
    requestedBy: string
    decidedBy: string | null
    decidedAt: Date | null
    decisionNote: string | null
    reviewedBy: string | null
    reviewedAt: Date | null
    reviewNote: string | null
    createdAt: Date
    _count: OrderDiscountCountAggregateOutputType | null
    _avg: OrderDiscountAvgAggregateOutputType | null
    _sum: OrderDiscountSumAggregateOutputType | null
    _min: OrderDiscountMinAggregateOutputType | null
    _max: OrderDiscountMaxAggregateOutputType | null
  }

  type GetOrderDiscountGroupByPayload<T extends OrderDiscountGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<OrderDiscountGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof OrderDiscountGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], OrderDiscountGroupByOutputType[P]>
            : GetScalarType<T[P], OrderDiscountGroupByOutputType[P]>
        }
      >
    >


  export type OrderDiscountSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    orderId?: boolean
    orderItemId?: boolean
    scope?: boolean
    kind?: boolean
    value?: boolean
    amount?: boolean
    status?: boolean
    withinThreshold?: boolean
    reason?: boolean
    requestedBy?: boolean
    decidedBy?: boolean
    decidedAt?: boolean
    decisionNote?: boolean
    reviewedBy?: boolean
    reviewedAt?: boolean
    reviewNote?: boolean
    createdAt?: boolean
    order?: boolean | OrderDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["orderDiscount"]>

  export type OrderDiscountSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    orderId?: boolean
    orderItemId?: boolean
    scope?: boolean
    kind?: boolean
    value?: boolean
    amount?: boolean
    status?: boolean
    withinThreshold?: boolean
    reason?: boolean
    requestedBy?: boolean
    decidedBy?: boolean
    decidedAt?: boolean
    decisionNote?: boolean
    reviewedBy?: boolean
    reviewedAt?: boolean
    reviewNote?: boolean
    createdAt?: boolean
    order?: boolean | OrderDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["orderDiscount"]>

  export type OrderDiscountSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    orderId?: boolean
    orderItemId?: boolean
    scope?: boolean
    kind?: boolean
    value?: boolean
    amount?: boolean
    status?: boolean
    withinThreshold?: boolean
    reason?: boolean
    requestedBy?: boolean
    decidedBy?: boolean
    decidedAt?: boolean
    decisionNote?: boolean
    reviewedBy?: boolean
    reviewedAt?: boolean
    reviewNote?: boolean
    createdAt?: boolean
    order?: boolean | OrderDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["orderDiscount"]>

  export type OrderDiscountSelectScalar = {
    id?: boolean
    orderId?: boolean
    orderItemId?: boolean
    scope?: boolean
    kind?: boolean
    value?: boolean
    amount?: boolean
    status?: boolean
    withinThreshold?: boolean
    reason?: boolean
    requestedBy?: boolean
    decidedBy?: boolean
    decidedAt?: boolean
    decisionNote?: boolean
    reviewedBy?: boolean
    reviewedAt?: boolean
    reviewNote?: boolean
    createdAt?: boolean
  }

  export type OrderDiscountOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "orderId" | "orderItemId" | "scope" | "kind" | "value" | "amount" | "status" | "withinThreshold" | "reason" | "requestedBy" | "decidedBy" | "decidedAt" | "decisionNote" | "reviewedBy" | "reviewedAt" | "reviewNote" | "createdAt", ExtArgs["result"]["orderDiscount"]>
  export type OrderDiscountInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    order?: boolean | OrderDefaultArgs<ExtArgs>
  }
  export type OrderDiscountIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    order?: boolean | OrderDefaultArgs<ExtArgs>
  }
  export type OrderDiscountIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    order?: boolean | OrderDefaultArgs<ExtArgs>
  }

  export type $OrderDiscountPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "OrderDiscount"
    objects: {
      order: Prisma.$OrderPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      orderId: string
      orderItemId: string | null
      scope: $Enums.DiscountScope
      kind: $Enums.DiscountKind
      value: Prisma.Decimal
      amount: Prisma.Decimal
      status: $Enums.DiscountStatus
      withinThreshold: boolean
      reason: string
      requestedBy: string
      decidedBy: string | null
      decidedAt: Date | null
      decisionNote: string | null
      reviewedBy: string | null
      reviewedAt: Date | null
      reviewNote: string | null
      createdAt: Date
    }, ExtArgs["result"]["orderDiscount"]>
    composites: {}
  }

  type OrderDiscountGetPayload<S extends boolean | null | undefined | OrderDiscountDefaultArgs> = $Result.GetResult<Prisma.$OrderDiscountPayload, S>

  type OrderDiscountCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<OrderDiscountFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: OrderDiscountCountAggregateInputType | true
    }

  export interface OrderDiscountDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['OrderDiscount'], meta: { name: 'OrderDiscount' } }
    /**
     * Find zero or one OrderDiscount that matches the filter.
     * @param {OrderDiscountFindUniqueArgs} args - Arguments to find a OrderDiscount
     * @example
     * // Get one OrderDiscount
     * const orderDiscount = await prisma.orderDiscount.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends OrderDiscountFindUniqueArgs>(args: SelectSubset<T, OrderDiscountFindUniqueArgs<ExtArgs>>): Prisma__OrderDiscountClient<$Result.GetResult<Prisma.$OrderDiscountPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one OrderDiscount that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {OrderDiscountFindUniqueOrThrowArgs} args - Arguments to find a OrderDiscount
     * @example
     * // Get one OrderDiscount
     * const orderDiscount = await prisma.orderDiscount.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends OrderDiscountFindUniqueOrThrowArgs>(args: SelectSubset<T, OrderDiscountFindUniqueOrThrowArgs<ExtArgs>>): Prisma__OrderDiscountClient<$Result.GetResult<Prisma.$OrderDiscountPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first OrderDiscount that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OrderDiscountFindFirstArgs} args - Arguments to find a OrderDiscount
     * @example
     * // Get one OrderDiscount
     * const orderDiscount = await prisma.orderDiscount.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends OrderDiscountFindFirstArgs>(args?: SelectSubset<T, OrderDiscountFindFirstArgs<ExtArgs>>): Prisma__OrderDiscountClient<$Result.GetResult<Prisma.$OrderDiscountPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first OrderDiscount that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OrderDiscountFindFirstOrThrowArgs} args - Arguments to find a OrderDiscount
     * @example
     * // Get one OrderDiscount
     * const orderDiscount = await prisma.orderDiscount.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends OrderDiscountFindFirstOrThrowArgs>(args?: SelectSubset<T, OrderDiscountFindFirstOrThrowArgs<ExtArgs>>): Prisma__OrderDiscountClient<$Result.GetResult<Prisma.$OrderDiscountPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more OrderDiscounts that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OrderDiscountFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all OrderDiscounts
     * const orderDiscounts = await prisma.orderDiscount.findMany()
     * 
     * // Get first 10 OrderDiscounts
     * const orderDiscounts = await prisma.orderDiscount.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const orderDiscountWithIdOnly = await prisma.orderDiscount.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends OrderDiscountFindManyArgs>(args?: SelectSubset<T, OrderDiscountFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$OrderDiscountPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a OrderDiscount.
     * @param {OrderDiscountCreateArgs} args - Arguments to create a OrderDiscount.
     * @example
     * // Create one OrderDiscount
     * const OrderDiscount = await prisma.orderDiscount.create({
     *   data: {
     *     // ... data to create a OrderDiscount
     *   }
     * })
     * 
     */
    create<T extends OrderDiscountCreateArgs>(args: SelectSubset<T, OrderDiscountCreateArgs<ExtArgs>>): Prisma__OrderDiscountClient<$Result.GetResult<Prisma.$OrderDiscountPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many OrderDiscounts.
     * @param {OrderDiscountCreateManyArgs} args - Arguments to create many OrderDiscounts.
     * @example
     * // Create many OrderDiscounts
     * const orderDiscount = await prisma.orderDiscount.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends OrderDiscountCreateManyArgs>(args?: SelectSubset<T, OrderDiscountCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many OrderDiscounts and returns the data saved in the database.
     * @param {OrderDiscountCreateManyAndReturnArgs} args - Arguments to create many OrderDiscounts.
     * @example
     * // Create many OrderDiscounts
     * const orderDiscount = await prisma.orderDiscount.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many OrderDiscounts and only return the `id`
     * const orderDiscountWithIdOnly = await prisma.orderDiscount.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends OrderDiscountCreateManyAndReturnArgs>(args?: SelectSubset<T, OrderDiscountCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$OrderDiscountPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a OrderDiscount.
     * @param {OrderDiscountDeleteArgs} args - Arguments to delete one OrderDiscount.
     * @example
     * // Delete one OrderDiscount
     * const OrderDiscount = await prisma.orderDiscount.delete({
     *   where: {
     *     // ... filter to delete one OrderDiscount
     *   }
     * })
     * 
     */
    delete<T extends OrderDiscountDeleteArgs>(args: SelectSubset<T, OrderDiscountDeleteArgs<ExtArgs>>): Prisma__OrderDiscountClient<$Result.GetResult<Prisma.$OrderDiscountPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one OrderDiscount.
     * @param {OrderDiscountUpdateArgs} args - Arguments to update one OrderDiscount.
     * @example
     * // Update one OrderDiscount
     * const orderDiscount = await prisma.orderDiscount.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends OrderDiscountUpdateArgs>(args: SelectSubset<T, OrderDiscountUpdateArgs<ExtArgs>>): Prisma__OrderDiscountClient<$Result.GetResult<Prisma.$OrderDiscountPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more OrderDiscounts.
     * @param {OrderDiscountDeleteManyArgs} args - Arguments to filter OrderDiscounts to delete.
     * @example
     * // Delete a few OrderDiscounts
     * const { count } = await prisma.orderDiscount.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends OrderDiscountDeleteManyArgs>(args?: SelectSubset<T, OrderDiscountDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more OrderDiscounts.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OrderDiscountUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many OrderDiscounts
     * const orderDiscount = await prisma.orderDiscount.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends OrderDiscountUpdateManyArgs>(args: SelectSubset<T, OrderDiscountUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more OrderDiscounts and returns the data updated in the database.
     * @param {OrderDiscountUpdateManyAndReturnArgs} args - Arguments to update many OrderDiscounts.
     * @example
     * // Update many OrderDiscounts
     * const orderDiscount = await prisma.orderDiscount.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more OrderDiscounts and only return the `id`
     * const orderDiscountWithIdOnly = await prisma.orderDiscount.updateManyAndReturn({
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
    updateManyAndReturn<T extends OrderDiscountUpdateManyAndReturnArgs>(args: SelectSubset<T, OrderDiscountUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$OrderDiscountPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one OrderDiscount.
     * @param {OrderDiscountUpsertArgs} args - Arguments to update or create a OrderDiscount.
     * @example
     * // Update or create a OrderDiscount
     * const orderDiscount = await prisma.orderDiscount.upsert({
     *   create: {
     *     // ... data to create a OrderDiscount
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the OrderDiscount we want to update
     *   }
     * })
     */
    upsert<T extends OrderDiscountUpsertArgs>(args: SelectSubset<T, OrderDiscountUpsertArgs<ExtArgs>>): Prisma__OrderDiscountClient<$Result.GetResult<Prisma.$OrderDiscountPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of OrderDiscounts.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OrderDiscountCountArgs} args - Arguments to filter OrderDiscounts to count.
     * @example
     * // Count the number of OrderDiscounts
     * const count = await prisma.orderDiscount.count({
     *   where: {
     *     // ... the filter for the OrderDiscounts we want to count
     *   }
     * })
    **/
    count<T extends OrderDiscountCountArgs>(
      args?: Subset<T, OrderDiscountCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], OrderDiscountCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a OrderDiscount.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OrderDiscountAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends OrderDiscountAggregateArgs>(args: Subset<T, OrderDiscountAggregateArgs>): Prisma.PrismaPromise<GetOrderDiscountAggregateType<T>>

    /**
     * Group by OrderDiscount.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OrderDiscountGroupByArgs} args - Group by arguments.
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
      T extends OrderDiscountGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: OrderDiscountGroupByArgs['orderBy'] }
        : { orderBy?: OrderDiscountGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, OrderDiscountGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetOrderDiscountGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the OrderDiscount model
   */
  readonly fields: OrderDiscountFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for OrderDiscount.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__OrderDiscountClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    order<T extends OrderDefaultArgs<ExtArgs> = {}>(args?: Subset<T, OrderDefaultArgs<ExtArgs>>): Prisma__OrderClient<$Result.GetResult<Prisma.$OrderPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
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
   * Fields of the OrderDiscount model
   */
  interface OrderDiscountFieldRefs {
    readonly id: FieldRef<"OrderDiscount", 'String'>
    readonly orderId: FieldRef<"OrderDiscount", 'String'>
    readonly orderItemId: FieldRef<"OrderDiscount", 'String'>
    readonly scope: FieldRef<"OrderDiscount", 'DiscountScope'>
    readonly kind: FieldRef<"OrderDiscount", 'DiscountKind'>
    readonly value: FieldRef<"OrderDiscount", 'Decimal'>
    readonly amount: FieldRef<"OrderDiscount", 'Decimal'>
    readonly status: FieldRef<"OrderDiscount", 'DiscountStatus'>
    readonly withinThreshold: FieldRef<"OrderDiscount", 'Boolean'>
    readonly reason: FieldRef<"OrderDiscount", 'String'>
    readonly requestedBy: FieldRef<"OrderDiscount", 'String'>
    readonly decidedBy: FieldRef<"OrderDiscount", 'String'>
    readonly decidedAt: FieldRef<"OrderDiscount", 'DateTime'>
    readonly decisionNote: FieldRef<"OrderDiscount", 'String'>
    readonly reviewedBy: FieldRef<"OrderDiscount", 'String'>
    readonly reviewedAt: FieldRef<"OrderDiscount", 'DateTime'>
    readonly reviewNote: FieldRef<"OrderDiscount", 'String'>
    readonly createdAt: FieldRef<"OrderDiscount", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * OrderDiscount findUnique
   */
  export type OrderDiscountFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OrderDiscount
     */
    select?: OrderDiscountSelect<ExtArgs> | null
    /**
     * Omit specific fields from the OrderDiscount
     */
    omit?: OrderDiscountOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OrderDiscountInclude<ExtArgs> | null
    /**
     * Filter, which OrderDiscount to fetch.
     */
    where: OrderDiscountWhereUniqueInput
  }

  /**
   * OrderDiscount findUniqueOrThrow
   */
  export type OrderDiscountFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OrderDiscount
     */
    select?: OrderDiscountSelect<ExtArgs> | null
    /**
     * Omit specific fields from the OrderDiscount
     */
    omit?: OrderDiscountOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OrderDiscountInclude<ExtArgs> | null
    /**
     * Filter, which OrderDiscount to fetch.
     */
    where: OrderDiscountWhereUniqueInput
  }

  /**
   * OrderDiscount findFirst
   */
  export type OrderDiscountFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OrderDiscount
     */
    select?: OrderDiscountSelect<ExtArgs> | null
    /**
     * Omit specific fields from the OrderDiscount
     */
    omit?: OrderDiscountOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OrderDiscountInclude<ExtArgs> | null
    /**
     * Filter, which OrderDiscount to fetch.
     */
    where?: OrderDiscountWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of OrderDiscounts to fetch.
     */
    orderBy?: OrderDiscountOrderByWithRelationInput | OrderDiscountOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for OrderDiscounts.
     */
    cursor?: OrderDiscountWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` OrderDiscounts from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` OrderDiscounts.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of OrderDiscounts.
     */
    distinct?: OrderDiscountScalarFieldEnum | OrderDiscountScalarFieldEnum[]
  }

  /**
   * OrderDiscount findFirstOrThrow
   */
  export type OrderDiscountFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OrderDiscount
     */
    select?: OrderDiscountSelect<ExtArgs> | null
    /**
     * Omit specific fields from the OrderDiscount
     */
    omit?: OrderDiscountOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OrderDiscountInclude<ExtArgs> | null
    /**
     * Filter, which OrderDiscount to fetch.
     */
    where?: OrderDiscountWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of OrderDiscounts to fetch.
     */
    orderBy?: OrderDiscountOrderByWithRelationInput | OrderDiscountOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for OrderDiscounts.
     */
    cursor?: OrderDiscountWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` OrderDiscounts from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` OrderDiscounts.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of OrderDiscounts.
     */
    distinct?: OrderDiscountScalarFieldEnum | OrderDiscountScalarFieldEnum[]
  }

  /**
   * OrderDiscount findMany
   */
  export type OrderDiscountFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OrderDiscount
     */
    select?: OrderDiscountSelect<ExtArgs> | null
    /**
     * Omit specific fields from the OrderDiscount
     */
    omit?: OrderDiscountOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OrderDiscountInclude<ExtArgs> | null
    /**
     * Filter, which OrderDiscounts to fetch.
     */
    where?: OrderDiscountWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of OrderDiscounts to fetch.
     */
    orderBy?: OrderDiscountOrderByWithRelationInput | OrderDiscountOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing OrderDiscounts.
     */
    cursor?: OrderDiscountWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` OrderDiscounts from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` OrderDiscounts.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of OrderDiscounts.
     */
    distinct?: OrderDiscountScalarFieldEnum | OrderDiscountScalarFieldEnum[]
  }

  /**
   * OrderDiscount create
   */
  export type OrderDiscountCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OrderDiscount
     */
    select?: OrderDiscountSelect<ExtArgs> | null
    /**
     * Omit specific fields from the OrderDiscount
     */
    omit?: OrderDiscountOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OrderDiscountInclude<ExtArgs> | null
    /**
     * The data needed to create a OrderDiscount.
     */
    data: XOR<OrderDiscountCreateInput, OrderDiscountUncheckedCreateInput>
  }

  /**
   * OrderDiscount createMany
   */
  export type OrderDiscountCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many OrderDiscounts.
     */
    data: OrderDiscountCreateManyInput | OrderDiscountCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * OrderDiscount createManyAndReturn
   */
  export type OrderDiscountCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OrderDiscount
     */
    select?: OrderDiscountSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the OrderDiscount
     */
    omit?: OrderDiscountOmit<ExtArgs> | null
    /**
     * The data used to create many OrderDiscounts.
     */
    data: OrderDiscountCreateManyInput | OrderDiscountCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OrderDiscountIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * OrderDiscount update
   */
  export type OrderDiscountUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OrderDiscount
     */
    select?: OrderDiscountSelect<ExtArgs> | null
    /**
     * Omit specific fields from the OrderDiscount
     */
    omit?: OrderDiscountOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OrderDiscountInclude<ExtArgs> | null
    /**
     * The data needed to update a OrderDiscount.
     */
    data: XOR<OrderDiscountUpdateInput, OrderDiscountUncheckedUpdateInput>
    /**
     * Choose, which OrderDiscount to update.
     */
    where: OrderDiscountWhereUniqueInput
  }

  /**
   * OrderDiscount updateMany
   */
  export type OrderDiscountUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update OrderDiscounts.
     */
    data: XOR<OrderDiscountUpdateManyMutationInput, OrderDiscountUncheckedUpdateManyInput>
    /**
     * Filter which OrderDiscounts to update
     */
    where?: OrderDiscountWhereInput
    /**
     * Limit how many OrderDiscounts to update.
     */
    limit?: number
  }

  /**
   * OrderDiscount updateManyAndReturn
   */
  export type OrderDiscountUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OrderDiscount
     */
    select?: OrderDiscountSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the OrderDiscount
     */
    omit?: OrderDiscountOmit<ExtArgs> | null
    /**
     * The data used to update OrderDiscounts.
     */
    data: XOR<OrderDiscountUpdateManyMutationInput, OrderDiscountUncheckedUpdateManyInput>
    /**
     * Filter which OrderDiscounts to update
     */
    where?: OrderDiscountWhereInput
    /**
     * Limit how many OrderDiscounts to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OrderDiscountIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * OrderDiscount upsert
   */
  export type OrderDiscountUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OrderDiscount
     */
    select?: OrderDiscountSelect<ExtArgs> | null
    /**
     * Omit specific fields from the OrderDiscount
     */
    omit?: OrderDiscountOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OrderDiscountInclude<ExtArgs> | null
    /**
     * The filter to search for the OrderDiscount to update in case it exists.
     */
    where: OrderDiscountWhereUniqueInput
    /**
     * In case the OrderDiscount found by the `where` argument doesn't exist, create a new OrderDiscount with this data.
     */
    create: XOR<OrderDiscountCreateInput, OrderDiscountUncheckedCreateInput>
    /**
     * In case the OrderDiscount was found with the provided `where` argument, update it with this data.
     */
    update: XOR<OrderDiscountUpdateInput, OrderDiscountUncheckedUpdateInput>
  }

  /**
   * OrderDiscount delete
   */
  export type OrderDiscountDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OrderDiscount
     */
    select?: OrderDiscountSelect<ExtArgs> | null
    /**
     * Omit specific fields from the OrderDiscount
     */
    omit?: OrderDiscountOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OrderDiscountInclude<ExtArgs> | null
    /**
     * Filter which OrderDiscount to delete.
     */
    where: OrderDiscountWhereUniqueInput
  }

  /**
   * OrderDiscount deleteMany
   */
  export type OrderDiscountDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which OrderDiscounts to delete
     */
    where?: OrderDiscountWhereInput
    /**
     * Limit how many OrderDiscounts to delete.
     */
    limit?: number
  }

  /**
   * OrderDiscount without action
   */
  export type OrderDiscountDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OrderDiscount
     */
    select?: OrderDiscountSelect<ExtArgs> | null
    /**
     * Omit specific fields from the OrderDiscount
     */
    omit?: OrderDiscountOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OrderDiscountInclude<ExtArgs> | null
  }


  /**
   * Model BranchDiscountThreshold
   */

  export type AggregateBranchDiscountThreshold = {
    _count: BranchDiscountThresholdCountAggregateOutputType | null
    _avg: BranchDiscountThresholdAvgAggregateOutputType | null
    _sum: BranchDiscountThresholdSumAggregateOutputType | null
    _min: BranchDiscountThresholdMinAggregateOutputType | null
    _max: BranchDiscountThresholdMaxAggregateOutputType | null
  }

  export type BranchDiscountThresholdAvgAggregateOutputType = {
    maxPercent: Decimal | null
    maxAmount: Decimal | null
  }

  export type BranchDiscountThresholdSumAggregateOutputType = {
    maxPercent: Decimal | null
    maxAmount: Decimal | null
  }

  export type BranchDiscountThresholdMinAggregateOutputType = {
    branchId: string | null
    maxPercent: Decimal | null
    maxAmount: Decimal | null
    updatedBy: string | null
    updatedAt: Date | null
    reviewAfter: boolean | null
  }

  export type BranchDiscountThresholdMaxAggregateOutputType = {
    branchId: string | null
    maxPercent: Decimal | null
    maxAmount: Decimal | null
    updatedBy: string | null
    updatedAt: Date | null
    reviewAfter: boolean | null
  }

  export type BranchDiscountThresholdCountAggregateOutputType = {
    branchId: number
    maxPercent: number
    maxAmount: number
    updatedBy: number
    updatedAt: number
    reviewAfter: number
    _all: number
  }


  export type BranchDiscountThresholdAvgAggregateInputType = {
    maxPercent?: true
    maxAmount?: true
  }

  export type BranchDiscountThresholdSumAggregateInputType = {
    maxPercent?: true
    maxAmount?: true
  }

  export type BranchDiscountThresholdMinAggregateInputType = {
    branchId?: true
    maxPercent?: true
    maxAmount?: true
    updatedBy?: true
    updatedAt?: true
    reviewAfter?: true
  }

  export type BranchDiscountThresholdMaxAggregateInputType = {
    branchId?: true
    maxPercent?: true
    maxAmount?: true
    updatedBy?: true
    updatedAt?: true
    reviewAfter?: true
  }

  export type BranchDiscountThresholdCountAggregateInputType = {
    branchId?: true
    maxPercent?: true
    maxAmount?: true
    updatedBy?: true
    updatedAt?: true
    reviewAfter?: true
    _all?: true
  }

  export type BranchDiscountThresholdAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which BranchDiscountThreshold to aggregate.
     */
    where?: BranchDiscountThresholdWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of BranchDiscountThresholds to fetch.
     */
    orderBy?: BranchDiscountThresholdOrderByWithRelationInput | BranchDiscountThresholdOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: BranchDiscountThresholdWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` BranchDiscountThresholds from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` BranchDiscountThresholds.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned BranchDiscountThresholds
    **/
    _count?: true | BranchDiscountThresholdCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: BranchDiscountThresholdAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: BranchDiscountThresholdSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: BranchDiscountThresholdMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: BranchDiscountThresholdMaxAggregateInputType
  }

  export type GetBranchDiscountThresholdAggregateType<T extends BranchDiscountThresholdAggregateArgs> = {
        [P in keyof T & keyof AggregateBranchDiscountThreshold]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateBranchDiscountThreshold[P]>
      : GetScalarType<T[P], AggregateBranchDiscountThreshold[P]>
  }




  export type BranchDiscountThresholdGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: BranchDiscountThresholdWhereInput
    orderBy?: BranchDiscountThresholdOrderByWithAggregationInput | BranchDiscountThresholdOrderByWithAggregationInput[]
    by: BranchDiscountThresholdScalarFieldEnum[] | BranchDiscountThresholdScalarFieldEnum
    having?: BranchDiscountThresholdScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: BranchDiscountThresholdCountAggregateInputType | true
    _avg?: BranchDiscountThresholdAvgAggregateInputType
    _sum?: BranchDiscountThresholdSumAggregateInputType
    _min?: BranchDiscountThresholdMinAggregateInputType
    _max?: BranchDiscountThresholdMaxAggregateInputType
  }

  export type BranchDiscountThresholdGroupByOutputType = {
    branchId: string
    maxPercent: Decimal
    maxAmount: Decimal
    updatedBy: string
    updatedAt: Date
    reviewAfter: boolean
    _count: BranchDiscountThresholdCountAggregateOutputType | null
    _avg: BranchDiscountThresholdAvgAggregateOutputType | null
    _sum: BranchDiscountThresholdSumAggregateOutputType | null
    _min: BranchDiscountThresholdMinAggregateOutputType | null
    _max: BranchDiscountThresholdMaxAggregateOutputType | null
  }

  type GetBranchDiscountThresholdGroupByPayload<T extends BranchDiscountThresholdGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<BranchDiscountThresholdGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof BranchDiscountThresholdGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], BranchDiscountThresholdGroupByOutputType[P]>
            : GetScalarType<T[P], BranchDiscountThresholdGroupByOutputType[P]>
        }
      >
    >


  export type BranchDiscountThresholdSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    branchId?: boolean
    maxPercent?: boolean
    maxAmount?: boolean
    updatedBy?: boolean
    updatedAt?: boolean
    reviewAfter?: boolean
  }, ExtArgs["result"]["branchDiscountThreshold"]>

  export type BranchDiscountThresholdSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    branchId?: boolean
    maxPercent?: boolean
    maxAmount?: boolean
    updatedBy?: boolean
    updatedAt?: boolean
    reviewAfter?: boolean
  }, ExtArgs["result"]["branchDiscountThreshold"]>

  export type BranchDiscountThresholdSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    branchId?: boolean
    maxPercent?: boolean
    maxAmount?: boolean
    updatedBy?: boolean
    updatedAt?: boolean
    reviewAfter?: boolean
  }, ExtArgs["result"]["branchDiscountThreshold"]>

  export type BranchDiscountThresholdSelectScalar = {
    branchId?: boolean
    maxPercent?: boolean
    maxAmount?: boolean
    updatedBy?: boolean
    updatedAt?: boolean
    reviewAfter?: boolean
  }

  export type BranchDiscountThresholdOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"branchId" | "maxPercent" | "maxAmount" | "updatedBy" | "updatedAt" | "reviewAfter", ExtArgs["result"]["branchDiscountThreshold"]>

  export type $BranchDiscountThresholdPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "BranchDiscountThreshold"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      branchId: string
      maxPercent: Prisma.Decimal
      maxAmount: Prisma.Decimal
      updatedBy: string
      updatedAt: Date
      reviewAfter: boolean
    }, ExtArgs["result"]["branchDiscountThreshold"]>
    composites: {}
  }

  type BranchDiscountThresholdGetPayload<S extends boolean | null | undefined | BranchDiscountThresholdDefaultArgs> = $Result.GetResult<Prisma.$BranchDiscountThresholdPayload, S>

  type BranchDiscountThresholdCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<BranchDiscountThresholdFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: BranchDiscountThresholdCountAggregateInputType | true
    }

  export interface BranchDiscountThresholdDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['BranchDiscountThreshold'], meta: { name: 'BranchDiscountThreshold' } }
    /**
     * Find zero or one BranchDiscountThreshold that matches the filter.
     * @param {BranchDiscountThresholdFindUniqueArgs} args - Arguments to find a BranchDiscountThreshold
     * @example
     * // Get one BranchDiscountThreshold
     * const branchDiscountThreshold = await prisma.branchDiscountThreshold.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends BranchDiscountThresholdFindUniqueArgs>(args: SelectSubset<T, BranchDiscountThresholdFindUniqueArgs<ExtArgs>>): Prisma__BranchDiscountThresholdClient<$Result.GetResult<Prisma.$BranchDiscountThresholdPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one BranchDiscountThreshold that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {BranchDiscountThresholdFindUniqueOrThrowArgs} args - Arguments to find a BranchDiscountThreshold
     * @example
     * // Get one BranchDiscountThreshold
     * const branchDiscountThreshold = await prisma.branchDiscountThreshold.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends BranchDiscountThresholdFindUniqueOrThrowArgs>(args: SelectSubset<T, BranchDiscountThresholdFindUniqueOrThrowArgs<ExtArgs>>): Prisma__BranchDiscountThresholdClient<$Result.GetResult<Prisma.$BranchDiscountThresholdPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first BranchDiscountThreshold that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BranchDiscountThresholdFindFirstArgs} args - Arguments to find a BranchDiscountThreshold
     * @example
     * // Get one BranchDiscountThreshold
     * const branchDiscountThreshold = await prisma.branchDiscountThreshold.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends BranchDiscountThresholdFindFirstArgs>(args?: SelectSubset<T, BranchDiscountThresholdFindFirstArgs<ExtArgs>>): Prisma__BranchDiscountThresholdClient<$Result.GetResult<Prisma.$BranchDiscountThresholdPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first BranchDiscountThreshold that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BranchDiscountThresholdFindFirstOrThrowArgs} args - Arguments to find a BranchDiscountThreshold
     * @example
     * // Get one BranchDiscountThreshold
     * const branchDiscountThreshold = await prisma.branchDiscountThreshold.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends BranchDiscountThresholdFindFirstOrThrowArgs>(args?: SelectSubset<T, BranchDiscountThresholdFindFirstOrThrowArgs<ExtArgs>>): Prisma__BranchDiscountThresholdClient<$Result.GetResult<Prisma.$BranchDiscountThresholdPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more BranchDiscountThresholds that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BranchDiscountThresholdFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all BranchDiscountThresholds
     * const branchDiscountThresholds = await prisma.branchDiscountThreshold.findMany()
     * 
     * // Get first 10 BranchDiscountThresholds
     * const branchDiscountThresholds = await prisma.branchDiscountThreshold.findMany({ take: 10 })
     * 
     * // Only select the `branchId`
     * const branchDiscountThresholdWithBranchIdOnly = await prisma.branchDiscountThreshold.findMany({ select: { branchId: true } })
     * 
     */
    findMany<T extends BranchDiscountThresholdFindManyArgs>(args?: SelectSubset<T, BranchDiscountThresholdFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$BranchDiscountThresholdPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a BranchDiscountThreshold.
     * @param {BranchDiscountThresholdCreateArgs} args - Arguments to create a BranchDiscountThreshold.
     * @example
     * // Create one BranchDiscountThreshold
     * const BranchDiscountThreshold = await prisma.branchDiscountThreshold.create({
     *   data: {
     *     // ... data to create a BranchDiscountThreshold
     *   }
     * })
     * 
     */
    create<T extends BranchDiscountThresholdCreateArgs>(args: SelectSubset<T, BranchDiscountThresholdCreateArgs<ExtArgs>>): Prisma__BranchDiscountThresholdClient<$Result.GetResult<Prisma.$BranchDiscountThresholdPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many BranchDiscountThresholds.
     * @param {BranchDiscountThresholdCreateManyArgs} args - Arguments to create many BranchDiscountThresholds.
     * @example
     * // Create many BranchDiscountThresholds
     * const branchDiscountThreshold = await prisma.branchDiscountThreshold.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends BranchDiscountThresholdCreateManyArgs>(args?: SelectSubset<T, BranchDiscountThresholdCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many BranchDiscountThresholds and returns the data saved in the database.
     * @param {BranchDiscountThresholdCreateManyAndReturnArgs} args - Arguments to create many BranchDiscountThresholds.
     * @example
     * // Create many BranchDiscountThresholds
     * const branchDiscountThreshold = await prisma.branchDiscountThreshold.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many BranchDiscountThresholds and only return the `branchId`
     * const branchDiscountThresholdWithBranchIdOnly = await prisma.branchDiscountThreshold.createManyAndReturn({
     *   select: { branchId: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends BranchDiscountThresholdCreateManyAndReturnArgs>(args?: SelectSubset<T, BranchDiscountThresholdCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$BranchDiscountThresholdPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a BranchDiscountThreshold.
     * @param {BranchDiscountThresholdDeleteArgs} args - Arguments to delete one BranchDiscountThreshold.
     * @example
     * // Delete one BranchDiscountThreshold
     * const BranchDiscountThreshold = await prisma.branchDiscountThreshold.delete({
     *   where: {
     *     // ... filter to delete one BranchDiscountThreshold
     *   }
     * })
     * 
     */
    delete<T extends BranchDiscountThresholdDeleteArgs>(args: SelectSubset<T, BranchDiscountThresholdDeleteArgs<ExtArgs>>): Prisma__BranchDiscountThresholdClient<$Result.GetResult<Prisma.$BranchDiscountThresholdPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one BranchDiscountThreshold.
     * @param {BranchDiscountThresholdUpdateArgs} args - Arguments to update one BranchDiscountThreshold.
     * @example
     * // Update one BranchDiscountThreshold
     * const branchDiscountThreshold = await prisma.branchDiscountThreshold.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends BranchDiscountThresholdUpdateArgs>(args: SelectSubset<T, BranchDiscountThresholdUpdateArgs<ExtArgs>>): Prisma__BranchDiscountThresholdClient<$Result.GetResult<Prisma.$BranchDiscountThresholdPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more BranchDiscountThresholds.
     * @param {BranchDiscountThresholdDeleteManyArgs} args - Arguments to filter BranchDiscountThresholds to delete.
     * @example
     * // Delete a few BranchDiscountThresholds
     * const { count } = await prisma.branchDiscountThreshold.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends BranchDiscountThresholdDeleteManyArgs>(args?: SelectSubset<T, BranchDiscountThresholdDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more BranchDiscountThresholds.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BranchDiscountThresholdUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many BranchDiscountThresholds
     * const branchDiscountThreshold = await prisma.branchDiscountThreshold.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends BranchDiscountThresholdUpdateManyArgs>(args: SelectSubset<T, BranchDiscountThresholdUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more BranchDiscountThresholds and returns the data updated in the database.
     * @param {BranchDiscountThresholdUpdateManyAndReturnArgs} args - Arguments to update many BranchDiscountThresholds.
     * @example
     * // Update many BranchDiscountThresholds
     * const branchDiscountThreshold = await prisma.branchDiscountThreshold.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more BranchDiscountThresholds and only return the `branchId`
     * const branchDiscountThresholdWithBranchIdOnly = await prisma.branchDiscountThreshold.updateManyAndReturn({
     *   select: { branchId: true },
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
    updateManyAndReturn<T extends BranchDiscountThresholdUpdateManyAndReturnArgs>(args: SelectSubset<T, BranchDiscountThresholdUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$BranchDiscountThresholdPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one BranchDiscountThreshold.
     * @param {BranchDiscountThresholdUpsertArgs} args - Arguments to update or create a BranchDiscountThreshold.
     * @example
     * // Update or create a BranchDiscountThreshold
     * const branchDiscountThreshold = await prisma.branchDiscountThreshold.upsert({
     *   create: {
     *     // ... data to create a BranchDiscountThreshold
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the BranchDiscountThreshold we want to update
     *   }
     * })
     */
    upsert<T extends BranchDiscountThresholdUpsertArgs>(args: SelectSubset<T, BranchDiscountThresholdUpsertArgs<ExtArgs>>): Prisma__BranchDiscountThresholdClient<$Result.GetResult<Prisma.$BranchDiscountThresholdPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of BranchDiscountThresholds.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BranchDiscountThresholdCountArgs} args - Arguments to filter BranchDiscountThresholds to count.
     * @example
     * // Count the number of BranchDiscountThresholds
     * const count = await prisma.branchDiscountThreshold.count({
     *   where: {
     *     // ... the filter for the BranchDiscountThresholds we want to count
     *   }
     * })
    **/
    count<T extends BranchDiscountThresholdCountArgs>(
      args?: Subset<T, BranchDiscountThresholdCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], BranchDiscountThresholdCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a BranchDiscountThreshold.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BranchDiscountThresholdAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends BranchDiscountThresholdAggregateArgs>(args: Subset<T, BranchDiscountThresholdAggregateArgs>): Prisma.PrismaPromise<GetBranchDiscountThresholdAggregateType<T>>

    /**
     * Group by BranchDiscountThreshold.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BranchDiscountThresholdGroupByArgs} args - Group by arguments.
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
      T extends BranchDiscountThresholdGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: BranchDiscountThresholdGroupByArgs['orderBy'] }
        : { orderBy?: BranchDiscountThresholdGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, BranchDiscountThresholdGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetBranchDiscountThresholdGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the BranchDiscountThreshold model
   */
  readonly fields: BranchDiscountThresholdFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for BranchDiscountThreshold.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__BranchDiscountThresholdClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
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
   * Fields of the BranchDiscountThreshold model
   */
  interface BranchDiscountThresholdFieldRefs {
    readonly branchId: FieldRef<"BranchDiscountThreshold", 'String'>
    readonly maxPercent: FieldRef<"BranchDiscountThreshold", 'Decimal'>
    readonly maxAmount: FieldRef<"BranchDiscountThreshold", 'Decimal'>
    readonly updatedBy: FieldRef<"BranchDiscountThreshold", 'String'>
    readonly updatedAt: FieldRef<"BranchDiscountThreshold", 'DateTime'>
    readonly reviewAfter: FieldRef<"BranchDiscountThreshold", 'Boolean'>
  }
    

  // Custom InputTypes
  /**
   * BranchDiscountThreshold findUnique
   */
  export type BranchDiscountThresholdFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BranchDiscountThreshold
     */
    select?: BranchDiscountThresholdSelect<ExtArgs> | null
    /**
     * Omit specific fields from the BranchDiscountThreshold
     */
    omit?: BranchDiscountThresholdOmit<ExtArgs> | null
    /**
     * Filter, which BranchDiscountThreshold to fetch.
     */
    where: BranchDiscountThresholdWhereUniqueInput
  }

  /**
   * BranchDiscountThreshold findUniqueOrThrow
   */
  export type BranchDiscountThresholdFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BranchDiscountThreshold
     */
    select?: BranchDiscountThresholdSelect<ExtArgs> | null
    /**
     * Omit specific fields from the BranchDiscountThreshold
     */
    omit?: BranchDiscountThresholdOmit<ExtArgs> | null
    /**
     * Filter, which BranchDiscountThreshold to fetch.
     */
    where: BranchDiscountThresholdWhereUniqueInput
  }

  /**
   * BranchDiscountThreshold findFirst
   */
  export type BranchDiscountThresholdFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BranchDiscountThreshold
     */
    select?: BranchDiscountThresholdSelect<ExtArgs> | null
    /**
     * Omit specific fields from the BranchDiscountThreshold
     */
    omit?: BranchDiscountThresholdOmit<ExtArgs> | null
    /**
     * Filter, which BranchDiscountThreshold to fetch.
     */
    where?: BranchDiscountThresholdWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of BranchDiscountThresholds to fetch.
     */
    orderBy?: BranchDiscountThresholdOrderByWithRelationInput | BranchDiscountThresholdOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for BranchDiscountThresholds.
     */
    cursor?: BranchDiscountThresholdWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` BranchDiscountThresholds from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` BranchDiscountThresholds.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of BranchDiscountThresholds.
     */
    distinct?: BranchDiscountThresholdScalarFieldEnum | BranchDiscountThresholdScalarFieldEnum[]
  }

  /**
   * BranchDiscountThreshold findFirstOrThrow
   */
  export type BranchDiscountThresholdFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BranchDiscountThreshold
     */
    select?: BranchDiscountThresholdSelect<ExtArgs> | null
    /**
     * Omit specific fields from the BranchDiscountThreshold
     */
    omit?: BranchDiscountThresholdOmit<ExtArgs> | null
    /**
     * Filter, which BranchDiscountThreshold to fetch.
     */
    where?: BranchDiscountThresholdWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of BranchDiscountThresholds to fetch.
     */
    orderBy?: BranchDiscountThresholdOrderByWithRelationInput | BranchDiscountThresholdOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for BranchDiscountThresholds.
     */
    cursor?: BranchDiscountThresholdWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` BranchDiscountThresholds from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` BranchDiscountThresholds.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of BranchDiscountThresholds.
     */
    distinct?: BranchDiscountThresholdScalarFieldEnum | BranchDiscountThresholdScalarFieldEnum[]
  }

  /**
   * BranchDiscountThreshold findMany
   */
  export type BranchDiscountThresholdFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BranchDiscountThreshold
     */
    select?: BranchDiscountThresholdSelect<ExtArgs> | null
    /**
     * Omit specific fields from the BranchDiscountThreshold
     */
    omit?: BranchDiscountThresholdOmit<ExtArgs> | null
    /**
     * Filter, which BranchDiscountThresholds to fetch.
     */
    where?: BranchDiscountThresholdWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of BranchDiscountThresholds to fetch.
     */
    orderBy?: BranchDiscountThresholdOrderByWithRelationInput | BranchDiscountThresholdOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing BranchDiscountThresholds.
     */
    cursor?: BranchDiscountThresholdWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` BranchDiscountThresholds from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` BranchDiscountThresholds.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of BranchDiscountThresholds.
     */
    distinct?: BranchDiscountThresholdScalarFieldEnum | BranchDiscountThresholdScalarFieldEnum[]
  }

  /**
   * BranchDiscountThreshold create
   */
  export type BranchDiscountThresholdCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BranchDiscountThreshold
     */
    select?: BranchDiscountThresholdSelect<ExtArgs> | null
    /**
     * Omit specific fields from the BranchDiscountThreshold
     */
    omit?: BranchDiscountThresholdOmit<ExtArgs> | null
    /**
     * The data needed to create a BranchDiscountThreshold.
     */
    data: XOR<BranchDiscountThresholdCreateInput, BranchDiscountThresholdUncheckedCreateInput>
  }

  /**
   * BranchDiscountThreshold createMany
   */
  export type BranchDiscountThresholdCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many BranchDiscountThresholds.
     */
    data: BranchDiscountThresholdCreateManyInput | BranchDiscountThresholdCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * BranchDiscountThreshold createManyAndReturn
   */
  export type BranchDiscountThresholdCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BranchDiscountThreshold
     */
    select?: BranchDiscountThresholdSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the BranchDiscountThreshold
     */
    omit?: BranchDiscountThresholdOmit<ExtArgs> | null
    /**
     * The data used to create many BranchDiscountThresholds.
     */
    data: BranchDiscountThresholdCreateManyInput | BranchDiscountThresholdCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * BranchDiscountThreshold update
   */
  export type BranchDiscountThresholdUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BranchDiscountThreshold
     */
    select?: BranchDiscountThresholdSelect<ExtArgs> | null
    /**
     * Omit specific fields from the BranchDiscountThreshold
     */
    omit?: BranchDiscountThresholdOmit<ExtArgs> | null
    /**
     * The data needed to update a BranchDiscountThreshold.
     */
    data: XOR<BranchDiscountThresholdUpdateInput, BranchDiscountThresholdUncheckedUpdateInput>
    /**
     * Choose, which BranchDiscountThreshold to update.
     */
    where: BranchDiscountThresholdWhereUniqueInput
  }

  /**
   * BranchDiscountThreshold updateMany
   */
  export type BranchDiscountThresholdUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update BranchDiscountThresholds.
     */
    data: XOR<BranchDiscountThresholdUpdateManyMutationInput, BranchDiscountThresholdUncheckedUpdateManyInput>
    /**
     * Filter which BranchDiscountThresholds to update
     */
    where?: BranchDiscountThresholdWhereInput
    /**
     * Limit how many BranchDiscountThresholds to update.
     */
    limit?: number
  }

  /**
   * BranchDiscountThreshold updateManyAndReturn
   */
  export type BranchDiscountThresholdUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BranchDiscountThreshold
     */
    select?: BranchDiscountThresholdSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the BranchDiscountThreshold
     */
    omit?: BranchDiscountThresholdOmit<ExtArgs> | null
    /**
     * The data used to update BranchDiscountThresholds.
     */
    data: XOR<BranchDiscountThresholdUpdateManyMutationInput, BranchDiscountThresholdUncheckedUpdateManyInput>
    /**
     * Filter which BranchDiscountThresholds to update
     */
    where?: BranchDiscountThresholdWhereInput
    /**
     * Limit how many BranchDiscountThresholds to update.
     */
    limit?: number
  }

  /**
   * BranchDiscountThreshold upsert
   */
  export type BranchDiscountThresholdUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BranchDiscountThreshold
     */
    select?: BranchDiscountThresholdSelect<ExtArgs> | null
    /**
     * Omit specific fields from the BranchDiscountThreshold
     */
    omit?: BranchDiscountThresholdOmit<ExtArgs> | null
    /**
     * The filter to search for the BranchDiscountThreshold to update in case it exists.
     */
    where: BranchDiscountThresholdWhereUniqueInput
    /**
     * In case the BranchDiscountThreshold found by the `where` argument doesn't exist, create a new BranchDiscountThreshold with this data.
     */
    create: XOR<BranchDiscountThresholdCreateInput, BranchDiscountThresholdUncheckedCreateInput>
    /**
     * In case the BranchDiscountThreshold was found with the provided `where` argument, update it with this data.
     */
    update: XOR<BranchDiscountThresholdUpdateInput, BranchDiscountThresholdUncheckedUpdateInput>
  }

  /**
   * BranchDiscountThreshold delete
   */
  export type BranchDiscountThresholdDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BranchDiscountThreshold
     */
    select?: BranchDiscountThresholdSelect<ExtArgs> | null
    /**
     * Omit specific fields from the BranchDiscountThreshold
     */
    omit?: BranchDiscountThresholdOmit<ExtArgs> | null
    /**
     * Filter which BranchDiscountThreshold to delete.
     */
    where: BranchDiscountThresholdWhereUniqueInput
  }

  /**
   * BranchDiscountThreshold deleteMany
   */
  export type BranchDiscountThresholdDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which BranchDiscountThresholds to delete
     */
    where?: BranchDiscountThresholdWhereInput
    /**
     * Limit how many BranchDiscountThresholds to delete.
     */
    limit?: number
  }

  /**
   * BranchDiscountThreshold without action
   */
  export type BranchDiscountThresholdDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BranchDiscountThreshold
     */
    select?: BranchDiscountThresholdSelect<ExtArgs> | null
    /**
     * Omit specific fields from the BranchDiscountThreshold
     */
    omit?: BranchDiscountThresholdOmit<ExtArgs> | null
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


  export const OrderScalarFieldEnum: {
    id: 'id',
    branchId: 'branchId',
    employeeId: 'employeeId',
    orderType: 'orderType',
    status: 'status',
    subtotal: 'subtotal',
    total: 'total',
    vatRate: 'vatRate',
    vatAmount: 'vatAmount',
    discountTotal: 'discountTotal',
    notes: 'notes',
    reservationReference: 'reservationReference',
    exchangeOfOrderId: 'exchangeOfOrderId',
    mpesaStkResultCode: 'mpesaStkResultCode',
    mpesaStkResultDesc: 'mpesaStkResultDesc',
    mpesaStkStatus: 'mpesaStkStatus',
    mpesaCheckoutRequestId: 'mpesaCheckoutRequestId',
    mpesaMerchantRequestId: 'mpesaMerchantRequestId',
    mpesaPhone: 'mpesaPhone',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type OrderScalarFieldEnum = (typeof OrderScalarFieldEnum)[keyof typeof OrderScalarFieldEnum]


  export const OrderItemScalarFieldEnum: {
    id: 'id',
    orderId: 'orderId',
    productId: 'productId',
    productSku: 'productSku',
    productName: 'productName',
    variantId: 'variantId',
    variantSku: 'variantSku',
    overrideReason: 'overrideReason',
    exchangedQuantity: 'exchangedQuantity',
    size: 'size',
    quantity: 'quantity',
    wholesalePrice: 'wholesalePrice',
    retailPrice: 'retailPrice',
    selectedPrice: 'selectedPrice',
    total: 'total',
    createdAt: 'createdAt'
  };

  export type OrderItemScalarFieldEnum = (typeof OrderItemScalarFieldEnum)[keyof typeof OrderItemScalarFieldEnum]


  export const OrderPaymentScalarFieldEnum: {
    id: 'id',
    orderId: 'orderId',
    method: 'method',
    amountTendered: 'amountTendered',
    amountApplied: 'amountApplied',
    changeGiven: 'changeGiven',
    recordedBy: 'recordedBy',
    createdAt: 'createdAt'
  };

  export type OrderPaymentScalarFieldEnum = (typeof OrderPaymentScalarFieldEnum)[keyof typeof OrderPaymentScalarFieldEnum]


  export const OrderApprovalScalarFieldEnum: {
    id: 'id',
    orderId: 'orderId',
    approvedBy: 'approvedBy',
    previousStatus: 'previousStatus',
    newStatus: 'newStatus',
    reason: 'reason',
    createdAt: 'createdAt'
  };

  export type OrderApprovalScalarFieldEnum = (typeof OrderApprovalScalarFieldEnum)[keyof typeof OrderApprovalScalarFieldEnum]


  export const OrderDiscountScalarFieldEnum: {
    id: 'id',
    orderId: 'orderId',
    orderItemId: 'orderItemId',
    scope: 'scope',
    kind: 'kind',
    value: 'value',
    amount: 'amount',
    status: 'status',
    withinThreshold: 'withinThreshold',
    reason: 'reason',
    requestedBy: 'requestedBy',
    decidedBy: 'decidedBy',
    decidedAt: 'decidedAt',
    decisionNote: 'decisionNote',
    reviewedBy: 'reviewedBy',
    reviewedAt: 'reviewedAt',
    reviewNote: 'reviewNote',
    createdAt: 'createdAt'
  };

  export type OrderDiscountScalarFieldEnum = (typeof OrderDiscountScalarFieldEnum)[keyof typeof OrderDiscountScalarFieldEnum]


  export const BranchDiscountThresholdScalarFieldEnum: {
    branchId: 'branchId',
    maxPercent: 'maxPercent',
    maxAmount: 'maxAmount',
    updatedBy: 'updatedBy',
    updatedAt: 'updatedAt',
    reviewAfter: 'reviewAfter'
  };

  export type BranchDiscountThresholdScalarFieldEnum = (typeof BranchDiscountThresholdScalarFieldEnum)[keyof typeof BranchDiscountThresholdScalarFieldEnum]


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
   * Reference to a field of type 'OrderType'
   */
  export type EnumOrderTypeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'OrderType'>
    


  /**
   * Reference to a field of type 'OrderType[]'
   */
  export type ListEnumOrderTypeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'OrderType[]'>
    


  /**
   * Reference to a field of type 'OrderStatus'
   */
  export type EnumOrderStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'OrderStatus'>
    


  /**
   * Reference to a field of type 'OrderStatus[]'
   */
  export type ListEnumOrderStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'OrderStatus[]'>
    


  /**
   * Reference to a field of type 'Decimal'
   */
  export type DecimalFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Decimal'>
    


  /**
   * Reference to a field of type 'Decimal[]'
   */
  export type ListDecimalFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Decimal[]'>
    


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
   * Reference to a field of type 'PaymentMethod'
   */
  export type EnumPaymentMethodFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'PaymentMethod'>
    


  /**
   * Reference to a field of type 'PaymentMethod[]'
   */
  export type ListEnumPaymentMethodFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'PaymentMethod[]'>
    


  /**
   * Reference to a field of type 'DiscountScope'
   */
  export type EnumDiscountScopeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DiscountScope'>
    


  /**
   * Reference to a field of type 'DiscountScope[]'
   */
  export type ListEnumDiscountScopeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DiscountScope[]'>
    


  /**
   * Reference to a field of type 'DiscountKind'
   */
  export type EnumDiscountKindFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DiscountKind'>
    


  /**
   * Reference to a field of type 'DiscountKind[]'
   */
  export type ListEnumDiscountKindFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DiscountKind[]'>
    


  /**
   * Reference to a field of type 'DiscountStatus'
   */
  export type EnumDiscountStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DiscountStatus'>
    


  /**
   * Reference to a field of type 'DiscountStatus[]'
   */
  export type ListEnumDiscountStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DiscountStatus[]'>
    


  /**
   * Reference to a field of type 'Boolean'
   */
  export type BooleanFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Boolean'>
    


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


  export type OrderWhereInput = {
    AND?: OrderWhereInput | OrderWhereInput[]
    OR?: OrderWhereInput[]
    NOT?: OrderWhereInput | OrderWhereInput[]
    id?: UuidFilter<"Order"> | string
    branchId?: StringFilter<"Order"> | string
    employeeId?: StringFilter<"Order"> | string
    orderType?: EnumOrderTypeFilter<"Order"> | $Enums.OrderType
    status?: EnumOrderStatusFilter<"Order"> | $Enums.OrderStatus
    subtotal?: DecimalFilter<"Order"> | Decimal | DecimalJsLike | number | string
    total?: DecimalFilter<"Order"> | Decimal | DecimalJsLike | number | string
    vatRate?: DecimalFilter<"Order"> | Decimal | DecimalJsLike | number | string
    vatAmount?: DecimalFilter<"Order"> | Decimal | DecimalJsLike | number | string
    discountTotal?: DecimalFilter<"Order"> | Decimal | DecimalJsLike | number | string
    notes?: StringNullableFilter<"Order"> | string | null
    reservationReference?: StringNullableFilter<"Order"> | string | null
    exchangeOfOrderId?: StringNullableFilter<"Order"> | string | null
    mpesaStkResultCode?: IntNullableFilter<"Order"> | number | null
    mpesaStkResultDesc?: StringNullableFilter<"Order"> | string | null
    mpesaStkStatus?: StringNullableFilter<"Order"> | string | null
    mpesaCheckoutRequestId?: StringNullableFilter<"Order"> | string | null
    mpesaMerchantRequestId?: StringNullableFilter<"Order"> | string | null
    mpesaPhone?: StringNullableFilter<"Order"> | string | null
    createdAt?: DateTimeFilter<"Order"> | Date | string
    updatedAt?: DateTimeFilter<"Order"> | Date | string
    items?: OrderItemListRelationFilter
    orderApprovals?: OrderApprovalListRelationFilter
    payments?: OrderPaymentListRelationFilter
    discounts?: OrderDiscountListRelationFilter
  }

  export type OrderOrderByWithRelationInput = {
    id?: SortOrder
    branchId?: SortOrder
    employeeId?: SortOrder
    orderType?: SortOrder
    status?: SortOrder
    subtotal?: SortOrder
    total?: SortOrder
    vatRate?: SortOrder
    vatAmount?: SortOrder
    discountTotal?: SortOrder
    notes?: SortOrderInput | SortOrder
    reservationReference?: SortOrderInput | SortOrder
    exchangeOfOrderId?: SortOrderInput | SortOrder
    mpesaStkResultCode?: SortOrderInput | SortOrder
    mpesaStkResultDesc?: SortOrderInput | SortOrder
    mpesaStkStatus?: SortOrderInput | SortOrder
    mpesaCheckoutRequestId?: SortOrderInput | SortOrder
    mpesaMerchantRequestId?: SortOrderInput | SortOrder
    mpesaPhone?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    items?: OrderItemOrderByRelationAggregateInput
    orderApprovals?: OrderApprovalOrderByRelationAggregateInput
    payments?: OrderPaymentOrderByRelationAggregateInput
    discounts?: OrderDiscountOrderByRelationAggregateInput
  }

  export type OrderWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: OrderWhereInput | OrderWhereInput[]
    OR?: OrderWhereInput[]
    NOT?: OrderWhereInput | OrderWhereInput[]
    branchId?: StringFilter<"Order"> | string
    employeeId?: StringFilter<"Order"> | string
    orderType?: EnumOrderTypeFilter<"Order"> | $Enums.OrderType
    status?: EnumOrderStatusFilter<"Order"> | $Enums.OrderStatus
    subtotal?: DecimalFilter<"Order"> | Decimal | DecimalJsLike | number | string
    total?: DecimalFilter<"Order"> | Decimal | DecimalJsLike | number | string
    vatRate?: DecimalFilter<"Order"> | Decimal | DecimalJsLike | number | string
    vatAmount?: DecimalFilter<"Order"> | Decimal | DecimalJsLike | number | string
    discountTotal?: DecimalFilter<"Order"> | Decimal | DecimalJsLike | number | string
    notes?: StringNullableFilter<"Order"> | string | null
    reservationReference?: StringNullableFilter<"Order"> | string | null
    exchangeOfOrderId?: StringNullableFilter<"Order"> | string | null
    mpesaStkResultCode?: IntNullableFilter<"Order"> | number | null
    mpesaStkResultDesc?: StringNullableFilter<"Order"> | string | null
    mpesaStkStatus?: StringNullableFilter<"Order"> | string | null
    mpesaCheckoutRequestId?: StringNullableFilter<"Order"> | string | null
    mpesaMerchantRequestId?: StringNullableFilter<"Order"> | string | null
    mpesaPhone?: StringNullableFilter<"Order"> | string | null
    createdAt?: DateTimeFilter<"Order"> | Date | string
    updatedAt?: DateTimeFilter<"Order"> | Date | string
    items?: OrderItemListRelationFilter
    orderApprovals?: OrderApprovalListRelationFilter
    payments?: OrderPaymentListRelationFilter
    discounts?: OrderDiscountListRelationFilter
  }, "id" | "mpesaCheckoutRequestId">

  export type OrderOrderByWithAggregationInput = {
    id?: SortOrder
    branchId?: SortOrder
    employeeId?: SortOrder
    orderType?: SortOrder
    status?: SortOrder
    subtotal?: SortOrder
    total?: SortOrder
    vatRate?: SortOrder
    vatAmount?: SortOrder
    discountTotal?: SortOrder
    notes?: SortOrderInput | SortOrder
    reservationReference?: SortOrderInput | SortOrder
    exchangeOfOrderId?: SortOrderInput | SortOrder
    mpesaStkResultCode?: SortOrderInput | SortOrder
    mpesaStkResultDesc?: SortOrderInput | SortOrder
    mpesaStkStatus?: SortOrderInput | SortOrder
    mpesaCheckoutRequestId?: SortOrderInput | SortOrder
    mpesaMerchantRequestId?: SortOrderInput | SortOrder
    mpesaPhone?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: OrderCountOrderByAggregateInput
    _avg?: OrderAvgOrderByAggregateInput
    _max?: OrderMaxOrderByAggregateInput
    _min?: OrderMinOrderByAggregateInput
    _sum?: OrderSumOrderByAggregateInput
  }

  export type OrderScalarWhereWithAggregatesInput = {
    AND?: OrderScalarWhereWithAggregatesInput | OrderScalarWhereWithAggregatesInput[]
    OR?: OrderScalarWhereWithAggregatesInput[]
    NOT?: OrderScalarWhereWithAggregatesInput | OrderScalarWhereWithAggregatesInput[]
    id?: UuidWithAggregatesFilter<"Order"> | string
    branchId?: StringWithAggregatesFilter<"Order"> | string
    employeeId?: StringWithAggregatesFilter<"Order"> | string
    orderType?: EnumOrderTypeWithAggregatesFilter<"Order"> | $Enums.OrderType
    status?: EnumOrderStatusWithAggregatesFilter<"Order"> | $Enums.OrderStatus
    subtotal?: DecimalWithAggregatesFilter<"Order"> | Decimal | DecimalJsLike | number | string
    total?: DecimalWithAggregatesFilter<"Order"> | Decimal | DecimalJsLike | number | string
    vatRate?: DecimalWithAggregatesFilter<"Order"> | Decimal | DecimalJsLike | number | string
    vatAmount?: DecimalWithAggregatesFilter<"Order"> | Decimal | DecimalJsLike | number | string
    discountTotal?: DecimalWithAggregatesFilter<"Order"> | Decimal | DecimalJsLike | number | string
    notes?: StringNullableWithAggregatesFilter<"Order"> | string | null
    reservationReference?: StringNullableWithAggregatesFilter<"Order"> | string | null
    exchangeOfOrderId?: StringNullableWithAggregatesFilter<"Order"> | string | null
    mpesaStkResultCode?: IntNullableWithAggregatesFilter<"Order"> | number | null
    mpesaStkResultDesc?: StringNullableWithAggregatesFilter<"Order"> | string | null
    mpesaStkStatus?: StringNullableWithAggregatesFilter<"Order"> | string | null
    mpesaCheckoutRequestId?: StringNullableWithAggregatesFilter<"Order"> | string | null
    mpesaMerchantRequestId?: StringNullableWithAggregatesFilter<"Order"> | string | null
    mpesaPhone?: StringNullableWithAggregatesFilter<"Order"> | string | null
    createdAt?: DateTimeWithAggregatesFilter<"Order"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"Order"> | Date | string
  }

  export type OrderItemWhereInput = {
    AND?: OrderItemWhereInput | OrderItemWhereInput[]
    OR?: OrderItemWhereInput[]
    NOT?: OrderItemWhereInput | OrderItemWhereInput[]
    id?: UuidFilter<"OrderItem"> | string
    orderId?: UuidFilter<"OrderItem"> | string
    productId?: StringFilter<"OrderItem"> | string
    productSku?: StringFilter<"OrderItem"> | string
    productName?: StringFilter<"OrderItem"> | string
    variantId?: StringNullableFilter<"OrderItem"> | string | null
    variantSku?: StringNullableFilter<"OrderItem"> | string | null
    overrideReason?: StringNullableFilter<"OrderItem"> | string | null
    exchangedQuantity?: IntNullableFilter<"OrderItem"> | number | null
    size?: StringNullableFilter<"OrderItem"> | string | null
    quantity?: IntFilter<"OrderItem"> | number
    wholesalePrice?: DecimalFilter<"OrderItem"> | Decimal | DecimalJsLike | number | string
    retailPrice?: DecimalNullableFilter<"OrderItem"> | Decimal | DecimalJsLike | number | string | null
    selectedPrice?: DecimalFilter<"OrderItem"> | Decimal | DecimalJsLike | number | string
    total?: DecimalFilter<"OrderItem"> | Decimal | DecimalJsLike | number | string
    createdAt?: DateTimeFilter<"OrderItem"> | Date | string
    order?: XOR<OrderScalarRelationFilter, OrderWhereInput>
  }

  export type OrderItemOrderByWithRelationInput = {
    id?: SortOrder
    orderId?: SortOrder
    productId?: SortOrder
    productSku?: SortOrder
    productName?: SortOrder
    variantId?: SortOrderInput | SortOrder
    variantSku?: SortOrderInput | SortOrder
    overrideReason?: SortOrderInput | SortOrder
    exchangedQuantity?: SortOrderInput | SortOrder
    size?: SortOrderInput | SortOrder
    quantity?: SortOrder
    wholesalePrice?: SortOrder
    retailPrice?: SortOrderInput | SortOrder
    selectedPrice?: SortOrder
    total?: SortOrder
    createdAt?: SortOrder
    order?: OrderOrderByWithRelationInput
  }

  export type OrderItemWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: OrderItemWhereInput | OrderItemWhereInput[]
    OR?: OrderItemWhereInput[]
    NOT?: OrderItemWhereInput | OrderItemWhereInput[]
    orderId?: UuidFilter<"OrderItem"> | string
    productId?: StringFilter<"OrderItem"> | string
    productSku?: StringFilter<"OrderItem"> | string
    productName?: StringFilter<"OrderItem"> | string
    variantId?: StringNullableFilter<"OrderItem"> | string | null
    variantSku?: StringNullableFilter<"OrderItem"> | string | null
    overrideReason?: StringNullableFilter<"OrderItem"> | string | null
    exchangedQuantity?: IntNullableFilter<"OrderItem"> | number | null
    size?: StringNullableFilter<"OrderItem"> | string | null
    quantity?: IntFilter<"OrderItem"> | number
    wholesalePrice?: DecimalFilter<"OrderItem"> | Decimal | DecimalJsLike | number | string
    retailPrice?: DecimalNullableFilter<"OrderItem"> | Decimal | DecimalJsLike | number | string | null
    selectedPrice?: DecimalFilter<"OrderItem"> | Decimal | DecimalJsLike | number | string
    total?: DecimalFilter<"OrderItem"> | Decimal | DecimalJsLike | number | string
    createdAt?: DateTimeFilter<"OrderItem"> | Date | string
    order?: XOR<OrderScalarRelationFilter, OrderWhereInput>
  }, "id">

  export type OrderItemOrderByWithAggregationInput = {
    id?: SortOrder
    orderId?: SortOrder
    productId?: SortOrder
    productSku?: SortOrder
    productName?: SortOrder
    variantId?: SortOrderInput | SortOrder
    variantSku?: SortOrderInput | SortOrder
    overrideReason?: SortOrderInput | SortOrder
    exchangedQuantity?: SortOrderInput | SortOrder
    size?: SortOrderInput | SortOrder
    quantity?: SortOrder
    wholesalePrice?: SortOrder
    retailPrice?: SortOrderInput | SortOrder
    selectedPrice?: SortOrder
    total?: SortOrder
    createdAt?: SortOrder
    _count?: OrderItemCountOrderByAggregateInput
    _avg?: OrderItemAvgOrderByAggregateInput
    _max?: OrderItemMaxOrderByAggregateInput
    _min?: OrderItemMinOrderByAggregateInput
    _sum?: OrderItemSumOrderByAggregateInput
  }

  export type OrderItemScalarWhereWithAggregatesInput = {
    AND?: OrderItemScalarWhereWithAggregatesInput | OrderItemScalarWhereWithAggregatesInput[]
    OR?: OrderItemScalarWhereWithAggregatesInput[]
    NOT?: OrderItemScalarWhereWithAggregatesInput | OrderItemScalarWhereWithAggregatesInput[]
    id?: UuidWithAggregatesFilter<"OrderItem"> | string
    orderId?: UuidWithAggregatesFilter<"OrderItem"> | string
    productId?: StringWithAggregatesFilter<"OrderItem"> | string
    productSku?: StringWithAggregatesFilter<"OrderItem"> | string
    productName?: StringWithAggregatesFilter<"OrderItem"> | string
    variantId?: StringNullableWithAggregatesFilter<"OrderItem"> | string | null
    variantSku?: StringNullableWithAggregatesFilter<"OrderItem"> | string | null
    overrideReason?: StringNullableWithAggregatesFilter<"OrderItem"> | string | null
    exchangedQuantity?: IntNullableWithAggregatesFilter<"OrderItem"> | number | null
    size?: StringNullableWithAggregatesFilter<"OrderItem"> | string | null
    quantity?: IntWithAggregatesFilter<"OrderItem"> | number
    wholesalePrice?: DecimalWithAggregatesFilter<"OrderItem"> | Decimal | DecimalJsLike | number | string
    retailPrice?: DecimalNullableWithAggregatesFilter<"OrderItem"> | Decimal | DecimalJsLike | number | string | null
    selectedPrice?: DecimalWithAggregatesFilter<"OrderItem"> | Decimal | DecimalJsLike | number | string
    total?: DecimalWithAggregatesFilter<"OrderItem"> | Decimal | DecimalJsLike | number | string
    createdAt?: DateTimeWithAggregatesFilter<"OrderItem"> | Date | string
  }

  export type OrderPaymentWhereInput = {
    AND?: OrderPaymentWhereInput | OrderPaymentWhereInput[]
    OR?: OrderPaymentWhereInput[]
    NOT?: OrderPaymentWhereInput | OrderPaymentWhereInput[]
    id?: UuidFilter<"OrderPayment"> | string
    orderId?: UuidFilter<"OrderPayment"> | string
    method?: EnumPaymentMethodFilter<"OrderPayment"> | $Enums.PaymentMethod
    amountTendered?: DecimalFilter<"OrderPayment"> | Decimal | DecimalJsLike | number | string
    amountApplied?: DecimalFilter<"OrderPayment"> | Decimal | DecimalJsLike | number | string
    changeGiven?: DecimalFilter<"OrderPayment"> | Decimal | DecimalJsLike | number | string
    recordedBy?: StringFilter<"OrderPayment"> | string
    createdAt?: DateTimeFilter<"OrderPayment"> | Date | string
    order?: XOR<OrderScalarRelationFilter, OrderWhereInput>
  }

  export type OrderPaymentOrderByWithRelationInput = {
    id?: SortOrder
    orderId?: SortOrder
    method?: SortOrder
    amountTendered?: SortOrder
    amountApplied?: SortOrder
    changeGiven?: SortOrder
    recordedBy?: SortOrder
    createdAt?: SortOrder
    order?: OrderOrderByWithRelationInput
  }

  export type OrderPaymentWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: OrderPaymentWhereInput | OrderPaymentWhereInput[]
    OR?: OrderPaymentWhereInput[]
    NOT?: OrderPaymentWhereInput | OrderPaymentWhereInput[]
    orderId?: UuidFilter<"OrderPayment"> | string
    method?: EnumPaymentMethodFilter<"OrderPayment"> | $Enums.PaymentMethod
    amountTendered?: DecimalFilter<"OrderPayment"> | Decimal | DecimalJsLike | number | string
    amountApplied?: DecimalFilter<"OrderPayment"> | Decimal | DecimalJsLike | number | string
    changeGiven?: DecimalFilter<"OrderPayment"> | Decimal | DecimalJsLike | number | string
    recordedBy?: StringFilter<"OrderPayment"> | string
    createdAt?: DateTimeFilter<"OrderPayment"> | Date | string
    order?: XOR<OrderScalarRelationFilter, OrderWhereInput>
  }, "id">

  export type OrderPaymentOrderByWithAggregationInput = {
    id?: SortOrder
    orderId?: SortOrder
    method?: SortOrder
    amountTendered?: SortOrder
    amountApplied?: SortOrder
    changeGiven?: SortOrder
    recordedBy?: SortOrder
    createdAt?: SortOrder
    _count?: OrderPaymentCountOrderByAggregateInput
    _avg?: OrderPaymentAvgOrderByAggregateInput
    _max?: OrderPaymentMaxOrderByAggregateInput
    _min?: OrderPaymentMinOrderByAggregateInput
    _sum?: OrderPaymentSumOrderByAggregateInput
  }

  export type OrderPaymentScalarWhereWithAggregatesInput = {
    AND?: OrderPaymentScalarWhereWithAggregatesInput | OrderPaymentScalarWhereWithAggregatesInput[]
    OR?: OrderPaymentScalarWhereWithAggregatesInput[]
    NOT?: OrderPaymentScalarWhereWithAggregatesInput | OrderPaymentScalarWhereWithAggregatesInput[]
    id?: UuidWithAggregatesFilter<"OrderPayment"> | string
    orderId?: UuidWithAggregatesFilter<"OrderPayment"> | string
    method?: EnumPaymentMethodWithAggregatesFilter<"OrderPayment"> | $Enums.PaymentMethod
    amountTendered?: DecimalWithAggregatesFilter<"OrderPayment"> | Decimal | DecimalJsLike | number | string
    amountApplied?: DecimalWithAggregatesFilter<"OrderPayment"> | Decimal | DecimalJsLike | number | string
    changeGiven?: DecimalWithAggregatesFilter<"OrderPayment"> | Decimal | DecimalJsLike | number | string
    recordedBy?: StringWithAggregatesFilter<"OrderPayment"> | string
    createdAt?: DateTimeWithAggregatesFilter<"OrderPayment"> | Date | string
  }

  export type OrderApprovalWhereInput = {
    AND?: OrderApprovalWhereInput | OrderApprovalWhereInput[]
    OR?: OrderApprovalWhereInput[]
    NOT?: OrderApprovalWhereInput | OrderApprovalWhereInput[]
    id?: UuidFilter<"OrderApproval"> | string
    orderId?: UuidFilter<"OrderApproval"> | string
    approvedBy?: StringFilter<"OrderApproval"> | string
    previousStatus?: EnumOrderStatusFilter<"OrderApproval"> | $Enums.OrderStatus
    newStatus?: EnumOrderStatusFilter<"OrderApproval"> | $Enums.OrderStatus
    reason?: StringNullableFilter<"OrderApproval"> | string | null
    createdAt?: DateTimeFilter<"OrderApproval"> | Date | string
    order?: XOR<OrderScalarRelationFilter, OrderWhereInput>
  }

  export type OrderApprovalOrderByWithRelationInput = {
    id?: SortOrder
    orderId?: SortOrder
    approvedBy?: SortOrder
    previousStatus?: SortOrder
    newStatus?: SortOrder
    reason?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    order?: OrderOrderByWithRelationInput
  }

  export type OrderApprovalWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: OrderApprovalWhereInput | OrderApprovalWhereInput[]
    OR?: OrderApprovalWhereInput[]
    NOT?: OrderApprovalWhereInput | OrderApprovalWhereInput[]
    orderId?: UuidFilter<"OrderApproval"> | string
    approvedBy?: StringFilter<"OrderApproval"> | string
    previousStatus?: EnumOrderStatusFilter<"OrderApproval"> | $Enums.OrderStatus
    newStatus?: EnumOrderStatusFilter<"OrderApproval"> | $Enums.OrderStatus
    reason?: StringNullableFilter<"OrderApproval"> | string | null
    createdAt?: DateTimeFilter<"OrderApproval"> | Date | string
    order?: XOR<OrderScalarRelationFilter, OrderWhereInput>
  }, "id">

  export type OrderApprovalOrderByWithAggregationInput = {
    id?: SortOrder
    orderId?: SortOrder
    approvedBy?: SortOrder
    previousStatus?: SortOrder
    newStatus?: SortOrder
    reason?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    _count?: OrderApprovalCountOrderByAggregateInput
    _max?: OrderApprovalMaxOrderByAggregateInput
    _min?: OrderApprovalMinOrderByAggregateInput
  }

  export type OrderApprovalScalarWhereWithAggregatesInput = {
    AND?: OrderApprovalScalarWhereWithAggregatesInput | OrderApprovalScalarWhereWithAggregatesInput[]
    OR?: OrderApprovalScalarWhereWithAggregatesInput[]
    NOT?: OrderApprovalScalarWhereWithAggregatesInput | OrderApprovalScalarWhereWithAggregatesInput[]
    id?: UuidWithAggregatesFilter<"OrderApproval"> | string
    orderId?: UuidWithAggregatesFilter<"OrderApproval"> | string
    approvedBy?: StringWithAggregatesFilter<"OrderApproval"> | string
    previousStatus?: EnumOrderStatusWithAggregatesFilter<"OrderApproval"> | $Enums.OrderStatus
    newStatus?: EnumOrderStatusWithAggregatesFilter<"OrderApproval"> | $Enums.OrderStatus
    reason?: StringNullableWithAggregatesFilter<"OrderApproval"> | string | null
    createdAt?: DateTimeWithAggregatesFilter<"OrderApproval"> | Date | string
  }

  export type OrderDiscountWhereInput = {
    AND?: OrderDiscountWhereInput | OrderDiscountWhereInput[]
    OR?: OrderDiscountWhereInput[]
    NOT?: OrderDiscountWhereInput | OrderDiscountWhereInput[]
    id?: UuidFilter<"OrderDiscount"> | string
    orderId?: UuidFilter<"OrderDiscount"> | string
    orderItemId?: UuidNullableFilter<"OrderDiscount"> | string | null
    scope?: EnumDiscountScopeFilter<"OrderDiscount"> | $Enums.DiscountScope
    kind?: EnumDiscountKindFilter<"OrderDiscount"> | $Enums.DiscountKind
    value?: DecimalFilter<"OrderDiscount"> | Decimal | DecimalJsLike | number | string
    amount?: DecimalFilter<"OrderDiscount"> | Decimal | DecimalJsLike | number | string
    status?: EnumDiscountStatusFilter<"OrderDiscount"> | $Enums.DiscountStatus
    withinThreshold?: BoolFilter<"OrderDiscount"> | boolean
    reason?: StringFilter<"OrderDiscount"> | string
    requestedBy?: StringFilter<"OrderDiscount"> | string
    decidedBy?: StringNullableFilter<"OrderDiscount"> | string | null
    decidedAt?: DateTimeNullableFilter<"OrderDiscount"> | Date | string | null
    decisionNote?: StringNullableFilter<"OrderDiscount"> | string | null
    reviewedBy?: StringNullableFilter<"OrderDiscount"> | string | null
    reviewedAt?: DateTimeNullableFilter<"OrderDiscount"> | Date | string | null
    reviewNote?: StringNullableFilter<"OrderDiscount"> | string | null
    createdAt?: DateTimeFilter<"OrderDiscount"> | Date | string
    order?: XOR<OrderScalarRelationFilter, OrderWhereInput>
  }

  export type OrderDiscountOrderByWithRelationInput = {
    id?: SortOrder
    orderId?: SortOrder
    orderItemId?: SortOrderInput | SortOrder
    scope?: SortOrder
    kind?: SortOrder
    value?: SortOrder
    amount?: SortOrder
    status?: SortOrder
    withinThreshold?: SortOrder
    reason?: SortOrder
    requestedBy?: SortOrder
    decidedBy?: SortOrderInput | SortOrder
    decidedAt?: SortOrderInput | SortOrder
    decisionNote?: SortOrderInput | SortOrder
    reviewedBy?: SortOrderInput | SortOrder
    reviewedAt?: SortOrderInput | SortOrder
    reviewNote?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    order?: OrderOrderByWithRelationInput
  }

  export type OrderDiscountWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: OrderDiscountWhereInput | OrderDiscountWhereInput[]
    OR?: OrderDiscountWhereInput[]
    NOT?: OrderDiscountWhereInput | OrderDiscountWhereInput[]
    orderId?: UuidFilter<"OrderDiscount"> | string
    orderItemId?: UuidNullableFilter<"OrderDiscount"> | string | null
    scope?: EnumDiscountScopeFilter<"OrderDiscount"> | $Enums.DiscountScope
    kind?: EnumDiscountKindFilter<"OrderDiscount"> | $Enums.DiscountKind
    value?: DecimalFilter<"OrderDiscount"> | Decimal | DecimalJsLike | number | string
    amount?: DecimalFilter<"OrderDiscount"> | Decimal | DecimalJsLike | number | string
    status?: EnumDiscountStatusFilter<"OrderDiscount"> | $Enums.DiscountStatus
    withinThreshold?: BoolFilter<"OrderDiscount"> | boolean
    reason?: StringFilter<"OrderDiscount"> | string
    requestedBy?: StringFilter<"OrderDiscount"> | string
    decidedBy?: StringNullableFilter<"OrderDiscount"> | string | null
    decidedAt?: DateTimeNullableFilter<"OrderDiscount"> | Date | string | null
    decisionNote?: StringNullableFilter<"OrderDiscount"> | string | null
    reviewedBy?: StringNullableFilter<"OrderDiscount"> | string | null
    reviewedAt?: DateTimeNullableFilter<"OrderDiscount"> | Date | string | null
    reviewNote?: StringNullableFilter<"OrderDiscount"> | string | null
    createdAt?: DateTimeFilter<"OrderDiscount"> | Date | string
    order?: XOR<OrderScalarRelationFilter, OrderWhereInput>
  }, "id">

  export type OrderDiscountOrderByWithAggregationInput = {
    id?: SortOrder
    orderId?: SortOrder
    orderItemId?: SortOrderInput | SortOrder
    scope?: SortOrder
    kind?: SortOrder
    value?: SortOrder
    amount?: SortOrder
    status?: SortOrder
    withinThreshold?: SortOrder
    reason?: SortOrder
    requestedBy?: SortOrder
    decidedBy?: SortOrderInput | SortOrder
    decidedAt?: SortOrderInput | SortOrder
    decisionNote?: SortOrderInput | SortOrder
    reviewedBy?: SortOrderInput | SortOrder
    reviewedAt?: SortOrderInput | SortOrder
    reviewNote?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    _count?: OrderDiscountCountOrderByAggregateInput
    _avg?: OrderDiscountAvgOrderByAggregateInput
    _max?: OrderDiscountMaxOrderByAggregateInput
    _min?: OrderDiscountMinOrderByAggregateInput
    _sum?: OrderDiscountSumOrderByAggregateInput
  }

  export type OrderDiscountScalarWhereWithAggregatesInput = {
    AND?: OrderDiscountScalarWhereWithAggregatesInput | OrderDiscountScalarWhereWithAggregatesInput[]
    OR?: OrderDiscountScalarWhereWithAggregatesInput[]
    NOT?: OrderDiscountScalarWhereWithAggregatesInput | OrderDiscountScalarWhereWithAggregatesInput[]
    id?: UuidWithAggregatesFilter<"OrderDiscount"> | string
    orderId?: UuidWithAggregatesFilter<"OrderDiscount"> | string
    orderItemId?: UuidNullableWithAggregatesFilter<"OrderDiscount"> | string | null
    scope?: EnumDiscountScopeWithAggregatesFilter<"OrderDiscount"> | $Enums.DiscountScope
    kind?: EnumDiscountKindWithAggregatesFilter<"OrderDiscount"> | $Enums.DiscountKind
    value?: DecimalWithAggregatesFilter<"OrderDiscount"> | Decimal | DecimalJsLike | number | string
    amount?: DecimalWithAggregatesFilter<"OrderDiscount"> | Decimal | DecimalJsLike | number | string
    status?: EnumDiscountStatusWithAggregatesFilter<"OrderDiscount"> | $Enums.DiscountStatus
    withinThreshold?: BoolWithAggregatesFilter<"OrderDiscount"> | boolean
    reason?: StringWithAggregatesFilter<"OrderDiscount"> | string
    requestedBy?: StringWithAggregatesFilter<"OrderDiscount"> | string
    decidedBy?: StringNullableWithAggregatesFilter<"OrderDiscount"> | string | null
    decidedAt?: DateTimeNullableWithAggregatesFilter<"OrderDiscount"> | Date | string | null
    decisionNote?: StringNullableWithAggregatesFilter<"OrderDiscount"> | string | null
    reviewedBy?: StringNullableWithAggregatesFilter<"OrderDiscount"> | string | null
    reviewedAt?: DateTimeNullableWithAggregatesFilter<"OrderDiscount"> | Date | string | null
    reviewNote?: StringNullableWithAggregatesFilter<"OrderDiscount"> | string | null
    createdAt?: DateTimeWithAggregatesFilter<"OrderDiscount"> | Date | string
  }

  export type BranchDiscountThresholdWhereInput = {
    AND?: BranchDiscountThresholdWhereInput | BranchDiscountThresholdWhereInput[]
    OR?: BranchDiscountThresholdWhereInput[]
    NOT?: BranchDiscountThresholdWhereInput | BranchDiscountThresholdWhereInput[]
    branchId?: StringFilter<"BranchDiscountThreshold"> | string
    maxPercent?: DecimalFilter<"BranchDiscountThreshold"> | Decimal | DecimalJsLike | number | string
    maxAmount?: DecimalFilter<"BranchDiscountThreshold"> | Decimal | DecimalJsLike | number | string
    updatedBy?: StringFilter<"BranchDiscountThreshold"> | string
    updatedAt?: DateTimeFilter<"BranchDiscountThreshold"> | Date | string
    reviewAfter?: BoolFilter<"BranchDiscountThreshold"> | boolean
  }

  export type BranchDiscountThresholdOrderByWithRelationInput = {
    branchId?: SortOrder
    maxPercent?: SortOrder
    maxAmount?: SortOrder
    updatedBy?: SortOrder
    updatedAt?: SortOrder
    reviewAfter?: SortOrder
  }

  export type BranchDiscountThresholdWhereUniqueInput = Prisma.AtLeast<{
    branchId?: string
    AND?: BranchDiscountThresholdWhereInput | BranchDiscountThresholdWhereInput[]
    OR?: BranchDiscountThresholdWhereInput[]
    NOT?: BranchDiscountThresholdWhereInput | BranchDiscountThresholdWhereInput[]
    maxPercent?: DecimalFilter<"BranchDiscountThreshold"> | Decimal | DecimalJsLike | number | string
    maxAmount?: DecimalFilter<"BranchDiscountThreshold"> | Decimal | DecimalJsLike | number | string
    updatedBy?: StringFilter<"BranchDiscountThreshold"> | string
    updatedAt?: DateTimeFilter<"BranchDiscountThreshold"> | Date | string
    reviewAfter?: BoolFilter<"BranchDiscountThreshold"> | boolean
  }, "branchId">

  export type BranchDiscountThresholdOrderByWithAggregationInput = {
    branchId?: SortOrder
    maxPercent?: SortOrder
    maxAmount?: SortOrder
    updatedBy?: SortOrder
    updatedAt?: SortOrder
    reviewAfter?: SortOrder
    _count?: BranchDiscountThresholdCountOrderByAggregateInput
    _avg?: BranchDiscountThresholdAvgOrderByAggregateInput
    _max?: BranchDiscountThresholdMaxOrderByAggregateInput
    _min?: BranchDiscountThresholdMinOrderByAggregateInput
    _sum?: BranchDiscountThresholdSumOrderByAggregateInput
  }

  export type BranchDiscountThresholdScalarWhereWithAggregatesInput = {
    AND?: BranchDiscountThresholdScalarWhereWithAggregatesInput | BranchDiscountThresholdScalarWhereWithAggregatesInput[]
    OR?: BranchDiscountThresholdScalarWhereWithAggregatesInput[]
    NOT?: BranchDiscountThresholdScalarWhereWithAggregatesInput | BranchDiscountThresholdScalarWhereWithAggregatesInput[]
    branchId?: StringWithAggregatesFilter<"BranchDiscountThreshold"> | string
    maxPercent?: DecimalWithAggregatesFilter<"BranchDiscountThreshold"> | Decimal | DecimalJsLike | number | string
    maxAmount?: DecimalWithAggregatesFilter<"BranchDiscountThreshold"> | Decimal | DecimalJsLike | number | string
    updatedBy?: StringWithAggregatesFilter<"BranchDiscountThreshold"> | string
    updatedAt?: DateTimeWithAggregatesFilter<"BranchDiscountThreshold"> | Date | string
    reviewAfter?: BoolWithAggregatesFilter<"BranchDiscountThreshold"> | boolean
  }

  export type OrderCreateInput = {
    id?: string
    branchId: string
    employeeId: string
    orderType: $Enums.OrderType
    status?: $Enums.OrderStatus
    subtotal: Decimal | DecimalJsLike | number | string
    total: Decimal | DecimalJsLike | number | string
    vatRate?: Decimal | DecimalJsLike | number | string
    vatAmount?: Decimal | DecimalJsLike | number | string
    discountTotal?: Decimal | DecimalJsLike | number | string
    notes?: string | null
    reservationReference?: string | null
    exchangeOfOrderId?: string | null
    mpesaStkResultCode?: number | null
    mpesaStkResultDesc?: string | null
    mpesaStkStatus?: string | null
    mpesaCheckoutRequestId?: string | null
    mpesaMerchantRequestId?: string | null
    mpesaPhone?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    items?: OrderItemCreateNestedManyWithoutOrderInput
    orderApprovals?: OrderApprovalCreateNestedManyWithoutOrderInput
    payments?: OrderPaymentCreateNestedManyWithoutOrderInput
    discounts?: OrderDiscountCreateNestedManyWithoutOrderInput
  }

  export type OrderUncheckedCreateInput = {
    id?: string
    branchId: string
    employeeId: string
    orderType: $Enums.OrderType
    status?: $Enums.OrderStatus
    subtotal: Decimal | DecimalJsLike | number | string
    total: Decimal | DecimalJsLike | number | string
    vatRate?: Decimal | DecimalJsLike | number | string
    vatAmount?: Decimal | DecimalJsLike | number | string
    discountTotal?: Decimal | DecimalJsLike | number | string
    notes?: string | null
    reservationReference?: string | null
    exchangeOfOrderId?: string | null
    mpesaStkResultCode?: number | null
    mpesaStkResultDesc?: string | null
    mpesaStkStatus?: string | null
    mpesaCheckoutRequestId?: string | null
    mpesaMerchantRequestId?: string | null
    mpesaPhone?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    items?: OrderItemUncheckedCreateNestedManyWithoutOrderInput
    orderApprovals?: OrderApprovalUncheckedCreateNestedManyWithoutOrderInput
    payments?: OrderPaymentUncheckedCreateNestedManyWithoutOrderInput
    discounts?: OrderDiscountUncheckedCreateNestedManyWithoutOrderInput
  }

  export type OrderUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    branchId?: StringFieldUpdateOperationsInput | string
    employeeId?: StringFieldUpdateOperationsInput | string
    orderType?: EnumOrderTypeFieldUpdateOperationsInput | $Enums.OrderType
    status?: EnumOrderStatusFieldUpdateOperationsInput | $Enums.OrderStatus
    subtotal?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    total?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    vatRate?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    vatAmount?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    discountTotal?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    notes?: NullableStringFieldUpdateOperationsInput | string | null
    reservationReference?: NullableStringFieldUpdateOperationsInput | string | null
    exchangeOfOrderId?: NullableStringFieldUpdateOperationsInput | string | null
    mpesaStkResultCode?: NullableIntFieldUpdateOperationsInput | number | null
    mpesaStkResultDesc?: NullableStringFieldUpdateOperationsInput | string | null
    mpesaStkStatus?: NullableStringFieldUpdateOperationsInput | string | null
    mpesaCheckoutRequestId?: NullableStringFieldUpdateOperationsInput | string | null
    mpesaMerchantRequestId?: NullableStringFieldUpdateOperationsInput | string | null
    mpesaPhone?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    items?: OrderItemUpdateManyWithoutOrderNestedInput
    orderApprovals?: OrderApprovalUpdateManyWithoutOrderNestedInput
    payments?: OrderPaymentUpdateManyWithoutOrderNestedInput
    discounts?: OrderDiscountUpdateManyWithoutOrderNestedInput
  }

  export type OrderUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    branchId?: StringFieldUpdateOperationsInput | string
    employeeId?: StringFieldUpdateOperationsInput | string
    orderType?: EnumOrderTypeFieldUpdateOperationsInput | $Enums.OrderType
    status?: EnumOrderStatusFieldUpdateOperationsInput | $Enums.OrderStatus
    subtotal?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    total?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    vatRate?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    vatAmount?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    discountTotal?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    notes?: NullableStringFieldUpdateOperationsInput | string | null
    reservationReference?: NullableStringFieldUpdateOperationsInput | string | null
    exchangeOfOrderId?: NullableStringFieldUpdateOperationsInput | string | null
    mpesaStkResultCode?: NullableIntFieldUpdateOperationsInput | number | null
    mpesaStkResultDesc?: NullableStringFieldUpdateOperationsInput | string | null
    mpesaStkStatus?: NullableStringFieldUpdateOperationsInput | string | null
    mpesaCheckoutRequestId?: NullableStringFieldUpdateOperationsInput | string | null
    mpesaMerchantRequestId?: NullableStringFieldUpdateOperationsInput | string | null
    mpesaPhone?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    items?: OrderItemUncheckedUpdateManyWithoutOrderNestedInput
    orderApprovals?: OrderApprovalUncheckedUpdateManyWithoutOrderNestedInput
    payments?: OrderPaymentUncheckedUpdateManyWithoutOrderNestedInput
    discounts?: OrderDiscountUncheckedUpdateManyWithoutOrderNestedInput
  }

  export type OrderCreateManyInput = {
    id?: string
    branchId: string
    employeeId: string
    orderType: $Enums.OrderType
    status?: $Enums.OrderStatus
    subtotal: Decimal | DecimalJsLike | number | string
    total: Decimal | DecimalJsLike | number | string
    vatRate?: Decimal | DecimalJsLike | number | string
    vatAmount?: Decimal | DecimalJsLike | number | string
    discountTotal?: Decimal | DecimalJsLike | number | string
    notes?: string | null
    reservationReference?: string | null
    exchangeOfOrderId?: string | null
    mpesaStkResultCode?: number | null
    mpesaStkResultDesc?: string | null
    mpesaStkStatus?: string | null
    mpesaCheckoutRequestId?: string | null
    mpesaMerchantRequestId?: string | null
    mpesaPhone?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type OrderUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    branchId?: StringFieldUpdateOperationsInput | string
    employeeId?: StringFieldUpdateOperationsInput | string
    orderType?: EnumOrderTypeFieldUpdateOperationsInput | $Enums.OrderType
    status?: EnumOrderStatusFieldUpdateOperationsInput | $Enums.OrderStatus
    subtotal?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    total?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    vatRate?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    vatAmount?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    discountTotal?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    notes?: NullableStringFieldUpdateOperationsInput | string | null
    reservationReference?: NullableStringFieldUpdateOperationsInput | string | null
    exchangeOfOrderId?: NullableStringFieldUpdateOperationsInput | string | null
    mpesaStkResultCode?: NullableIntFieldUpdateOperationsInput | number | null
    mpesaStkResultDesc?: NullableStringFieldUpdateOperationsInput | string | null
    mpesaStkStatus?: NullableStringFieldUpdateOperationsInput | string | null
    mpesaCheckoutRequestId?: NullableStringFieldUpdateOperationsInput | string | null
    mpesaMerchantRequestId?: NullableStringFieldUpdateOperationsInput | string | null
    mpesaPhone?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type OrderUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    branchId?: StringFieldUpdateOperationsInput | string
    employeeId?: StringFieldUpdateOperationsInput | string
    orderType?: EnumOrderTypeFieldUpdateOperationsInput | $Enums.OrderType
    status?: EnumOrderStatusFieldUpdateOperationsInput | $Enums.OrderStatus
    subtotal?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    total?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    vatRate?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    vatAmount?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    discountTotal?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    notes?: NullableStringFieldUpdateOperationsInput | string | null
    reservationReference?: NullableStringFieldUpdateOperationsInput | string | null
    exchangeOfOrderId?: NullableStringFieldUpdateOperationsInput | string | null
    mpesaStkResultCode?: NullableIntFieldUpdateOperationsInput | number | null
    mpesaStkResultDesc?: NullableStringFieldUpdateOperationsInput | string | null
    mpesaStkStatus?: NullableStringFieldUpdateOperationsInput | string | null
    mpesaCheckoutRequestId?: NullableStringFieldUpdateOperationsInput | string | null
    mpesaMerchantRequestId?: NullableStringFieldUpdateOperationsInput | string | null
    mpesaPhone?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type OrderItemCreateInput = {
    id?: string
    productId: string
    productSku: string
    productName: string
    variantId?: string | null
    variantSku?: string | null
    overrideReason?: string | null
    exchangedQuantity?: number | null
    size?: string | null
    quantity: number
    wholesalePrice: Decimal | DecimalJsLike | number | string
    retailPrice?: Decimal | DecimalJsLike | number | string | null
    selectedPrice: Decimal | DecimalJsLike | number | string
    total: Decimal | DecimalJsLike | number | string
    createdAt?: Date | string
    order: OrderCreateNestedOneWithoutItemsInput
  }

  export type OrderItemUncheckedCreateInput = {
    id?: string
    orderId: string
    productId: string
    productSku: string
    productName: string
    variantId?: string | null
    variantSku?: string | null
    overrideReason?: string | null
    exchangedQuantity?: number | null
    size?: string | null
    quantity: number
    wholesalePrice: Decimal | DecimalJsLike | number | string
    retailPrice?: Decimal | DecimalJsLike | number | string | null
    selectedPrice: Decimal | DecimalJsLike | number | string
    total: Decimal | DecimalJsLike | number | string
    createdAt?: Date | string
  }

  export type OrderItemUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    productId?: StringFieldUpdateOperationsInput | string
    productSku?: StringFieldUpdateOperationsInput | string
    productName?: StringFieldUpdateOperationsInput | string
    variantId?: NullableStringFieldUpdateOperationsInput | string | null
    variantSku?: NullableStringFieldUpdateOperationsInput | string | null
    overrideReason?: NullableStringFieldUpdateOperationsInput | string | null
    exchangedQuantity?: NullableIntFieldUpdateOperationsInput | number | null
    size?: NullableStringFieldUpdateOperationsInput | string | null
    quantity?: IntFieldUpdateOperationsInput | number
    wholesalePrice?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    retailPrice?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    selectedPrice?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    total?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    order?: OrderUpdateOneRequiredWithoutItemsNestedInput
  }

  export type OrderItemUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    orderId?: StringFieldUpdateOperationsInput | string
    productId?: StringFieldUpdateOperationsInput | string
    productSku?: StringFieldUpdateOperationsInput | string
    productName?: StringFieldUpdateOperationsInput | string
    variantId?: NullableStringFieldUpdateOperationsInput | string | null
    variantSku?: NullableStringFieldUpdateOperationsInput | string | null
    overrideReason?: NullableStringFieldUpdateOperationsInput | string | null
    exchangedQuantity?: NullableIntFieldUpdateOperationsInput | number | null
    size?: NullableStringFieldUpdateOperationsInput | string | null
    quantity?: IntFieldUpdateOperationsInput | number
    wholesalePrice?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    retailPrice?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    selectedPrice?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    total?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type OrderItemCreateManyInput = {
    id?: string
    orderId: string
    productId: string
    productSku: string
    productName: string
    variantId?: string | null
    variantSku?: string | null
    overrideReason?: string | null
    exchangedQuantity?: number | null
    size?: string | null
    quantity: number
    wholesalePrice: Decimal | DecimalJsLike | number | string
    retailPrice?: Decimal | DecimalJsLike | number | string | null
    selectedPrice: Decimal | DecimalJsLike | number | string
    total: Decimal | DecimalJsLike | number | string
    createdAt?: Date | string
  }

  export type OrderItemUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    productId?: StringFieldUpdateOperationsInput | string
    productSku?: StringFieldUpdateOperationsInput | string
    productName?: StringFieldUpdateOperationsInput | string
    variantId?: NullableStringFieldUpdateOperationsInput | string | null
    variantSku?: NullableStringFieldUpdateOperationsInput | string | null
    overrideReason?: NullableStringFieldUpdateOperationsInput | string | null
    exchangedQuantity?: NullableIntFieldUpdateOperationsInput | number | null
    size?: NullableStringFieldUpdateOperationsInput | string | null
    quantity?: IntFieldUpdateOperationsInput | number
    wholesalePrice?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    retailPrice?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    selectedPrice?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    total?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type OrderItemUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    orderId?: StringFieldUpdateOperationsInput | string
    productId?: StringFieldUpdateOperationsInput | string
    productSku?: StringFieldUpdateOperationsInput | string
    productName?: StringFieldUpdateOperationsInput | string
    variantId?: NullableStringFieldUpdateOperationsInput | string | null
    variantSku?: NullableStringFieldUpdateOperationsInput | string | null
    overrideReason?: NullableStringFieldUpdateOperationsInput | string | null
    exchangedQuantity?: NullableIntFieldUpdateOperationsInput | number | null
    size?: NullableStringFieldUpdateOperationsInput | string | null
    quantity?: IntFieldUpdateOperationsInput | number
    wholesalePrice?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    retailPrice?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    selectedPrice?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    total?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type OrderPaymentCreateInput = {
    id?: string
    method: $Enums.PaymentMethod
    amountTendered: Decimal | DecimalJsLike | number | string
    amountApplied: Decimal | DecimalJsLike | number | string
    changeGiven: Decimal | DecimalJsLike | number | string
    recordedBy: string
    createdAt?: Date | string
    order: OrderCreateNestedOneWithoutPaymentsInput
  }

  export type OrderPaymentUncheckedCreateInput = {
    id?: string
    orderId: string
    method: $Enums.PaymentMethod
    amountTendered: Decimal | DecimalJsLike | number | string
    amountApplied: Decimal | DecimalJsLike | number | string
    changeGiven: Decimal | DecimalJsLike | number | string
    recordedBy: string
    createdAt?: Date | string
  }

  export type OrderPaymentUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    method?: EnumPaymentMethodFieldUpdateOperationsInput | $Enums.PaymentMethod
    amountTendered?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    amountApplied?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    changeGiven?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    recordedBy?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    order?: OrderUpdateOneRequiredWithoutPaymentsNestedInput
  }

  export type OrderPaymentUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    orderId?: StringFieldUpdateOperationsInput | string
    method?: EnumPaymentMethodFieldUpdateOperationsInput | $Enums.PaymentMethod
    amountTendered?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    amountApplied?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    changeGiven?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    recordedBy?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type OrderPaymentCreateManyInput = {
    id?: string
    orderId: string
    method: $Enums.PaymentMethod
    amountTendered: Decimal | DecimalJsLike | number | string
    amountApplied: Decimal | DecimalJsLike | number | string
    changeGiven: Decimal | DecimalJsLike | number | string
    recordedBy: string
    createdAt?: Date | string
  }

  export type OrderPaymentUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    method?: EnumPaymentMethodFieldUpdateOperationsInput | $Enums.PaymentMethod
    amountTendered?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    amountApplied?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    changeGiven?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    recordedBy?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type OrderPaymentUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    orderId?: StringFieldUpdateOperationsInput | string
    method?: EnumPaymentMethodFieldUpdateOperationsInput | $Enums.PaymentMethod
    amountTendered?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    amountApplied?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    changeGiven?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    recordedBy?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type OrderApprovalCreateInput = {
    id?: string
    approvedBy: string
    previousStatus: $Enums.OrderStatus
    newStatus: $Enums.OrderStatus
    reason?: string | null
    createdAt?: Date | string
    order: OrderCreateNestedOneWithoutOrderApprovalsInput
  }

  export type OrderApprovalUncheckedCreateInput = {
    id?: string
    orderId: string
    approvedBy: string
    previousStatus: $Enums.OrderStatus
    newStatus: $Enums.OrderStatus
    reason?: string | null
    createdAt?: Date | string
  }

  export type OrderApprovalUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    approvedBy?: StringFieldUpdateOperationsInput | string
    previousStatus?: EnumOrderStatusFieldUpdateOperationsInput | $Enums.OrderStatus
    newStatus?: EnumOrderStatusFieldUpdateOperationsInput | $Enums.OrderStatus
    reason?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    order?: OrderUpdateOneRequiredWithoutOrderApprovalsNestedInput
  }

  export type OrderApprovalUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    orderId?: StringFieldUpdateOperationsInput | string
    approvedBy?: StringFieldUpdateOperationsInput | string
    previousStatus?: EnumOrderStatusFieldUpdateOperationsInput | $Enums.OrderStatus
    newStatus?: EnumOrderStatusFieldUpdateOperationsInput | $Enums.OrderStatus
    reason?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type OrderApprovalCreateManyInput = {
    id?: string
    orderId: string
    approvedBy: string
    previousStatus: $Enums.OrderStatus
    newStatus: $Enums.OrderStatus
    reason?: string | null
    createdAt?: Date | string
  }

  export type OrderApprovalUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    approvedBy?: StringFieldUpdateOperationsInput | string
    previousStatus?: EnumOrderStatusFieldUpdateOperationsInput | $Enums.OrderStatus
    newStatus?: EnumOrderStatusFieldUpdateOperationsInput | $Enums.OrderStatus
    reason?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type OrderApprovalUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    orderId?: StringFieldUpdateOperationsInput | string
    approvedBy?: StringFieldUpdateOperationsInput | string
    previousStatus?: EnumOrderStatusFieldUpdateOperationsInput | $Enums.OrderStatus
    newStatus?: EnumOrderStatusFieldUpdateOperationsInput | $Enums.OrderStatus
    reason?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type OrderDiscountCreateInput = {
    id?: string
    orderItemId?: string | null
    scope: $Enums.DiscountScope
    kind: $Enums.DiscountKind
    value: Decimal | DecimalJsLike | number | string
    amount?: Decimal | DecimalJsLike | number | string
    status?: $Enums.DiscountStatus
    withinThreshold?: boolean
    reason: string
    requestedBy: string
    decidedBy?: string | null
    decidedAt?: Date | string | null
    decisionNote?: string | null
    reviewedBy?: string | null
    reviewedAt?: Date | string | null
    reviewNote?: string | null
    createdAt?: Date | string
    order: OrderCreateNestedOneWithoutDiscountsInput
  }

  export type OrderDiscountUncheckedCreateInput = {
    id?: string
    orderId: string
    orderItemId?: string | null
    scope: $Enums.DiscountScope
    kind: $Enums.DiscountKind
    value: Decimal | DecimalJsLike | number | string
    amount?: Decimal | DecimalJsLike | number | string
    status?: $Enums.DiscountStatus
    withinThreshold?: boolean
    reason: string
    requestedBy: string
    decidedBy?: string | null
    decidedAt?: Date | string | null
    decisionNote?: string | null
    reviewedBy?: string | null
    reviewedAt?: Date | string | null
    reviewNote?: string | null
    createdAt?: Date | string
  }

  export type OrderDiscountUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    orderItemId?: NullableStringFieldUpdateOperationsInput | string | null
    scope?: EnumDiscountScopeFieldUpdateOperationsInput | $Enums.DiscountScope
    kind?: EnumDiscountKindFieldUpdateOperationsInput | $Enums.DiscountKind
    value?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    amount?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    status?: EnumDiscountStatusFieldUpdateOperationsInput | $Enums.DiscountStatus
    withinThreshold?: BoolFieldUpdateOperationsInput | boolean
    reason?: StringFieldUpdateOperationsInput | string
    requestedBy?: StringFieldUpdateOperationsInput | string
    decidedBy?: NullableStringFieldUpdateOperationsInput | string | null
    decidedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    decisionNote?: NullableStringFieldUpdateOperationsInput | string | null
    reviewedBy?: NullableStringFieldUpdateOperationsInput | string | null
    reviewedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    reviewNote?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    order?: OrderUpdateOneRequiredWithoutDiscountsNestedInput
  }

  export type OrderDiscountUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    orderId?: StringFieldUpdateOperationsInput | string
    orderItemId?: NullableStringFieldUpdateOperationsInput | string | null
    scope?: EnumDiscountScopeFieldUpdateOperationsInput | $Enums.DiscountScope
    kind?: EnumDiscountKindFieldUpdateOperationsInput | $Enums.DiscountKind
    value?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    amount?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    status?: EnumDiscountStatusFieldUpdateOperationsInput | $Enums.DiscountStatus
    withinThreshold?: BoolFieldUpdateOperationsInput | boolean
    reason?: StringFieldUpdateOperationsInput | string
    requestedBy?: StringFieldUpdateOperationsInput | string
    decidedBy?: NullableStringFieldUpdateOperationsInput | string | null
    decidedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    decisionNote?: NullableStringFieldUpdateOperationsInput | string | null
    reviewedBy?: NullableStringFieldUpdateOperationsInput | string | null
    reviewedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    reviewNote?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type OrderDiscountCreateManyInput = {
    id?: string
    orderId: string
    orderItemId?: string | null
    scope: $Enums.DiscountScope
    kind: $Enums.DiscountKind
    value: Decimal | DecimalJsLike | number | string
    amount?: Decimal | DecimalJsLike | number | string
    status?: $Enums.DiscountStatus
    withinThreshold?: boolean
    reason: string
    requestedBy: string
    decidedBy?: string | null
    decidedAt?: Date | string | null
    decisionNote?: string | null
    reviewedBy?: string | null
    reviewedAt?: Date | string | null
    reviewNote?: string | null
    createdAt?: Date | string
  }

  export type OrderDiscountUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    orderItemId?: NullableStringFieldUpdateOperationsInput | string | null
    scope?: EnumDiscountScopeFieldUpdateOperationsInput | $Enums.DiscountScope
    kind?: EnumDiscountKindFieldUpdateOperationsInput | $Enums.DiscountKind
    value?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    amount?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    status?: EnumDiscountStatusFieldUpdateOperationsInput | $Enums.DiscountStatus
    withinThreshold?: BoolFieldUpdateOperationsInput | boolean
    reason?: StringFieldUpdateOperationsInput | string
    requestedBy?: StringFieldUpdateOperationsInput | string
    decidedBy?: NullableStringFieldUpdateOperationsInput | string | null
    decidedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    decisionNote?: NullableStringFieldUpdateOperationsInput | string | null
    reviewedBy?: NullableStringFieldUpdateOperationsInput | string | null
    reviewedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    reviewNote?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type OrderDiscountUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    orderId?: StringFieldUpdateOperationsInput | string
    orderItemId?: NullableStringFieldUpdateOperationsInput | string | null
    scope?: EnumDiscountScopeFieldUpdateOperationsInput | $Enums.DiscountScope
    kind?: EnumDiscountKindFieldUpdateOperationsInput | $Enums.DiscountKind
    value?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    amount?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    status?: EnumDiscountStatusFieldUpdateOperationsInput | $Enums.DiscountStatus
    withinThreshold?: BoolFieldUpdateOperationsInput | boolean
    reason?: StringFieldUpdateOperationsInput | string
    requestedBy?: StringFieldUpdateOperationsInput | string
    decidedBy?: NullableStringFieldUpdateOperationsInput | string | null
    decidedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    decisionNote?: NullableStringFieldUpdateOperationsInput | string | null
    reviewedBy?: NullableStringFieldUpdateOperationsInput | string | null
    reviewedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    reviewNote?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type BranchDiscountThresholdCreateInput = {
    branchId: string
    maxPercent: Decimal | DecimalJsLike | number | string
    maxAmount: Decimal | DecimalJsLike | number | string
    updatedBy: string
    updatedAt?: Date | string
    reviewAfter?: boolean
  }

  export type BranchDiscountThresholdUncheckedCreateInput = {
    branchId: string
    maxPercent: Decimal | DecimalJsLike | number | string
    maxAmount: Decimal | DecimalJsLike | number | string
    updatedBy: string
    updatedAt?: Date | string
    reviewAfter?: boolean
  }

  export type BranchDiscountThresholdUpdateInput = {
    branchId?: StringFieldUpdateOperationsInput | string
    maxPercent?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    maxAmount?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    updatedBy?: StringFieldUpdateOperationsInput | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    reviewAfter?: BoolFieldUpdateOperationsInput | boolean
  }

  export type BranchDiscountThresholdUncheckedUpdateInput = {
    branchId?: StringFieldUpdateOperationsInput | string
    maxPercent?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    maxAmount?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    updatedBy?: StringFieldUpdateOperationsInput | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    reviewAfter?: BoolFieldUpdateOperationsInput | boolean
  }

  export type BranchDiscountThresholdCreateManyInput = {
    branchId: string
    maxPercent: Decimal | DecimalJsLike | number | string
    maxAmount: Decimal | DecimalJsLike | number | string
    updatedBy: string
    updatedAt?: Date | string
    reviewAfter?: boolean
  }

  export type BranchDiscountThresholdUpdateManyMutationInput = {
    branchId?: StringFieldUpdateOperationsInput | string
    maxPercent?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    maxAmount?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    updatedBy?: StringFieldUpdateOperationsInput | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    reviewAfter?: BoolFieldUpdateOperationsInput | boolean
  }

  export type BranchDiscountThresholdUncheckedUpdateManyInput = {
    branchId?: StringFieldUpdateOperationsInput | string
    maxPercent?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    maxAmount?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    updatedBy?: StringFieldUpdateOperationsInput | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    reviewAfter?: BoolFieldUpdateOperationsInput | boolean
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

  export type EnumOrderTypeFilter<$PrismaModel = never> = {
    equals?: $Enums.OrderType | EnumOrderTypeFieldRefInput<$PrismaModel>
    in?: $Enums.OrderType[] | ListEnumOrderTypeFieldRefInput<$PrismaModel>
    notIn?: $Enums.OrderType[] | ListEnumOrderTypeFieldRefInput<$PrismaModel>
    not?: NestedEnumOrderTypeFilter<$PrismaModel> | $Enums.OrderType
  }

  export type EnumOrderStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.OrderStatus | EnumOrderStatusFieldRefInput<$PrismaModel>
    in?: $Enums.OrderStatus[] | ListEnumOrderStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.OrderStatus[] | ListEnumOrderStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumOrderStatusFilter<$PrismaModel> | $Enums.OrderStatus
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

  export type OrderItemListRelationFilter = {
    every?: OrderItemWhereInput
    some?: OrderItemWhereInput
    none?: OrderItemWhereInput
  }

  export type OrderApprovalListRelationFilter = {
    every?: OrderApprovalWhereInput
    some?: OrderApprovalWhereInput
    none?: OrderApprovalWhereInput
  }

  export type OrderPaymentListRelationFilter = {
    every?: OrderPaymentWhereInput
    some?: OrderPaymentWhereInput
    none?: OrderPaymentWhereInput
  }

  export type OrderDiscountListRelationFilter = {
    every?: OrderDiscountWhereInput
    some?: OrderDiscountWhereInput
    none?: OrderDiscountWhereInput
  }

  export type SortOrderInput = {
    sort: SortOrder
    nulls?: NullsOrder
  }

  export type OrderItemOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type OrderApprovalOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type OrderPaymentOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type OrderDiscountOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type OrderCountOrderByAggregateInput = {
    id?: SortOrder
    branchId?: SortOrder
    employeeId?: SortOrder
    orderType?: SortOrder
    status?: SortOrder
    subtotal?: SortOrder
    total?: SortOrder
    vatRate?: SortOrder
    vatAmount?: SortOrder
    discountTotal?: SortOrder
    notes?: SortOrder
    reservationReference?: SortOrder
    exchangeOfOrderId?: SortOrder

    mpesaStkResultCode?: SortOrder

    mpesaStkResultDesc?: SortOrder

    mpesaStkStatus?: SortOrder

    mpesaCheckoutRequestId?: SortOrder

    mpesaMerchantRequestId?: SortOrder

    mpesaPhone?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type OrderAvgOrderByAggregateInput = {
    subtotal?: SortOrder
    total?: SortOrder
    vatRate?: SortOrder
    vatAmount?: SortOrder
    discountTotal?: SortOrder
  }

  export type OrderMaxOrderByAggregateInput = {
    id?: SortOrder
    branchId?: SortOrder
    employeeId?: SortOrder
    orderType?: SortOrder
    status?: SortOrder
    subtotal?: SortOrder
    total?: SortOrder
    vatRate?: SortOrder
    vatAmount?: SortOrder
    discountTotal?: SortOrder
    notes?: SortOrder
    reservationReference?: SortOrder
    exchangeOfOrderId?: SortOrder

    mpesaStkResultCode?: SortOrder

    mpesaStkResultDesc?: SortOrder

    mpesaStkStatus?: SortOrder

    mpesaCheckoutRequestId?: SortOrder

    mpesaMerchantRequestId?: SortOrder

    mpesaPhone?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type OrderMinOrderByAggregateInput = {
    id?: SortOrder
    branchId?: SortOrder
    employeeId?: SortOrder
    orderType?: SortOrder
    status?: SortOrder
    subtotal?: SortOrder
    total?: SortOrder
    vatRate?: SortOrder
    vatAmount?: SortOrder
    discountTotal?: SortOrder
    notes?: SortOrder
    reservationReference?: SortOrder
    exchangeOfOrderId?: SortOrder

    mpesaStkResultCode?: SortOrder

    mpesaStkResultDesc?: SortOrder

    mpesaStkStatus?: SortOrder

    mpesaCheckoutRequestId?: SortOrder

    mpesaMerchantRequestId?: SortOrder

    mpesaPhone?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type OrderSumOrderByAggregateInput = {
    subtotal?: SortOrder
    total?: SortOrder
    vatRate?: SortOrder
    vatAmount?: SortOrder
    discountTotal?: SortOrder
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

  export type EnumOrderTypeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.OrderType | EnumOrderTypeFieldRefInput<$PrismaModel>
    in?: $Enums.OrderType[] | ListEnumOrderTypeFieldRefInput<$PrismaModel>
    notIn?: $Enums.OrderType[] | ListEnumOrderTypeFieldRefInput<$PrismaModel>
    not?: NestedEnumOrderTypeWithAggregatesFilter<$PrismaModel> | $Enums.OrderType
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumOrderTypeFilter<$PrismaModel>
    _max?: NestedEnumOrderTypeFilter<$PrismaModel>
  }

  export type EnumOrderStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.OrderStatus | EnumOrderStatusFieldRefInput<$PrismaModel>
    in?: $Enums.OrderStatus[] | ListEnumOrderStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.OrderStatus[] | ListEnumOrderStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumOrderStatusWithAggregatesFilter<$PrismaModel> | $Enums.OrderStatus
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumOrderStatusFilter<$PrismaModel>
    _max?: NestedEnumOrderStatusFilter<$PrismaModel>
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

  export type DecimalNullableFilter<$PrismaModel = never> = {
    equals?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel> | null
    in?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel> | null
    notIn?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel> | null
    lt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    lte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    not?: NestedDecimalNullableFilter<$PrismaModel> | Decimal | DecimalJsLike | number | string | null
  }

  export type OrderScalarRelationFilter = {
    is?: OrderWhereInput
    isNot?: OrderWhereInput
  }

  export type OrderItemCountOrderByAggregateInput = {
    id?: SortOrder
    orderId?: SortOrder
    productId?: SortOrder
    productSku?: SortOrder
    productName?: SortOrder
    variantId?: SortOrder
    variantSku?: SortOrder
    overrideReason?: SortOrder
    exchangedQuantity?: SortOrder
    size?: SortOrder
    quantity?: SortOrder
    wholesalePrice?: SortOrder
    retailPrice?: SortOrder
    selectedPrice?: SortOrder
    total?: SortOrder
    createdAt?: SortOrder
  }

  export type OrderItemAvgOrderByAggregateInput = {
    quantity?: SortOrder
    wholesalePrice?: SortOrder
    retailPrice?: SortOrder
    selectedPrice?: SortOrder
    total?: SortOrder
  }

  export type OrderItemMaxOrderByAggregateInput = {
    id?: SortOrder
    orderId?: SortOrder
    productId?: SortOrder
    productSku?: SortOrder
    productName?: SortOrder
    variantId?: SortOrder
    variantSku?: SortOrder
    overrideReason?: SortOrder
    exchangedQuantity?: SortOrder
    size?: SortOrder
    quantity?: SortOrder
    wholesalePrice?: SortOrder
    retailPrice?: SortOrder
    selectedPrice?: SortOrder
    total?: SortOrder
    createdAt?: SortOrder
  }

  export type OrderItemMinOrderByAggregateInput = {
    id?: SortOrder
    orderId?: SortOrder
    productId?: SortOrder
    productSku?: SortOrder
    productName?: SortOrder
    variantId?: SortOrder
    variantSku?: SortOrder
    overrideReason?: SortOrder
    exchangedQuantity?: SortOrder
    size?: SortOrder
    quantity?: SortOrder
    wholesalePrice?: SortOrder
    retailPrice?: SortOrder
    selectedPrice?: SortOrder
    total?: SortOrder
    createdAt?: SortOrder
  }

  export type OrderItemSumOrderByAggregateInput = {
    quantity?: SortOrder
    wholesalePrice?: SortOrder
    retailPrice?: SortOrder
    selectedPrice?: SortOrder
    total?: SortOrder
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

  export type IntNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel> | null
    lte?: number | IntFieldRefInput<$PrismaModel> | null
    gt?: number | IntFieldRefInput<$PrismaModel> | null
    gte?: number | IntFieldRefInput<$PrismaModel> | null
    not?: NestedIntNullableWithAggregatesFilter<$PrismaModel> | number | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedIntNullableFilter<$PrismaModel>
    _max?: NestedIntNullableFilter<$PrismaModel>
  }

  export type DecimalNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel> | null
    in?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel> | null
    notIn?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel> | null
    lt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    lte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    not?: NestedDecimalNullableWithAggregatesFilter<$PrismaModel> | Decimal | DecimalJsLike | number | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedDecimalNullableFilter<$PrismaModel>
    _sum?: NestedDecimalNullableFilter<$PrismaModel>
    _min?: NestedDecimalNullableFilter<$PrismaModel>
    _max?: NestedDecimalNullableFilter<$PrismaModel>
  }

  export type EnumPaymentMethodFilter<$PrismaModel = never> = {
    equals?: $Enums.PaymentMethod | EnumPaymentMethodFieldRefInput<$PrismaModel>
    in?: $Enums.PaymentMethod[] | ListEnumPaymentMethodFieldRefInput<$PrismaModel>
    notIn?: $Enums.PaymentMethod[] | ListEnumPaymentMethodFieldRefInput<$PrismaModel>
    not?: NestedEnumPaymentMethodFilter<$PrismaModel> | $Enums.PaymentMethod
  }

  export type OrderPaymentCountOrderByAggregateInput = {
    id?: SortOrder
    orderId?: SortOrder
    method?: SortOrder
    amountTendered?: SortOrder
    amountApplied?: SortOrder
    changeGiven?: SortOrder
    recordedBy?: SortOrder
    createdAt?: SortOrder
  }

  export type OrderPaymentAvgOrderByAggregateInput = {
    amountTendered?: SortOrder
    amountApplied?: SortOrder
    changeGiven?: SortOrder
  }

  export type OrderPaymentMaxOrderByAggregateInput = {
    id?: SortOrder
    orderId?: SortOrder
    method?: SortOrder
    amountTendered?: SortOrder
    amountApplied?: SortOrder
    changeGiven?: SortOrder
    recordedBy?: SortOrder
    createdAt?: SortOrder
  }

  export type OrderPaymentMinOrderByAggregateInput = {
    id?: SortOrder
    orderId?: SortOrder
    method?: SortOrder
    amountTendered?: SortOrder
    amountApplied?: SortOrder
    changeGiven?: SortOrder
    recordedBy?: SortOrder
    createdAt?: SortOrder
  }

  export type OrderPaymentSumOrderByAggregateInput = {
    amountTendered?: SortOrder
    amountApplied?: SortOrder
    changeGiven?: SortOrder
  }

  export type EnumPaymentMethodWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.PaymentMethod | EnumPaymentMethodFieldRefInput<$PrismaModel>
    in?: $Enums.PaymentMethod[] | ListEnumPaymentMethodFieldRefInput<$PrismaModel>
    notIn?: $Enums.PaymentMethod[] | ListEnumPaymentMethodFieldRefInput<$PrismaModel>
    not?: NestedEnumPaymentMethodWithAggregatesFilter<$PrismaModel> | $Enums.PaymentMethod
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumPaymentMethodFilter<$PrismaModel>
    _max?: NestedEnumPaymentMethodFilter<$PrismaModel>
  }

  export type OrderApprovalCountOrderByAggregateInput = {
    id?: SortOrder
    orderId?: SortOrder
    approvedBy?: SortOrder
    previousStatus?: SortOrder
    newStatus?: SortOrder
    reason?: SortOrder
    createdAt?: SortOrder
  }

  export type OrderApprovalMaxOrderByAggregateInput = {
    id?: SortOrder
    orderId?: SortOrder
    approvedBy?: SortOrder
    previousStatus?: SortOrder
    newStatus?: SortOrder
    reason?: SortOrder
    createdAt?: SortOrder
  }

  export type OrderApprovalMinOrderByAggregateInput = {
    id?: SortOrder
    orderId?: SortOrder
    approvedBy?: SortOrder
    previousStatus?: SortOrder
    newStatus?: SortOrder
    reason?: SortOrder
    createdAt?: SortOrder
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

  export type EnumDiscountScopeFilter<$PrismaModel = never> = {
    equals?: $Enums.DiscountScope | EnumDiscountScopeFieldRefInput<$PrismaModel>
    in?: $Enums.DiscountScope[] | ListEnumDiscountScopeFieldRefInput<$PrismaModel>
    notIn?: $Enums.DiscountScope[] | ListEnumDiscountScopeFieldRefInput<$PrismaModel>
    not?: NestedEnumDiscountScopeFilter<$PrismaModel> | $Enums.DiscountScope
  }

  export type EnumDiscountKindFilter<$PrismaModel = never> = {
    equals?: $Enums.DiscountKind | EnumDiscountKindFieldRefInput<$PrismaModel>
    in?: $Enums.DiscountKind[] | ListEnumDiscountKindFieldRefInput<$PrismaModel>
    notIn?: $Enums.DiscountKind[] | ListEnumDiscountKindFieldRefInput<$PrismaModel>
    not?: NestedEnumDiscountKindFilter<$PrismaModel> | $Enums.DiscountKind
  }

  export type EnumDiscountStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.DiscountStatus | EnumDiscountStatusFieldRefInput<$PrismaModel>
    in?: $Enums.DiscountStatus[] | ListEnumDiscountStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.DiscountStatus[] | ListEnumDiscountStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumDiscountStatusFilter<$PrismaModel> | $Enums.DiscountStatus
  }

  export type BoolFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolFilter<$PrismaModel> | boolean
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

  export type OrderDiscountCountOrderByAggregateInput = {
    id?: SortOrder
    orderId?: SortOrder
    orderItemId?: SortOrder
    scope?: SortOrder
    kind?: SortOrder
    value?: SortOrder
    amount?: SortOrder
    status?: SortOrder
    withinThreshold?: SortOrder
    reason?: SortOrder
    requestedBy?: SortOrder
    decidedBy?: SortOrder
    decidedAt?: SortOrder
    decisionNote?: SortOrder
    reviewedBy?: SortOrder
    reviewedAt?: SortOrder
    reviewNote?: SortOrder
    createdAt?: SortOrder
  }

  export type OrderDiscountAvgOrderByAggregateInput = {
    value?: SortOrder
    amount?: SortOrder
  }

  export type OrderDiscountMaxOrderByAggregateInput = {
    id?: SortOrder
    orderId?: SortOrder
    orderItemId?: SortOrder
    scope?: SortOrder
    kind?: SortOrder
    value?: SortOrder
    amount?: SortOrder
    status?: SortOrder
    withinThreshold?: SortOrder
    reason?: SortOrder
    requestedBy?: SortOrder
    decidedBy?: SortOrder
    decidedAt?: SortOrder
    decisionNote?: SortOrder
    reviewedBy?: SortOrder
    reviewedAt?: SortOrder
    reviewNote?: SortOrder
    createdAt?: SortOrder
  }

  export type OrderDiscountMinOrderByAggregateInput = {
    id?: SortOrder
    orderId?: SortOrder
    orderItemId?: SortOrder
    scope?: SortOrder
    kind?: SortOrder
    value?: SortOrder
    amount?: SortOrder
    status?: SortOrder
    withinThreshold?: SortOrder
    reason?: SortOrder
    requestedBy?: SortOrder
    decidedBy?: SortOrder
    decidedAt?: SortOrder
    decisionNote?: SortOrder
    reviewedBy?: SortOrder
    reviewedAt?: SortOrder
    reviewNote?: SortOrder
    createdAt?: SortOrder
  }

  export type OrderDiscountSumOrderByAggregateInput = {
    value?: SortOrder
    amount?: SortOrder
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

  export type EnumDiscountScopeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.DiscountScope | EnumDiscountScopeFieldRefInput<$PrismaModel>
    in?: $Enums.DiscountScope[] | ListEnumDiscountScopeFieldRefInput<$PrismaModel>
    notIn?: $Enums.DiscountScope[] | ListEnumDiscountScopeFieldRefInput<$PrismaModel>
    not?: NestedEnumDiscountScopeWithAggregatesFilter<$PrismaModel> | $Enums.DiscountScope
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumDiscountScopeFilter<$PrismaModel>
    _max?: NestedEnumDiscountScopeFilter<$PrismaModel>
  }

  export type EnumDiscountKindWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.DiscountKind | EnumDiscountKindFieldRefInput<$PrismaModel>
    in?: $Enums.DiscountKind[] | ListEnumDiscountKindFieldRefInput<$PrismaModel>
    notIn?: $Enums.DiscountKind[] | ListEnumDiscountKindFieldRefInput<$PrismaModel>
    not?: NestedEnumDiscountKindWithAggregatesFilter<$PrismaModel> | $Enums.DiscountKind
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumDiscountKindFilter<$PrismaModel>
    _max?: NestedEnumDiscountKindFilter<$PrismaModel>
  }

  export type EnumDiscountStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.DiscountStatus | EnumDiscountStatusFieldRefInput<$PrismaModel>
    in?: $Enums.DiscountStatus[] | ListEnumDiscountStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.DiscountStatus[] | ListEnumDiscountStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumDiscountStatusWithAggregatesFilter<$PrismaModel> | $Enums.DiscountStatus
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumDiscountStatusFilter<$PrismaModel>
    _max?: NestedEnumDiscountStatusFilter<$PrismaModel>
  }

  export type BoolWithAggregatesFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolWithAggregatesFilter<$PrismaModel> | boolean
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedBoolFilter<$PrismaModel>
    _max?: NestedBoolFilter<$PrismaModel>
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

  export type BranchDiscountThresholdCountOrderByAggregateInput = {
    branchId?: SortOrder
    maxPercent?: SortOrder
    maxAmount?: SortOrder
    updatedBy?: SortOrder
    updatedAt?: SortOrder
    reviewAfter?: SortOrder
  }

  export type BranchDiscountThresholdAvgOrderByAggregateInput = {
    maxPercent?: SortOrder
    maxAmount?: SortOrder
  }

  export type BranchDiscountThresholdMaxOrderByAggregateInput = {
    branchId?: SortOrder
    maxPercent?: SortOrder
    maxAmount?: SortOrder
    updatedBy?: SortOrder
    updatedAt?: SortOrder
    reviewAfter?: SortOrder
  }

  export type BranchDiscountThresholdMinOrderByAggregateInput = {
    branchId?: SortOrder
    maxPercent?: SortOrder
    maxAmount?: SortOrder
    updatedBy?: SortOrder
    updatedAt?: SortOrder
    reviewAfter?: SortOrder
  }

  export type BranchDiscountThresholdSumOrderByAggregateInput = {
    maxPercent?: SortOrder
    maxAmount?: SortOrder
  }

  export type OrderItemCreateNestedManyWithoutOrderInput = {
    create?: XOR<OrderItemCreateWithoutOrderInput, OrderItemUncheckedCreateWithoutOrderInput> | OrderItemCreateWithoutOrderInput[] | OrderItemUncheckedCreateWithoutOrderInput[]
    connectOrCreate?: OrderItemCreateOrConnectWithoutOrderInput | OrderItemCreateOrConnectWithoutOrderInput[]
    createMany?: OrderItemCreateManyOrderInputEnvelope
    connect?: OrderItemWhereUniqueInput | OrderItemWhereUniqueInput[]
  }

  export type OrderApprovalCreateNestedManyWithoutOrderInput = {
    create?: XOR<OrderApprovalCreateWithoutOrderInput, OrderApprovalUncheckedCreateWithoutOrderInput> | OrderApprovalCreateWithoutOrderInput[] | OrderApprovalUncheckedCreateWithoutOrderInput[]
    connectOrCreate?: OrderApprovalCreateOrConnectWithoutOrderInput | OrderApprovalCreateOrConnectWithoutOrderInput[]
    createMany?: OrderApprovalCreateManyOrderInputEnvelope
    connect?: OrderApprovalWhereUniqueInput | OrderApprovalWhereUniqueInput[]
  }

  export type OrderPaymentCreateNestedManyWithoutOrderInput = {
    create?: XOR<OrderPaymentCreateWithoutOrderInput, OrderPaymentUncheckedCreateWithoutOrderInput> | OrderPaymentCreateWithoutOrderInput[] | OrderPaymentUncheckedCreateWithoutOrderInput[]
    connectOrCreate?: OrderPaymentCreateOrConnectWithoutOrderInput | OrderPaymentCreateOrConnectWithoutOrderInput[]
    createMany?: OrderPaymentCreateManyOrderInputEnvelope
    connect?: OrderPaymentWhereUniqueInput | OrderPaymentWhereUniqueInput[]
  }

  export type OrderDiscountCreateNestedManyWithoutOrderInput = {
    create?: XOR<OrderDiscountCreateWithoutOrderInput, OrderDiscountUncheckedCreateWithoutOrderInput> | OrderDiscountCreateWithoutOrderInput[] | OrderDiscountUncheckedCreateWithoutOrderInput[]
    connectOrCreate?: OrderDiscountCreateOrConnectWithoutOrderInput | OrderDiscountCreateOrConnectWithoutOrderInput[]
    createMany?: OrderDiscountCreateManyOrderInputEnvelope
    connect?: OrderDiscountWhereUniqueInput | OrderDiscountWhereUniqueInput[]
  }

  export type OrderItemUncheckedCreateNestedManyWithoutOrderInput = {
    create?: XOR<OrderItemCreateWithoutOrderInput, OrderItemUncheckedCreateWithoutOrderInput> | OrderItemCreateWithoutOrderInput[] | OrderItemUncheckedCreateWithoutOrderInput[]
    connectOrCreate?: OrderItemCreateOrConnectWithoutOrderInput | OrderItemCreateOrConnectWithoutOrderInput[]
    createMany?: OrderItemCreateManyOrderInputEnvelope
    connect?: OrderItemWhereUniqueInput | OrderItemWhereUniqueInput[]
  }

  export type OrderApprovalUncheckedCreateNestedManyWithoutOrderInput = {
    create?: XOR<OrderApprovalCreateWithoutOrderInput, OrderApprovalUncheckedCreateWithoutOrderInput> | OrderApprovalCreateWithoutOrderInput[] | OrderApprovalUncheckedCreateWithoutOrderInput[]
    connectOrCreate?: OrderApprovalCreateOrConnectWithoutOrderInput | OrderApprovalCreateOrConnectWithoutOrderInput[]
    createMany?: OrderApprovalCreateManyOrderInputEnvelope
    connect?: OrderApprovalWhereUniqueInput | OrderApprovalWhereUniqueInput[]
  }

  export type OrderPaymentUncheckedCreateNestedManyWithoutOrderInput = {
    create?: XOR<OrderPaymentCreateWithoutOrderInput, OrderPaymentUncheckedCreateWithoutOrderInput> | OrderPaymentCreateWithoutOrderInput[] | OrderPaymentUncheckedCreateWithoutOrderInput[]
    connectOrCreate?: OrderPaymentCreateOrConnectWithoutOrderInput | OrderPaymentCreateOrConnectWithoutOrderInput[]
    createMany?: OrderPaymentCreateManyOrderInputEnvelope
    connect?: OrderPaymentWhereUniqueInput | OrderPaymentWhereUniqueInput[]
  }

  export type OrderDiscountUncheckedCreateNestedManyWithoutOrderInput = {
    create?: XOR<OrderDiscountCreateWithoutOrderInput, OrderDiscountUncheckedCreateWithoutOrderInput> | OrderDiscountCreateWithoutOrderInput[] | OrderDiscountUncheckedCreateWithoutOrderInput[]
    connectOrCreate?: OrderDiscountCreateOrConnectWithoutOrderInput | OrderDiscountCreateOrConnectWithoutOrderInput[]
    createMany?: OrderDiscountCreateManyOrderInputEnvelope
    connect?: OrderDiscountWhereUniqueInput | OrderDiscountWhereUniqueInput[]
  }

  export type StringFieldUpdateOperationsInput = {
    set?: string
  }

  export type EnumOrderTypeFieldUpdateOperationsInput = {
    set?: $Enums.OrderType
  }

  export type EnumOrderStatusFieldUpdateOperationsInput = {
    set?: $Enums.OrderStatus
  }

  export type DecimalFieldUpdateOperationsInput = {
    set?: Decimal | DecimalJsLike | number | string
    increment?: Decimal | DecimalJsLike | number | string
    decrement?: Decimal | DecimalJsLike | number | string
    multiply?: Decimal | DecimalJsLike | number | string
    divide?: Decimal | DecimalJsLike | number | string
  }

  export type NullableStringFieldUpdateOperationsInput = {
    set?: string | null
  }

  export type DateTimeFieldUpdateOperationsInput = {
    set?: Date | string
  }

  export type OrderItemUpdateManyWithoutOrderNestedInput = {
    create?: XOR<OrderItemCreateWithoutOrderInput, OrderItemUncheckedCreateWithoutOrderInput> | OrderItemCreateWithoutOrderInput[] | OrderItemUncheckedCreateWithoutOrderInput[]
    connectOrCreate?: OrderItemCreateOrConnectWithoutOrderInput | OrderItemCreateOrConnectWithoutOrderInput[]
    upsert?: OrderItemUpsertWithWhereUniqueWithoutOrderInput | OrderItemUpsertWithWhereUniqueWithoutOrderInput[]
    createMany?: OrderItemCreateManyOrderInputEnvelope
    set?: OrderItemWhereUniqueInput | OrderItemWhereUniqueInput[]
    disconnect?: OrderItemWhereUniqueInput | OrderItemWhereUniqueInput[]
    delete?: OrderItemWhereUniqueInput | OrderItemWhereUniqueInput[]
    connect?: OrderItemWhereUniqueInput | OrderItemWhereUniqueInput[]
    update?: OrderItemUpdateWithWhereUniqueWithoutOrderInput | OrderItemUpdateWithWhereUniqueWithoutOrderInput[]
    updateMany?: OrderItemUpdateManyWithWhereWithoutOrderInput | OrderItemUpdateManyWithWhereWithoutOrderInput[]
    deleteMany?: OrderItemScalarWhereInput | OrderItemScalarWhereInput[]
  }

  export type OrderApprovalUpdateManyWithoutOrderNestedInput = {
    create?: XOR<OrderApprovalCreateWithoutOrderInput, OrderApprovalUncheckedCreateWithoutOrderInput> | OrderApprovalCreateWithoutOrderInput[] | OrderApprovalUncheckedCreateWithoutOrderInput[]
    connectOrCreate?: OrderApprovalCreateOrConnectWithoutOrderInput | OrderApprovalCreateOrConnectWithoutOrderInput[]
    upsert?: OrderApprovalUpsertWithWhereUniqueWithoutOrderInput | OrderApprovalUpsertWithWhereUniqueWithoutOrderInput[]
    createMany?: OrderApprovalCreateManyOrderInputEnvelope
    set?: OrderApprovalWhereUniqueInput | OrderApprovalWhereUniqueInput[]
    disconnect?: OrderApprovalWhereUniqueInput | OrderApprovalWhereUniqueInput[]
    delete?: OrderApprovalWhereUniqueInput | OrderApprovalWhereUniqueInput[]
    connect?: OrderApprovalWhereUniqueInput | OrderApprovalWhereUniqueInput[]
    update?: OrderApprovalUpdateWithWhereUniqueWithoutOrderInput | OrderApprovalUpdateWithWhereUniqueWithoutOrderInput[]
    updateMany?: OrderApprovalUpdateManyWithWhereWithoutOrderInput | OrderApprovalUpdateManyWithWhereWithoutOrderInput[]
    deleteMany?: OrderApprovalScalarWhereInput | OrderApprovalScalarWhereInput[]
  }

  export type OrderPaymentUpdateManyWithoutOrderNestedInput = {
    create?: XOR<OrderPaymentCreateWithoutOrderInput, OrderPaymentUncheckedCreateWithoutOrderInput> | OrderPaymentCreateWithoutOrderInput[] | OrderPaymentUncheckedCreateWithoutOrderInput[]
    connectOrCreate?: OrderPaymentCreateOrConnectWithoutOrderInput | OrderPaymentCreateOrConnectWithoutOrderInput[]
    upsert?: OrderPaymentUpsertWithWhereUniqueWithoutOrderInput | OrderPaymentUpsertWithWhereUniqueWithoutOrderInput[]
    createMany?: OrderPaymentCreateManyOrderInputEnvelope
    set?: OrderPaymentWhereUniqueInput | OrderPaymentWhereUniqueInput[]
    disconnect?: OrderPaymentWhereUniqueInput | OrderPaymentWhereUniqueInput[]
    delete?: OrderPaymentWhereUniqueInput | OrderPaymentWhereUniqueInput[]
    connect?: OrderPaymentWhereUniqueInput | OrderPaymentWhereUniqueInput[]
    update?: OrderPaymentUpdateWithWhereUniqueWithoutOrderInput | OrderPaymentUpdateWithWhereUniqueWithoutOrderInput[]
    updateMany?: OrderPaymentUpdateManyWithWhereWithoutOrderInput | OrderPaymentUpdateManyWithWhereWithoutOrderInput[]
    deleteMany?: OrderPaymentScalarWhereInput | OrderPaymentScalarWhereInput[]
  }

  export type OrderDiscountUpdateManyWithoutOrderNestedInput = {
    create?: XOR<OrderDiscountCreateWithoutOrderInput, OrderDiscountUncheckedCreateWithoutOrderInput> | OrderDiscountCreateWithoutOrderInput[] | OrderDiscountUncheckedCreateWithoutOrderInput[]
    connectOrCreate?: OrderDiscountCreateOrConnectWithoutOrderInput | OrderDiscountCreateOrConnectWithoutOrderInput[]
    upsert?: OrderDiscountUpsertWithWhereUniqueWithoutOrderInput | OrderDiscountUpsertWithWhereUniqueWithoutOrderInput[]
    createMany?: OrderDiscountCreateManyOrderInputEnvelope
    set?: OrderDiscountWhereUniqueInput | OrderDiscountWhereUniqueInput[]
    disconnect?: OrderDiscountWhereUniqueInput | OrderDiscountWhereUniqueInput[]
    delete?: OrderDiscountWhereUniqueInput | OrderDiscountWhereUniqueInput[]
    connect?: OrderDiscountWhereUniqueInput | OrderDiscountWhereUniqueInput[]
    update?: OrderDiscountUpdateWithWhereUniqueWithoutOrderInput | OrderDiscountUpdateWithWhereUniqueWithoutOrderInput[]
    updateMany?: OrderDiscountUpdateManyWithWhereWithoutOrderInput | OrderDiscountUpdateManyWithWhereWithoutOrderInput[]
    deleteMany?: OrderDiscountScalarWhereInput | OrderDiscountScalarWhereInput[]
  }

  export type OrderItemUncheckedUpdateManyWithoutOrderNestedInput = {
    create?: XOR<OrderItemCreateWithoutOrderInput, OrderItemUncheckedCreateWithoutOrderInput> | OrderItemCreateWithoutOrderInput[] | OrderItemUncheckedCreateWithoutOrderInput[]
    connectOrCreate?: OrderItemCreateOrConnectWithoutOrderInput | OrderItemCreateOrConnectWithoutOrderInput[]
    upsert?: OrderItemUpsertWithWhereUniqueWithoutOrderInput | OrderItemUpsertWithWhereUniqueWithoutOrderInput[]
    createMany?: OrderItemCreateManyOrderInputEnvelope
    set?: OrderItemWhereUniqueInput | OrderItemWhereUniqueInput[]
    disconnect?: OrderItemWhereUniqueInput | OrderItemWhereUniqueInput[]
    delete?: OrderItemWhereUniqueInput | OrderItemWhereUniqueInput[]
    connect?: OrderItemWhereUniqueInput | OrderItemWhereUniqueInput[]
    update?: OrderItemUpdateWithWhereUniqueWithoutOrderInput | OrderItemUpdateWithWhereUniqueWithoutOrderInput[]
    updateMany?: OrderItemUpdateManyWithWhereWithoutOrderInput | OrderItemUpdateManyWithWhereWithoutOrderInput[]
    deleteMany?: OrderItemScalarWhereInput | OrderItemScalarWhereInput[]
  }

  export type OrderApprovalUncheckedUpdateManyWithoutOrderNestedInput = {
    create?: XOR<OrderApprovalCreateWithoutOrderInput, OrderApprovalUncheckedCreateWithoutOrderInput> | OrderApprovalCreateWithoutOrderInput[] | OrderApprovalUncheckedCreateWithoutOrderInput[]
    connectOrCreate?: OrderApprovalCreateOrConnectWithoutOrderInput | OrderApprovalCreateOrConnectWithoutOrderInput[]
    upsert?: OrderApprovalUpsertWithWhereUniqueWithoutOrderInput | OrderApprovalUpsertWithWhereUniqueWithoutOrderInput[]
    createMany?: OrderApprovalCreateManyOrderInputEnvelope
    set?: OrderApprovalWhereUniqueInput | OrderApprovalWhereUniqueInput[]
    disconnect?: OrderApprovalWhereUniqueInput | OrderApprovalWhereUniqueInput[]
    delete?: OrderApprovalWhereUniqueInput | OrderApprovalWhereUniqueInput[]
    connect?: OrderApprovalWhereUniqueInput | OrderApprovalWhereUniqueInput[]
    update?: OrderApprovalUpdateWithWhereUniqueWithoutOrderInput | OrderApprovalUpdateWithWhereUniqueWithoutOrderInput[]
    updateMany?: OrderApprovalUpdateManyWithWhereWithoutOrderInput | OrderApprovalUpdateManyWithWhereWithoutOrderInput[]
    deleteMany?: OrderApprovalScalarWhereInput | OrderApprovalScalarWhereInput[]
  }

  export type OrderPaymentUncheckedUpdateManyWithoutOrderNestedInput = {
    create?: XOR<OrderPaymentCreateWithoutOrderInput, OrderPaymentUncheckedCreateWithoutOrderInput> | OrderPaymentCreateWithoutOrderInput[] | OrderPaymentUncheckedCreateWithoutOrderInput[]
    connectOrCreate?: OrderPaymentCreateOrConnectWithoutOrderInput | OrderPaymentCreateOrConnectWithoutOrderInput[]
    upsert?: OrderPaymentUpsertWithWhereUniqueWithoutOrderInput | OrderPaymentUpsertWithWhereUniqueWithoutOrderInput[]
    createMany?: OrderPaymentCreateManyOrderInputEnvelope
    set?: OrderPaymentWhereUniqueInput | OrderPaymentWhereUniqueInput[]
    disconnect?: OrderPaymentWhereUniqueInput | OrderPaymentWhereUniqueInput[]
    delete?: OrderPaymentWhereUniqueInput | OrderPaymentWhereUniqueInput[]
    connect?: OrderPaymentWhereUniqueInput | OrderPaymentWhereUniqueInput[]
    update?: OrderPaymentUpdateWithWhereUniqueWithoutOrderInput | OrderPaymentUpdateWithWhereUniqueWithoutOrderInput[]
    updateMany?: OrderPaymentUpdateManyWithWhereWithoutOrderInput | OrderPaymentUpdateManyWithWhereWithoutOrderInput[]
    deleteMany?: OrderPaymentScalarWhereInput | OrderPaymentScalarWhereInput[]
  }

  export type OrderDiscountUncheckedUpdateManyWithoutOrderNestedInput = {
    create?: XOR<OrderDiscountCreateWithoutOrderInput, OrderDiscountUncheckedCreateWithoutOrderInput> | OrderDiscountCreateWithoutOrderInput[] | OrderDiscountUncheckedCreateWithoutOrderInput[]
    connectOrCreate?: OrderDiscountCreateOrConnectWithoutOrderInput | OrderDiscountCreateOrConnectWithoutOrderInput[]
    upsert?: OrderDiscountUpsertWithWhereUniqueWithoutOrderInput | OrderDiscountUpsertWithWhereUniqueWithoutOrderInput[]
    createMany?: OrderDiscountCreateManyOrderInputEnvelope
    set?: OrderDiscountWhereUniqueInput | OrderDiscountWhereUniqueInput[]
    disconnect?: OrderDiscountWhereUniqueInput | OrderDiscountWhereUniqueInput[]
    delete?: OrderDiscountWhereUniqueInput | OrderDiscountWhereUniqueInput[]
    connect?: OrderDiscountWhereUniqueInput | OrderDiscountWhereUniqueInput[]
    update?: OrderDiscountUpdateWithWhereUniqueWithoutOrderInput | OrderDiscountUpdateWithWhereUniqueWithoutOrderInput[]
    updateMany?: OrderDiscountUpdateManyWithWhereWithoutOrderInput | OrderDiscountUpdateManyWithWhereWithoutOrderInput[]
    deleteMany?: OrderDiscountScalarWhereInput | OrderDiscountScalarWhereInput[]
  }

  export type OrderCreateNestedOneWithoutItemsInput = {
    create?: XOR<OrderCreateWithoutItemsInput, OrderUncheckedCreateWithoutItemsInput>
    connectOrCreate?: OrderCreateOrConnectWithoutItemsInput
    connect?: OrderWhereUniqueInput
  }

  export type IntFieldUpdateOperationsInput = {
    set?: number
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type NullableDecimalFieldUpdateOperationsInput = {
    set?: Decimal | DecimalJsLike | number | string | null
    increment?: Decimal | DecimalJsLike | number | string
    decrement?: Decimal | DecimalJsLike | number | string
    multiply?: Decimal | DecimalJsLike | number | string
    divide?: Decimal | DecimalJsLike | number | string
  }

  export type OrderUpdateOneRequiredWithoutItemsNestedInput = {
    create?: XOR<OrderCreateWithoutItemsInput, OrderUncheckedCreateWithoutItemsInput>
    connectOrCreate?: OrderCreateOrConnectWithoutItemsInput
    upsert?: OrderUpsertWithoutItemsInput
    connect?: OrderWhereUniqueInput
    update?: XOR<XOR<OrderUpdateToOneWithWhereWithoutItemsInput, OrderUpdateWithoutItemsInput>, OrderUncheckedUpdateWithoutItemsInput>
  }

  export type OrderCreateNestedOneWithoutPaymentsInput = {
    create?: XOR<OrderCreateWithoutPaymentsInput, OrderUncheckedCreateWithoutPaymentsInput>
    connectOrCreate?: OrderCreateOrConnectWithoutPaymentsInput
    connect?: OrderWhereUniqueInput
  }

  export type EnumPaymentMethodFieldUpdateOperationsInput = {
    set?: $Enums.PaymentMethod
  }

  export type OrderUpdateOneRequiredWithoutPaymentsNestedInput = {
    create?: XOR<OrderCreateWithoutPaymentsInput, OrderUncheckedCreateWithoutPaymentsInput>
    connectOrCreate?: OrderCreateOrConnectWithoutPaymentsInput
    upsert?: OrderUpsertWithoutPaymentsInput
    connect?: OrderWhereUniqueInput
    update?: XOR<XOR<OrderUpdateToOneWithWhereWithoutPaymentsInput, OrderUpdateWithoutPaymentsInput>, OrderUncheckedUpdateWithoutPaymentsInput>
  }

  export type OrderCreateNestedOneWithoutOrderApprovalsInput = {
    create?: XOR<OrderCreateWithoutOrderApprovalsInput, OrderUncheckedCreateWithoutOrderApprovalsInput>
    connectOrCreate?: OrderCreateOrConnectWithoutOrderApprovalsInput
    connect?: OrderWhereUniqueInput
  }

  export type OrderUpdateOneRequiredWithoutOrderApprovalsNestedInput = {
    create?: XOR<OrderCreateWithoutOrderApprovalsInput, OrderUncheckedCreateWithoutOrderApprovalsInput>
    connectOrCreate?: OrderCreateOrConnectWithoutOrderApprovalsInput
    upsert?: OrderUpsertWithoutOrderApprovalsInput
    connect?: OrderWhereUniqueInput
    update?: XOR<XOR<OrderUpdateToOneWithWhereWithoutOrderApprovalsInput, OrderUpdateWithoutOrderApprovalsInput>, OrderUncheckedUpdateWithoutOrderApprovalsInput>
  }

  export type OrderCreateNestedOneWithoutDiscountsInput = {
    create?: XOR<OrderCreateWithoutDiscountsInput, OrderUncheckedCreateWithoutDiscountsInput>
    connectOrCreate?: OrderCreateOrConnectWithoutDiscountsInput
    connect?: OrderWhereUniqueInput
  }

  export type EnumDiscountScopeFieldUpdateOperationsInput = {
    set?: $Enums.DiscountScope
  }

  export type EnumDiscountKindFieldUpdateOperationsInput = {
    set?: $Enums.DiscountKind
  }

  export type EnumDiscountStatusFieldUpdateOperationsInput = {
    set?: $Enums.DiscountStatus
  }

  export type BoolFieldUpdateOperationsInput = {
    set?: boolean
  }

  export type NullableDateTimeFieldUpdateOperationsInput = {
    set?: Date | string | null
  }

  export type OrderUpdateOneRequiredWithoutDiscountsNestedInput = {
    create?: XOR<OrderCreateWithoutDiscountsInput, OrderUncheckedCreateWithoutDiscountsInput>
    connectOrCreate?: OrderCreateOrConnectWithoutDiscountsInput
    upsert?: OrderUpsertWithoutDiscountsInput
    connect?: OrderWhereUniqueInput
    update?: XOR<XOR<OrderUpdateToOneWithWhereWithoutDiscountsInput, OrderUpdateWithoutDiscountsInput>, OrderUncheckedUpdateWithoutDiscountsInput>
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

  export type NestedEnumOrderTypeFilter<$PrismaModel = never> = {
    equals?: $Enums.OrderType | EnumOrderTypeFieldRefInput<$PrismaModel>
    in?: $Enums.OrderType[] | ListEnumOrderTypeFieldRefInput<$PrismaModel>
    notIn?: $Enums.OrderType[] | ListEnumOrderTypeFieldRefInput<$PrismaModel>
    not?: NestedEnumOrderTypeFilter<$PrismaModel> | $Enums.OrderType
  }

  export type NestedEnumOrderStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.OrderStatus | EnumOrderStatusFieldRefInput<$PrismaModel>
    in?: $Enums.OrderStatus[] | ListEnumOrderStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.OrderStatus[] | ListEnumOrderStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumOrderStatusFilter<$PrismaModel> | $Enums.OrderStatus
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

  export type NestedEnumOrderTypeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.OrderType | EnumOrderTypeFieldRefInput<$PrismaModel>
    in?: $Enums.OrderType[] | ListEnumOrderTypeFieldRefInput<$PrismaModel>
    notIn?: $Enums.OrderType[] | ListEnumOrderTypeFieldRefInput<$PrismaModel>
    not?: NestedEnumOrderTypeWithAggregatesFilter<$PrismaModel> | $Enums.OrderType
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumOrderTypeFilter<$PrismaModel>
    _max?: NestedEnumOrderTypeFilter<$PrismaModel>
  }

  export type NestedEnumOrderStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.OrderStatus | EnumOrderStatusFieldRefInput<$PrismaModel>
    in?: $Enums.OrderStatus[] | ListEnumOrderStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.OrderStatus[] | ListEnumOrderStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumOrderStatusWithAggregatesFilter<$PrismaModel> | $Enums.OrderStatus
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumOrderStatusFilter<$PrismaModel>
    _max?: NestedEnumOrderStatusFilter<$PrismaModel>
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

  export type NestedDecimalNullableFilter<$PrismaModel = never> = {
    equals?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel> | null
    in?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel> | null
    notIn?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel> | null
    lt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    lte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    not?: NestedDecimalNullableFilter<$PrismaModel> | Decimal | DecimalJsLike | number | string | null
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

  export type NestedIntNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel> | null
    lte?: number | IntFieldRefInput<$PrismaModel> | null
    gt?: number | IntFieldRefInput<$PrismaModel> | null
    gte?: number | IntFieldRefInput<$PrismaModel> | null
    not?: NestedIntNullableWithAggregatesFilter<$PrismaModel> | number | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedIntNullableFilter<$PrismaModel>
    _max?: NestedIntNullableFilter<$PrismaModel>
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

  export type NestedDecimalNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel> | null
    in?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel> | null
    notIn?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel> | null
    lt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    lte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    not?: NestedDecimalNullableWithAggregatesFilter<$PrismaModel> | Decimal | DecimalJsLike | number | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedDecimalNullableFilter<$PrismaModel>
    _sum?: NestedDecimalNullableFilter<$PrismaModel>
    _min?: NestedDecimalNullableFilter<$PrismaModel>
    _max?: NestedDecimalNullableFilter<$PrismaModel>
  }

  export type NestedEnumPaymentMethodFilter<$PrismaModel = never> = {
    equals?: $Enums.PaymentMethod | EnumPaymentMethodFieldRefInput<$PrismaModel>
    in?: $Enums.PaymentMethod[] | ListEnumPaymentMethodFieldRefInput<$PrismaModel>
    notIn?: $Enums.PaymentMethod[] | ListEnumPaymentMethodFieldRefInput<$PrismaModel>
    not?: NestedEnumPaymentMethodFilter<$PrismaModel> | $Enums.PaymentMethod
  }

  export type NestedEnumPaymentMethodWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.PaymentMethod | EnumPaymentMethodFieldRefInput<$PrismaModel>
    in?: $Enums.PaymentMethod[] | ListEnumPaymentMethodFieldRefInput<$PrismaModel>
    notIn?: $Enums.PaymentMethod[] | ListEnumPaymentMethodFieldRefInput<$PrismaModel>
    not?: NestedEnumPaymentMethodWithAggregatesFilter<$PrismaModel> | $Enums.PaymentMethod
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumPaymentMethodFilter<$PrismaModel>
    _max?: NestedEnumPaymentMethodFilter<$PrismaModel>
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

  export type NestedEnumDiscountScopeFilter<$PrismaModel = never> = {
    equals?: $Enums.DiscountScope | EnumDiscountScopeFieldRefInput<$PrismaModel>
    in?: $Enums.DiscountScope[] | ListEnumDiscountScopeFieldRefInput<$PrismaModel>
    notIn?: $Enums.DiscountScope[] | ListEnumDiscountScopeFieldRefInput<$PrismaModel>
    not?: NestedEnumDiscountScopeFilter<$PrismaModel> | $Enums.DiscountScope
  }

  export type NestedEnumDiscountKindFilter<$PrismaModel = never> = {
    equals?: $Enums.DiscountKind | EnumDiscountKindFieldRefInput<$PrismaModel>
    in?: $Enums.DiscountKind[] | ListEnumDiscountKindFieldRefInput<$PrismaModel>
    notIn?: $Enums.DiscountKind[] | ListEnumDiscountKindFieldRefInput<$PrismaModel>
    not?: NestedEnumDiscountKindFilter<$PrismaModel> | $Enums.DiscountKind
  }

  export type NestedEnumDiscountStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.DiscountStatus | EnumDiscountStatusFieldRefInput<$PrismaModel>
    in?: $Enums.DiscountStatus[] | ListEnumDiscountStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.DiscountStatus[] | ListEnumDiscountStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumDiscountStatusFilter<$PrismaModel> | $Enums.DiscountStatus
  }

  export type NestedBoolFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolFilter<$PrismaModel> | boolean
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

  export type NestedEnumDiscountScopeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.DiscountScope | EnumDiscountScopeFieldRefInput<$PrismaModel>
    in?: $Enums.DiscountScope[] | ListEnumDiscountScopeFieldRefInput<$PrismaModel>
    notIn?: $Enums.DiscountScope[] | ListEnumDiscountScopeFieldRefInput<$PrismaModel>
    not?: NestedEnumDiscountScopeWithAggregatesFilter<$PrismaModel> | $Enums.DiscountScope
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumDiscountScopeFilter<$PrismaModel>
    _max?: NestedEnumDiscountScopeFilter<$PrismaModel>
  }

  export type NestedEnumDiscountKindWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.DiscountKind | EnumDiscountKindFieldRefInput<$PrismaModel>
    in?: $Enums.DiscountKind[] | ListEnumDiscountKindFieldRefInput<$PrismaModel>
    notIn?: $Enums.DiscountKind[] | ListEnumDiscountKindFieldRefInput<$PrismaModel>
    not?: NestedEnumDiscountKindWithAggregatesFilter<$PrismaModel> | $Enums.DiscountKind
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumDiscountKindFilter<$PrismaModel>
    _max?: NestedEnumDiscountKindFilter<$PrismaModel>
  }

  export type NestedEnumDiscountStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.DiscountStatus | EnumDiscountStatusFieldRefInput<$PrismaModel>
    in?: $Enums.DiscountStatus[] | ListEnumDiscountStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.DiscountStatus[] | ListEnumDiscountStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumDiscountStatusWithAggregatesFilter<$PrismaModel> | $Enums.DiscountStatus
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumDiscountStatusFilter<$PrismaModel>
    _max?: NestedEnumDiscountStatusFilter<$PrismaModel>
  }

  export type NestedBoolWithAggregatesFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolWithAggregatesFilter<$PrismaModel> | boolean
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedBoolFilter<$PrismaModel>
    _max?: NestedBoolFilter<$PrismaModel>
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

  export type OrderItemCreateWithoutOrderInput = {
    id?: string
    productId: string
    productSku: string
    productName: string
    variantId?: string | null
    variantSku?: string | null
    overrideReason?: string | null
    exchangedQuantity?: number | null
    size?: string | null
    quantity: number
    wholesalePrice: Decimal | DecimalJsLike | number | string
    retailPrice?: Decimal | DecimalJsLike | number | string | null
    selectedPrice: Decimal | DecimalJsLike | number | string
    total: Decimal | DecimalJsLike | number | string
    createdAt?: Date | string
  }

  export type OrderItemUncheckedCreateWithoutOrderInput = {
    id?: string
    productId: string
    productSku: string
    productName: string
    variantId?: string | null
    variantSku?: string | null
    overrideReason?: string | null
    exchangedQuantity?: number | null
    size?: string | null
    quantity: number
    wholesalePrice: Decimal | DecimalJsLike | number | string
    retailPrice?: Decimal | DecimalJsLike | number | string | null
    selectedPrice: Decimal | DecimalJsLike | number | string
    total: Decimal | DecimalJsLike | number | string
    createdAt?: Date | string
  }

  export type OrderItemCreateOrConnectWithoutOrderInput = {
    where: OrderItemWhereUniqueInput
    create: XOR<OrderItemCreateWithoutOrderInput, OrderItemUncheckedCreateWithoutOrderInput>
  }

  export type OrderItemCreateManyOrderInputEnvelope = {
    data: OrderItemCreateManyOrderInput | OrderItemCreateManyOrderInput[]
    skipDuplicates?: boolean
  }

  export type OrderApprovalCreateWithoutOrderInput = {
    id?: string
    approvedBy: string
    previousStatus: $Enums.OrderStatus
    newStatus: $Enums.OrderStatus
    reason?: string | null
    createdAt?: Date | string
  }

  export type OrderApprovalUncheckedCreateWithoutOrderInput = {
    id?: string
    approvedBy: string
    previousStatus: $Enums.OrderStatus
    newStatus: $Enums.OrderStatus
    reason?: string | null
    createdAt?: Date | string
  }

  export type OrderApprovalCreateOrConnectWithoutOrderInput = {
    where: OrderApprovalWhereUniqueInput
    create: XOR<OrderApprovalCreateWithoutOrderInput, OrderApprovalUncheckedCreateWithoutOrderInput>
  }

  export type OrderApprovalCreateManyOrderInputEnvelope = {
    data: OrderApprovalCreateManyOrderInput | OrderApprovalCreateManyOrderInput[]
    skipDuplicates?: boolean
  }

  export type OrderPaymentCreateWithoutOrderInput = {
    id?: string
    method: $Enums.PaymentMethod
    amountTendered: Decimal | DecimalJsLike | number | string
    amountApplied: Decimal | DecimalJsLike | number | string
    changeGiven: Decimal | DecimalJsLike | number | string
    recordedBy: string
    createdAt?: Date | string
  }

  export type OrderPaymentUncheckedCreateWithoutOrderInput = {
    id?: string
    method: $Enums.PaymentMethod
    amountTendered: Decimal | DecimalJsLike | number | string
    amountApplied: Decimal | DecimalJsLike | number | string
    changeGiven: Decimal | DecimalJsLike | number | string
    recordedBy: string
    createdAt?: Date | string
  }

  export type OrderPaymentCreateOrConnectWithoutOrderInput = {
    where: OrderPaymentWhereUniqueInput
    create: XOR<OrderPaymentCreateWithoutOrderInput, OrderPaymentUncheckedCreateWithoutOrderInput>
  }

  export type OrderPaymentCreateManyOrderInputEnvelope = {
    data: OrderPaymentCreateManyOrderInput | OrderPaymentCreateManyOrderInput[]
    skipDuplicates?: boolean
  }

  export type OrderDiscountCreateWithoutOrderInput = {
    id?: string
    orderItemId?: string | null
    scope: $Enums.DiscountScope
    kind: $Enums.DiscountKind
    value: Decimal | DecimalJsLike | number | string
    amount?: Decimal | DecimalJsLike | number | string
    status?: $Enums.DiscountStatus
    withinThreshold?: boolean
    reason: string
    requestedBy: string
    decidedBy?: string | null
    decidedAt?: Date | string | null
    decisionNote?: string | null
    reviewedBy?: string | null
    reviewedAt?: Date | string | null
    reviewNote?: string | null
    createdAt?: Date | string
  }

  export type OrderDiscountUncheckedCreateWithoutOrderInput = {
    id?: string
    orderItemId?: string | null
    scope: $Enums.DiscountScope
    kind: $Enums.DiscountKind
    value: Decimal | DecimalJsLike | number | string
    amount?: Decimal | DecimalJsLike | number | string
    status?: $Enums.DiscountStatus
    withinThreshold?: boolean
    reason: string
    requestedBy: string
    decidedBy?: string | null
    decidedAt?: Date | string | null
    decisionNote?: string | null
    reviewedBy?: string | null
    reviewedAt?: Date | string | null
    reviewNote?: string | null
    createdAt?: Date | string
  }

  export type OrderDiscountCreateOrConnectWithoutOrderInput = {
    where: OrderDiscountWhereUniqueInput
    create: XOR<OrderDiscountCreateWithoutOrderInput, OrderDiscountUncheckedCreateWithoutOrderInput>
  }

  export type OrderDiscountCreateManyOrderInputEnvelope = {
    data: OrderDiscountCreateManyOrderInput | OrderDiscountCreateManyOrderInput[]
    skipDuplicates?: boolean
  }

  export type OrderItemUpsertWithWhereUniqueWithoutOrderInput = {
    where: OrderItemWhereUniqueInput
    update: XOR<OrderItemUpdateWithoutOrderInput, OrderItemUncheckedUpdateWithoutOrderInput>
    create: XOR<OrderItemCreateWithoutOrderInput, OrderItemUncheckedCreateWithoutOrderInput>
  }

  export type OrderItemUpdateWithWhereUniqueWithoutOrderInput = {
    where: OrderItemWhereUniqueInput
    data: XOR<OrderItemUpdateWithoutOrderInput, OrderItemUncheckedUpdateWithoutOrderInput>
  }

  export type OrderItemUpdateManyWithWhereWithoutOrderInput = {
    where: OrderItemScalarWhereInput
    data: XOR<OrderItemUpdateManyMutationInput, OrderItemUncheckedUpdateManyWithoutOrderInput>
  }

  export type OrderItemScalarWhereInput = {
    AND?: OrderItemScalarWhereInput | OrderItemScalarWhereInput[]
    OR?: OrderItemScalarWhereInput[]
    NOT?: OrderItemScalarWhereInput | OrderItemScalarWhereInput[]
    id?: UuidFilter<"OrderItem"> | string
    orderId?: UuidFilter<"OrderItem"> | string
    productId?: StringFilter<"OrderItem"> | string
    productSku?: StringFilter<"OrderItem"> | string
    productName?: StringFilter<"OrderItem"> | string
    variantId?: StringNullableFilter<"OrderItem"> | string | null
    variantSku?: StringNullableFilter<"OrderItem"> | string | null
    overrideReason?: StringNullableFilter<"OrderItem"> | string | null
    exchangedQuantity?: IntNullableFilter<"OrderItem"> | number | null
    size?: StringNullableFilter<"OrderItem"> | string | null
    quantity?: IntFilter<"OrderItem"> | number
    wholesalePrice?: DecimalFilter<"OrderItem"> | Decimal | DecimalJsLike | number | string
    retailPrice?: DecimalNullableFilter<"OrderItem"> | Decimal | DecimalJsLike | number | string | null
    selectedPrice?: DecimalFilter<"OrderItem"> | Decimal | DecimalJsLike | number | string
    total?: DecimalFilter<"OrderItem"> | Decimal | DecimalJsLike | number | string
    createdAt?: DateTimeFilter<"OrderItem"> | Date | string
  }

  export type OrderApprovalUpsertWithWhereUniqueWithoutOrderInput = {
    where: OrderApprovalWhereUniqueInput
    update: XOR<OrderApprovalUpdateWithoutOrderInput, OrderApprovalUncheckedUpdateWithoutOrderInput>
    create: XOR<OrderApprovalCreateWithoutOrderInput, OrderApprovalUncheckedCreateWithoutOrderInput>
  }

  export type OrderApprovalUpdateWithWhereUniqueWithoutOrderInput = {
    where: OrderApprovalWhereUniqueInput
    data: XOR<OrderApprovalUpdateWithoutOrderInput, OrderApprovalUncheckedUpdateWithoutOrderInput>
  }

  export type OrderApprovalUpdateManyWithWhereWithoutOrderInput = {
    where: OrderApprovalScalarWhereInput
    data: XOR<OrderApprovalUpdateManyMutationInput, OrderApprovalUncheckedUpdateManyWithoutOrderInput>
  }

  export type OrderApprovalScalarWhereInput = {
    AND?: OrderApprovalScalarWhereInput | OrderApprovalScalarWhereInput[]
    OR?: OrderApprovalScalarWhereInput[]
    NOT?: OrderApprovalScalarWhereInput | OrderApprovalScalarWhereInput[]
    id?: UuidFilter<"OrderApproval"> | string
    orderId?: UuidFilter<"OrderApproval"> | string
    approvedBy?: StringFilter<"OrderApproval"> | string
    previousStatus?: EnumOrderStatusFilter<"OrderApproval"> | $Enums.OrderStatus
    newStatus?: EnumOrderStatusFilter<"OrderApproval"> | $Enums.OrderStatus
    reason?: StringNullableFilter<"OrderApproval"> | string | null
    createdAt?: DateTimeFilter<"OrderApproval"> | Date | string
  }

  export type OrderPaymentUpsertWithWhereUniqueWithoutOrderInput = {
    where: OrderPaymentWhereUniqueInput
    update: XOR<OrderPaymentUpdateWithoutOrderInput, OrderPaymentUncheckedUpdateWithoutOrderInput>
    create: XOR<OrderPaymentCreateWithoutOrderInput, OrderPaymentUncheckedCreateWithoutOrderInput>
  }

  export type OrderPaymentUpdateWithWhereUniqueWithoutOrderInput = {
    where: OrderPaymentWhereUniqueInput
    data: XOR<OrderPaymentUpdateWithoutOrderInput, OrderPaymentUncheckedUpdateWithoutOrderInput>
  }

  export type OrderPaymentUpdateManyWithWhereWithoutOrderInput = {
    where: OrderPaymentScalarWhereInput
    data: XOR<OrderPaymentUpdateManyMutationInput, OrderPaymentUncheckedUpdateManyWithoutOrderInput>
  }

  export type OrderPaymentScalarWhereInput = {
    AND?: OrderPaymentScalarWhereInput | OrderPaymentScalarWhereInput[]
    OR?: OrderPaymentScalarWhereInput[]
    NOT?: OrderPaymentScalarWhereInput | OrderPaymentScalarWhereInput[]
    id?: UuidFilter<"OrderPayment"> | string
    orderId?: UuidFilter<"OrderPayment"> | string
    method?: EnumPaymentMethodFilter<"OrderPayment"> | $Enums.PaymentMethod
    amountTendered?: DecimalFilter<"OrderPayment"> | Decimal | DecimalJsLike | number | string
    amountApplied?: DecimalFilter<"OrderPayment"> | Decimal | DecimalJsLike | number | string
    changeGiven?: DecimalFilter<"OrderPayment"> | Decimal | DecimalJsLike | number | string
    recordedBy?: StringFilter<"OrderPayment"> | string
    createdAt?: DateTimeFilter<"OrderPayment"> | Date | string
  }

  export type OrderDiscountUpsertWithWhereUniqueWithoutOrderInput = {
    where: OrderDiscountWhereUniqueInput
    update: XOR<OrderDiscountUpdateWithoutOrderInput, OrderDiscountUncheckedUpdateWithoutOrderInput>
    create: XOR<OrderDiscountCreateWithoutOrderInput, OrderDiscountUncheckedCreateWithoutOrderInput>
  }

  export type OrderDiscountUpdateWithWhereUniqueWithoutOrderInput = {
    where: OrderDiscountWhereUniqueInput
    data: XOR<OrderDiscountUpdateWithoutOrderInput, OrderDiscountUncheckedUpdateWithoutOrderInput>
  }

  export type OrderDiscountUpdateManyWithWhereWithoutOrderInput = {
    where: OrderDiscountScalarWhereInput
    data: XOR<OrderDiscountUpdateManyMutationInput, OrderDiscountUncheckedUpdateManyWithoutOrderInput>
  }

  export type OrderDiscountScalarWhereInput = {
    AND?: OrderDiscountScalarWhereInput | OrderDiscountScalarWhereInput[]
    OR?: OrderDiscountScalarWhereInput[]
    NOT?: OrderDiscountScalarWhereInput | OrderDiscountScalarWhereInput[]
    id?: UuidFilter<"OrderDiscount"> | string
    orderId?: UuidFilter<"OrderDiscount"> | string
    orderItemId?: UuidNullableFilter<"OrderDiscount"> | string | null
    scope?: EnumDiscountScopeFilter<"OrderDiscount"> | $Enums.DiscountScope
    kind?: EnumDiscountKindFilter<"OrderDiscount"> | $Enums.DiscountKind
    value?: DecimalFilter<"OrderDiscount"> | Decimal | DecimalJsLike | number | string
    amount?: DecimalFilter<"OrderDiscount"> | Decimal | DecimalJsLike | number | string
    status?: EnumDiscountStatusFilter<"OrderDiscount"> | $Enums.DiscountStatus
    withinThreshold?: BoolFilter<"OrderDiscount"> | boolean
    reason?: StringFilter<"OrderDiscount"> | string
    requestedBy?: StringFilter<"OrderDiscount"> | string
    decidedBy?: StringNullableFilter<"OrderDiscount"> | string | null
    decidedAt?: DateTimeNullableFilter<"OrderDiscount"> | Date | string | null
    decisionNote?: StringNullableFilter<"OrderDiscount"> | string | null
    reviewedBy?: StringNullableFilter<"OrderDiscount"> | string | null
    reviewedAt?: DateTimeNullableFilter<"OrderDiscount"> | Date | string | null
    reviewNote?: StringNullableFilter<"OrderDiscount"> | string | null
    createdAt?: DateTimeFilter<"OrderDiscount"> | Date | string
  }

  export type OrderCreateWithoutItemsInput = {
    id?: string
    branchId: string
    employeeId: string
    orderType: $Enums.OrderType
    status?: $Enums.OrderStatus
    subtotal: Decimal | DecimalJsLike | number | string
    total: Decimal | DecimalJsLike | number | string
    vatRate?: Decimal | DecimalJsLike | number | string
    vatAmount?: Decimal | DecimalJsLike | number | string
    discountTotal?: Decimal | DecimalJsLike | number | string
    notes?: string | null
    reservationReference?: string | null
    exchangeOfOrderId?: string | null
    mpesaStkResultCode?: number | null
    mpesaStkResultDesc?: string | null
    mpesaStkStatus?: string | null
    mpesaCheckoutRequestId?: string | null
    mpesaMerchantRequestId?: string | null
    mpesaPhone?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    orderApprovals?: OrderApprovalCreateNestedManyWithoutOrderInput
    payments?: OrderPaymentCreateNestedManyWithoutOrderInput
    discounts?: OrderDiscountCreateNestedManyWithoutOrderInput
  }

  export type OrderUncheckedCreateWithoutItemsInput = {
    id?: string
    branchId: string
    employeeId: string
    orderType: $Enums.OrderType
    status?: $Enums.OrderStatus
    subtotal: Decimal | DecimalJsLike | number | string
    total: Decimal | DecimalJsLike | number | string
    vatRate?: Decimal | DecimalJsLike | number | string
    vatAmount?: Decimal | DecimalJsLike | number | string
    discountTotal?: Decimal | DecimalJsLike | number | string
    notes?: string | null
    reservationReference?: string | null
    exchangeOfOrderId?: string | null
    mpesaStkResultCode?: number | null
    mpesaStkResultDesc?: string | null
    mpesaStkStatus?: string | null
    mpesaCheckoutRequestId?: string | null
    mpesaMerchantRequestId?: string | null
    mpesaPhone?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    orderApprovals?: OrderApprovalUncheckedCreateNestedManyWithoutOrderInput
    payments?: OrderPaymentUncheckedCreateNestedManyWithoutOrderInput
    discounts?: OrderDiscountUncheckedCreateNestedManyWithoutOrderInput
  }

  export type OrderCreateOrConnectWithoutItemsInput = {
    where: OrderWhereUniqueInput
    create: XOR<OrderCreateWithoutItemsInput, OrderUncheckedCreateWithoutItemsInput>
  }

  export type OrderUpsertWithoutItemsInput = {
    update: XOR<OrderUpdateWithoutItemsInput, OrderUncheckedUpdateWithoutItemsInput>
    create: XOR<OrderCreateWithoutItemsInput, OrderUncheckedCreateWithoutItemsInput>
    where?: OrderWhereInput
  }

  export type OrderUpdateToOneWithWhereWithoutItemsInput = {
    where?: OrderWhereInput
    data: XOR<OrderUpdateWithoutItemsInput, OrderUncheckedUpdateWithoutItemsInput>
  }

  export type OrderUpdateWithoutItemsInput = {
    id?: StringFieldUpdateOperationsInput | string
    branchId?: StringFieldUpdateOperationsInput | string
    employeeId?: StringFieldUpdateOperationsInput | string
    orderType?: EnumOrderTypeFieldUpdateOperationsInput | $Enums.OrderType
    status?: EnumOrderStatusFieldUpdateOperationsInput | $Enums.OrderStatus
    subtotal?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    total?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    vatRate?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    vatAmount?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    discountTotal?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    notes?: NullableStringFieldUpdateOperationsInput | string | null
    reservationReference?: NullableStringFieldUpdateOperationsInput | string | null
    exchangeOfOrderId?: NullableStringFieldUpdateOperationsInput | string | null
    mpesaStkResultCode?: NullableIntFieldUpdateOperationsInput | number | null
    mpesaStkResultDesc?: NullableStringFieldUpdateOperationsInput | string | null
    mpesaStkStatus?: NullableStringFieldUpdateOperationsInput | string | null
    mpesaCheckoutRequestId?: NullableStringFieldUpdateOperationsInput | string | null
    mpesaMerchantRequestId?: NullableStringFieldUpdateOperationsInput | string | null
    mpesaPhone?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    orderApprovals?: OrderApprovalUpdateManyWithoutOrderNestedInput
    payments?: OrderPaymentUpdateManyWithoutOrderNestedInput
    discounts?: OrderDiscountUpdateManyWithoutOrderNestedInput
  }

  export type OrderUncheckedUpdateWithoutItemsInput = {
    id?: StringFieldUpdateOperationsInput | string
    branchId?: StringFieldUpdateOperationsInput | string
    employeeId?: StringFieldUpdateOperationsInput | string
    orderType?: EnumOrderTypeFieldUpdateOperationsInput | $Enums.OrderType
    status?: EnumOrderStatusFieldUpdateOperationsInput | $Enums.OrderStatus
    subtotal?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    total?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    vatRate?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    vatAmount?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    discountTotal?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    notes?: NullableStringFieldUpdateOperationsInput | string | null
    reservationReference?: NullableStringFieldUpdateOperationsInput | string | null
    exchangeOfOrderId?: NullableStringFieldUpdateOperationsInput | string | null
    mpesaStkResultCode?: NullableIntFieldUpdateOperationsInput | number | null
    mpesaStkResultDesc?: NullableStringFieldUpdateOperationsInput | string | null
    mpesaStkStatus?: NullableStringFieldUpdateOperationsInput | string | null
    mpesaCheckoutRequestId?: NullableStringFieldUpdateOperationsInput | string | null
    mpesaMerchantRequestId?: NullableStringFieldUpdateOperationsInput | string | null
    mpesaPhone?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    orderApprovals?: OrderApprovalUncheckedUpdateManyWithoutOrderNestedInput
    payments?: OrderPaymentUncheckedUpdateManyWithoutOrderNestedInput
    discounts?: OrderDiscountUncheckedUpdateManyWithoutOrderNestedInput
  }

  export type OrderCreateWithoutPaymentsInput = {
    id?: string
    branchId: string
    employeeId: string
    orderType: $Enums.OrderType
    status?: $Enums.OrderStatus
    subtotal: Decimal | DecimalJsLike | number | string
    total: Decimal | DecimalJsLike | number | string
    vatRate?: Decimal | DecimalJsLike | number | string
    vatAmount?: Decimal | DecimalJsLike | number | string
    discountTotal?: Decimal | DecimalJsLike | number | string
    notes?: string | null
    reservationReference?: string | null
    exchangeOfOrderId?: string | null
    mpesaStkResultCode?: number | null
    mpesaStkResultDesc?: string | null
    mpesaStkStatus?: string | null
    mpesaCheckoutRequestId?: string | null
    mpesaMerchantRequestId?: string | null
    mpesaPhone?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    items?: OrderItemCreateNestedManyWithoutOrderInput
    orderApprovals?: OrderApprovalCreateNestedManyWithoutOrderInput
    discounts?: OrderDiscountCreateNestedManyWithoutOrderInput
  }

  export type OrderUncheckedCreateWithoutPaymentsInput = {
    id?: string
    branchId: string
    employeeId: string
    orderType: $Enums.OrderType
    status?: $Enums.OrderStatus
    subtotal: Decimal | DecimalJsLike | number | string
    total: Decimal | DecimalJsLike | number | string
    vatRate?: Decimal | DecimalJsLike | number | string
    vatAmount?: Decimal | DecimalJsLike | number | string
    discountTotal?: Decimal | DecimalJsLike | number | string
    notes?: string | null
    reservationReference?: string | null
    exchangeOfOrderId?: string | null
    mpesaStkResultCode?: number | null
    mpesaStkResultDesc?: string | null
    mpesaStkStatus?: string | null
    mpesaCheckoutRequestId?: string | null
    mpesaMerchantRequestId?: string | null
    mpesaPhone?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    items?: OrderItemUncheckedCreateNestedManyWithoutOrderInput
    orderApprovals?: OrderApprovalUncheckedCreateNestedManyWithoutOrderInput
    discounts?: OrderDiscountUncheckedCreateNestedManyWithoutOrderInput
  }

  export type OrderCreateOrConnectWithoutPaymentsInput = {
    where: OrderWhereUniqueInput
    create: XOR<OrderCreateWithoutPaymentsInput, OrderUncheckedCreateWithoutPaymentsInput>
  }

  export type OrderUpsertWithoutPaymentsInput = {
    update: XOR<OrderUpdateWithoutPaymentsInput, OrderUncheckedUpdateWithoutPaymentsInput>
    create: XOR<OrderCreateWithoutPaymentsInput, OrderUncheckedCreateWithoutPaymentsInput>
    where?: OrderWhereInput
  }

  export type OrderUpdateToOneWithWhereWithoutPaymentsInput = {
    where?: OrderWhereInput
    data: XOR<OrderUpdateWithoutPaymentsInput, OrderUncheckedUpdateWithoutPaymentsInput>
  }

  export type OrderUpdateWithoutPaymentsInput = {
    id?: StringFieldUpdateOperationsInput | string
    branchId?: StringFieldUpdateOperationsInput | string
    employeeId?: StringFieldUpdateOperationsInput | string
    orderType?: EnumOrderTypeFieldUpdateOperationsInput | $Enums.OrderType
    status?: EnumOrderStatusFieldUpdateOperationsInput | $Enums.OrderStatus
    subtotal?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    total?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    vatRate?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    vatAmount?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    discountTotal?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    notes?: NullableStringFieldUpdateOperationsInput | string | null
    reservationReference?: NullableStringFieldUpdateOperationsInput | string | null
    exchangeOfOrderId?: NullableStringFieldUpdateOperationsInput | string | null
    mpesaStkResultCode?: NullableIntFieldUpdateOperationsInput | number | null
    mpesaStkResultDesc?: NullableStringFieldUpdateOperationsInput | string | null
    mpesaStkStatus?: NullableStringFieldUpdateOperationsInput | string | null
    mpesaCheckoutRequestId?: NullableStringFieldUpdateOperationsInput | string | null
    mpesaMerchantRequestId?: NullableStringFieldUpdateOperationsInput | string | null
    mpesaPhone?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    items?: OrderItemUpdateManyWithoutOrderNestedInput
    orderApprovals?: OrderApprovalUpdateManyWithoutOrderNestedInput
    discounts?: OrderDiscountUpdateManyWithoutOrderNestedInput
  }

  export type OrderUncheckedUpdateWithoutPaymentsInput = {
    id?: StringFieldUpdateOperationsInput | string
    branchId?: StringFieldUpdateOperationsInput | string
    employeeId?: StringFieldUpdateOperationsInput | string
    orderType?: EnumOrderTypeFieldUpdateOperationsInput | $Enums.OrderType
    status?: EnumOrderStatusFieldUpdateOperationsInput | $Enums.OrderStatus
    subtotal?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    total?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    vatRate?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    vatAmount?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    discountTotal?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    notes?: NullableStringFieldUpdateOperationsInput | string | null
    reservationReference?: NullableStringFieldUpdateOperationsInput | string | null
    exchangeOfOrderId?: NullableStringFieldUpdateOperationsInput | string | null
    mpesaStkResultCode?: NullableIntFieldUpdateOperationsInput | number | null
    mpesaStkResultDesc?: NullableStringFieldUpdateOperationsInput | string | null
    mpesaStkStatus?: NullableStringFieldUpdateOperationsInput | string | null
    mpesaCheckoutRequestId?: NullableStringFieldUpdateOperationsInput | string | null
    mpesaMerchantRequestId?: NullableStringFieldUpdateOperationsInput | string | null
    mpesaPhone?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    items?: OrderItemUncheckedUpdateManyWithoutOrderNestedInput
    orderApprovals?: OrderApprovalUncheckedUpdateManyWithoutOrderNestedInput
    discounts?: OrderDiscountUncheckedUpdateManyWithoutOrderNestedInput
  }

  export type OrderCreateWithoutOrderApprovalsInput = {
    id?: string
    branchId: string
    employeeId: string
    orderType: $Enums.OrderType
    status?: $Enums.OrderStatus
    subtotal: Decimal | DecimalJsLike | number | string
    total: Decimal | DecimalJsLike | number | string
    vatRate?: Decimal | DecimalJsLike | number | string
    vatAmount?: Decimal | DecimalJsLike | number | string
    discountTotal?: Decimal | DecimalJsLike | number | string
    notes?: string | null
    reservationReference?: string | null
    exchangeOfOrderId?: string | null
    mpesaStkResultCode?: number | null
    mpesaStkResultDesc?: string | null
    mpesaStkStatus?: string | null
    mpesaCheckoutRequestId?: string | null
    mpesaMerchantRequestId?: string | null
    mpesaPhone?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    items?: OrderItemCreateNestedManyWithoutOrderInput
    payments?: OrderPaymentCreateNestedManyWithoutOrderInput
    discounts?: OrderDiscountCreateNestedManyWithoutOrderInput
  }

  export type OrderUncheckedCreateWithoutOrderApprovalsInput = {
    id?: string
    branchId: string
    employeeId: string
    orderType: $Enums.OrderType
    status?: $Enums.OrderStatus
    subtotal: Decimal | DecimalJsLike | number | string
    total: Decimal | DecimalJsLike | number | string
    vatRate?: Decimal | DecimalJsLike | number | string
    vatAmount?: Decimal | DecimalJsLike | number | string
    discountTotal?: Decimal | DecimalJsLike | number | string
    notes?: string | null
    reservationReference?: string | null
    exchangeOfOrderId?: string | null
    mpesaStkResultCode?: number | null
    mpesaStkResultDesc?: string | null
    mpesaStkStatus?: string | null
    mpesaCheckoutRequestId?: string | null
    mpesaMerchantRequestId?: string | null
    mpesaPhone?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    items?: OrderItemUncheckedCreateNestedManyWithoutOrderInput
    payments?: OrderPaymentUncheckedCreateNestedManyWithoutOrderInput
    discounts?: OrderDiscountUncheckedCreateNestedManyWithoutOrderInput
  }

  export type OrderCreateOrConnectWithoutOrderApprovalsInput = {
    where: OrderWhereUniqueInput
    create: XOR<OrderCreateWithoutOrderApprovalsInput, OrderUncheckedCreateWithoutOrderApprovalsInput>
  }

  export type OrderUpsertWithoutOrderApprovalsInput = {
    update: XOR<OrderUpdateWithoutOrderApprovalsInput, OrderUncheckedUpdateWithoutOrderApprovalsInput>
    create: XOR<OrderCreateWithoutOrderApprovalsInput, OrderUncheckedCreateWithoutOrderApprovalsInput>
    where?: OrderWhereInput
  }

  export type OrderUpdateToOneWithWhereWithoutOrderApprovalsInput = {
    where?: OrderWhereInput
    data: XOR<OrderUpdateWithoutOrderApprovalsInput, OrderUncheckedUpdateWithoutOrderApprovalsInput>
  }

  export type OrderUpdateWithoutOrderApprovalsInput = {
    id?: StringFieldUpdateOperationsInput | string
    branchId?: StringFieldUpdateOperationsInput | string
    employeeId?: StringFieldUpdateOperationsInput | string
    orderType?: EnumOrderTypeFieldUpdateOperationsInput | $Enums.OrderType
    status?: EnumOrderStatusFieldUpdateOperationsInput | $Enums.OrderStatus
    subtotal?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    total?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    vatRate?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    vatAmount?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    discountTotal?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    notes?: NullableStringFieldUpdateOperationsInput | string | null
    reservationReference?: NullableStringFieldUpdateOperationsInput | string | null
    exchangeOfOrderId?: NullableStringFieldUpdateOperationsInput | string | null
    mpesaStkResultCode?: NullableIntFieldUpdateOperationsInput | number | null
    mpesaStkResultDesc?: NullableStringFieldUpdateOperationsInput | string | null
    mpesaStkStatus?: NullableStringFieldUpdateOperationsInput | string | null
    mpesaCheckoutRequestId?: NullableStringFieldUpdateOperationsInput | string | null
    mpesaMerchantRequestId?: NullableStringFieldUpdateOperationsInput | string | null
    mpesaPhone?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    items?: OrderItemUpdateManyWithoutOrderNestedInput
    payments?: OrderPaymentUpdateManyWithoutOrderNestedInput
    discounts?: OrderDiscountUpdateManyWithoutOrderNestedInput
  }

  export type OrderUncheckedUpdateWithoutOrderApprovalsInput = {
    id?: StringFieldUpdateOperationsInput | string
    branchId?: StringFieldUpdateOperationsInput | string
    employeeId?: StringFieldUpdateOperationsInput | string
    orderType?: EnumOrderTypeFieldUpdateOperationsInput | $Enums.OrderType
    status?: EnumOrderStatusFieldUpdateOperationsInput | $Enums.OrderStatus
    subtotal?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    total?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    vatRate?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    vatAmount?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    discountTotal?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    notes?: NullableStringFieldUpdateOperationsInput | string | null
    reservationReference?: NullableStringFieldUpdateOperationsInput | string | null
    exchangeOfOrderId?: NullableStringFieldUpdateOperationsInput | string | null
    mpesaStkResultCode?: NullableIntFieldUpdateOperationsInput | number | null
    mpesaStkResultDesc?: NullableStringFieldUpdateOperationsInput | string | null
    mpesaStkStatus?: NullableStringFieldUpdateOperationsInput | string | null
    mpesaCheckoutRequestId?: NullableStringFieldUpdateOperationsInput | string | null
    mpesaMerchantRequestId?: NullableStringFieldUpdateOperationsInput | string | null
    mpesaPhone?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    items?: OrderItemUncheckedUpdateManyWithoutOrderNestedInput
    payments?: OrderPaymentUncheckedUpdateManyWithoutOrderNestedInput
    discounts?: OrderDiscountUncheckedUpdateManyWithoutOrderNestedInput
  }

  export type OrderCreateWithoutDiscountsInput = {
    id?: string
    branchId: string
    employeeId: string
    orderType: $Enums.OrderType
    status?: $Enums.OrderStatus
    subtotal: Decimal | DecimalJsLike | number | string
    total: Decimal | DecimalJsLike | number | string
    vatRate?: Decimal | DecimalJsLike | number | string
    vatAmount?: Decimal | DecimalJsLike | number | string
    discountTotal?: Decimal | DecimalJsLike | number | string
    notes?: string | null
    reservationReference?: string | null
    exchangeOfOrderId?: string | null
    mpesaStkResultCode?: number | null
    mpesaStkResultDesc?: string | null
    mpesaStkStatus?: string | null
    mpesaCheckoutRequestId?: string | null
    mpesaMerchantRequestId?: string | null
    mpesaPhone?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    items?: OrderItemCreateNestedManyWithoutOrderInput
    orderApprovals?: OrderApprovalCreateNestedManyWithoutOrderInput
    payments?: OrderPaymentCreateNestedManyWithoutOrderInput
  }

  export type OrderUncheckedCreateWithoutDiscountsInput = {
    id?: string
    branchId: string
    employeeId: string
    orderType: $Enums.OrderType
    status?: $Enums.OrderStatus
    subtotal: Decimal | DecimalJsLike | number | string
    total: Decimal | DecimalJsLike | number | string
    vatRate?: Decimal | DecimalJsLike | number | string
    vatAmount?: Decimal | DecimalJsLike | number | string
    discountTotal?: Decimal | DecimalJsLike | number | string
    notes?: string | null
    reservationReference?: string | null
    exchangeOfOrderId?: string | null
    mpesaStkResultCode?: number | null
    mpesaStkResultDesc?: string | null
    mpesaStkStatus?: string | null
    mpesaCheckoutRequestId?: string | null
    mpesaMerchantRequestId?: string | null
    mpesaPhone?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    items?: OrderItemUncheckedCreateNestedManyWithoutOrderInput
    orderApprovals?: OrderApprovalUncheckedCreateNestedManyWithoutOrderInput
    payments?: OrderPaymentUncheckedCreateNestedManyWithoutOrderInput
  }

  export type OrderCreateOrConnectWithoutDiscountsInput = {
    where: OrderWhereUniqueInput
    create: XOR<OrderCreateWithoutDiscountsInput, OrderUncheckedCreateWithoutDiscountsInput>
  }

  export type OrderUpsertWithoutDiscountsInput = {
    update: XOR<OrderUpdateWithoutDiscountsInput, OrderUncheckedUpdateWithoutDiscountsInput>
    create: XOR<OrderCreateWithoutDiscountsInput, OrderUncheckedCreateWithoutDiscountsInput>
    where?: OrderWhereInput
  }

  export type OrderUpdateToOneWithWhereWithoutDiscountsInput = {
    where?: OrderWhereInput
    data: XOR<OrderUpdateWithoutDiscountsInput, OrderUncheckedUpdateWithoutDiscountsInput>
  }

  export type OrderUpdateWithoutDiscountsInput = {
    id?: StringFieldUpdateOperationsInput | string
    branchId?: StringFieldUpdateOperationsInput | string
    employeeId?: StringFieldUpdateOperationsInput | string
    orderType?: EnumOrderTypeFieldUpdateOperationsInput | $Enums.OrderType
    status?: EnumOrderStatusFieldUpdateOperationsInput | $Enums.OrderStatus
    subtotal?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    total?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    vatRate?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    vatAmount?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    discountTotal?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    notes?: NullableStringFieldUpdateOperationsInput | string | null
    reservationReference?: NullableStringFieldUpdateOperationsInput | string | null
    exchangeOfOrderId?: NullableStringFieldUpdateOperationsInput | string | null
    mpesaStkResultCode?: NullableIntFieldUpdateOperationsInput | number | null
    mpesaStkResultDesc?: NullableStringFieldUpdateOperationsInput | string | null
    mpesaStkStatus?: NullableStringFieldUpdateOperationsInput | string | null
    mpesaCheckoutRequestId?: NullableStringFieldUpdateOperationsInput | string | null
    mpesaMerchantRequestId?: NullableStringFieldUpdateOperationsInput | string | null
    mpesaPhone?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    items?: OrderItemUpdateManyWithoutOrderNestedInput
    orderApprovals?: OrderApprovalUpdateManyWithoutOrderNestedInput
    payments?: OrderPaymentUpdateManyWithoutOrderNestedInput
  }

  export type OrderUncheckedUpdateWithoutDiscountsInput = {
    id?: StringFieldUpdateOperationsInput | string
    branchId?: StringFieldUpdateOperationsInput | string
    employeeId?: StringFieldUpdateOperationsInput | string
    orderType?: EnumOrderTypeFieldUpdateOperationsInput | $Enums.OrderType
    status?: EnumOrderStatusFieldUpdateOperationsInput | $Enums.OrderStatus
    subtotal?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    total?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    vatRate?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    vatAmount?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    discountTotal?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    notes?: NullableStringFieldUpdateOperationsInput | string | null
    reservationReference?: NullableStringFieldUpdateOperationsInput | string | null
    exchangeOfOrderId?: NullableStringFieldUpdateOperationsInput | string | null
    mpesaStkResultCode?: NullableIntFieldUpdateOperationsInput | number | null
    mpesaStkResultDesc?: NullableStringFieldUpdateOperationsInput | string | null
    mpesaStkStatus?: NullableStringFieldUpdateOperationsInput | string | null
    mpesaCheckoutRequestId?: NullableStringFieldUpdateOperationsInput | string | null
    mpesaMerchantRequestId?: NullableStringFieldUpdateOperationsInput | string | null
    mpesaPhone?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    items?: OrderItemUncheckedUpdateManyWithoutOrderNestedInput
    orderApprovals?: OrderApprovalUncheckedUpdateManyWithoutOrderNestedInput
    payments?: OrderPaymentUncheckedUpdateManyWithoutOrderNestedInput
  }

  export type OrderItemCreateManyOrderInput = {
    id?: string
    productId: string
    productSku: string
    productName: string
    variantId?: string | null
    variantSku?: string | null
    overrideReason?: string | null
    exchangedQuantity?: number | null
    size?: string | null
    quantity: number
    wholesalePrice: Decimal | DecimalJsLike | number | string
    retailPrice?: Decimal | DecimalJsLike | number | string | null
    selectedPrice: Decimal | DecimalJsLike | number | string
    total: Decimal | DecimalJsLike | number | string
    createdAt?: Date | string
  }

  export type OrderApprovalCreateManyOrderInput = {
    id?: string
    approvedBy: string
    previousStatus: $Enums.OrderStatus
    newStatus: $Enums.OrderStatus
    reason?: string | null
    createdAt?: Date | string
  }

  export type OrderPaymentCreateManyOrderInput = {
    id?: string
    method: $Enums.PaymentMethod
    amountTendered: Decimal | DecimalJsLike | number | string
    amountApplied: Decimal | DecimalJsLike | number | string
    changeGiven: Decimal | DecimalJsLike | number | string
    recordedBy: string
    createdAt?: Date | string
  }

  export type OrderDiscountCreateManyOrderInput = {
    id?: string
    orderItemId?: string | null
    scope: $Enums.DiscountScope
    kind: $Enums.DiscountKind
    value: Decimal | DecimalJsLike | number | string
    amount?: Decimal | DecimalJsLike | number | string
    status?: $Enums.DiscountStatus
    withinThreshold?: boolean
    reason: string
    requestedBy: string
    decidedBy?: string | null
    decidedAt?: Date | string | null
    decisionNote?: string | null
    reviewedBy?: string | null
    reviewedAt?: Date | string | null
    reviewNote?: string | null
    createdAt?: Date | string
  }

  export type OrderItemUpdateWithoutOrderInput = {
    id?: StringFieldUpdateOperationsInput | string
    productId?: StringFieldUpdateOperationsInput | string
    productSku?: StringFieldUpdateOperationsInput | string
    productName?: StringFieldUpdateOperationsInput | string
    variantId?: NullableStringFieldUpdateOperationsInput | string | null
    variantSku?: NullableStringFieldUpdateOperationsInput | string | null
    overrideReason?: NullableStringFieldUpdateOperationsInput | string | null
    exchangedQuantity?: NullableIntFieldUpdateOperationsInput | number | null
    size?: NullableStringFieldUpdateOperationsInput | string | null
    quantity?: IntFieldUpdateOperationsInput | number
    wholesalePrice?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    retailPrice?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    selectedPrice?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    total?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type OrderItemUncheckedUpdateWithoutOrderInput = {
    id?: StringFieldUpdateOperationsInput | string
    productId?: StringFieldUpdateOperationsInput | string
    productSku?: StringFieldUpdateOperationsInput | string
    productName?: StringFieldUpdateOperationsInput | string
    variantId?: NullableStringFieldUpdateOperationsInput | string | null
    variantSku?: NullableStringFieldUpdateOperationsInput | string | null
    overrideReason?: NullableStringFieldUpdateOperationsInput | string | null
    exchangedQuantity?: NullableIntFieldUpdateOperationsInput | number | null
    size?: NullableStringFieldUpdateOperationsInput | string | null
    quantity?: IntFieldUpdateOperationsInput | number
    wholesalePrice?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    retailPrice?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    selectedPrice?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    total?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type OrderItemUncheckedUpdateManyWithoutOrderInput = {
    id?: StringFieldUpdateOperationsInput | string
    productId?: StringFieldUpdateOperationsInput | string
    productSku?: StringFieldUpdateOperationsInput | string
    productName?: StringFieldUpdateOperationsInput | string
    variantId?: NullableStringFieldUpdateOperationsInput | string | null
    variantSku?: NullableStringFieldUpdateOperationsInput | string | null
    overrideReason?: NullableStringFieldUpdateOperationsInput | string | null
    exchangedQuantity?: NullableIntFieldUpdateOperationsInput | number | null
    size?: NullableStringFieldUpdateOperationsInput | string | null
    quantity?: IntFieldUpdateOperationsInput | number
    wholesalePrice?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    retailPrice?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    selectedPrice?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    total?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type OrderApprovalUpdateWithoutOrderInput = {
    id?: StringFieldUpdateOperationsInput | string
    approvedBy?: StringFieldUpdateOperationsInput | string
    previousStatus?: EnumOrderStatusFieldUpdateOperationsInput | $Enums.OrderStatus
    newStatus?: EnumOrderStatusFieldUpdateOperationsInput | $Enums.OrderStatus
    reason?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type OrderApprovalUncheckedUpdateWithoutOrderInput = {
    id?: StringFieldUpdateOperationsInput | string
    approvedBy?: StringFieldUpdateOperationsInput | string
    previousStatus?: EnumOrderStatusFieldUpdateOperationsInput | $Enums.OrderStatus
    newStatus?: EnumOrderStatusFieldUpdateOperationsInput | $Enums.OrderStatus
    reason?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type OrderApprovalUncheckedUpdateManyWithoutOrderInput = {
    id?: StringFieldUpdateOperationsInput | string
    approvedBy?: StringFieldUpdateOperationsInput | string
    previousStatus?: EnumOrderStatusFieldUpdateOperationsInput | $Enums.OrderStatus
    newStatus?: EnumOrderStatusFieldUpdateOperationsInput | $Enums.OrderStatus
    reason?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type OrderPaymentUpdateWithoutOrderInput = {
    id?: StringFieldUpdateOperationsInput | string
    method?: EnumPaymentMethodFieldUpdateOperationsInput | $Enums.PaymentMethod
    amountTendered?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    amountApplied?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    changeGiven?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    recordedBy?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type OrderPaymentUncheckedUpdateWithoutOrderInput = {
    id?: StringFieldUpdateOperationsInput | string
    method?: EnumPaymentMethodFieldUpdateOperationsInput | $Enums.PaymentMethod
    amountTendered?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    amountApplied?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    changeGiven?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    recordedBy?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type OrderPaymentUncheckedUpdateManyWithoutOrderInput = {
    id?: StringFieldUpdateOperationsInput | string
    method?: EnumPaymentMethodFieldUpdateOperationsInput | $Enums.PaymentMethod
    amountTendered?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    amountApplied?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    changeGiven?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    recordedBy?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type OrderDiscountUpdateWithoutOrderInput = {
    id?: StringFieldUpdateOperationsInput | string
    orderItemId?: NullableStringFieldUpdateOperationsInput | string | null
    scope?: EnumDiscountScopeFieldUpdateOperationsInput | $Enums.DiscountScope
    kind?: EnumDiscountKindFieldUpdateOperationsInput | $Enums.DiscountKind
    value?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    amount?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    status?: EnumDiscountStatusFieldUpdateOperationsInput | $Enums.DiscountStatus
    withinThreshold?: BoolFieldUpdateOperationsInput | boolean
    reason?: StringFieldUpdateOperationsInput | string
    requestedBy?: StringFieldUpdateOperationsInput | string
    decidedBy?: NullableStringFieldUpdateOperationsInput | string | null
    decidedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    decisionNote?: NullableStringFieldUpdateOperationsInput | string | null
    reviewedBy?: NullableStringFieldUpdateOperationsInput | string | null
    reviewedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    reviewNote?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type OrderDiscountUncheckedUpdateWithoutOrderInput = {
    id?: StringFieldUpdateOperationsInput | string
    orderItemId?: NullableStringFieldUpdateOperationsInput | string | null
    scope?: EnumDiscountScopeFieldUpdateOperationsInput | $Enums.DiscountScope
    kind?: EnumDiscountKindFieldUpdateOperationsInput | $Enums.DiscountKind
    value?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    amount?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    status?: EnumDiscountStatusFieldUpdateOperationsInput | $Enums.DiscountStatus
    withinThreshold?: BoolFieldUpdateOperationsInput | boolean
    reason?: StringFieldUpdateOperationsInput | string
    requestedBy?: StringFieldUpdateOperationsInput | string
    decidedBy?: NullableStringFieldUpdateOperationsInput | string | null
    decidedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    decisionNote?: NullableStringFieldUpdateOperationsInput | string | null
    reviewedBy?: NullableStringFieldUpdateOperationsInput | string | null
    reviewedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    reviewNote?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type OrderDiscountUncheckedUpdateManyWithoutOrderInput = {
    id?: StringFieldUpdateOperationsInput | string
    orderItemId?: NullableStringFieldUpdateOperationsInput | string | null
    scope?: EnumDiscountScopeFieldUpdateOperationsInput | $Enums.DiscountScope
    kind?: EnumDiscountKindFieldUpdateOperationsInput | $Enums.DiscountKind
    value?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    amount?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    status?: EnumDiscountStatusFieldUpdateOperationsInput | $Enums.DiscountStatus
    withinThreshold?: BoolFieldUpdateOperationsInput | boolean
    reason?: StringFieldUpdateOperationsInput | string
    requestedBy?: StringFieldUpdateOperationsInput | string
    decidedBy?: NullableStringFieldUpdateOperationsInput | string | null
    decidedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    decisionNote?: NullableStringFieldUpdateOperationsInput | string | null
    reviewedBy?: NullableStringFieldUpdateOperationsInput | string | null
    reviewedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    reviewNote?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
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