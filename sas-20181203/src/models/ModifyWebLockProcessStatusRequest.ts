// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ModifyWebLockProcessStatusRequest extends $dara.Model {
  /**
   * @remarks
   * Specifies whether to simultaneously process servers that run the same process. Valid values:
   * - **0**: No.
   * - **1**: Yes.
   * 
   * @example
   * 1
   */
  dealAll?: number;
  /**
   * @remarks
   * The operation parameters passed when you set the status of tamper-proofing processes in batches. The parameters are passed in JSON format.
   * 
   * @example
   * [{"processPath":"/etc/test1","uuid":"0c1714dc-f7a3-4265-8364-7aa3fce8****"},{"processPath":"/etc/test2","uuid":"1cc45e7d-7698-4b2c-89d8-e8cba407****"}]
   */
  operateInfo?: string;
  /**
   * @remarks
   * The list of process paths.
   */
  processPath?: string[];
  /**
   * @remarks
   * The ID of the member account in the resource directory (Alibaba Cloud account).
   * > You can invoke the [DescribeMonitorAccounts](~~DescribeMonitorAccounts~~) operation to obtain this parameter.
   * 
   * @example
   * 127608589417****
   */
  resourceDirectoryAccountId?: number;
  /**
   * @remarks
   * The status of the tamper-proofing process. Valid values:
   * - **0**: Remove from the whitelist.
   * - **1**: Add to the whitelist.
   * 
   * @example
   * 1
   */
  status?: number;
  /**
   * @remarks
   * The UUID of the server for which you want to set the tamper-proofing process status. This parameter is required. If this parameter is not provided, the service returns HTTP 400, error code -101, and the error message "illegal parameter, param is uuid".
   * 
   * @example
   * bc8510e7-7327-4030-b75c-956e434d****
   */
  uuid?: string;
  static names(): { [key: string]: string } {
    return {
      dealAll: 'DealAll',
      operateInfo: 'OperateInfo',
      processPath: 'ProcessPath',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
      status: 'Status',
      uuid: 'Uuid',
    };
  }

  static types(): { [key: string]: any } {
    return {
      dealAll: 'number',
      operateInfo: 'string',
      processPath: { 'type': 'array', 'itemType': 'string' },
      resourceDirectoryAccountId: 'number',
      status: 'number',
      uuid: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.processPath)) {
      $dara.Model.validateArray(this.processPath);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

