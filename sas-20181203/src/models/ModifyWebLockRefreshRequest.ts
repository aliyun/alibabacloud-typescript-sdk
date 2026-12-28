// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ModifyWebLockRefreshRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the member account in the resource directory (Alibaba Cloud account).
   * > You can call the [DescribeMonitorAccounts](~~DescribeMonitorAccounts~~) operation to obtain this parameter.
   * 
   * @example
   * 127608589417****
   */
  resourceDirectoryAccountId?: number;
  /**
   * @remarks
   * The UUID of the server for which you want to refresh the web tamper-proofing configuration.
   * 
   * > You can call the [DescribeWebLockBindList](~~DescribeWebLockBindList~~) operation to query the list of servers that are configured with web tamper-proofing.
   * 
   * This parameter is required. If this parameter is not specified, the service returns an HTTP 500 InternalError.
   * 
   * @example
   * 55c0f41b-3093-47a7-8eae-02d3a584****
   */
  uuid?: string;
  static names(): { [key: string]: string } {
    return {
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
      uuid: 'Uuid',
    };
  }

  static types(): { [key: string]: any } {
    return {
      resourceDirectoryAccountId: 'number',
      uuid: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

