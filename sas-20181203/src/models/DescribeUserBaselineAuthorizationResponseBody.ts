// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeUserBaselineAuthorizationResponseBodyUserBaselineAuthorization extends $dara.Model {
  /**
   * @remarks
   * The authorization status for cloud platform configuration checks. Valid values:
   * - **0**: Authorization disabled. You cannot use the cloud platform configuration check feature when authorization is disabled.
   * - **1**: Authorization enabled. You can use the cloud platform configuration check feature only when authorization is enabled.
   * 
   * @example
   * 1
   */
  status?: number;
  static names(): { [key: string]: string } {
    return {
      status: 'Status',
    };
  }

  static types(): { [key: string]: any } {
    return {
      status: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeUserBaselineAuthorizationResponseBody extends $dara.Model {
  /**
   * @remarks
   * The ID of the request.
   * 
   * @example
   * 0AF20EB0-EBBC-4B94-9B84-F3BAFAC53EDE
   */
  requestId?: string;
  /**
   * @remarks
   * The authorization information for cloud baseline configuration checks.
   */
  userBaselineAuthorization?: DescribeUserBaselineAuthorizationResponseBodyUserBaselineAuthorization;
  static names(): { [key: string]: string } {
    return {
      requestId: 'RequestId',
      userBaselineAuthorization: 'UserBaselineAuthorization',
    };
  }

  static types(): { [key: string]: any } {
    return {
      requestId: 'string',
      userBaselineAuthorization: DescribeUserBaselineAuthorizationResponseBodyUserBaselineAuthorization,
    };
  }

  validate() {
    if(this.userBaselineAuthorization && typeof (this.userBaselineAuthorization as any).validate === 'function') {
      (this.userBaselineAuthorization as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

