// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DeleteMonitoringAgentProcessRequest extends $dara.Model {
  /**
   * @remarks
   * The instance ID.
   * 
   * This parameter is required.
   * 
   * @example
   * i-KpVny6l****
   */
  instanceId?: string;
  /**
   * @remarks
   * The process ID.
   * 
   * > You must specify either `ProcessId` or `ProcessName`. Obtain the ProcessId from the returned records of DescribeMonitoringAgentProcesses for the target InstanceId. Do not guess based on the operating system process name or records from other hosts.
   * 
   * @example
   * 123****
   */
  processId?: string;
  /**
   * @remarks
   * The process name.
   * 
   * > You must specify either `ProcessId` or `ProcessName`. Obtain the ProcessName from the returned records of DescribeMonitoringAgentProcesses for the target InstanceId. Do not guess based on the operating system process name or records from other hosts.
   * 
   * @example
   * http
   */
  processName?: string;
  regionId?: string;
  static names(): { [key: string]: string } {
    return {
      instanceId: 'InstanceId',
      processId: 'ProcessId',
      processName: 'ProcessName',
      regionId: 'RegionId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      instanceId: 'string',
      processId: 'string',
      processName: 'string',
      regionId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

