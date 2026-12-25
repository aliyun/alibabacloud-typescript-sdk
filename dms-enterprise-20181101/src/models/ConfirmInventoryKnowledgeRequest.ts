// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ConfirmInventoryKnowledgeRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the knowledge entity.
   * 
   * This parameter is required.
   * 
   * @example
   * 2001
   */
  entityId?: number;
  /**
   * @remarks
   * The ID of the inventory task.
   * 
   * This parameter is required.
   * 
   * @example
   * 1001
   */
  jobId?: number;
  /**
   * @remarks
   * The knowledge type. Valid values: TABLE, COLUMN, DB, DMS_SQL, DMS_SEG, INCLUDE_SQL, ASSET_DOMAIN_TREE, META_LINEAGE, META_TERM, and DATA_STANDARD.
   * 
   * This parameter is required.
   * 
   * @example
   * TABLE
   */
  knowledgeType?: string;
  static names(): { [key: string]: string } {
    return {
      entityId: 'EntityId',
      jobId: 'JobId',
      knowledgeType: 'KnowledgeType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      entityId: 'number',
      jobId: 'number',
      knowledgeType: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

