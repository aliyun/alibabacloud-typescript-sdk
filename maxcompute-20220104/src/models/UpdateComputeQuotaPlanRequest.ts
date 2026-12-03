// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdateComputeQuotaPlanRequestQuotaParameter extends $dara.Model {
  /**
   * @remarks
   * The auto-scaling upper limit for general-purpose CPU computing of the level-1 quota, in CUs. The value must be a non-negative integer and cannot exceed the maxCU of the level-1 quota. A value of 0 indicates that auto-scaling is disabled. If you do not specify this parameter when you call the UpdateComputeQuotaPlan operation, the original value of the plan is retained. The auto-scaling upper limit of a level-2 quota for general-purpose CPU computing cannot exceed this value. If the upper limit is not configured, it is treated as 0 during validation. If you change the level-1 upper limit to 0, you must also explicitly set the upper limit to 0 in the same request for all level-2 quotas for general-purpose CPU computing that originally had a positive upper limit.
   * 
   * @example
   * 10
   */
  autoScaleCPULimit?: number;
  /**
   * @remarks
   * The number of elastic reserved CUs for the level-1 quota.
   * > 
   * > - The ElasticReservedCU of the level-1 quota must be a multiple of 50.
   * > - The ElasticReservedCU of the level-1 quota must be greater than or equal to 0.
   * > - The ElasticReservedCU of the level-1 quota must be less than or equal to the MaxCU of the level-1 quota.
   * 
   * This parameter is required.
   * 
   * @example
   * 50
   */
  elasticReservedCU?: number;
  static names(): { [key: string]: string } {
    return {
      autoScaleCPULimit: 'autoScaleCPULimit',
      elasticReservedCU: 'elasticReservedCU',
    };
  }

  static types(): { [key: string]: any } {
    return {
      autoScaleCPULimit: 'number',
      elasticReservedCU: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class UpdateComputeQuotaPlanRequestQuotaSubQuotaInfoListParameter extends $dara.Model {
  /**
   * @remarks
   * The auto-scaling upper limit for general-purpose CPU computing of the level-2 quota, in CUs. The value must be a non-negative integer and cannot exceed the auto-scaling upper limit of the level-1 quota. A value of 0 indicates that auto-scaling is disabled. If you do not specify this parameter when you call the UpdateComputeQuotaPlan operation, the original value of the plan is retained. If the upper limit is not configured, it is treated as 0 during validation. Therefore, if the level-1 upper limit is 0 or not configured, the upper limit of the level-2 quota for general-purpose CPU computing cannot be a positive number.
   * 
   * @example
   * 5
   */
  autoScaleCPULimit?: number;
  /**
   * @remarks
   * The number of elastic reserved CUs.
   * > 
   * > - The ElasticReservedCU of the level-2 quota must be greater than or equal to 0. 
   * > - The sum of the ElasticReservedCU of all level-2 quotas must be equal to the ElasticReservedCU of the level-1 quota.
   * 
   * This parameter is required.
   * 
   * @example
   * 50
   */
  elasticReservedCU?: number;
  /**
   * @remarks
   * The upper limit of reserved CUs.
   * > 
   * > - The maxCU of the level-2 quota cannot exceed the maxCU of the level-1 quota.
   * 
   * This parameter is required.
   * 
   * @example
   * 50
   */
  maxCU?: number;
  /**
   * @remarks
   * The guaranteed number of reserved CUs.
   * > 
   * > - The sum of the minCU of all level-2 quotas must be equal to the minCU of the level-1 quota.
   * > - The minCU of the level-2 quota cannot exceed its own maxCU.
   * 
   * This parameter is required.
   * 
   * @example
   * 50
   */
  minCU?: number;
  static names(): { [key: string]: string } {
    return {
      autoScaleCPULimit: 'autoScaleCPULimit',
      elasticReservedCU: 'elasticReservedCU',
      maxCU: 'maxCU',
      minCU: 'minCU',
    };
  }

  static types(): { [key: string]: any } {
    return {
      autoScaleCPULimit: 'number',
      elasticReservedCU: 'number',
      maxCU: 'number',
      minCU: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class UpdateComputeQuotaPlanRequestQuotaSubQuotaInfoList extends $dara.Model {
  /**
   * @remarks
   * The nickname of the level-2 quota.
   * 
   * This parameter is required.
   * 
   * @example
   * os_ComputeQuota
   */
  nickName?: string;
  /**
   * @remarks
   * The properties of the level-2 quota.
   */
  parameter?: UpdateComputeQuotaPlanRequestQuotaSubQuotaInfoListParameter;
  static names(): { [key: string]: string } {
    return {
      nickName: 'nickName',
      parameter: 'parameter',
    };
  }

  static types(): { [key: string]: any } {
    return {
      nickName: 'string',
      parameter: UpdateComputeQuotaPlanRequestQuotaSubQuotaInfoListParameter,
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

export class UpdateComputeQuotaPlanRequestQuota extends $dara.Model {
  /**
   * @remarks
   * The properties of the level-1 quota.
   */
  parameter?: UpdateComputeQuotaPlanRequestQuotaParameter;
  /**
   * @remarks
   * The list of level-2 quotas.
   */
  subQuotaInfoList?: UpdateComputeQuotaPlanRequestQuotaSubQuotaInfoList[];
  static names(): { [key: string]: string } {
    return {
      parameter: 'parameter',
      subQuotaInfoList: 'subQuotaInfoList',
    };
  }

  static types(): { [key: string]: any } {
    return {
      parameter: UpdateComputeQuotaPlanRequestQuotaParameter,
      subQuotaInfoList: { 'type': 'array', 'itemType': UpdateComputeQuotaPlanRequestQuotaSubQuotaInfoList },
    };
  }

  validate() {
    if(this.parameter && typeof (this.parameter as any).validate === 'function') {
      (this.parameter as any).validate();
    }
    if(Array.isArray(this.subQuotaInfoList)) {
      $dara.Model.validateArray(this.subQuotaInfoList);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class UpdateComputeQuotaPlanRequest extends $dara.Model {
  /**
   * @remarks
   * The name of the quota plan.
   * 
   * This parameter is required.
   * 
   * @example
   * planA
   */
  name?: string;
  /**
   * @remarks
   * The quota properties.
   */
  quota?: UpdateComputeQuotaPlanRequestQuota;
  static names(): { [key: string]: string } {
    return {
      name: 'name',
      quota: 'quota',
    };
  }

  static types(): { [key: string]: any } {
    return {
      name: 'string',
      quota: UpdateComputeQuotaPlanRequestQuota,
    };
  }

  validate() {
    if(this.quota && typeof (this.quota as any).validate === 'function') {
      (this.quota as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

