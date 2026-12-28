// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetModuleTrialAuthInfoResponseBodyDataTrialRecordList extends $dara.Model {
  /**
   * @remarks
   * The authorized quota.
   * 
   * @example
   * 100
   */
  authLimit?: number;
  /**
   * @remarks
   * The list of authorized quotas. This parameter is valid only when ModuleCode is set to cloudSiem. The values represent the log storage capacity (GB) and the log ingestion traffic (GB/day) for threat analysis and response, respectively.
   * 
   * @example
   * [100,1]
   */
  authLimitList?: string;
  /**
   * @remarks
   * The end time of the trial.
   * 
   * @example
   * 1679760000000
   */
  gmtEnd?: number;
  /**
   * @remarks
   * The start time of the trial.
   * 
   * @example
   * 1669824000000
   */
  gmtStart?: number;
  /**
   * @remarks
   * The module code. Valid values:
   * - **vulFix**: vulnerability fixing
   * - **cloudSiem**: threat analysis and response
   * 
   * @example
   * vulFix
   */
  moduleCode?: string;
  /**
   * @remarks
   * The trial status. Valid values:
   * - **1**: in trial
   * - **0**: trial ended
   * 
   * @example
   * 1
   */
  status?: number;
  static names(): { [key: string]: string } {
    return {
      authLimit: 'AuthLimit',
      authLimitList: 'AuthLimitList',
      gmtEnd: 'GmtEnd',
      gmtStart: 'GmtStart',
      moduleCode: 'ModuleCode',
      status: 'Status',
    };
  }

  static types(): { [key: string]: any } {
    return {
      authLimit: 'number',
      authLimitList: 'string',
      gmtEnd: 'number',
      gmtStart: 'number',
      moduleCode: 'string',
      status: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetModuleTrialAuthInfoResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * Indicates whether the user is eligible for a trial. Valid values:
   * - **true**: eligible
   * - **false**: not eligible
   */
  canTry?: boolean;
  /**
   * @remarks
   * The module code. Valid values:
   * - **vulFix**: vulnerability fixing
   * - **cloudSiem**: threat analysis and response
   * 
   * @example
   * vulFix
   */
  moduleCode?: string;
  /**
   * @remarks
   * The trial records.
   */
  trialRecordList?: GetModuleTrialAuthInfoResponseBodyDataTrialRecordList[];
  static names(): { [key: string]: string } {
    return {
      canTry: 'CanTry',
      moduleCode: 'ModuleCode',
      trialRecordList: 'TrialRecordList',
    };
  }

  static types(): { [key: string]: any } {
    return {
      canTry: 'boolean',
      moduleCode: 'string',
      trialRecordList: { 'type': 'array', 'itemType': GetModuleTrialAuthInfoResponseBodyDataTrialRecordList },
    };
  }

  validate() {
    if(Array.isArray(this.trialRecordList)) {
      $dara.Model.validateArray(this.trialRecordList);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetModuleTrialAuthInfoResponseBody extends $dara.Model {
  /**
   * @remarks
   * The returned data.
   */
  data?: GetModuleTrialAuthInfoResponseBodyData;
  /**
   * @remarks
   * The ID of the request.
   * 
   * @example
   * F8B6F758-BCD4-597A-8A2C-DA5A552C****
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      data: 'Data',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      data: GetModuleTrialAuthInfoResponseBodyData,
      requestId: 'string',
    };
  }

  validate() {
    if(this.data && typeof (this.data as any).validate === 'function') {
      (this.data as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

