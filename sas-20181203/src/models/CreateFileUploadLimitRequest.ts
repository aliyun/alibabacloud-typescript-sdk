// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateFileUploadLimitRequest extends $dara.Model {
  /**
   * @remarks
   * Sets the QPS limit threshold for client file uploads. Valid values: 100 to 10000.
   * 
   * This parameter is required.
   * 
   * @example
   * 100
   */
  limit?: number;
  /**
   * @remarks
   * The ID of the member accounts in the resource folder (Alibaba Cloud account). You can invoke the [DescribeMonitorAccounts](~~DescribeMonitorAccounts~~) operation to retrieve this parameter.
   * 
   * @example
   * 1766185894104675
   */
  resourceDirectoryAccountId?: number;
  static names(): { [key: string]: string } {
    return {
      limit: 'Limit',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      limit: 'number',
      resourceDirectoryAccountId: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

