// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdateQuotaPlanRequest extends $dara.Model {
  /**
   * @remarks
   * The JSON object that contains the plan name and quota configurations. Each item in quota.subQuotaInfoList must include the nickName of the secondary quota. If the request body contains a tenant ID or region ID, it must match the tenant ID and region ID of the current request. Replace the quota and CU values in the example with the current configurations of the target plan.
   * 
   * @example
   * {
   *   "name": "business_hours",
   *   "quota": {
   *     "nickName": "example_compute_p",
   *     "parameter": {
   *       "minCU": 40,
   *       "maxCU": 40
   *     },
   *     "subQuotaInfoList": [
   *       {
   *         "nickName": "example_compute_batch",
   *         "type": "FUXI_ONLINE",
   *         "parameter": {
   *           "minCU": 40,
   *           "maxCU": 40
   *         }
   *       }
   *     ]
   *   }
   * }
   */
  body?: string;
  /**
   * @remarks
   * The region ID.
   * 
   * @example
   * cn-hangzhou
   */
  region?: string;
  /**
   * @remarks
   * The tenant ID.
   * 
   * @example
   * 478403690625249
   */
  tenantId?: string;
  static names(): { [key: string]: string } {
    return {
      body: 'body',
      region: 'region',
      tenantId: 'tenantId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      body: 'string',
      region: 'string',
      tenantId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

