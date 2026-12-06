// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetAppPublishStatusRequest extends $dara.Model {
  /**
   * @remarks
   * The business ID.
   * 
   * @example
   * WS20250731233102000001
   */
  bizId?: string;
  /**
   * @remarks
   * The deployment order ID.
   * 
   * @example
   * 4998717
   */
  deployOrderId?: number;
  /**
   * @remarks
   * The publishing order ID.
   * 
   * @example
   * 10000001
   */
  publishOrderId?: number;
  /**
   * @remarks
   * The website domain name.
   * 
   * @example
   * www.aliyun.com
   */
  websiteDomain?: string;
  static names(): { [key: string]: string } {
    return {
      bizId: 'BizId',
      deployOrderId: 'DeployOrderId',
      publishOrderId: 'PublishOrderId',
      websiteDomain: 'WebsiteDomain',
    };
  }

  static types(): { [key: string]: any } {
    return {
      bizId: 'string',
      deployOrderId: 'number',
      publishOrderId: 'number',
      websiteDomain: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

