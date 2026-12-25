// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class SearchInventoryAssetRequest extends $dara.Model {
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
   * The pagination offset. Default value: 0.
   * 
   * @example
   * 0
   */
  offset?: number;
  /**
   * @remarks
   * The search keyword used for fuzzy matching of asset information such as table names.
   * 
   * @example
   * order
   */
  query?: string;
  /**
   * @remarks
   * The number of entries to return on each page. Default value: 20. Maximum value: 100.
   * 
   * @example
   * 20
   */
  size?: number;
  /**
   * @remarks
   * The field by which to sort the results. Valid values: confidence and entityId. Default value: confidence.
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
      offset: 'Offset',
      query: 'Query',
      size: 'Size',
      sortBy: 'SortBy',
      sortOrder: 'SortOrder',
    };
  }

  static types(): { [key: string]: any } {
    return {
      jobId: 'number',
      offset: 'number',
      query: 'string',
      size: 'number',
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

