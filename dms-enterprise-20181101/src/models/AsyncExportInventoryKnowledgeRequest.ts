// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class AsyncExportInventoryKnowledgeRequest extends $dara.Model {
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
   * The search keyword used for fuzzy matching of knowledge content.
   * 
   * @example
   * Order
   */
  query?: string;
  /**
   * @remarks
   * The filter for knowledge display types, such as TABLE, COLUMN, SQL, SEG, LINEAGE, and TERM.
   * 
   * @example
   * TABLE
   */
  showType?: string;
  /**
   * @remarks
   * The field used for sorting. Valid values: confidence and entityId. Default value: confidence.
   * 
   * @example
   * confidence
   */
  sortBy?: string;
  /**
   * @remarks
   * The sort order. Valid values: asc for ascending order and desc for descending order. Default value: desc.
   * 
   * @example
   * desc
   */
  sortOrder?: string;
  static names(): { [key: string]: string } {
    return {
      jobId: 'JobId',
      query: 'Query',
      showType: 'ShowType',
      sortBy: 'SortBy',
      sortOrder: 'SortOrder',
    };
  }

  static types(): { [key: string]: any } {
    return {
      jobId: 'number',
      query: 'string',
      showType: 'string',
      sortBy: 'string',
      sortOrder: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

