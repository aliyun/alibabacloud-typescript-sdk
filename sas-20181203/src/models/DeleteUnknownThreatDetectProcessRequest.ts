// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DeleteUnknownThreatDetectProcessRequest extends $dara.Model {
  /**
   * @remarks
   * The list of process IDs. This parameter is required. If it is not provided, the service returns an InvalidId fault (HTTP 400), and the error message is Id must not be null idList must not be null!
   */
  processIdList?: string[];
  /**
   * @remarks
   * The ID of the member accounts in the resource folder (Alibaba Cloud account). You can invoke the [DescribeMonitorAccounts](~~DescribeMonitorAccounts~~) operation to obtain this parameter.
   * 
   * @example
   * 127608589417****
   */
  resourceDirectoryAccountId?: number;
  static names(): { [key: string]: string } {
    return {
      processIdList: 'ProcessIdList',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      processIdList: { 'type': 'array', 'itemType': 'string' },
      resourceDirectoryAccountId: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.processIdList)) {
      $dara.Model.validateArray(this.processIdList);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

