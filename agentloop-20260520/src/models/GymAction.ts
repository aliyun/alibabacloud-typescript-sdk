// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GymAction extends $dara.Model {
  /**
   * @remarks
   * The action type name, such as smoke.
   * 
   * @example
   * smoke
   */
  action?: string;
  /**
   * @remarks
   * The reason for the action failure. This field is omitted when the action is not in a failed state.
   * 
   * @example
   * No trace found for the sample
   */
  failureReason?: string;
  /**
   * @remarks
   * The input parameters for the action. Sensitive information is filtered out. This field is optional and is omitted in ListGyms responses or when no parameters are provided.
   * 
   * @example
   * {"force":false}
   */
  params?: { [key: string]: any };
  /**
   * @remarks
   * The extended results related to the action, such as verifiedAt and traceVerified for smoke. This field is omitted in ListGyms responses or when no results are available.
   * 
   * @example
   * {"verifiedAt":"2026-11-30T08:45:00Z","traceVerified":true}
   */
  result?: { [key: string]: any };
  /**
   * @remarks
   * The action status. For example, for smoke, valid values are unverified, running, passed, or failed.
   * 
   * @example
   * passed
   */
  status?: string;
  /**
   * @remarks
   * The trigger ID of the latest action. This field is omitted during automatic runtime promotion.
   * 
   * @example
   * smoke-001
   */
  triggerId?: string;
  /**
   * @remarks
   * The last update time of the action status in ISO 8601 format. This field is omitted if the action has not been executed or has no timestamp.
   * 
   * @example
   * 2026-11-30T08:45:00Z
   */
  updateTime?: string;
  static names(): { [key: string]: string } {
    return {
      action: 'action',
      failureReason: 'failureReason',
      params: 'params',
      result: 'result',
      status: 'status',
      triggerId: 'triggerId',
      updateTime: 'updateTime',
    };
  }

  static types(): { [key: string]: any } {
    return {
      action: 'string',
      failureReason: 'string',
      params: { 'type': 'map', 'keyType': 'string', 'valueType': 'any' },
      result: { 'type': 'map', 'keyType': 'string', 'valueType': 'any' },
      status: 'string',
      triggerId: 'string',
      updateTime: 'string',
    };
  }

  validate() {
    if(this.params) {
      $dara.Model.validateMap(this.params);
    }
    if(this.result) {
      $dara.Model.validateMap(this.result);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

