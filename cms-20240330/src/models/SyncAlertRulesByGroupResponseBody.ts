// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class SyncAlertRulesByGroupResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The unique identifier of the alert rule.
   * 
   * @example
   * 3b78c862-a4d9-4e68-9e05-1c6d8ef29837
   */
  alertRuleId?: string;
  /**
   * @remarks
   * The display name of the alert rule in the synchronization result.
   * 
   * @example
   * cpu-usage-high
   */
  displayName?: string;
  /**
   * @remarks
   * The enabling status of the alert rule after synchronization. A value of `true` indicates that the rule is enabled. A value of `false` indicates that the rule is disabled.
   */
  enabled?: boolean;
  /**
   * @remarks
   * The name of the group to which the alert rule belongs.
   * 
   * @example
   * demo-cpu
   */
  group?: string;
  /**
   * @remarks
   * The severity level of the alert rule. For example, `WARNING` indicates a warning alert.
   * 
   * @example
   * WARNING
   */
  level?: string;
  /**
   * @remarks
   * The status of the alert rule. The initial status of a newly created rule is `Ok`.
   * 
   * @example
   * Ok
   */
  status?: string;
  static names(): { [key: string]: string } {
    return {
      alertRuleId: 'alertRuleId',
      displayName: 'displayName',
      enabled: 'enabled',
      group: 'group',
      level: 'level',
      status: 'status',
    };
  }

  static types(): { [key: string]: any } {
    return {
      alertRuleId: 'string',
      displayName: 'string',
      enabled: 'boolean',
      group: 'string',
      level: 'string',
      status: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class SyncAlertRulesByGroupResponseBody extends $dara.Model {
  /**
   * @remarks
   * The list of alert rules that are created or updated in the current synchronization.
   */
  data?: SyncAlertRulesByGroupResponseBodyData[];
  /**
   * @remarks
   * Id of the request
   * 
   * @example
   * C9A183F2-8B73-4216-A6B3-5AD21F679B40
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      data: 'data',
      requestId: 'requestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      data: { 'type': 'array', 'itemType': SyncAlertRulesByGroupResponseBodyData },
      requestId: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.data)) {
      $dara.Model.validateArray(this.data);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

