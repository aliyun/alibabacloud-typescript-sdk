// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListChunksRequest extends $dara.Model {
  /**
   * @remarks
   * Optional. If specified, only chunks of the current published generation for this asset are queried. If omitted, the entire knowledge base is queried.
   * 
   * @example
   * asset-001
   */
  assetId?: string;
  /**
   * @remarks
   * If omitted, all chunk types supported by the knowledge base are returned. For plain text knowledge bases, only TEXT is returned. Valid values: TEXT, IMAGE, AUDIO, and VIDEO. Keep this parameter unchanged during pagination.
   * 
   * @example
   * IMAGE
   */
  chunkType?: string;
  /**
   * @remarks
   * Specifies whether to filter by enabled status. If set to true, only enabled chunks are queried. If set to false, only disabled chunks are queried. If omitted, chunks are not filtered by enabled status.
   */
  enabled?: boolean;
  /**
   * @remarks
   * Filters chunks by content keywords. The maximum length is 1,024 characters. This parameter is allowed only when assetId is specified. Otherwise, an InvalidParameter error is returned.
   * 
   * @example
   * Product documentation
   */
  keyword?: string;
  /**
   * @remarks
   * Valid values: 0 to 100. If this parameter is omitted or set to 0, the default value 20 is used.
   * 
   * @example
   * 20
   */
  maxResults?: number;
  /**
   * @remarks
   * The nextToken returned in the previous response. It is bound to the tenant, workspace, knowledge base, filter conditions, and sorting order, and cannot be reused across different scopes. If assetId is specified, it is also bound to the current publish result. If the publish result changes, a VersionConflict (409) error is returned. Cross-asset pagination is sorted by assetId and chunkSeq, and a full-knowledge-base snapshot is not guaranteed.
   * 
   * @example
   * opaque-next-token
   */
  nextToken?: string;
  static names(): { [key: string]: string } {
    return {
      assetId: 'assetId',
      chunkType: 'chunkType',
      enabled: 'enabled',
      keyword: 'keyword',
      maxResults: 'maxResults',
      nextToken: 'nextToken',
    };
  }

  static types(): { [key: string]: any } {
    return {
      assetId: 'string',
      chunkType: 'string',
      enabled: 'boolean',
      keyword: 'string',
      maxResults: 'number',
      nextToken: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

