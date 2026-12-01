// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListChunksRequest extends $dara.Model {
  /**
   * @remarks
   * Optional. If specified, only chunks in the current published generation of this asset are queried. If omitted, the entire knowledge base is queried.
   * 
   * @example
   * asset-001
   */
  assetId?: string;
  /**
   * @remarks
   * Specifies whether to filter chunks by enabling status. A value of true queries only enabled chunks. A value of false queries only disabled chunks. If omitted, chunks are not filtered by enabling status.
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
   * The maximum number of records per page. Valid values: 0 to 100. If omitted or set to 0, the default value 20 is used.
   * 
   * @example
   * 20
   */
  maxResults?: number;
  /**
   * @remarks
   * The next token returned in the previous response. The token is bound to the tenant, workspace, knowledge base, filter conditions, and sort order, and cannot be reused across different scopes. If assetId is specified, the token is also bound to the current publish result. If the publish result changes, a VersionConflict (409) error is returned. Cross-asset pagination is sorted by assetId and chunkSeq, and a full-base snapshot is not guaranteed.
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

