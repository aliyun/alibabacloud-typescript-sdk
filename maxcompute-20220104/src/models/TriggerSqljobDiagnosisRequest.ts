// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class TriggerSQLJobDiagnosisRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the SQL job instance.
   * 
   * This parameter is required.
   * 
   * @example
   * 20250101000000000g0000000001
   */
  instanceId?: string;
  /**
   * @remarks
   * The name of the MaxCompute project to which the job instance belongs.
   * 
   * This parameter is required.
   * 
   * @example
   * demo_project
   */
  projectName?: string;
  /**
   * @remarks
   * The region ID. If omitted, the region of the current request is used.
   * 
   * @example
   * cn-hangzhou
   */
  region?: string;
  /**
   * @remarks
   * The tenant ID. If omitted, the tenant to which the current request belongs is used.
   * 
   * @example
   * 1234567890123456
   */
  tenantId?: string;
  static names(): { [key: string]: string } {
    return {
      instanceId: 'instanceId',
      projectName: 'projectName',
      region: 'region',
      tenantId: 'tenantId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      instanceId: 'string',
      projectName: 'string',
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

