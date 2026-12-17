// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeAutoFixConfigResponseBodyDataRules extends $dara.Model {
  /**
   * @remarks
   * The alias of the vulnerability.
   * 
   * @example
   * RHSA-2022:0274-Important: polkit pkexec Local Privilege Escalation Vulnerability(CVE-2021-4034)
   */
  aliasName?: string;
  /**
   * @remarks
   * The name of the vulnerability.
   * 
   * @example
   * anolisos:8.4:ANSA-2022:0001
   */
  name?: string;
  /**
   * @remarks
   * The type of the vulnerability. Valid values:
   * - **cve**: Linux software vulnerability
   * - **sys**: Windows system vulnerability
   * 
   * @example
   * cve
   */
  type?: string;
  static names(): { [key: string]: string } {
    return {
      aliasName: 'AliasName',
      name: 'Name',
      type: 'Type',
    };
  }

  static types(): { [key: string]: any } {
    return {
      aliasName: 'string',
      name: 'string',
      type: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeAutoFixConfigResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * Specifies whether to fix all vulnerabilities. Valid values:
   * - **0**: no. Only the vulnerabilities specified by Rules are fixed.
   * - **1**: yes
   * 
   * @example
   * 1
   */
  allRule?: number;
  /**
   * @remarks
   * Specifies whether the configuration applies to all assets. Valid values:
   * - **0**: no. The configuration applies only to the assets specified by Uuids.
   * - **1**: yes
   * 
   * @example
   * 0
   */
  allUuid?: number;
  /**
   * @remarks
   * The ID of the automatic fix configuration.
   * 
   * @example
   * 12345
   */
  configId?: string;
  /**
   * @remarks
   * Specifies whether the automatic fix configuration is enabled. Valid values:
   * - **0**: disabled
   * - **1**: enabled
   * 
   * @example
   * 1
   */
  enable?: number;
  /**
   * @remarks
   * The interval of the fix cycle. This parameter is used together with PeriodUnit. Default value: 1.
   * 
   * @example
   * 1
   */
  fixInterval?: number;
  /**
   * @remarks
   * The priority levels of the vulnerabilities to be fixed. Separate multiple levels with commas (,). Valid values:
   * - **asap**: high
   * - **later**: medium
   * - **nntf**: low
   * 
   * @example
   * asap,later,nntf
   */
  necessity?: string;
  /**
   * @remarks
   * Specifies whether to create a snapshot before fixing. Valid values:
   * - **0**: no
   * - **1**: yes
   * 
   * @example
   * 1
   */
  needSnapshot?: number;
  /**
   * @remarks
   * The unit of the fix cycle. Default value: **day**. Valid values:
   * - **day**: day
   * - **week**: week
   * 
   * @example
   * day
   */
  periodUnit?: string;
  /**
   * @remarks
   * The list of vulnerability rules for automatic fixing.
   */
  rules?: DescribeAutoFixConfigResponseBodyDataRules[];
  /**
   * @remarks
   * The name of the snapshot created during the fix operation.
   * 
   * @example
   * sas_fix_2024-12-04
   */
  snapshotName?: string;
  /**
   * @remarks
   * The retention period of the snapshot created before fixing. Unit: days.
   * 
   * @example
   * 7
   */
  snapshotTime?: number;
  /**
   * @remarks
   * The start time of the automatic fix task. It is a UNIX timestamp in milliseconds.
   * 
   * @example
   * 1657244824669
   */
  startTime?: number;
  /**
   * @remarks
   * The end hour of the daily execution window for the fix task. Valid values: 0 to 24. Default value: 24. Unit: hours.
   * 
   * @example
   * 24
   */
  targetEndTime?: number;
  /**
   * @remarks
   * The start hour of the daily execution window for the fix task. Valid values: 0 to 24. Default value: 0.
   * 
   * @example
   * 0
   */
  targetStartTime?: number;
  /**
   * @remarks
   * The type of the automatic fix task. Valid values:
   * - **cron**: periodic task
   * - **once**: one-time task
   * 
   * @example
   * cron
   */
  type?: string;
  /**
   * @remarks
   * The UUIDs of the assets to which the configuration applies.
   */
  uuids?: string[];
  static names(): { [key: string]: string } {
    return {
      allRule: 'AllRule',
      allUuid: 'AllUuid',
      configId: 'ConfigId',
      enable: 'Enable',
      fixInterval: 'FixInterval',
      necessity: 'Necessity',
      needSnapshot: 'NeedSnapshot',
      periodUnit: 'PeriodUnit',
      rules: 'Rules',
      snapshotName: 'SnapshotName',
      snapshotTime: 'SnapshotTime',
      startTime: 'StartTime',
      targetEndTime: 'TargetEndTime',
      targetStartTime: 'TargetStartTime',
      type: 'Type',
      uuids: 'Uuids',
    };
  }

  static types(): { [key: string]: any } {
    return {
      allRule: 'number',
      allUuid: 'number',
      configId: 'string',
      enable: 'number',
      fixInterval: 'number',
      necessity: 'string',
      needSnapshot: 'number',
      periodUnit: 'string',
      rules: { 'type': 'array', 'itemType': DescribeAutoFixConfigResponseBodyDataRules },
      snapshotName: 'string',
      snapshotTime: 'number',
      startTime: 'number',
      targetEndTime: 'number',
      targetStartTime: 'number',
      type: 'string',
      uuids: { 'type': 'array', 'itemType': 'string' },
    };
  }

  validate() {
    if(Array.isArray(this.rules)) {
      $dara.Model.validateArray(this.rules);
    }
    if(Array.isArray(this.uuids)) {
      $dara.Model.validateArray(this.uuids);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeAutoFixConfigResponseBody extends $dara.Model {
  /**
   * @remarks
   * The result code. A value of **200** indicates success, while other values indicate failure. You can use this field to determine the cause of the failure.
   * 
   * @example
   * 200
   */
  code?: string;
  /**
   * @remarks
   * The automatic fix configuration information.
   */
  data?: DescribeAutoFixConfigResponseBodyData;
  /**
   * @remarks
   * The request ID. It is a unique identifier generated by Alibaba Cloud for the request and can be used to troubleshoot issues.
   * 
   * @example
   * 3B3F3A90-46A5-4023-A2D8-D68B14262F96
   */
  requestId?: string;
  /**
   * @remarks
   * Indicates whether the request is successful. Valid values:
   * - **true**: The request is successful.
   * - **false**: The request fails.
   */
  success?: boolean;
  static names(): { [key: string]: string } {
    return {
      code: 'Code',
      data: 'Data',
      requestId: 'RequestId',
      success: 'Success',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'string',
      data: DescribeAutoFixConfigResponseBodyData,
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

