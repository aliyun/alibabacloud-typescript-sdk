// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetMetaAgentTrialPurchaseStatusResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * Indicates whether a trial package has been purchased, including expired and discontinued records.
   * 
   * @example
   * true
   */
  hasPurchasedTrialPackage?: boolean;
  /**
   * @remarks
   * Indicates whether to remind associated instances to perform asset inventory. The value is true if a trial package has been purchased and the current tenant has no instances with a successful inventory.
   * 
   * @example
   * false
   */
  shouldShowInventoryReminder?: boolean;
  static names(): { [key: string]: string } {
    return {
      hasPurchasedTrialPackage: 'HasPurchasedTrialPackage',
      shouldShowInventoryReminder: 'ShouldShowInventoryReminder',
    };
  }

  static types(): { [key: string]: any } {
    return {
      hasPurchasedTrialPackage: 'boolean',
      shouldShowInventoryReminder: 'boolean',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetMetaAgentTrialPurchaseStatusResponseBody extends $dara.Model {
  /**
   * @remarks
   * The historical purchase status of the trial package for the current Alibaba Cloud account, including expired and discontinued records. This does not indicate that the current entitlements are valid.
   */
  data?: GetMetaAgentTrialPurchaseStatusResponseBodyData;
  /**
   * @remarks
   * The error code.
   * 
   * @example
   * UnknownError
   */
  errorCode?: string;
  /**
   * @remarks
   * The error message.
   * 
   * @example
   * UnknownError
   */
  errorMessage?: string;
  /**
   * @remarks
   * Id of the request
   * 
   * @example
   * 0C1CB646-1DE4-4AD0-B4A4-7D47DD52E931
   */
  requestId?: string;
  /**
   * @remarks
   * Indicates whether the request is successful. Valid values:
   * - **true**: The request is successful.
   * - **false**: The request fails.
   * 
   * @example
   * true
   */
  success?: boolean;
  static names(): { [key: string]: string } {
    return {
      data: 'Data',
      errorCode: 'ErrorCode',
      errorMessage: 'ErrorMessage',
      requestId: 'RequestId',
      success: 'Success',
    };
  }

  static types(): { [key: string]: any } {
    return {
      data: GetMetaAgentTrialPurchaseStatusResponseBodyData,
      errorCode: 'string',
      errorMessage: 'string',
      requestId: 'string',
      success: 'boolean',
    };
  }

  validate() {
    if(this.data && typeof (this.data as any).validate === 'function') {
      (this.data as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

