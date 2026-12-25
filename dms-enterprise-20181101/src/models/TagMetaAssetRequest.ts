// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class TagMetaAssetRequestMetaItems extends $dara.Model {
  /**
   * @remarks
   * The identifier of the table asset. When MetaType is set to META_TABLE, the format is `dbId,tableFullName`, where dbId is the DMS database ID and tableFullName is the table name. For SQL Server tables, use `schema name.table name` as the tableFullName.
   * 
   * This parameter is required.
   * 
   * @example
   * 67040567,slice_snapshot_intervals_2025_11_03
   */
  metaId?: string;
  static names(): { [key: string]: string } {
    return {
      metaId: 'MetaId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      metaId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class TagMetaAssetRequest extends $dara.Model {
  /**
   * @remarks
   * Specifies whether to enable automatic creation of the label if it does not exist. Valid values:
   * - true: Enables automatic creation of the label.
   * - false: Does not enable automatic creation of the label.
   * 
   * Set the value to true in DataAgent scenarios.
   * 
   * This parameter is required.
   * 
   * @example
   * true
   */
  createTagIfNotExists?: boolean;
  /**
   * @remarks
   * The list of table assets to which the tag is bound. Specify the list in JSON array format. Each element specifies a table by using MetaId.
   * 
   * This parameter is required.
   */
  metaItems?: TagMetaAssetRequestMetaItems[];
  /**
   * @remarks
   * The Asset Type to which the label is attached. Set the value to META_TABLE, which indicates a table asset.
   * 
   * This parameter is required.
   * 
   * @example
   * META_TABLE
   */
  metaType?: string;
  /**
   * @remarks
   * The tag name. In DataAgent workspace scenarios, use the following format: `sys::DMS-DA::${DataAgentRegionId}::space:${DataAgentWorkspaceId}`. DataAgentRegionId is the region ID of DataAgent, and DataAgentWorkspaceId is the workspace ID. Use the same TagName when adding and querying the database and table information of the same workspace.
   * 
   * This parameter is required.
   * 
   * @example
   * sys::DMS-DA::cn-hangzhou::space:2vv52gg2ooqqea518c2mp4dbq
   */
  tagName?: string;
  /**
   * @remarks
   * Specifies whether to propagate the tag. Valid values:
   * - true: The tag of the table asset is propagated upward to the parent database.
   * - false: The tag is not propagated.
   * 
   * Set the value to true in DataAgent scenarios so that the parent database can be obtained by querying the database list through ListTagMetaAsset.
   * 
   * This parameter is required.
   * 
   * @example
   * true
   */
  tagSpread?: boolean;
  /**
   * @remarks
   * The tenant ID.
   * > You can obtain the tenant ID by moving the pointer over the profile picture in the upper-right corner of the console. For more information, see [View tenant information](https://help.aliyun.com/document_detail/181330.html).
   * 
   * @example
   * 3***
   */
  tid?: number;
  static names(): { [key: string]: string } {
    return {
      createTagIfNotExists: 'CreateTagIfNotExists',
      metaItems: 'MetaItems',
      metaType: 'MetaType',
      tagName: 'TagName',
      tagSpread: 'TagSpread',
      tid: 'Tid',
    };
  }

  static types(): { [key: string]: any } {
    return {
      createTagIfNotExists: 'boolean',
      metaItems: { 'type': 'array', 'itemType': TagMetaAssetRequestMetaItems },
      metaType: 'string',
      tagName: 'string',
      tagSpread: 'boolean',
      tid: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.metaItems)) {
      $dara.Model.validateArray(this.metaItems);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

