// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeImageBaselineDetailRequest extends $dara.Model {
  /**
   * @remarks
   * The key of the baseline sub-item.
   * > You can call the [DescribeImageBaselineItemList](~~DescribeImageBaselineItemList~~) operation to obtain this parameter from the BaselineItemInfos[].BaselineItemKey field in the response.
   * This parameter is required. If it is not provided, the API returns HTTP 400 with the error code -101.
   * 
   * @example
   * Valid values include but are not limited to: ak_leak, duplicate_uid, duplicate_pwd_hash, and non_pwd_user
   */
  baselineItemKey?: string;
  /**
   * @remarks
   * The image UUID.
   * 
   * @example
   * 06293273b67d19516cfcc712194f****
   */
  imageUuid?: string;
  /**
   * @remarks
   * Specifies the language of the request and response. Default value: **zh**. Valid values:
   * 
   * - **zh**: Chinese
   * - **en**: English
   * 
   * @example
   * zh
   */
  lang?: string;
  resourceDirectoryAccountId?: number;
  static names(): { [key: string]: string } {
    return {
      baselineItemKey: 'BaselineItemKey',
      imageUuid: 'ImageUuid',
      lang: 'Lang',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      baselineItemKey: 'string',
      imageUuid: 'string',
      lang: 'string',
      resourceDirectoryAccountId: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

