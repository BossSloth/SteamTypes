import dedent from 'dedent';
import { ComparatorTest, createTest } from '../shared';

export const returnTypesCases: Record<string, ComparatorTest> = {
  'return type string literal': {
    interfaceName: 'Foo',
    expectsNoDiff: true,
    target: dedent /* ts */ `
    export interface Foo {
      bar(): 'my string';
    }
  `,
    source: dedent /* ts */ `
    export interface Foo {
      bar(): string;
    }
  `,
  },

  'method with interface return type': {
    interfaceName: 'UserService',
    target: dedent /* ts */ `
      export interface UserService {
        getUserById(id: number): unknown;
      }`,
    source: dedent /* ts */ `
      export interface UserService {
        getUserById(id: number): User | null;
        createUser(email: string, name: string): User;
      }

      export interface User {
        id: UserIdentifier;
        email: string;
        name: string;
      }`,
  },
  'return type imported type': {
    interfaceName: 'Foo',
    expectsNoDiff: true,
    target: dedent /* ts */ `
      import { Unregisterable } from './types';

      export interface Foo {
        bar(): Unregisterable;
      }
    `,
    source: dedent /* ts */ `
      export interface Foo {
        bar(): { unregister: () => void };
      }
    `,
  },
  'return type adds missing import': {
    interfaceName: 'InviteStore',
    target: dedent /* ts */ `
      export interface InviteStore {
        GetInvites(): unknown;
      }
    `,
    source: dedent /* ts */ `
      import { ObservableMap, ObservableSet } from 'mobx';

      export interface InviteStore {
        GetInvites(): Promise<ObservableMap<string, unknown>>;
      }
    `,
  },
  'return type keeps default and aliased import bindings': {
    interfaceName: 'Foo',
    target: dedent /* ts */ `
      export interface Foo {
        bar(): unknown;
      }
    `,
    source: dedent /* ts */ `
      import Long from 'long';
      import type { ObservableMap as ReactiveMap } from 'mobx';

      export interface Foo {
        bar(): ReactiveMap<string, Long>;
      }
    `,
  },
  'return type mismatch source array': {
    interfaceName: 'Foo',
    target: dedent /* ts */ `
      export interface Foo {
        bar(): unknown;
      }
    `,
    source: dedent /* ts */ `
      export interface Foo {
        bar(): unknown[];
      }
    `,
  },
  'return type with ReturnType, source has unknown': {
    interfaceName: 'Foo',
    expectsNoDiff: true,
    target: dedent /* ts */ `
      export interface Foo {
        bar(): ReturnType<Foo['bar2']>;

        bar2(): string[];
      }
    `,
    source: dedent /* ts */ `
      export interface Foo {
        bar(): unknown[];

        bar2(): unknown[];
      }
    `,
  },
  'return type with ReturnType, source is known': {
    interfaceName: 'Foo',
    expectsNoDiff: true,
    target: dedent /* ts */ `
      export interface Foo {
        bar(): ReturnType<Foo['bar2']>;

        bar2(): string[];
      }
    `,
    source: dedent /* ts */ `
      export interface Foo {
        bar(): string[];

        bar2(): string[];
      }
    `,
  },
  'return type with wrong ReturnType, source is known': {
    interfaceName: 'Foo',
    target: dedent /* ts */ `
      export interface Foo {
        bar(): ReturnType<Foo['bar2']>;

        bar2(): number[];
      }
    `,
    source: dedent /* ts */ `
      export interface Foo {
        bar(): string[];

        bar2(): number[];
      }
    `,
  },
  'typeof return type': {
    interfaceName: 'Foo',
    expectsNoDiff: true,
    target: dedent /* ts */ `
      const MAIN_NAME = 'bar2';

      export interface Foo {
        bar(): typeof MAIN_NAME;
      }
    `,
    source: dedent /* ts */ `
      export interface Foo {
        bar(): string;
      }
    `,
  },
  'conditional return type': {
    interfaceName: 'Foo',
    expectsNoDiff: true,
    target: dedent /* ts */ `
      export interface Foo {
        bar(): Promise<{ clipSummary: string; result: number } | { result: number; clipSummary?: undefined }>;
      }
    `,
    source: dedent /* ts */ `
      export interface Foo {
        bar(): Promise<{ clipSummary: unknown; result: number; } | { result: unknown; clipSummary?: undefined; }>;
      }
    `,
  },
  'void undefined return type': {
    interfaceName: 'Foo',
    expectsNoDiff: true,
    target: dedent /* ts */ `
      export interface Foo {
        bar(): void;
      }
    `,
    source: dedent /* ts */ `
      export interface Foo {
        bar(): undefined;
      }
    `,
  },
  'promise void undefined return type': {
    interfaceName: 'Foo',
    expectsNoDiff: true,
    target: dedent /* ts */ `
      export interface Foo {
        bar(): Promise<void>;
      }
    `,
    source: dedent /* ts */ `
      export interface Foo {
        bar(): Promise<undefined>;
      }
    `,
  },
  'type literal and interface return type': {
    interfaceName: 'Foo',
    expectsNoDiff: true,
    target: dedent /* ts */ `
      export interface Foo {
        bar(): Bar;
      }

      export interface Bar {
        age: number;

        name: string;

        height: number;
      }
    `,
    source: dedent /* ts */ `
      export interface Foo {
        bar(): { name: string, age: number, height: number };
      }
    `,
  },
  'type literal and interface return type different': {
    interfaceName: 'Foo',
    target: dedent /* ts */ `
      export interface Foo {
        bar(): Bar;
      }

      export interface Bar {
        age: number;

        height: number;
      }
    `,
    source: dedent /* ts */ `
      export interface Foo {
        bar(): { name: string, age: number, height: number };
      }
    `,
  },
  'combined union return type': {
    interfaceName: 'Foo',
    expectsNoDiff: true,
    target: dedent /* ts */ `
      export interface Foo {
        bar(): Values | 'ignore' | 'maintain';
      }

      export type Values = 'store' | 'foo' | 'bar';
    `,
    source: dedent /* ts */ `
      export interface Foo {
        bar(): 'store' | 'foo' | 'bar' | 'ignore' | 'maintain';
      }
    `,
  },
  'combined union return type mismatch': {
    interfaceName: 'Foo',
    target: dedent /* ts */ `
      export interface Foo {
        bar(): Values | 'ignore' | 'maintain';
      }

      export type Values = 'store' | 'bar';
    `,
    source: dedent /* ts */ `
      export interface Foo {
        bar(): 'store' | 'foo' | 'bar' | 'ignore' | 'maintain';
      }
    `,
  },
  'source method has no return type annotation': {
    interfaceName: 'Foo',
    expectsNoDiff: true,
    target: dedent /* ts */ `
      export interface Foo {
        bar(): string;
      }
    `,
    source: dedent /* ts */ `
      export interface Foo {
        bar();
      }
    `,
  },
  'return type with ReturnType, target method has no return type annotation': {
    interfaceName: 'Foo',
    target: dedent /* ts */ `
      export interface Foo {
        bar(): ReturnType<Foo['bar2']>;

        bar2();
      }
    `,
    source: dedent /* ts */ `
      export interface Foo {
        bar(): string;

        bar2(): string;
      }
    `,
  },
  'typeof object literal mismatch': {
    interfaceName: 'Foo',
    target: dedent /* ts */ `
      const obj = { a: 1 };

      export interface Foo {
        value: typeof obj;
      }
    `,
    source: dedent /* ts */ `
      export interface Foo {
        value: number;
      }
    `,
  },
  'typeof function declaration mismatch': {
    interfaceName: 'Foo',
    target: dedent /* ts */ `
      function fn(): string { return 'a'; }

      export interface Foo {
        value: typeof fn;
      }
    `,
    source: dedent /* ts */ `
      export interface Foo {
        value: number;
      }
    `,
  },
};

createTest('Return Types', returnTypesCases);
