// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdateMediaRequest extends $dara.Model {
  /**
   * @remarks
   * The category ID. The value must be an integer.
   * - If you do not specify this parameter, the field is cleared.
   * - The value cannot be a negative number.
   * 
   * @example
   * 1
   */
  cateId?: number;
  /**
   * @remarks
   * The URL of the cover image. This is the storage address of the cover image that you want to set. You can obtain the address from the **MPS console** > **workflow management** > **media bucket** or the **OSS console** > **my access paths**.
   * 
   * - The value can be up to 3,200 bytes in size.
   * - The URL must comply with RFC 2396 (UTF-8 encoded and URL-encoded). For more information, see [URL encoding description](https://help.aliyun.com/document_detail/423796.html).
   * 
   * @example
   * http://example-bucket-****.oss-cn-hangzhou.aliyuncs.com/test****.jpg
   */
  coverURL?: string;
  /**
   * @remarks
   * The description of the media file. Chinese characters, English letters, and digits are supported.
   * 
   * - If you do not specify this parameter, the field is cleared.
   * - The value must be UTF-8 encoded and can be up to 1,024 bytes in size.
   * 
   * @example
   * example description
   */
  description?: string;
  /**
   * @remarks
   * The ID of the media file whose basic information you want to update. You can obtain the ID from the **MPS console** > **media management** > **media list**.
   * 
   * This parameter is required.
   * 
   * @example
   * 3e1cd21131a94525be55acf65888****
   */
  mediaId?: string;
  ownerAccount?: string;
  ownerId?: number;
  resourceOwnerAccount?: string;
  resourceOwnerId?: number;
  /**
   * @remarks
   * The list of tags.
   * 
   * - Separate multiple tags with commas (,). You can specify up to 16 tags.
   * - Each tag can be up to 32 bytes in size.
   * - The value must be UTF-8 encoded.
   * 
   * @example
   * tag1,tag2
   */
  tags?: string;
  /**
   * @remarks
   * The title of the media file. Chinese characters, English letters, and digits are supported.
   * 
   * - If you do not specify this parameter, the field is cleared.
   * - The value must be UTF-8 encoded and can be up to 128 bytes in size.
   * 
   * @example
   * hello
   */
  title?: string;
  static names(): { [key: string]: string } {
    return {
      cateId: 'CateId',
      coverURL: 'CoverURL',
      description: 'Description',
      mediaId: 'MediaId',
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
      mediaId: 'string',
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

