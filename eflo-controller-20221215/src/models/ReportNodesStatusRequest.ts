// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ReportNodesStatusRequest extends $dara.Model {
  /**
   * @remarks
   * The description.
   * 
   * @example
   * dwd_mysql_lingwan_faxing_login_di
   */
  description?: string;
  /**
   * @remarks
   * The end time of the node exception. Specify the time in the ISO 8601 standard with the time zone. The format is yyyy-MM-ddTHH:mm:ss+0800.
   * 
   * @example
   * 2024-07-10T10:17:06
   */
  endTime?: string;
  /**
   * @remarks
   * The category of the exception. This parameter is required when Reason is set to HardwareError. Valid values:</br>
   * - hardware-cpu-error: CPU failure.</br>
   * - hardware-gpu-error: GPU failure.</br>
   * - hardware-motherboard-error: Motherboard failure.</br>
   * - hardware-mem-error: Memory failure.</br>
   * - hardware-power-error: Power supply failure.</br>
   * - hardware-disk-error: Disk failure.
   * - hardware-networkcard-error: NIC failure.</br>
   * - hardware-fan-error: Fan failure.</br>
   * - hardware-cable-error: Network cable failure.</br>
   * - others: Others.
   * 
   * @example
   * hardware-disk-error
   */
  issueCategory?: string;
  /**
   * @remarks
   * The list of nodes.
   */
  nodes?: string[];
  /**
   * @remarks
   * The impact of the exception on the Lingjun node. Valid values:
   * - HardwareError: A hardware exception occurs.
   * - SoftwareError: A software exception occurs.
   * - NetworkError: A network exception occurs.
   * - Others: Other exceptions. If none of the preceding impact types apply, set Reason to Others and provide more information in Description.
   * 
   * @example
   * SoftwareError
   */
  reason?: string;
  /**
   * @remarks
   * The start time of the node exception. Specify the time in the ISO 8601 standard with the time zone. The format is yyyy-MM-ddTHH:mm:ss+0800. Note: This parameter is actually required. If it is not provided, the API returns a 400 InvalidParameter (field required) error.
   * 
   * @example
   * 2024-09-22T16:00:00Z
   */
  startTime?: string;
  static names(): { [key: string]: string } {
    return {
      description: 'Description',
      endTime: 'EndTime',
      issueCategory: 'IssueCategory',
      nodes: 'Nodes',
      reason: 'Reason',
      startTime: 'StartTime',
    };
  }

  static types(): { [key: string]: any } {
    return {
      description: 'string',
      endTime: 'string',
      issueCategory: 'string',
      nodes: { 'type': 'array', 'itemType': 'string' },
      reason: 'string',
      startTime: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.nodes)) {
      $dara.Model.validateArray(this.nodes);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

