// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListChunksRequest extends $dara.Model {
  /**
   * @remarks
   * Optional. If specified, only the chunks in the current published generation of the asset are queried. If omitted, the entire knowledge base is queried.
   * 
   * @example
   * asset-001
   */
  assetId?: string;
  /**
   * @remarks
   * Specifies whether to filter by enabled status. Valid values:
   * - true: Queries only enabled chunks.
   * - false: Queries only disabled chunks.
   * If this parameter is omitted, chunks are not filtered by enabled status.
   */
  enabled?: boolean;
  /**
   * @remarks
   * Filters chunks by content keyword. The maximum length is 1,024 characters. This parameter is allowed only when assetId is specified. Otherwise, an InvalidParameter error is returned.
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
   * The nextToken returned in the previous response. The token is bound to the tenant, workspace, knowledge base, filter conditions, and sort order, and cannot be reused across different scopes. If assetId is specified, the token is also bound to the current publish result. If the publish result changes, a VersionConflict (409) error is returned. For cross-asset pagination, results are sorted by assetId and chunkSeq, and a full-knowledge-base snapshot is not guaranteed.
   * 
   * @example
   * opaque-next-token
   */
  nextToken?: string;
  static names(): { [key: string]: string } {
    return {
      assetId: 'assetId',
      enabled: 'enabled',
      keyword: 'keyword',
      maxResults: 'maxResults',
      nextToken: 'nextToken',
    };
  }

  static types(): { [key: string]: any } {
    return {
      assetId: 'string',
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

