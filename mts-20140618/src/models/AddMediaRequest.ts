// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class AddMediaRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the category to which the media file belongs. The ID cannot be a negative number.
   * 
   * @example
   * 123
   */
  cateId?: number;
  /**
   * @remarks
   * The URL of the cover image. This is the storage address of the cover image that you want to set. You can obtain the URL by choosing **MPS Console** > **Workflows** > **Media Buckets** or **OSS Console** > **My Access Paths**.
   * 
   * - The URL cannot exceed 3,200 bytes in length.
   * - The URL must comply with RFC 2396 and be encoded in UTF-8 and URL-encoded. For more information, see [URL encoding](https://help.aliyun.com/document_detail/423796.html).
   * 
   * @example
   * http://bucket.oss-cn-hangzhou.aliyuncs.com/example/1.png
   */
  coverURL?: string;
  /**
   * @remarks
   * The description.
   * 
   * - The description cannot exceed 1,024 bytes in length.
   * - The description must be encoded in UTF-8.
   * 
   * @example
   * A test video
   */
  description?: string;
  /**
   * @remarks
   * The path of the input file. You can obtain the path from the MPS or OSS console. For detailed trigger rules, see **Workflow trigger matching rules** below.
   * 
   * - Only OSS HTTP URLs are supported. CDN URLs and HTTPS URLs are not supported.
   * - The URL cannot exceed 3,200 bytes in length.
   * - The URL must comply with RFC 2396 and be encoded in UTF-8 and URL-encoded. For more information, see [URL encoding](https://help.aliyun.com/document_detail/423796.html).
   * 
   * This parameter is required.
   * 
   * @example
   * http://bucket.oss-cn-hangzhou.aliyuncs.com/A/B/C/test.mp4
   */
  fileURL?: string;
  /**
   * @remarks
   * Specifies whether to check whether the specified workflow supports the input path. We recommend that you set this parameter to true to avoid errors caused by incorrect paths. Valid values:
   * 
   * - **true**: checks the input path.
   * 
   * - **false**: does not check the input path.
   * 
   * @example
   * false
   */
  inputUnbind?: boolean;
  /**
   * @remarks
   * The ID of the media workflow. You can obtain the ID from the MPS console or by calling the [Add a media workflow](https://help.aliyun.com/document_detail/44437.html) operation.
   * > 
   * > - The task for this parameter is an [asynchronous task](https://help.aliyun.com/document_detail/3027615.html). After the task is submitted, it is not completed immediately but queued for asynchronous execution in the background.
   * 
   * @example
   * 07da6c65da7f458997336e0de192****
   */
  mediaWorkflowId?: string;
  /**
   * @remarks
   * The custom user data of the media workflow.
   * 
   * - The data cannot exceed 1,024 bytes in length.
   * - The data must be encoded in UTF-8.
   * 
   * @example
   * test
   */
  mediaWorkflowUserData?: string;
  /**
   * @remarks
   * The override parameters.
   * 
   * - Example 1: Override subtitles for HLS packaging: `{"WebVTTSubtitleOverrides",[{"RefActivityName":"subtitleNode","WebVTTSubtitleURL":"http://test.oss-cn-hangzhou.aliyuncs.com/example1.vtt"}]}`.
   * - Example 2: Override subtitles for DASH packaging: `{"subtitleTransNodeName":{"InputConfig":{"Format":"stl","InputFile":{"URL":"http://subtitleBucket.oss-cn-hangzhou.aliyuncs.com/package/example/CENG.stl"}}}}`.
   * 
   * @example
   * {“subtitleTransNodeName”:{“InputConfig”:{“Format”:”stl”,”InputFile”:{“URL”:”http://exampleBucket.oss-cn-hangzhou.aliyuncs.com/package/example/CENG.stl"}}}}
   */
  overrideParams?: string;
  ownerAccount?: string;
  ownerId?: number;
  resourceOwnerAccount?: string;
  resourceOwnerId?: number;
  /**
   * @remarks
   * The list of tags.
   * 
   * > In ApsaraVideo Media Processing, each tag of a media file is independent. You can search the Media Library to find all media files that have the same tag.
   * 
   * - Separate multiple tags with commas (,). You can specify up to 16 tags.
   * - A single tag cannot exceed 32 bytes in length.
   * 
   * - The tags must be encoded in UTF-8.
   * 
   * @example
   * tag1,tag2
   */
  tags?: string;
  /**
   * @remarks
   * The title of the media file.
   * 
   * - The title cannot exceed 128 bytes in length.
   * - The title must be encoded in UTF-8.
   * 
   * @example
   * mytest
   */
  title?: string;
  static names(): { [key: string]: string } {
    return {
      cateId: 'CateId',
      coverURL: 'CoverURL',
      description: 'Description',
      fileURL: 'FileURL',
      inputUnbind: 'InputUnbind',
      mediaWorkflowId: 'MediaWorkflowId',
      mediaWorkflowUserData: 'MediaWorkflowUserData',
      overrideParams: 'OverrideParams',
      ownerAccount: 'OwnerAccount',
      ownerId: 'OwnerId',
      resourceOwnerAccount: 'ResourceOwnerAccount',
      resourceOwnerId: 'ResourceOwnerId',
      tags: 'Tags',
      title: 'Title',
    };
  }

  static types(): { [key: string]: any } {
    return {
      cateId: 'number',
      coverURL: 'string',
      description: 'string',
      fileURL: 'string',
      inputUnbind: 'boolean',
      mediaWorkflowId: 'string',
      mediaWorkflowUserData: 'string',
      overrideParams: 'string',
      ownerAccount: 'string',
      ownerId: 'number',
      resourceOwnerAccount: 'string',
      resourceOwnerId: 'number',
      tags: 'string',
      title: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

