// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { MetadataInfo } from "./MetadataInfo";


export class TableColumn extends $dara.Model {
  /**
   * @remarks
   * The computed column.
   * 
   * @example
   * “”
   */
  expression?: string;
  /**
   * @remarks
   * The logical data type of the column.
   * 
   * @example
   * VARCHAR(20)
   */
  logicalType?: string;
  /**
   * @remarks
   * The metadata information.
   */
  metadataInfo?: MetadataInfo;
  /**
   * @remarks
   * The column name.
   * 
   * This parameter is required.
   * 
   * @example
   * name
   */
  name?: string;
  /**
   * @remarks
   * Indicates whether the column is nullable.
   * 
   * @example
   * true
   */
  nullable?: boolean;
  /**
   * @remarks
   * The field type.
   * 
   * @example
   * string
   */
  type?: string;
  static names(): { [key: string]: string } {
    return {
      expression: 'expression',
      logicalType: 'logicalType',
      metadataInfo: 'metadataInfo',
      name: 'name',
      nullable: 'nullable',
      type: 'type',
    };
  }

  static types(): { [key: string]: any } {
    return {
      expression: 'string',
      logicalType: 'string',
      metadataInfo: MetadataInfo,
      name: 'string',
      nullable: 'boolean',
      type: 'string',
    };
  }

  validate() {
    if(this.metadataInfo && typeof (this.metadataInfo as any).validate === 'function') {
      (this.metadataInfo as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

