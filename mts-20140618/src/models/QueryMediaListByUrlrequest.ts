// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class QueryMediaListByURLRequest extends $dara.Model {
  /**
   * @remarks
   * The URLs of the media files to be queried. You can log on to the MPS console, choose **Media management** > **Media list** to find the media file to be queried, click **Manage** in the **Actions** column, and obtain the media file URL on the **Obtain transcoding URL** tab. Separate multiple URLs with commas (,). You can query up to 10 URLs at a time.
   * - The URL must comply with RFC 3986. It must be UTF-8 encoded, and reserved characters must be URL-encoded. For more information, see [URL encoding](https://help.aliyun.com/document_detail/423796.html). The URL cannot exceed 3,200 bytes in length.
   * 
   * - Only OSS HTTP URLs are supported. CDN URLs and HTTPS URLs are not supported.
   * 
   * This parameter is required.
   * 
   * @example
   * http://example-bucket-****.oss-cn-shanghai.aliyuncs.com/example.mp4
   */
  fileURLs?: string;
  /**
   * @remarks
   * Specifies whether the response includes media information.
   * Valid values:
   * - true: Included.
   * - false: Not included.
   * 
   * Default value: **false**.
   * 
   *     > To obtain detailed media information, set this parameter to true.
   * 
   * @example
   * true
   */
  includeMediaInfo?: boolean;
  /**
   * @remarks
   * Specifies whether the response includes playback information.
   * 
   * Valid values:
   * - true: Included.
   * - false: Not included.
   * 
   * Default value: **false**.
   * 
   * @example
   * true
   */
  includePlayList?: boolean;
  /**
   * @remarks
   * Specifies whether the response includes snapshot information.
   * Valid values:
   * - true: Included.
   * - false: Not included.
   * 
   * Default value: **false**.
   * 
   * @example
   * true
   */
  includeSnapshotList?: boolean;
  /**
   * @remarks
   * Specifies whether the response includes the summary list.
   * Valid values:
   * - true: Yes.
   * - false: No.
   * 
   * Default value: **false**.
   * 
   * @example
   * true
   */
  includeSummaryList?: boolean;
  ownerAccount?: string;
  ownerId?: number;
  resourceOwnerAccount?: string;
  resourceOwnerId?: number;
  static names(): { [key: string]: string } {
    return {
      fileURLs: 'FileURLs',
      includeMediaInfo: 'IncludeMediaInfo',
      includePlayList: 'IncludePlayList',
      includeSnapshotList: 'IncludeSnapshotList',
      includeSummaryList: 'IncludeSummaryList',
      ownerAccount: 'OwnerAccount',
      ownerId: 'OwnerId',
      resourceOwnerAccount: 'ResourceOwnerAccount',
      resourceOwnerId: 'ResourceOwnerId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      fileURLs: 'string',
      includeMediaInfo: 'boolean',
      includePlayList: 'boolean',
      includeSnapshotList: 'boolean',
      includeSummaryList: 'boolean',
      ownerAccount: 'string',
      ownerId: 'number',
      resourceOwnerAccount: 'string',
      resourceOwnerId: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

