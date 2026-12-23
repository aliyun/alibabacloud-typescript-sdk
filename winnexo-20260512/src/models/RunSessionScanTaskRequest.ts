// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class RunSessionScanTaskRequest extends $dara.Model {
  /**
   * @remarks
   * The platform application token issued by the console. If specified, the scan is executed as the user specified by opsUserId or opsUserCode.
   * 
   * @example
   * wn_app_xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
   */
  appToken?: string;
  /**
   * @remarks
   * Specifies whether to confirm the upgrade of the data extraction scope for historical scans. Default value: false. The upgrade takes effect only after confirmation.
   * 
   * @example
   * false
   */
  confirmScopeChange?: boolean;
  /**
   * @remarks
   * The task definition ID, which is returned by the create or list task operation. The value must be a positive integer in string format.
   * 
   * This parameter is required.
   * 
   * @example
   * 1024
   */
  definitionId?: string;
  /**
   * @remarks
   * The proxy user identifier value, which corresponds to the identifier configured in the application credential, such as winnexo_uid, source_uid, or user attribute code. You must specify either this parameter or opsUserId. If both are specified, opsUserId takes precedence.
   * 
   * @example
   * alice
   */
  opsUserCode?: string;
  /**
   * @remarks
   * The proxy user identifier value, which corresponds to the identifier configured in the application credential, such as winnexo_uid, source_uid, or user attribute code. You must specify either this parameter or opsUserCode. If both are specified, opsUserId takes precedence.
   * 
   * @example
   * 10001
   */
  opsUserId?: string;
  /**
   * @remarks
   * The idempotency key for the submission. The value must be 1 to 128 characters in length. Use the original value for retries and a new value for new operations.
   * 
   * This parameter is required.
   * 
   * @example
   * b67af4b4-23e9-4384-8bb1-1199fd2b67c4
   */
  requestKey?: string;
  /**
   * @remarks
   * The tenant ID. This is a common parameter. If not specified, the default tenant of the caller is used.
   * 
   * @example
   * 10000
   */
  tenantId?: string;
  static names(): { [key: string]: string } {
    return {
      appToken: 'appToken',
      confirmScopeChange: 'confirmScopeChange',
      definitionId: 'definitionId',
      opsUserCode: 'opsUserCode',
      opsUserId: 'opsUserId',
      requestKey: 'requestKey',
      tenantId: 'tenantId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      appToken: 'string',
      confirmScopeChange: 'boolean',
      definitionId: 'string',
      opsUserCode: 'string',
      opsUserId: 'string',
      requestKey: 'string',
      tenantId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

