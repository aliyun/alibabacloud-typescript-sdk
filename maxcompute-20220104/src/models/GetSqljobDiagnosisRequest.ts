// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetSQLJobDiagnosisRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the SQL job instance.
   * 
   * @example
   * 20250101000000000g0000000001
   */
  instanceId?: string;
  /**
   * @remarks
   * The real-time diagnostic task ID. If omitted, both projectName and instanceId must be provided.
   * 
   * @example
   * 5f6db3ed-0331-30a1-b657-b64621d1eb15
   */
  jobInsightId?: string;
  /**
   * @remarks
   * The name of the MaxCompute project to which the job instance belongs.
   * 
   * @example
   * demo_project
   */
  projectName?: string;
  /**
   * @remarks
   * The region ID. If omitted, the region where the current request is made is used.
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
      jobInsightId: 'jobInsightId',
      projectName: 'projectName',
      region: 'region',
      tenantId: 'tenantId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      instanceId: 'string',
      jobInsightId: 'string',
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

