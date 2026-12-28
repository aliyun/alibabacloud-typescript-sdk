// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetServerlessAuthSummaryResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * Specifies whether automatic binding is enabled. Valid values:
   * 
   * - **0**: Disabled.
   * - **1**: Enabled.
   * 
   * @example
   * 1
   */
  autoBind?: number;
  /**
   * @remarks
   * Specifies whether pre-bound asset configurations exist. Pre-binding refers to the asset binding configurations selected in advance during purchase. Valid values:
   * - **0**: Does not exist.
   * - **1**: Exists.
   * 
   * @example
   * true
   */
  hasPreBindSetting?: boolean;
  /**
   * @remarks
   * Specifies whether the instance is a pay-as-you-go instance. Valid values:
   * 
   * - **true**: Yes.
   * - **false**: No.
   * 
   * @example
   * true
   */
  isPostPaid?: boolean;
  /**
   * @remarks
   * The pay-as-you-go status of Serverless. Valid values:
   * - **true**: Active.
   * - **false**: Inactive.
   * 
   * @example
   * true
   */
  isServerlessPostPaidValid?: boolean;
  /**
   * @remarks
   * The pay-as-you-go module switch. Valid values:
   * 
   * - **VUL**: Vulnerability fixing module.
   * - **CSPM**: Cloud Security Posture Management (CSPM) module.
   * - **AGENTLESS**: Agentless detection module.
   * - **SERVERLESS**: Serverless security module.
   * - **CTDR**: Cloud Threat Detection and Response (CTDR) module.
   * 
   * @example
   * SERVERLESS
   */
  postPaidModuleSwitch?: string;
  /**
   * @remarks
   * The time when the pay-as-you-go billing method was activated. Unit: milliseconds.
   * 
   * @example
   * 1655432638000
   */
  postPaidOpenTime?: number;
  /**
   * @remarks
   * The pay-as-you-go instance status. Valid values:
   * - **1**: Active.
   * - **2**: Stopped due to overdue payment.
   * 
   * @example
   * 1
   */
  postPaidStatus?: number;
  /**
   * @remarks
   * The pay-as-you-go instance ID.
   * 
   * @example
   * sas-postpay-**
   */
  postpaidInstanceId?: string;
  /**
   * @remarks
   * The region ID.
   * 
   * @example
   * cn-hangzhou
   */
  regionId?: string;
  /**
   * @remarks
   * The total number of bound applications.
   * 
   * @example
   * 10
   */
  totalBindAppCount?: number;
  /**
   * @remarks
   * The total number of bound cores.
   * 
   * @example
   * 1
   */
  totalBindCoreCount?: number;
  /**
   * @remarks
   * The total number of bound instances.
   * 
   * @example
   * 1
   */
  totalBindInstanceCount?: number;
  /**
   * @remarks
   * The total number of unbound applications.
   * 
   * @example
   * 1
   */
  totalUnBindAppCount?: number;
  /**
   * @remarks
   * The total number of unbound cores.
   * 
   * @example
   * 1
   */
  totalUnBindCoreCount?: number;
  /**
   * @remarks
   * The total number of unbound instances.
   * 
   * @example
   * 2
   */
  totalUnBindInstanceCount?: number;
  static names(): { [key: string]: string } {
    return {
      autoBind: 'AutoBind',
      hasPreBindSetting: 'HasPreBindSetting',
      isPostPaid: 'IsPostPaid',
      isServerlessPostPaidValid: 'IsServerlessPostPaidValid',
      postPaidModuleSwitch: 'PostPaidModuleSwitch',
      postPaidOpenTime: 'PostPaidOpenTime',
      postPaidStatus: 'PostPaidStatus',
      postpaidInstanceId: 'PostpaidInstanceId',
      regionId: 'RegionId',
      totalBindAppCount: 'TotalBindAppCount',
      totalBindCoreCount: 'TotalBindCoreCount',
      totalBindInstanceCount: 'TotalBindInstanceCount',
      totalUnBindAppCount: 'TotalUnBindAppCount',
      totalUnBindCoreCount: 'TotalUnBindCoreCount',
      totalUnBindInstanceCount: 'TotalUnBindInstanceCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      autoBind: 'number',
      hasPreBindSetting: 'boolean',
      isPostPaid: 'boolean',
      isServerlessPostPaidValid: 'boolean',
      postPaidModuleSwitch: 'string',
      postPaidOpenTime: 'number',
      postPaidStatus: 'number',
      postpaidInstanceId: 'string',
      regionId: 'string',
      totalBindAppCount: 'number',
      totalBindCoreCount: 'number',
      totalBindInstanceCount: 'number',
      totalUnBindAppCount: 'number',
      totalUnBindCoreCount: 'number',
      totalUnBindInstanceCount: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetServerlessAuthSummaryResponseBody extends $dara.Model {
  /**
   * @remarks
   * The returned data details.
   */
  data?: GetServerlessAuthSummaryResponseBodyData;
  /**
   * @remarks
   * The ID of the request.
   * 
   * @example
   * F8B6F758-BCD4-597A-8A2C-DA5A552C****
   */
  requestId?: string;
  /**
   * @remarks
   * Indicates whether the API call was successful. Valid values:
   * - **true**: Successful.
   * - **false**: Failed.
   * 
   * @example
   * true
   */
  success?: boolean;
  static names(): { [key: string]: string } {
    return {
      data: 'Data',
      requestId: 'RequestId',
      success: 'Success',
    };
  }

  static types(): { [key: string]: any } {
    return {
      data: GetServerlessAuthSummaryResponseBodyData,
      requestId: 'string',
      success: 'boolean',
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

