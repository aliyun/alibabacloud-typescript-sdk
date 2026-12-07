// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateDisasterRecoveryRequest extends $dara.Model {
  /**
   * @remarks
   * The name of the MaxCompute project for which zone-disaster recovery is to be enabled. This parameter is required.
   * 
   * This parameter is required.
   * 
   * @example
   * example_project
   */
  projectName?: string;
  /**
   * @remarks
   * The ID of the region where the project resides. The server preferentially uses the region of the default quota of the project. If the project does not return this region, you must specify this parameter.
   * 
   * @example
   * cn-hangzhou
   */
  region?: string;
  /**
   * @remarks
   * The ID of the tenant to which the project belongs. If this parameter is omitted or an empty string is passed, the tenant ID corresponding to the current request identity is used.
   * 
   * @example
   * 1000000000000000
   */
  tenantId?: string;
  static names(): { [key: string]: string } {
    return {
      projectName: 'projectName',
      region: 'region',
      tenantId: 'tenantId',
    };
  }

  static types(): { [key: string]: any } {
    return {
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

