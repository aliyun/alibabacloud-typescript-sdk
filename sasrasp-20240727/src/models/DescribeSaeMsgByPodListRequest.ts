// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeSaeMsgByPodListRequest extends $dara.Model {
  /**
   * @remarks
   * The message language. Valid values:
   * - zh: Chinese.
   * - en: English.
   * 
   * Default value: zh.
   * 
   * @example
   * zh
   */
  lang?: string;
  /**
   * @remarks
   * The list of pod UIDs of the SAE instances to query. You can specify up to 50 pod UIDs.
   */
  podIdList?: string[];
  static names(): { [key: string]: string } {
    return {
      lang: 'Lang',
      podIdList: 'PodIdList',
    };
  }

  static types(): { [key: string]: any } {
    return {
      lang: 'string',
      podIdList: { 'type': 'array', 'itemType': 'string' },
    };
  }

  validate() {
    if(Array.isArray(this.podIdList)) {
      $dara.Model.validateArray(this.podIdList);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

