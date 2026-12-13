// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeTransformStatusResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * Specifies whether the task can be canceled.
   * 
   * @example
   * true
   */
  canCancel?: boolean;
  /**
   * @remarks
   * Specifies whether the current task is completed.
   * 
   * @example
   * true
   */
  canFinish?: boolean;
  /**
   * @remarks
   * Specifies whether a migration switchover can be performed. Valid values:
   * - **true**: Yes.
   * - **false**: No.
   * 
   * > This parameter is used by the one-click upgrade feature of PolarDB.
   */
  canSwitch?: boolean;
  /**
   * @remarks
   * Specifies whether the switchover operation can be undone.
   */
  canUndoSwitch?: boolean;
  /**
   * @remarks
   * The name of the Enterprise instance.
   * 
   * @example
   * pxc-*****
   */
  enterpriseInsName?: string;
  /**
   * @remarks
   * The current migration or upgrade phase.
   * 
   * @example
   * none
   */
  phase?: string;
  /**
   * @remarks
   * The report summary information.
   * 
   * @example
   * {"example":["Sample report summary"]}
   */
  reportSummary?: { [key: string]: any };
  /**
   * @remarks
   * The report time. The value is a UNIX timestamp in milliseconds.
   * 
   * @example
   * 1756803167000
   */
  reportTime?: number;
  /**
   * @remarks
   * The name of the standard instance.
   * 
   * @example
   * pxc-*****
   */
  standardInsName?: string;
  static names(): { [key: string]: string } {
    return {
      canCancel: 'CanCancel',
      canFinish: 'CanFinish',
      canSwitch: 'CanSwitch',
      canUndoSwitch: 'CanUndoSwitch',
      enterpriseInsName: 'EnterpriseInsName',
      phase: 'Phase',
      reportSummary: 'ReportSummary',
      reportTime: 'ReportTime',
      standardInsName: 'StandardInsName',
    };
  }

  static types(): { [key: string]: any } {
    return {
      canCancel: 'boolean',
      canFinish: 'boolean',
      canSwitch: 'boolean',
      canUndoSwitch: 'boolean',
      enterpriseInsName: 'string',
      phase: 'string',
      reportSummary: { 'type': 'map', 'keyType': 'string', 'valueType': 'any' },
      reportTime: 'number',
      standardInsName: 'string',
    };
  }

  validate() {
    if(this.reportSummary) {
      $dara.Model.validateMap(this.reportSummary);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeTransformStatusResponseBody extends $dara.Model {
  /**
   * @remarks
   * The monitoring data.
   */
  data?: DescribeTransformStatusResponseBodyData;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * 173CA69A-3513-591D-8A09-C1EA37CBE2D9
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
      data: DescribeTransformStatusResponseBodyData,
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

