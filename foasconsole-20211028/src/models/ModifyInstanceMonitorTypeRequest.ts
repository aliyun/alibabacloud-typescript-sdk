// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ModifyInstanceMonitorTypeRequest extends $dara.Model {
  /**
   * @remarks
   * The workspace ID.
   * 
   * @example
   * f-cn-wwo36qj****
   */
  instanceId?: string;
  /**
   * @remarks
   * The monitoring and alerting feature type.
   * 
   * @example
   * ARMS
   */
  monitorType?: string;
  /**
   * @remarks
   * The region ID of the workspace.
   * 
   * @example
   * cn-hangzhou
   */
  regionId?: string;
  /**
   * @remarks
   * The Alibaba Cloud account ID.
   * 
   * @example
   * 123456789012****
   */
  uid?: string;
  static names(): { [key: string]: string } {
    return {
      instanceId: 'InstanceId',
      monitorType: 'MonitorType',
      regionId: 'RegionId',
      uid: 'Uid',
    };
  }

  static types(): { [key: string]: any } {
    return {
      instanceId: 'string',
      monitorType: 'string',
      regionId: 'string',
      uid: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

