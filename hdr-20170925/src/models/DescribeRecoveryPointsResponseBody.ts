// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeRecoveryPointsResponseBodyRecoveryPointsRecoveryPoint extends $dara.Model {
  applicationConsistent?: boolean;
  disableReason?: string;
  disabled?: boolean;
  recoveryPointId?: string;
  recoveryPointTime?: number;
  used?: boolean;
  static names(): { [key: string]: string } {
    return {
      applicationConsistent: 'ApplicationConsistent',
      disableReason: 'DisableReason',
      disabled: 'Disabled',
      recoveryPointId: 'RecoveryPointId',
      recoveryPointTime: 'RecoveryPointTime',
      used: 'Used',
    };
  }

  static types(): { [key: string]: any } {
    return {
      applicationConsistent: 'boolean',
      disableReason: 'string',
      disabled: 'boolean',
      recoveryPointId: 'string',
      recoveryPointTime: 'number',
      used: 'boolean',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeRecoveryPointsResponseBodyRecoveryPoints extends $dara.Model {
  recoveryPoint?: DescribeRecoveryPointsResponseBodyRecoveryPointsRecoveryPoint[];
  static names(): { [key: string]: string } {
    return {
      recoveryPoint: 'recoveryPoint',
    };
  }

  static types(): { [key: string]: any } {
    return {
      recoveryPoint: { 'type': 'array', 'itemType': DescribeRecoveryPointsResponseBodyRecoveryPointsRecoveryPoint },
    };
  }

  validate() {
    if(Array.isArray(this.recoveryPoint)) {
      $dara.Model.validateArray(this.recoveryPoint);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeRecoveryPointsResponseBody extends $dara.Model {
  /**
   * @remarks
   * The error code.
   * 
   * @example
   * 200
   */
  code?: string;
  /**
   * @remarks
   * The returned message.
   * 
   * @example
   * successful
   */
  message?: string;
  recoveryPoints?: DescribeRecoveryPointsResponseBodyRecoveryPoints;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * 8260C928-1A54-545A-A3F2-51E6327D28E6
   */
  requestId?: string;
  /**
   * @remarks
   * Indicates whether the request is successful.
   * 
   * @example
   * True
   */
  success?: boolean;
  /**
   * @remarks
   * The total number of available recovery points.
   * 
   * @example
   * 15
   */
  totalCount?: number;
  static names(): { [key: string]: string } {
    return {
      code: 'Code',
      message: 'Message',
      recoveryPoints: 'RecoveryPoints',
      requestId: 'RequestId',
      success: 'Success',
      totalCount: 'TotalCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'string',
      message: 'string',
      recoveryPoints: DescribeRecoveryPointsResponseBodyRecoveryPoints,
      requestId: 'string',
      success: 'boolean',
      totalCount: 'number',
    };
  }

  validate() {
    if(this.recoveryPoints && typeof (this.recoveryPoints as any).validate === 'function') {
      (this.recoveryPoints as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

