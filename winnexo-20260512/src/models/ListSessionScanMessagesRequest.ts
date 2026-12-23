// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListSessionScanMessagesRequest extends $dara.Model {
  /**
   * @remarks
   * The platform application token issued by the console. If specified, the operation is executed as the user identified by opsUserId or opsUserCode.
   * 
   * @example
   * wn_app_xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
   */
  appToken?: string;
  /**
   * @remarks
   * The pagination cursor for unaccepted turns. Set this parameter to the nextBeforeFailedGenerationId value returned from the previous page. Omit this parameter for the first query.
   * 
   * @example
   * gen-03
   */
  beforeFailedGenerationId?: string;
  /**
   * @remarks
   * The pagination cursor for messages. Set this parameter to the nextBeforeMessageId value returned from the previous page. Omit this parameter for the first query.
   * 
   * @example
   * msg-21
   */
  beforeMessageId?: string;
  /**
   * @remarks
   * The proxy user identifier value, which corresponds to the identifier configured in the application credentials, such as winnexo_uid, source_uid, or user attribute code. You must specify either this parameter or opsUserId. If both are specified, opsUserId takes precedence.
   * 
   * @example
   * alice
   */
  opsUserCode?: string;
  /**
   * @remarks
   * The proxy user identifier value, which corresponds to the identifier configured in the application credentials, such as winnexo_uid, source_uid, or user attribute code. You must specify either this parameter or opsUserCode. If both are specified, opsUserId takes precedence.
   * 
   * @example
   * 10001
   */
  opsUserId?: string;
  /**
   * @remarks
   * The number of entries per page. Valid values: 1 to 100. Default value: 20.
   * 
   * @example
   * 20
   */
  pageSize?: number;
  /**
   * @remarks
   * The execution ID of a scan, which is returned by the run operation or the execution record list.
   * 
   * This parameter is required.
   * 
   * @example
   * SCAN-20261214-0123456789ab
   */
  taskKey?: string;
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
      beforeFailedGenerationId: 'beforeFailedGenerationId',
      beforeMessageId: 'beforeMessageId',
      opsUserCode: 'opsUserCode',
      opsUserId: 'opsUserId',
      pageSize: 'pageSize',
      taskKey: 'taskKey',
      tenantId: 'tenantId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      appToken: 'string',
      beforeFailedGenerationId: 'string',
      beforeMessageId: 'string',
      opsUserCode: 'string',
      opsUserId: 'string',
      pageSize: 'number',
      taskKey: 'string',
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

