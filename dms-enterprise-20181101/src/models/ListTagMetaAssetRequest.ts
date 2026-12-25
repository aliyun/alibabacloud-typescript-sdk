// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListTagMetaAssetRequest extends $dara.Model {
  /**
   * @remarks
   * The parent MetaId of the asset.
   * - To retrieve the database list on the left side of the DataAgent data center, you do not need to specify this parameter.
   * - To retrieve the table list of a specific database, set this parameter to the corresponding dbId.
   * 
   * @example
   * 123456
   */
  metaParentId?: string;
  /**
   * @remarks
   * The metadata type.
   * - To retrieve the database list, set this parameter to META_DATABASE.
   * - To retrieve the table list of a specific database, set this parameter to META_TABLE.
   * 
   * This parameter is required.
   * 
   * @example
   * META_DATABASE
   */
  metaType?: string;
  /**
   * @remarks
   * The page number.
   * 
   * This parameter is required.
   * 
   * @example
   * 1
   */
  pageNumber?: number;
  /**
   * @remarks
   * The number of entries per page.
   * 
   * This parameter is required.
   * 
   * @example
   * 50
   */
  pageSize?: number;
  /**
   * @remarks
   * The search keyword. Fuzzy search is supported.
   * 
   * @example
   * test
   */
  searchKey?: string;
  /**
   * @remarks
   * The tag name. To retrieve the database and table information in a DataAgent workspace, pass the value in the following format: `sys::DMS-DA::${DataAgentRegionId}::space:${DataAgentWorkspaceId}`.
   * 
   * This parameter is required.
   * 
   * @example
   * sys::DMS-DA::cn-hangzhou::space:abcde
   */
  tagName?: string;
  /**
   * @remarks
   * The tenant ID.
   * > You can obtain the tenant ID by hovering over the profile picture in the upper-right corner of the system. For more information, see [View tenant information](https://help.aliyun.com/document_detail/181330.html).
   * 
   * @example
   * 3***
   */
  tid?: number;
  static names(): { [key: string]: string } {
    return {
      metaParentId: 'MetaParentId',
      metaType: 'MetaType',
      pageNumber: 'PageNumber',
      pageSize: 'PageSize',
      searchKey: 'SearchKey',
      tagName: 'TagName',
      tid: 'Tid',
    };
  }

  static types(): { [key: string]: any } {
    return {
      metaParentId: 'string',
      metaType: 'string',
      pageNumber: 'number',
      pageSize: 'number',
      searchKey: 'string',
      tagName: 'string',
      tid: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

