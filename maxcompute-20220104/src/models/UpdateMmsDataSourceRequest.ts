// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdateMmsDataSourceRequest extends $dara.Model {
  /**
   * @remarks
   * The type of update operation. Valid values:
   * - UPDATE_CONFIG: Updates the data source configuration.
   * - START: Starts the data source instance.
   * - STOP: Stops the data source instance.
   * - RENAME: Renames the data source.
   * 
   * @example
   * UPDATE_CONFIG
   */
  action?: string;
  /**
   * @remarks
   * The data source configuration. Configuration items vary depending on the data source.
   * 
   * @example
   * {"mc.sql.hints":{"odps.sql.decimal.odps2":true}}
   */
  config?: { [key: string]: any };
  /**
   * @remarks
   * The new name of the data source.
   * 
   * @example
   * dept1
   */
  name?: string;
  /**
   * @remarks
   * Specifies whether to test the data source configuration.
   * 
   * @example
   * true
   */
  test?: boolean;
  static names(): { [key: string]: string } {
    return {
      action: 'action',
      config: 'config',
      name: 'name',
      test: 'test',
    };
  }

  static types(): { [key: string]: any } {
    return {
      action: 'string',
      config: { 'type': 'map', 'keyType': 'string', 'valueType': 'any' },
      name: 'string',
      test: 'boolean',
    };
  }

  validate() {
    if(this.config) {
      $dara.Model.validateMap(this.config);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

