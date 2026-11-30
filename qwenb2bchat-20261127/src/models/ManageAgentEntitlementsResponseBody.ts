// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ManageAgentEntitlementsResponseBodyError extends $dara.Model {
  /**
   * @remarks
   * The error code for programmatic identification.
   * 
   * This parameter is required.
   * 
   * @example
   * INVALID_REQUEST
   */
  code?: string;
  /**
   * @remarks
   * The human-readable error message.
   * 
   * This parameter is required.
   * 
   * @example
   * invalid request
   */
  message?: string;
  /**
   * @remarks
   * The request correlation ID for troubleshooting.
   * 
   * This parameter is required.
   * 
   * @example
   * entitlement-query-001
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      code: 'code',
      message: 'message',
      requestId: 'requestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'string',
      message: 'string',
      requestId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ManageAgentEntitlementsResponseBody extends $dara.Model {
  /**
   * @remarks
   * The current entitlement edition. A value of `NONE` indicates that no edition is currently assigned.
   * 
   * This parameter is required.
   * 
   * @example
   * BASIC
   */
  edition?: string;
  /**
   * @remarks
   * Indicates whether the current entitlement is available.
   * 
   * This parameter is required.
   * 
   * @example
   * true
   */
  effective?: boolean;
  /**
   * @remarks
   * The error details returned upon failure, including the error code, message, and request correlation ID.
   */
  error?: ManageAgentEntitlementsResponseBodyError;
  /**
   * @remarks
   * The current entitlement status.
   * 
   * This parameter is required.
   * 
   * @example
   * ACTIVE
   */
  status?: string;
  static names(): { [key: string]: string } {
    return {
      edition: 'edition',
      effective: 'effective',
      error: 'error',
      status: 'status',
    };
  }

  static types(): { [key: string]: any } {
    return {
      edition: 'string',
      effective: 'boolean',
      error: ManageAgentEntitlementsResponseBodyError,
      status: 'string',
    };
  }

  validate() {
    if(this.error && typeof (this.error as any).validate === 'function') {
      (this.error as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

