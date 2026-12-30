// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DlfFieldSchema extends $dara.Model {
  /**
   * @example
   * Primary key field
   */
  comment?: string;
  /**
   * @example
   * 128
   */
  dimension?: number;
  /**
   * @example
   * BIGINT
   */
  dlfFieldType?: string;
  /**
   * @example
   * id
   */
  fieldName?: string;
  /**
   * @example
   * true
   */
  isPrimaryKey?: boolean;
  /**
   * @example
   * true
   */
  isSupported?: boolean;
  /**
   * @example
   * false
   */
  isVectorField?: boolean;
  /**
   * @example
   * Int64
   */
  milvusFieldType?: string;
  /**
   * @example
   * true
   */
  nullable?: boolean;
  /**
   * @example
   * Unsupported type
   */
  unsupportedReason?: string;
  static names(): { [key: string]: string } {
    return {
      comment: 'comment',
      dimension: 'dimension',
      dlfFieldType: 'dlfFieldType',
      fieldName: 'fieldName',
      isPrimaryKey: 'isPrimaryKey',
      isSupported: 'isSupported',
      isVectorField: 'isVectorField',
      milvusFieldType: 'milvusFieldType',
      nullable: 'nullable',
      unsupportedReason: 'unsupportedReason',
    };
  }

  static types(): { [key: string]: any } {
    return {
      comment: 'string',
      dimension: 'number',
      dlfFieldType: 'string',
      fieldName: 'string',
      isPrimaryKey: 'boolean',
      isSupported: 'boolean',
      isVectorField: 'boolean',
      milvusFieldType: 'string',
      nullable: 'boolean',
      unsupportedReason: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

