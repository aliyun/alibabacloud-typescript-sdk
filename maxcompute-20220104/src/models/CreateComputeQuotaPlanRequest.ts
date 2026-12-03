// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateComputeQuotaPlanRequestQuotaParameter extends $dara.Model {
  /**
   * @remarks
   * The elastic reserved CU value.
   * 
   * This parameter is required.
   * 
   * @example
   * 50
   */
  elasticReservedCU?: number;
  static names(): { [key: string]: string } {
    return {
      elasticReservedCU: 'elasticReservedCU',
    };
  }

  static types(): { [key: string]: any } {
    return {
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

export class CreateComputeQuotaPlanRequestQuotaSubQuotaInfoListParameter extends $dara.Model {
  /**
   * @remarks
   * The elastic reserved CU value.
   * > 
   * > - The sum of elasticReservedCU for all level-2 quotas cannot exceed the elasticReservedCU of the level-1 quota.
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
   * > - The maxCU of a level-2 quota cannot exceed the maxCU of the level-1 quota.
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
   * > - The minCU of a level-2 quota cannot exceed its own maxCU.
   * > - The sum of minCU for all level-2 quotas cannot exceed the minCU of the level-1 quota.
   * 
   * This parameter is required.
   * 
   * @example
   * 50
   */
  minCU?: number;
  static names(): { [key: string]: string } {
    return {
      elasticReservedCU: 'elasticReservedCU',
      maxCU: 'maxCU',
      minCU: 'minCU',
    };
  }

  static types(): { [key: string]: any } {
    return {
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

export class CreateComputeQuotaPlanRequestQuotaSubQuotaInfoList extends $dara.Model {
  /**
   * @remarks
   * The nickname of the existing level-2 quota. This nickname is used to match the configuration. No new level-2 quotas are created when the plan is created.
   * 
   * This parameter is required.
   * 
   * @example
   * os_ComputeQuota
   */
  nickName?: string;
  /**
   * @remarks
   * The CU configuration for the level-2 quota.
   */
  parameter?: CreateComputeQuotaPlanRequestQuotaSubQuotaInfoListParameter;
  static names(): { [key: string]: string } {
    return {
      nickName: 'nickName',
      parameter: 'parameter',
    };
  }

  static types(): { [key: string]: any } {
    return {
      nickName: 'string',
      parameter: CreateComputeQuotaPlanRequestQuotaSubQuotaInfoListParameter,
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

export class CreateComputeQuotaPlanRequestQuota extends $dara.Model {
  /**
   * @remarks
   * The elastic reserved CU value for the level-1 quota.
   */
  parameter?: CreateComputeQuotaPlanRequestQuotaParameter;
  /**
   * @remarks
   * The complete list of CU configurations for existing level-2 quotas in this plan. The nicknames and the number of level-2 quotas must match the current list under the level-1 quota.
   */
  subQuotaInfoList?: CreateComputeQuotaPlanRequestQuotaSubQuotaInfoList[];
  static names(): { [key: string]: string } {
    return {
      parameter: 'parameter',
      subQuotaInfoList: 'subQuotaInfoList',
    };
  }

  static types(): { [key: string]: any } {
    return {
      parameter: CreateComputeQuotaPlanRequestQuotaParameter,
      subQuotaInfoList: { 'type': 'array', 'itemType': CreateComputeQuotaPlanRequestQuotaSubQuotaInfoList },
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

export class CreateComputeQuotaPlanRequest extends $dara.Model {
  /**
   * @remarks
   * The name of the new plan. The name must be unique among all plans under the same level-1 quota.
   * 
   * This parameter is required.
   * 
   * @example
   * planA
   */
  name?: string;
  /**
   * @remarks
   * The level-1 quota configuration corresponding to the plan. The parameter field is used to specify the elastic reserved CUs for the level-1 quota.
   */
  quota?: CreateComputeQuotaPlanRequestQuota;
  static names(): { [key: string]: string } {
    return {
      name: 'name',
      quota: 'quota',
    };
  }

  static types(): { [key: string]: any } {
    return {
      name: 'string',
      quota: CreateComputeQuotaPlanRequestQuota,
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

