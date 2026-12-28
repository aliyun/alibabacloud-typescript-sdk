// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class OperateImageBaselineWhitelistRequest extends $dara.Model {
  /**
   * @remarks
   * The list of keys for baseline sub-items.
   * 
   * This parameter is required.
   * 
   * @example
   * hc.image.checklist.identify.hc_exploit_es_linux.item
   */
  baselineItemKeyList?: string;
  /**
   * @remarks
   * The UUID of the image.
   * 
   * @example
   * a5250ebca765dc9eb1a84b790b0e****
   */
  imageUuid?: string;
  /**
   * @remarks
   * Specifies the language type for requests and responses. Default value: **zh**. Valid values:
   * - **zh**: Chinese.
   * - **en**: English.
   * 
   * @example
   * zh
   */
  lang?: string;
  /**
   * @remarks
   * The type of operation. Valid values:
   * 
   * - **add**: Add.
   * - **del**: Delete.
   * 
   * This parameter is required.
   * 
   * @example
   * add
   */
  operation?: string;
  /**
   * @remarks
   * The ID of the member accounts in the resource folder, which is an Alibaba Cloud account.
   * > You can invoke the [DescribeMonitorAccounts](~~DescribeMonitorAccounts~~) operation to obtain this parameter.
   * 
   * @example
   * 127608589417****
   */
  resourceDirectoryAccountId?: number;
  /**
   * @remarks
   * The collection of scan ranges.
   */
  scanRange?: string[];
  static names(): { [key: string]: string } {
    return {
      baselineItemKeyList: 'BaselineItemKeyList',
      imageUuid: 'ImageUuid',
      lang: 'Lang',
      operation: 'Operation',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
      scanRange: 'ScanRange',
    };
  }

  static types(): { [key: string]: any } {
    return {
      baselineItemKeyList: 'string',
      imageUuid: 'string',
      lang: 'string',
      operation: 'string',
      resourceDirectoryAccountId: 'number',
      scanRange: { 'type': 'array', 'itemType': 'string' },
    };
  }

  validate() {
    if(Array.isArray(this.scanRange)) {
      $dara.Model.validateArray(this.scanRange);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

