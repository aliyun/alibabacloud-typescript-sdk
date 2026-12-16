// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class PaiDashboardImportMountInput extends $dara.Model {
  /**
   * @remarks
   * The dataset ID of the current workspace.
   * 
   * This parameter is required.
   * 
   * @example
   * d-example
   */
  dataSourceId?: string;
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
   * A 12-character lowercase hexadecimal string. It can be omitted. Use a new identifier when changing the dataset, version, or subdirectory.
   * 
   * @example
   * a1b2c3d4e5f6
   */
  id?: string;
  /**
   * @remarks
   * If omitted, the entire dataset directory is mounted.
   * 
   * @example
   * experiments/2026
   */
  sourceSubPath?: string;
  static names(): { [key: string]: string } {
    return {
      dataSourceId: 'DataSourceId',
      dataSourceVersion: 'DataSourceVersion',
      id: 'Id',
      sourceSubPath: 'SourceSubPath',
    };
  }

  static types(): { [key: string]: any } {
    return {
      dataSourceId: 'string',
      dataSourceVersion: 'string',
      id: 'string',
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

