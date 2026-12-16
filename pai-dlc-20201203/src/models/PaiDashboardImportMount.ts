// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class PaiDashboardImportMount extends $dara.Model {
  /**
   * @remarks
   * The dataset ID of the current workspace.
   * 
   * @example
   * d-example
   */
  dataSourceId?: string;
  /**
   * @remarks
   * The dataset type.
   * 
   * @example
   * nas
   */
  dataSourceType?: string;
  /**
   * @remarks
   * The dataset version.
   * 
   * @example
   * v2
   */
  dataSourceVersion?: string;
  /**
   * @remarks
   * The container mount ID.
   * 
   * @example
   * a1b2c3d4e5f6
   */
  id?: string;
  /**
   * @remarks
   * The platform-assigned read-only container path.
   * 
   * @example
   * /mnt/imports/a1b2c3d4e5f6
   */
  mountPath?: string;
  /**
   * @remarks
   * The subdirectory relative to the dataset root directory.
   * 
   * @example
   * experiments/2026
   */
  sourceSubPath?: string;
  static names(): { [key: string]: string } {
    return {
      dataSourceId: 'DataSourceId',
      dataSourceType: 'DataSourceType',
      dataSourceVersion: 'DataSourceVersion',
      id: 'Id',
      mountPath: 'MountPath',
      sourceSubPath: 'SourceSubPath',
    };
  }

  static types(): { [key: string]: any } {
    return {
      dataSourceId: 'string',
      dataSourceType: 'string',
      dataSourceVersion: 'string',
      id: 'string',
      mountPath: 'string',
      sourceSubPath: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

