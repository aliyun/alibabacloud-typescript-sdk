// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdateComputeSubQuotaRequestSubQuotaInfoListParameter extends $dara.Model {
  /**
   * @remarks
   * Specifies whether to enable priority.
   * 
   * @example
   * false
   */
  enablePriority?: boolean;
  /**
   * @remarks
   * Specifies whether the resources are exclusive.
   * 
   * @example
   * false
   */
  forceReservedMin?: boolean;
  /**
   * @remarks
   * The upper limit of reserved CUs.
   * > - The maxCU value of a secondary quota cannot exceed the maxCU value of the primary quota.
   * 
   * This parameter is required.
   * 
   * @example
   * 50
   */
  maxCU?: number;
  /**
   * @remarks
   * The guaranteed reserved CUs.
   * > 
   * > - The minCU value of a secondary quota cannot exceed its own maxCU value.
   * > - The sum of minCU values of all secondary quotas cannot exceed the minCU value of the primary quota.
   * 
   * This parameter is required.
   * 
   * @example
   * 50
   */
  minCU?: number;
  /**
   * @remarks
   * The scheduling policy.
   * 
   * @example
   * Fifo
   */
  schedulerType?: string;
  /**
   * @remarks
   * The CU limit for a single job.
   * 
   * @example
   * 10
   */
  singleJobCULimit?: number;
  static names(): { [key: string]: string } {
    return {
      enablePriority: 'enablePriority',
      forceReservedMin: 'forceReservedMin',
      maxCU: 'maxCU',
      minCU: 'minCU',
      schedulerType: 'schedulerType',
      singleJobCULimit: 'singleJobCULimit',
    };
  }

  static types(): { [key: string]: any } {
    return {
      enablePriority: 'boolean',
      forceReservedMin: 'boolean',
      maxCU: 'number',
      minCU: 'number',
      schedulerType: 'string',
      singleJobCULimit: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class UpdateComputeSubQuotaRequestSubQuotaInfoList extends $dara.Model {
  /**
   * @remarks
   * The nickname of the secondary quota. Nicknames in the same request must be unique.
   * 
   * This parameter is required.
   * 
   * @example
   * example_compute_batch
   */
  nickName?: string;
  /**
   * @remarks
   * The compute resource configuration of the secondary quota. The value of minCU cannot be greater than the value of maxCU for the same secondary quota, and the sum of minCU values of all secondary quotas cannot exceed the minCU value of the primary quota.
   */
  parameter?: UpdateComputeSubQuotaRequestSubQuotaInfoListParameter;
  /**
   * @remarks
   * The quota type.
   * 
   * @example
   * FUXI_OFFLINE
   */
  type?: string;
  static names(): { [key: string]: string } {
    return {
      nickName: 'nickName',
      parameter: 'parameter',
      type: 'type',
    };
  }

  static types(): { [key: string]: any } {
    return {
      nickName: 'string',
      parameter: UpdateComputeSubQuotaRequestSubQuotaInfoListParameter,
      type: 'string',
    };
  }

  validate() {
    if(this.parameter && typeof (this.parameter as any).validate === 'function') {
      (this.parameter as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class UpdateComputeSubQuotaRequest extends $dara.Model {
  /**
   * @remarks
   * The complete list of target secondary quotas. Each item must contain a unique nickName and the compute resource parameter. If you submit an empty list or omit this list, the system processes it as an empty target list.
   */
  subQuotaInfoList?: UpdateComputeSubQuotaRequestSubQuotaInfoList[];
  static names(): { [key: string]: string } {
    return {
      subQuotaInfoList: 'subQuotaInfoList',
    };
  }

  static types(): { [key: string]: any } {
    return {
      subQuotaInfoList: { 'type': 'array', 'itemType': UpdateComputeSubQuotaRequestSubQuotaInfoList },
    };
  }

  validate() {
    if(Array.isArray(this.subQuotaInfoList)) {
      $dara.Model.validateArray(this.subQuotaInfoList);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

