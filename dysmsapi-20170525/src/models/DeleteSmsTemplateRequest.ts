// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DeleteSmsTemplateRequest extends $dara.Model {
  ownerId?: number;
  resourceOwnerAccount?: string;
  resourceOwnerId?: number;
  /**
   * @remarks
   * The code of the SMS template. You can delete templates that are withdrawn, rejected, or approved. Templates that are under review cannot be deleted.
   * 
   * - You can call the [QuerySmsTemplateList](https://help.aliyun.com/document_detail/419288.html) operation to obtain the SMS template code.
   * 
   * - You can also obtain the SMS template code on the [Template Management](https://dysms.console.aliyun.com/domestic/text/template) page in the SMS console.
   * >Notice: Deleted SMS templates cannot be recovered, and the deleted template can no longer be used to send messages. Proceed with caution.
   * 
   * This parameter is required.
   * 
   * @example
   * SMS_152550****
   */
  templateCode?: string;
  static names(): { [key: string]: string } {
    return {
      ownerId: 'OwnerId',
      resourceOwnerAccount: 'ResourceOwnerAccount',
      resourceOwnerId: 'ResourceOwnerId',
      templateCode: 'TemplateCode',
    };
  }

  static types(): { [key: string]: any } {
    return {
      ownerId: 'number',
      resourceOwnerAccount: 'string',
      resourceOwnerId: 'number',
      templateCode: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

