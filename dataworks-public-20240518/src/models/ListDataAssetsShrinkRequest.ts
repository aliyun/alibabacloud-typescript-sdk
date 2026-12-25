// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListDataAssetsShrinkRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the asset domain.
   * 
   * @example
   * 1001
   */
  assetDomainId?: number;
  /**
   * @remarks
   * The ID of the asset category.
   * 
   * @example
   * cate-xxxxxxxx
   */
  categoryUuid?: string;
  /**
   * @remarks
   * The list of unique IDs of the data assets.
   */
  dataAssetIdsShrink?: string;
  /**
   * @remarks
   * The data asset type.
   * 
   * - DataWorks table (`ACS::DataWorks::Table`)
   * - DataWorks scheduled task (`ACS::DataWorks::Task`)
   * 
   * @example
   * ACS::DataWorks::Task
   */
  dataAssetType?: string;
  /**
   * @remarks
   * The workspace environment to which the data asset belongs. Valid values:
   * - Dev: development environment.
   * - Prod: production environment.
   * 
   * @example
   * Prod
   */
  envType?: string;
  /**
   * @remarks
   * The name of the asset. Fuzzy search by name is supported.
   * 
   * @example
   * Asset domain name
   */
  name?: string;
  /**
   * @remarks
   * The page number. Page numbers start at 1. The default value is 1.
   * 
   * @example
   * 1
   */
  pageNumber?: number;
  /**
   * @remarks
   * The number of entries per page. Default value: 10. Maximum value: 100.
   * 
   * @example
   * 10
   */
  pageSize?: number;
  /**
   * @remarks
   * The ID of the workspace.
   * 
   * @example
   * 10000
   */
  projectId?: number;
  /**
   * @remarks
   * The tags used to filter data assets.
   * 
   * - If you specify multiple tags, a data asset is returned if it has any of them. For example, `["key1:v1", "key2:v1", "key3:v1"]` matches assets that have at least one of these three tags.
   * - If you omit this parameter or leave it empty, the results are not filtered by tag.
   */
  tagsShrink?: string;
  static names(): { [key: string]: string } {
    return {
      assetDomainId: 'AssetDomainId',
      categoryUuid: 'CategoryUuid',
      dataAssetIdsShrink: 'DataAssetIds',
      dataAssetType: 'DataAssetType',
      envType: 'EnvType',
      name: 'Name',
      pageNumber: 'PageNumber',
      pageSize: 'PageSize',
      projectId: 'ProjectId',
      tagsShrink: 'Tags',
    };
  }

  static types(): { [key: string]: any } {
    return {
      assetDomainId: 'number',
      categoryUuid: 'string',
      dataAssetIdsShrink: 'string',
      dataAssetType: 'string',
      envType: 'string',
      name: 'string',
      pageNumber: 'number',
      pageSize: 'number',
      projectId: 'number',
      tagsShrink: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

