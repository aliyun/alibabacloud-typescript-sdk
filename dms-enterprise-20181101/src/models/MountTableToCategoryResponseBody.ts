// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class MountTableToCategoryResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The ID of the category to which the table is finally mounted. This parameter is empty if the table is only unmounted and no category parameters are specified.
   * 
   * @example
   * FC-0F46B2A2E4FA22AF
   */
  categoryId?: number;
  /**
   * @remarks
   * Indicates whether a new mount relationship is created. A value of false indicates that the relationship between the table and the target category already exists.
   */
  newlyMounted?: boolean;
  /**
   * @remarks
   * The IDs of the original categories from which the table is unmounted in this request. Under single-mount semantics, mounting the table to a new category automatically unmounts it from the old categories.
   */
  removedCategoryIds?: number[];
  /**
   * @remarks
   * The table ID.
   * 
   * @example
   * 1760934XXX
   */
  tableId?: number;
  static names(): { [key: string]: string } {
    return {
      categoryId: 'CategoryId',
      newlyMounted: 'NewlyMounted',
      removedCategoryIds: 'RemovedCategoryIds',
      tableId: 'TableId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      categoryId: 'number',
      newlyMounted: 'boolean',
      removedCategoryIds: { 'type': 'array', 'itemType': 'number' },
      tableId: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.removedCategoryIds)) {
      $dara.Model.validateArray(this.removedCategoryIds);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class MountTableToCategoryResponseBody extends $dara.Model {
  /**
   * @remarks
   * The mount result.
   */
  data?: MountTableToCategoryResponseBodyData;
  /**
   * @remarks
   * The error code.
   * 
   * @example
   * UnknownError
   */
  errorCode?: string;
  /**
   * @remarks
   * The error message.
   * 
   * @example
   * UnknownError
   */
  errorMessage?: string;
  /**
   * @remarks
   * Id of the request
   * 
   * @example
   * 0C1CB646-1DE4-4AD0-B4A4-7D47DD52E931
   */
  requestId?: string;
  /**
   * @remarks
   * Indicates whether the request is successful. Valid values:
   * - **true**: The request is successful.
   * - **false**: The request fails.
   * 
   * @example
   * true
   */
  success?: boolean;
  static names(): { [key: string]: string } {
    return {
      data: 'Data',
      errorCode: 'ErrorCode',
      errorMessage: 'ErrorMessage',
      requestId: 'RequestId',
      success: 'Success',
    };
  }

  static types(): { [key: string]: any } {
    return {
      data: MountTableToCategoryResponseBodyData,
      errorCode: 'string',
      errorMessage: 'string',
      requestId: 'string',
      success: 'boolean',
    };
  }

  validate() {
    if(this.data && typeof (this.data as any).validate === 'function') {
      (this.data as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

