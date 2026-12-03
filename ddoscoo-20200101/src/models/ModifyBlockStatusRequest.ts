// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ModifyBlockStatusRequest extends $dara.Model {
  /**
   * @remarks
   * The blocking duration. Valid values: **15** to **43200**. Unit: minutes.
   * 
   * > This parameter is required when **Status** is set to **do**, which indicates that near-origin traffic diversion is enabled.
   * 
   * @example
   * 60
   */
  duration?: number;
  /**
   * @remarks
   * The ID of the Anti-DDoS Pro and Anti-DDoS Premium instance in the Chinese mainland.
   * 
   * > You can call the [DescribeInstanceIds](https://help.aliyun.com/document_detail/157459.html) operation to query the IDs of all Anti-DDoS Pro and Anti-DDoS Premium instances.
   * 
   * This parameter is required.
   * 
   * @example
   * ddoscoo-cn-mp91j1ao****
   */
  instanceId?: string;
  /**
   * @remarks
   * The list of lines to block.
   * 
   * This parameter is required.
   */
  lines?: string[];
  /**
   * @remarks
   * Specifies the status of near-origin traffic diversion. Valid values:
   * 
   * - **do**: enables near-origin traffic diversion.
   * - **undo**: disables near-origin traffic diversion.
   * 
   * This parameter is required.
   * 
   * @example
   * do
   */
  status?: string;
  static names(): { [key: string]: string } {
    return {
      duration: 'Duration',
      instanceId: 'InstanceId',
      lines: 'Lines',
      status: 'Status',
    };
  }

  static types(): { [key: string]: any } {
    return {
      duration: 'number',
      instanceId: 'string',
      lines: { 'type': 'array', 'itemType': 'string' },
      status: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.lines)) {
      $dara.Model.validateArray(this.lines);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

