// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateRcaTaskRequest extends $dara.Model {
  /**
   * @remarks
   * alertRuleId
   * 
   * @example
   * 12345
   */
  alertRuleId?: string;
  /**
   * @remarks
   * The name of the digital employee corresponding to `threadId`.
   * 
   * This parameter is required.
   * 
   * @example
   * apsara-ops
   */
  digitalEmployeeName?: string;
  /**
   * @remarks
   * incidentUuid
   * 
   * @example
   * incident-xxx
   */
  incidentUuid?: string;
  /**
   * @remarks
   * The region ID of the root cause analysis task. When initiating analysis by alert, the operation queries alert rules in this region.
   * 
   * This parameter is required.
   * 
   * @example
   * cn-hangzhou
   */
  rcaRegionId?: string;
  /**
   * @remarks
   * The ID of the digital employee conversation. Initiate a digital employee conversation first, and then pass the obtained conversation ID to this operation.
   * 
   * This parameter is required.
   * 
   * @example
   * thread-k8m3p2-6r0sq4bv1dz9c
   */
  threadId?: string;
  /**
   * @remarks
   * transId
   * 
   * @example
   * trans-xxx
   */
  transId?: string;
  /**
   * @remarks
   * The name of the CloudMonitor workspace where the event or alert rule resides.
   * 
   * This parameter is required.
   * 
   * @example
   * ws-rca-demo
   */
  workspace?: string;
  static names(): { [key: string]: string } {
    return {
      alertRuleId: 'alertRuleId',
      digitalEmployeeName: 'digitalEmployeeName',
      incidentUuid: 'incidentUuid',
      rcaRegionId: 'rcaRegionId',
      threadId: 'threadId',
      transId: 'transId',
      workspace: 'workspace',
    };
  }

  static types(): { [key: string]: any } {
    return {
      alertRuleId: 'string',
      digitalEmployeeName: 'string',
      incidentUuid: 'string',
      rcaRegionId: 'string',
      threadId: 'string',
      transId: 'string',
      workspace: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

