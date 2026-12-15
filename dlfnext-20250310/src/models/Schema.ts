// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { DataField } from "./DataField";


export class Schema extends $dara.Model {
  /**
   * @remarks
   * The comment information of the table.
   * 
   * @example
   * description
   */
  comment?: string;
  /**
   * @remarks
   * The list of field definitions for the table.
   */
  fields?: DataField[];
  /**
   * @remarks
   * The list of configuration parameters for the table.
   * 
   * @example
   * {"bucket":"5"}
   */
  options?: { [key: string]: string };
  /**
   * @remarks
   * The list of partition field names for the table.
   */
  partitionKeys?: string[];
  /**
   * @remarks
   * The list of primary key field names for the table.
   */
  primaryKeys?: string[];
  static names(): { [key: string]: string } {
    return {
      comment: 'comment',
      fields: 'fields',
      options: 'options',
      partitionKeys: 'partitionKeys',
      primaryKeys: 'primaryKeys',
    };
  }

  static types(): { [key: string]: any } {
    return {
      comment: 'string',
      fields: { 'type': 'array', 'itemType': DataField },
      options: { 'type': 'map', 'keyType': 'string', 'valueType': 'string' },
      partitionKeys: { 'type': 'array', 'itemType': 'string' },
      primaryKeys: { 'type': 'array', 'itemType': 'string' },
    };
  }

  validate() {
    if(Array.isArray(this.fields)) {
      $dara.Model.validateArray(this.fields);
    }
    if(this.options) {
      $dara.Model.validateMap(this.options);
    }
    if(Array.isArray(this.partitionKeys)) {
      $dara.Model.validateArray(this.partitionKeys);
    }
    if(Array.isArray(this.primaryKeys)) {
      $dara.Model.validateArray(this.primaryKeys);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

