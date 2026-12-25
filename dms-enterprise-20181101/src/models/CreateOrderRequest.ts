// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateOrderRequest extends $dara.Model {
  /**
   * @remarks
   * The key of the attachment returned after the attachment is uploaded. You can call the [GetUserUploadFileJob](https://help.aliyun.com/document_detail/206069.html) operation to obtain the value of this parameter.
   * 
   * @example
   * test_AttachmentKey
   */
  attachmentKey?: string;
  /**
   * @remarks
   * The description of the ticket.
   * 
   * This parameter is required.
   * 
   * @example
   * test
   */
  comment?: string;
  /**
   * @remarks
   * The ID of the associated parent ticket.
   * 
   * @example
   * 12***
   */
  parentId?: number;
  /**
   * @remarks
   * The parameters for creating the ticket, in JSON format. The parameter settings vary by ticket type. For more information, see **Supplementary description of PluginParam** below the table.
   * 
   * This parameter is required.
   * 
   * @example
   * {PluginParam_test}
   */
  pluginParam?: { [key: string]: any };
  /**
   * @remarks
   * The ticket type. For valid values, see [PluginType parameter description](https://help.aliyun.com/document_detail/429109.html).
   * 
   * This parameter is required.
   * 
   * @example
   * DATA_EXPORT
   */
  pluginType?: string;
  /**
   * @remarks
   * The UID of the Alibaba Cloud account of the user who actually calls the API operation.
   * 
   * @example
   * 21400447956867****
   */
  realLoginUserUid?: string;
  /**
   * @remarks
   * The list of user IDs of the stakeholders for the ticket. Separate multiple user IDs with commas (,).
   * 
   * @example
   * user1,user2
   */
  relatedUserList?: string;
  /**
   * @remarks
   * The tenant ID. You can call the [GetUserActiveTenant](https://help.aliyun.com/document_detail/198073.html) or [ListUserTenants](https://help.aliyun.com/document_detail/198074.html) operation to obtain the value of this parameter.
   * 
   * @example
   * 3***
   */
  tid?: number;
  static names(): { [key: string]: string } {
    return {
      attachmentKey: 'AttachmentKey',
      comment: 'Comment',
      parentId: 'ParentId',
      pluginParam: 'PluginParam',
      pluginType: 'PluginType',
      realLoginUserUid: 'RealLoginUserUid',
      relatedUserList: 'RelatedUserList',
      tid: 'Tid',
    };
  }

  static types(): { [key: string]: any } {
    return {
      attachmentKey: 'string',
      comment: 'string',
      parentId: 'number',
      pluginParam: { 'type': 'map', 'keyType': 'string', 'valueType': 'any' },
      pluginType: 'string',
      realLoginUserUid: 'string',
      relatedUserList: 'string',
      tid: 'number',
    };
  }

  validate() {
    if(this.pluginParam) {
      $dara.Model.validateMap(this.pluginParam);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

