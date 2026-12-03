// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class OperateUnknownThreatDetectMachineRequest extends $dara.Model {
  /**
   * @remarks
   * The operation type. Valid values:
   * - **restart_study**: Restarts learning.
   * - **increment_study**: Performs incremental learning.
   * - **change_status**: Modifies the status.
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

