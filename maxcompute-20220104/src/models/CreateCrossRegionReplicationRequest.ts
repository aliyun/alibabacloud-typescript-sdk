// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateCrossRegionReplicationRequest extends $dara.Model {
  /**
   * @remarks
   * The backup region ID. This parameter is required. Select an available destination region for the project.
   * 
   * This parameter is required.
   * 
   * @example
   * cn-hangzhou
   */
  backupRegion?: string;
  /**
   * @remarks
   * The name of the MaxCompute project that serves as the replication source. This parameter is required.
   * 
   * This parameter is required.
   * 
   * @example
   * example_project
   */
  projectName?: string;
  /**
   * @remarks
   * The source region ID. This parameter is optional. The server preferentially uses the region where the default quota of the source project is located. If the project does not return this region, this parameter is used. If this parameter is also left empty, the region of the current request is used.
   * 
   * @example
   * cn-shanghai
   */
  region?: string;
  /**
   * @remarks
   * The tenant ID. This parameter is optional. The server determines the tenant based on the caller identity. Specifying this parameter does not change the tenant to which the task belongs.
   * 
   * @example
   * 1000000000000000
   */
  tenantId?: string;
  static names(): { [key: string]: string } {
    return {
      backupRegion: 'backupRegion',
      projectName: 'projectName',
      region: 'region',
      tenantId: 'tenantId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      backupRegion: 'string',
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

