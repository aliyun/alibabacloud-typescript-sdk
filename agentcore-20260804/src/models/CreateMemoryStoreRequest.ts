// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateMemoryStoreRequestBodyEncryption extends $dara.Model {
  /**
   * @remarks
   * Required for the CUSTOMER_MANAGED mode. Specify a stable KMS key ID that belongs to the same account and region and has been authorized.
   * 
   * @example
   * key-example
   */
  keyId?: string;
  /**
   * @remarks
   * The encryption mode. This parameter is required when encryption is specified. NONE indicates that resource-level KMS encryption is not enabled. Memory V2 also supports PLATFORM_MANAGED and CUSTOMER_MANAGED. The available modes depend on the workspace and deployment capabilities.
   * 
   * @example
   * NONE
   */
  mode?: string;
  static names(): { [key: string]: string } {
    return {
      keyId: 'keyId',
      mode: 'mode',
    };
  }

  static types(): { [key: string]: any } {
    return {
      keyId: 'string',
      mode: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CreateMemoryStoreRequestBody extends $dara.Model {
  /**
   * @remarks
   * The description of the memory store. The description can be up to 1,024 characters in length.
   * 
   * @example
   * Saves long-term user preferences
   */
  description?: string;
  /**
   * @remarks
   * The encryption mode selected when creating the memory store. If encryption is omitted, the default value is NONE, which means Key Management Service (KMS) encryption is not enabled for the memory store.
   */
  encryption?: CreateMemoryStoreRequestBodyEncryption;
  /**
   * @remarks
   * The custom extraction instructions. The instructions can be up to 4,096 characters in length.
   * 
   * @example
   * Extract only long-term preferences explicitly expressed by the user
   */
  extractInstructions?: string;
  /**
   * @remarks
   * The name of the memory store. The name must be 1 to 64 characters in length and can contain only lowercase letters, digits, and hyphens (-). The name cannot be modified after creation.
   * 
   * This parameter is required.
   * 
   * @example
   * customer-memory
   */
  memoryStoreName?: string;
  static names(): { [key: string]: string } {
    return {
      description: 'description',
      encryption: 'encryption',
      extractInstructions: 'extractInstructions',
      memoryStoreName: 'memoryStoreName',
    };
  }

  static types(): { [key: string]: any } {
    return {
      description: 'string',
      encryption: CreateMemoryStoreRequestBodyEncryption,
      extractInstructions: 'string',
      memoryStoreName: 'string',
    };
  }

  validate() {
    if(this.encryption && typeof (this.encryption as any).validate === 'function') {
      (this.encryption as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CreateMemoryStoreRequest extends $dara.Model {
  /**
   * @remarks
   * The request to create a memory store.
   * 
   * This parameter is required.
   */
  body?: CreateMemoryStoreRequestBody;
  /**
   * @remarks
   * The client request token.
   * 
   * @example
   * memory-store-create-20260909-001
   */
  clientToken?: string;
  static names(): { [key: string]: string } {
    return {
      body: 'body',
      clientToken: 'clientToken',
    };
  }

  static types(): { [key: string]: any } {
    return {
      body: CreateMemoryStoreRequestBody,
      clientToken: 'string',
    };
  }

  validate() {
    if(this.body && typeof (this.body as any).validate === 'function') {
      (this.body as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

