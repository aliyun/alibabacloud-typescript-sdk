// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ColumnKnowledgeInfo extends $dara.Model {
  /**
   * @remarks
   * The business knowledge content of the field, which can be edited by calling EditMetaKnowledgeAsset.
   * 
   * @example
   * Uniquely identifies an order
   */
  assetDescription?: string;
  /**
   * @remarks
   * The time when the business knowledge was last modified, in the yyyy-MM-dd HH:mm:ss format.
   * 
   * @example
   * 2026-10-22 10:30:00
   */
  assetModifiedGmt?: string;
  /**
   * @remarks
   * The name of the field.
   * 
   * @example
   * order_id
   */
  columnName?: string;
  /**
   * @remarks
   * The data type of the field, including its length or precision.
   * 
   * @example
   * bigint
   */
  columnType?: string;
  /**
   * @remarks
   * The field description in the table creation statement.
   * 
   * @example
   * Order ID
   */
  description?: string;
  /**
   * @remarks
   * The knowledge level, which is used to distinguish the generation, confirmation, and lock statuses of the knowledge. A value greater than 3 indicates the locked status.
   * 
   * @example
   * 5
   */
  level?: number;
  /**
   * @remarks
   * The ordinal position of the field in the table definition.
   * 
   * @example
   * 1
   */
  position?: number;
  static names(): { [key: string]: string } {
    return {
      assetDescription: 'AssetDescription',
      assetModifiedGmt: 'AssetModifiedGmt',
      columnName: 'ColumnName',
      columnType: 'ColumnType',
      description: 'Description',
      level: 'Level',
      position: 'Position',
    };
  }

  static types(): { [key: string]: any } {
    return {
      assetDescription: 'string',
      assetModifiedGmt: 'string',
      columnName: 'string',
      columnType: 'string',
      description: 'string',
      level: 'number',
      position: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

