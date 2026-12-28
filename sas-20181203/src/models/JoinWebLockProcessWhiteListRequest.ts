// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class JoinWebLockProcessWhiteListRequest extends $dara.Model {
  /**
   * @remarks
   * The list of process paths.
   * 
   * This parameter is required. If it is not provided, the service returns HTTP 400, error code -101, and the error message "illegal parameter, param is processPath".
   * 
   * Note: The required flag in the schema is set to false, which is inconsistent with the actual behavior. You must provide this parameter when you call the operation.
   */
  processPaths?: string[];
  /**
   * @remarks
   * The ID of the member accounts in the resource folder (Alibaba Cloud account).
   * >You can invoke the [DescribeMonitorAccounts](~~DescribeMonitorAccounts~~) operation to obtain this parameter.
   * 
   * @example
   * 127608589417****
   */
  resourceDirectoryAccountId?: number;
  /**
   * @remarks
   * The UUIDs of the servers to be added to the tamper-proofing process whitelist. Separate multiple UUIDs with commas (,).
   * 
   * This parameter is required. If it is not provided, the service returns HTTP 400, error code -101, and the error message "illegal parameter, param is uuids".
   * 
   * Note: The required flag in the schema is set to false, which is inconsistent with the actual behavior. You must provide this parameter when you call the operation.
   * 
   * @example
   * 0c1714dc-f7a3-4265-8364-7aa3fce8****,1cc45e7d-7698-4b2c-89d8-e8cba407****
   */
  uuids?: string;
  static names(): { [key: string]: string } {
    return {
      processPaths: 'ProcessPaths',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
      uuids: 'Uuids',
    };
  }

  static types(): { [key: string]: any } {
    return {
      processPaths: { 'type': 'array', 'itemType': 'string' },
      resourceDirectoryAccountId: 'number',
      uuids: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.processPaths)) {
      $dara.Model.validateArray(this.processPaths);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

