// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateAsyncTaskRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the resource group to which the Anti-DDoS Pro or Anti-DDoS Premium instance belongs in Resource Management. If this parameter is empty, the instance belongs to the default resource group.
   * 
   * @example
   * default
   */
  resourceGroupId?: string;
  /**
   * @remarks
   * The task parameter information. The value is a JSON-formatted string. The required task parameters vary based on the value of **TaskType**.
   * 
   * If **TaskType** is set to **1**, **3**, **4**, **5**, or **6**, the task parameters use the following structure:
   * - **instanceId**: String type. Required. The ID of the Anti-DDoS Pro or Anti-DDoS Premium instance.
   * 
   * If **TaskType** is set to **2**, the task parameters use the following structure:
   * - **domain**: String type. Optional. The domain name of the website. If this parameter is not specified, the forwarding rules of all websites are exported.
   * 
   * This parameter is required.
   * 
   * @example
   * {"instanceId": "ddoscoo-cn-mp91j1ao****"}
   */
  taskParams?: string;
  /**
   * @remarks
   * The type of the export task to create. Valid values:
   * 
   * - **1**: Layer 4 export task. Exports port forwarding rules of the Anti-DDoS Pro or Anti-DDoS Premium instance.
   * - **2**: Layer 7 export task. Exports website forwarding rules.
   * - **3**: Session persistence and health check export task. Exports session persistence and health check configurations of the Anti-DDoS Pro or Anti-DDoS Premium instance.
   * - **4**: DDoS mitigation policy export task. Exports DDoS mitigation policy configurations of the Anti-DDoS Pro or Anti-DDoS Premium instance.
   * - **5**: Blacklist (destination IP address-based) download task. Exports blacklisted IP addresses for the Anti-DDoS Pro or Anti-DDoS Premium instance.
   * - **6**: Whitelist (destination IP address-based) download task. Exports whitelisted IP addresses for the Anti-DDoS Pro or Anti-DDoS Premium instance.
   * 
   * This parameter is required.
   * 
   * @example
   * 5
   */
  taskType?: number;
  static names(): { [key: string]: string } {
    return {
      resourceGroupId: 'ResourceGroupId',
      taskParams: 'TaskParams',
      taskType: 'TaskType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      resourceGroupId: 'string',
      taskParams: 'string',
      taskType: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

