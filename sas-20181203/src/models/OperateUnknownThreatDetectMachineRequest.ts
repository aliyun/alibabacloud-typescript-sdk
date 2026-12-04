// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class OperateUnknownThreatDetectMachineRequest extends $dara.Model {
  /**
   * @remarks
   * The operation type. Valid values:
   * - **restart_study**: Restarts learning.
   * - **increment_study**: Performs incremental learning.
   * - **change_status**: Changes the status.
   * 
   * This parameter is required. If it is not provided, the service returns InvalidOperateType (HTTP 400) with the error message "operateType must not be null!".
   * 
   * @example
   * restart_study
   */
  operateType?: string;
  /**
   * @remarks
   * The target status. Valid values:
   * - **monitoring**: Alerting.
   * - **blocking**: Blocking.
   * 
   * @example
   * monitoring
   */
  status?: string;
  /**
   * @remarks
   * The list of server UUIDs.
   * 
   * This parameter is required. If it is not provided, the service returns InvalidUuid (HTTP 400) with the error message "uuid must not be null!".
   * 
   * The UUIDs must belong to registered server assets under the current account. You can obtain the UUIDs by calling the DescribeCloudCenterInstances operation. The assets must be connected to intelligent behavior analytics (unknown threat detection). The server verifies that each UUID has a corresponding server record under the current account. You cannot perform operations on assets that are not connected.
   */
  uuidList?: string[];
  static names(): { [key: string]: string } {
    return {
      operateType: 'OperateType',
      status: 'Status',
      uuidList: 'UuidList',
    };
  }

  static types(): { [key: string]: any } {
    return {
      operateType: 'string',
      status: 'string',
      uuidList: { 'type': 'array', 'itemType': 'string' },
    };
  }

  validate() {
    if(Array.isArray(this.uuidList)) {
      $dara.Model.validateArray(this.uuidList);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

