// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CleanRoomAnalysisParameter extends $dara.Model {
  /**
   * @remarks
   * The default value of the parameter. This value is optional, can be up to 4,096 characters in length, and must meet the format requirements of the corresponding data type. If omitted, the parameter must be explicitly provided when running the analysis.
   * 
   * @example
   * 10
   */
  defaultValue?: string;
  /**
   * @remarks
   * The parameter name. It must be unique within the same analysis and match the pattern [A-Za-z_][A-Za-z0-9_]{0,63}.
   * 
   * @example
   * min_count
   */
  name?: string;
  /**
   * @remarks
   * The data type of the parameter. Valid values: STRING, INT, BIGINT, DOUBLE, and BOOLEAN.
   * 
   * @example
   * INT
   */
  type?: string;
  static names(): { [key: string]: string } {
    return {
      defaultValue: 'defaultValue',
      name: 'name',
      type: 'type',
    };
  }

  static types(): { [key: string]: any } {
    return {
      defaultValue: 'string',
      name: 'string',
      type: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

