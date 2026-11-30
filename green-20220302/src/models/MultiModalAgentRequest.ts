// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class MultiModalAgentRequest extends $dara.Model {
  /**
   * @remarks
   * The unique identifier of the whiteboard application. To obtain the whiteboard application ID, refer to [CreateApp](https://help.aliyun.com/document_detail/204234.html). This parameter is actually required. If it is not provided, the API returns a 408 error: no permission(service is invalid:null).
   * 
   * @example
   * txt_check_agent_01
   */
  appID?: string;
  /**
   * @remarks
   * The parameter set required by the moderation service. The taskId parameter specifies the ID of the detection task to query. You can specify only one taskId at a time.
   * 
   * @example
   * {"content":"Test text","dataId":"img1234567"}
   */
  serviceParameters?: string;
  static names(): { [key: string]: string } {
    return {
      appID: 'AppID',
      serviceParameters: 'ServiceParameters',
    };
  }

  static types(): { [key: string]: any } {
    return {
      appID: 'string',
      serviceParameters: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

