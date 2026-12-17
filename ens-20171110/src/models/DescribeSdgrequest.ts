// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeSDGRequest extends $dara.Model {
  /**
   * @remarks
   * The page number of the paging query.
   * 
   * @example
   * 1
   */
  pageNumber?: number;
  /**
   * @remarks
   * The number of entries per page for the paging query.
   * 
   * Default value: 10.
   * 
   * @example
   * 10
   */
  pageSize?: number;
  /**
   * @remarks
   * The IDs of the SDGs to query. By default, all SDGs are queried.
   */
  SDGIds?: string[];
  /**
   * @remarks
   * Specifies whether to query SDGs that use the same base disk as the specified SDG.
   * 
   * Valid values:
   * 
   * - **true**: Queries SDGs that use the same base disk. In this case, you must specify only one SDG ID in SDGIds.
   * - **false** (default): Does not filter by base disk and queries based on SDGIds.
   */
  sameDiskId?: boolean;
  static names(): { [key: string]: string } {
    return {
      pageNumber: 'PageNumber',
      pageSize: 'PageSize',
      SDGIds: 'SDGIds',
      sameDiskId: 'SameDiskId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      pageNumber: 'number',
      pageSize: 'number',
      SDGIds: { 'type': 'array', 'itemType': 'string' },
      sameDiskId: 'boolean',
    };
  }

  validate() {
    if(Array.isArray(this.SDGIds)) {
      $dara.Model.validateArray(this.SDGIds);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

